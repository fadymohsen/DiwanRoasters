import { after, type NextRequest } from "next/server";
import { allow, body, clientIp, fail, guardOrigin, json, refreshStore } from "@/lib/server/api";
import { query } from "@/lib/server/db";
import { sendOrderEmails } from "@/lib/server/email";
import { fetchFawaterakInvoiceStatus, markOrderPaidByGateway } from "@/lib/server/fawaterak";

/** Verify an order's payment status with Fawaterak when the customer returns from the hosted payment page. */
export async function POST(req: NextRequest) {
  const bad = guardOrigin(req);
  if (bad) return bad;
  const input = await body<{ orderId?: string; invoiceId?: string; result?: string }>(req);
  if (!input) return fail("Invalid request");

  const orderId = typeof input.orderId === "string" ? input.orderId.trim().slice(0, 40) : "";
  const invoiceId = typeof input.invoiceId === "string" ? input.invoiceId.trim().slice(0, 40) : "";
  const resultHint = typeof input.result === "string" ? input.result.trim().toLowerCase() : "";
  if (!orderId && !invoiceId) return fail("Missing order reference");

  try {
    if (!(await allow(`fwverify:${clientIp(req)}`, 30, 5 * 60_000))) {
      return fail("Too many checks. Please wait a moment.", 429);
    }

    const rows = orderId
      ? await query<{ id: string; paid: boolean; invoice_id: string | null; invoice_url: string | null; total: number }>(
          "SELECT id, paid, invoice_id, invoice_url, total FROM orders WHERE id = $1",
          [orderId],
        )
      : await query<{ id: string; paid: boolean; invoice_id: string | null; invoice_url: string | null; total: number }>(
          "SELECT id, paid, invoice_id, invoice_url, total FROM orders WHERE invoice_id = $1",
          [invoiceId],
        );

    const row = rows[0];
    if (!row) return fail("Order not found", 404);

    if (row.paid) {
      return json({ state: "paid", orderId: row.id });
    }

    const targetInvoice = row.invoice_id || invoiceId;
    if (targetInvoice) {
      const remote = await fetchFawaterakInvoiceStatus(targetInvoice);
      if (remote?.paid) {
        // Cross-check the amount Fawaterak reports against what we charged.
        // Allow ±1 EGP for rounding; reject anything further as a suspicious mismatch.
        if (remote.total !== undefined && Math.abs(remote.total - row.total) > 1) {
          console.error(`fawaterak amount mismatch order=${row.id} expected=${row.total} got=${remote.total}`);
          return json({ state: "unpaid", orderId: row.id, invoiceUrl: row.invoice_url });
        }
        const updated = await markOrderPaidByGateway({
          orderId: row.id,
          invoiceId: targetInvoice,
          via: remote.paymentMethod,
        });
        if (updated) {
          refreshStore();
          if (updated.justPaid) {
            after(() => sendOrderEmails(updated.order, updated.lang));
          }
        }
        return json({ state: "paid", orderId: row.id });
      }
    }

    if (resultHint === "pending") {
      return json({ state: "pending", orderId: row.id, invoiceUrl: row.invoice_url });
    }

    return json({ state: "unpaid", orderId: row.id, invoiceUrl: row.invoice_url });
  } catch (e) {
    console.error("fawaterak verify failed", e);
    return fail("Could not verify payment status", 500);
  }
}
