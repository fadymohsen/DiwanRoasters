import { after, type NextRequest } from "next/server";
import { fail, json, refreshStore } from "@/lib/server/api";
import { sendOrderEmails } from "@/lib/server/email";
import { appendGatewayNote, markOrderPaidByGateway, parsePayLoad, verifyFawaterakHash } from "@/lib/server/fawaterak";

async function readWebhookPayload(req: NextRequest): Promise<Record<string, unknown> | null> {
  const ct = (req.headers.get("content-type") ?? "").toLowerCase();
  const raw = await req.text().catch(() => "");
  if (!raw) return null;
  if (ct.includes("application/x-www-form-urlencoded")) {
    return Object.fromEntries(new URLSearchParams(raw).entries());
  }
  try {
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    const params = new URLSearchParams(raw);
    return [...params.keys()].length > 0 ? Object.fromEntries(params.entries()) : null;
  }
}

/**
 * Fawaterak webhook listener (URL ends with `_json` so Fawaterak delivers JSON payloads).
 * Handles paid, failed, cancelled/expired, and refund webhook notifications.
 */
export async function POST(req: NextRequest) {
  const data = await readWebhookPayload(req);
  if (!data) return fail("Invalid payload", 400);

  if (!verifyFawaterakHash(data)) {
    console.warn("fawaterak webhook rejected: invalid hashKey");
    return fail("Invalid signature", 401);
  }

  const event = (req.nextUrl.searchParams.get("event") ?? "").toLowerCase();
  const status = String(data.invoice_status ?? data.status ?? "").toLowerCase();
  const method = String(data.payment_method ?? data.paymentMethod ?? "");
  const invoiceId = data.invoice_id !== undefined ? String(data.invoice_id) : undefined;
  const invoiceKey = typeof data.invoice_key === "string" ? data.invoice_key : undefined;
  const parsed = parsePayLoad(data.pay_load ?? data.payLoad);
  const lookup = { orderId: parsed.orderId, invoiceId, invoiceKey, via: method };

  try {
    if (status === "paid" && event !== "refund") {
      const res = await markOrderPaidByGateway({ ...lookup, via: method });
      if (res) {
        refreshStore();
        if (res.justPaid) {
          after(() => sendOrderEmails(res.order, parsed.lang ?? res.lang));
        }
      }
    } else if (event === "refund" || status === "refunded") {
      await appendGatewayNote(lookup, `Fawaterak refund notification${method ? ` (${method})` : ""}`);
      refreshStore();
    } else if (event === "cancel" || status === "expired" || status === "cancelled") {
      await appendGatewayNote(lookup, `Fawaterak reference ${status || "expired"}${method ? ` (${method})` : ""}`);
      refreshStore();
    } else if (event === "failed" || status === "failed") {
      await appendGatewayNote(lookup, `Fawaterak payment attempt failed${method ? ` (${method})` : ""}`);
      refreshStore();
    }
    return json({ received: true });
  } catch (e) {
    console.error("fawaterak webhook error", e);
    return fail("Webhook processing failed", 500);
  }
}
