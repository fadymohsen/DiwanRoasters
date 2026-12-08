import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";
import { toOrder } from "@/lib/server/catalog";
import { query, tx } from "@/lib/server/db";
import { storeEmail } from "@/lib/server/email";
import { OrderError } from "@/lib/server/orders";
import { SITE } from "@/lib/site";
import type { Order } from "@/lib/types";

const apiKey = () => (process.env.FAWATERK_API_KEY ?? process.env.FAWATERAK_API_KEY ?? "").trim();
const baseUrl = () => (process.env.FAWATERAK_BASE_URL ?? process.env.FAWATERK_BASE_URL ?? "https://app.fawaterk.com").trim().replace(/\/$/, "");

export const fawaterakConfigured = () => apiKey().length > 0;

/** Best public origin for Fawaterak browser redirects. */
export function publicOrigin(req: NextRequest): string {
  const configured = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim().replace(/\/$/, "");
  if (configured && !configured.includes("localhost")) return configured;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (host) {
    const proto = req.headers.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
    return `${proto}://${host}`;
  }
  return SITE.baseUrl.replace(/\/$/, "");
}

export interface FawaterakInvoice {
  url: string;
  invoiceId: string;
  invoiceKey: string;
}

/** Create a hosted Fawaterak invoice link for an order and persist its invoice ID/key/url on the order. */
export async function createFawaterakInvoice(order: Order, lang: "en" | "ar", origin: string): Promise<FawaterakInvoice> {
  const key = apiKey();
  if (!key) {
    throw new OrderError(
      "Online payment is not configured yet. Please choose cash on delivery.",
      503,
      "الدفع الإلكتروني غير مفعّل حالياً. يرجى اختيار الدفع عند الاستلام.",
    );
  }

  const parts = order.customer.name.trim().split(/\s+/).filter(Boolean);
  const firstName = parts[0] || "Customer";
  const lastName = parts.length > 1 ? parts.slice(1).join(" ") : firstName;
  const email = order.customer.email?.trim() || storeEmail() || "orders@diwanroasters.com";

  const linesSum = order.lines.reduce((s, l) => s + l.price * l.qty, 0);
  const shipPrice = order.shipping?.price ?? 0;
  const cartItems =
    linesSum + shipPrice === order.total
      ? [
          ...order.lines.map((l) => ({
            name: `${l.name[lang]} (${l.variant[lang]})`,
            price: String(l.price),
            quantity: String(l.qty),
          })),
          ...(shipPrice > 0
            ? [{ name: lang === "ar" ? "الشحن والتوصيل" : "Shipping & Delivery", price: String(shipPrice), quantity: "1" }]
            : []),
        ]
      : [
          {
            name: lang === "ar" ? `طلب ديوان ${order.id}` : `DIWAN Order ${order.id}`,
            price: String(order.total),
            quantity: "1",
          },
        ];

  const payload = {
    cartTotal: String(order.total),
    currency: "EGP",
    payLoad: JSON.stringify({ orderId: order.id, lang }),
    customer: {
      first_name: firstName.slice(0, 60),
      last_name: lastName.slice(0, 60),
      email,
      phone: order.customer.phone,
      address: `${order.customer.address}, ${order.customer.city}`.slice(0, 200),
    },
    redirectionUrls: {
      successUrl: `${origin}/${lang}/checkout/return?order=${encodeURIComponent(order.id)}&result=success`,
      pendingUrl: `${origin}/${lang}/checkout/return?order=${encodeURIComponent(order.id)}&result=pending`,
      failUrl: `${origin}/${lang}/checkout/return?order=${encodeURIComponent(order.id)}&result=fail`,
    },
    cartItems,
  };

  let res: Response;
  try {
    res = await fetch(`${baseUrl()}/api/v2/createInvoiceLink`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify(payload),
    });
  } catch (e) {
    console.error("fawaterak fetch failed", e);
    throw new OrderError(
      "Could not connect to the payment gateway. Please try again or pay on delivery.",
      502,
      "تعذّر الاتصال ببوابة الدفع. حاول مرة أخرى أو اختر الدفع عند الاستلام.",
    );
  }

  const out = (await res.json().catch(() => null)) as {
    status?: string;
    message?: unknown;
    data?: { url?: string; invoiceId?: string | number; invoice_id?: string | number; invoiceKey?: string; invoice_key?: string };
  } | null;

  const url = out?.data?.url;
  const invoiceId = String(out?.data?.invoiceId ?? out?.data?.invoice_id ?? "");
  const invoiceKey = String(out?.data?.invoiceKey ?? out?.data?.invoice_key ?? "");

  if (!res.ok || out?.status !== "success" || !url || !invoiceId) {
    console.error("fawaterak createInvoiceLink error", res.status, out);
    throw new OrderError(
      "Online payment is temporarily unavailable. Please choose cash on delivery or Instapay.",
      502,
      "الدفع بالبطاقة غير متاح مؤقتاً. يرجى اختيار الدفع عند الاستلام أو إنستاباي.",
    );
  }

  await query("UPDATE orders SET invoice_id = $2, invoice_key = $3, invoice_url = $4 WHERE id = $1", [order.id, invoiceId, invoiceKey, url]);
  return { url, invoiceId, invoiceKey };
}

function hmacHex(message: string, secret: string): string {
  return createHmac("sha256", secret).update(message).digest("hex");
}

function safeHexEqual(a: string, b: string): boolean {
  const cleanA = a.trim().toLowerCase();
  const cleanB = b.trim().toLowerCase();
  if (!cleanA || cleanA.length !== cleanB.length) return false;
  return timingSafeEqual(Buffer.from(cleanA, "utf8"), Buffer.from(cleanB, "utf8"));
}

/** Verify Fawaterak webhook HMAC-SHA256 `hashKey` (supports both Paid and Cancel/Expired signature formats). */
export function verifyFawaterakHash(data: Record<string, unknown>): boolean {
  const secret = apiKey();
  const incoming = typeof data.hashKey === "string" ? data.hashKey : "";
  if (!secret || !incoming) return false;

  // Paid / Failed / Refund webhook format: InvoiceId={invoice_id}&InvoiceKey={invoice_key}&PaymentMethod={payment_method}
  if (data.invoice_id !== undefined && data.invoice_key !== undefined) {
    const msg = `InvoiceId=${String(data.invoice_id)}&InvoiceKey=${String(data.invoice_key)}&PaymentMethod=${String(data.payment_method ?? data.paymentMethod ?? "")}`;
    if (safeHexEqual(hmacHex(msg, secret), incoming)) return true;
  }

  // Cancellation / Expired webhook format (Fawry / Aman / Masary): ReferenceId={referenceId}&Status={status}&PaymentMethod={paymentMethod}
  if (data.referenceId !== undefined && data.status !== undefined) {
    const msg = `ReferenceId=${String(data.referenceId)}&Status=${String(data.status)}&PaymentMethod=${String(data.paymentMethod ?? data.payment_method ?? "")}`;
    if (safeHexEqual(hmacHex(msg, secret), incoming)) return true;
  }

  return false;
}

export interface FawaterakStatusCheck {
  paid: boolean;
  statusText: string;
  paymentMethod: string;
  total?: number;
  orderIdFromPayload?: string;
}

/** Server-to-server check of an invoice directly on Fawaterak. */
export async function fetchFawaterakInvoiceStatus(invoiceId: string): Promise<FawaterakStatusCheck | null> {
  const key = apiKey();
  if (!key || !invoiceId) return null;
  try {
    const res = await fetch(`${baseUrl()}/api/v2/getInvoiceData/${encodeURIComponent(invoiceId)}`, {
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      cache: "no-store",
    });
    const out = (await res.json().catch(() => null)) as { status?: string; data?: Record<string, unknown> } | null;
    if (!res.ok || !out?.data) return null;
    const d = out.data;
    const statusText = String(d.status_text ?? d.invoice_status ?? d.status ?? "").toLowerCase();
    const paid = d.paid === 1 || d.paid === true || d.paid === "1" || statusText === "paid";
    const paymentMethod = String(d.payment_method ?? d.gateway ?? "");
    const total = d.total !== undefined ? Number(d.total) : d.cartTotal !== undefined ? Number(d.cartTotal) : undefined;
    const parsed = parsePayLoad(d.pay_load ?? d.payLoad);
    return { paid, statusText, paymentMethod, total, orderIdFromPayload: parsed.orderId };
  } catch (e) {
    console.error("fawaterak getInvoiceData failed", e);
    return null;
  }
}

export function parsePayLoad(raw: unknown): { orderId?: string; lang?: "en" | "ar" } {
  if (!raw) return {};
  try {
    const obj = typeof raw === "string" ? (JSON.parse(raw) as Record<string, unknown>) : (raw as Record<string, unknown>);
    const orderId = typeof obj?.orderId === "string" ? obj.orderId : undefined;
    const lang = obj?.lang === "ar" ? "ar" : obj?.lang === "en" ? "en" : undefined;
    return { orderId, lang };
  } catch {
    return typeof raw === "string" && raw.startsWith("DW-") ? { orderId: raw } : {};
  }
}

/** Idempotently mark an order as paid (returns `justPaid: true` only on the first transition so emails never send twice). */
export async function markOrderPaidByGateway(lookup: {
  orderId?: string;
  invoiceId?: string;
  invoiceKey?: string;
  via?: string;
}): Promise<{ order: Order; justPaid: boolean; lang: "en" | "ar" } | null> {
  return tx(async (c) => {
    const rows = lookup.orderId
      ? (await c.query("SELECT * FROM orders WHERE id = $1 FOR UPDATE", [lookup.orderId])).rows
      : lookup.invoiceId
        ? (await c.query("SELECT * FROM orders WHERE invoice_id = $1 FOR UPDATE", [lookup.invoiceId])).rows
        : lookup.invoiceKey
          ? (await c.query("SELECT * FROM orders WHERE invoice_key = $1 FOR UPDATE", [lookup.invoiceKey])).rows
          : [];
    const found = rows[0];
    if (!found) return null;
    const lang: "en" | "ar" = found.order_lang === "ar" ? "ar" : "en";
    const via = lookup.via?.trim().slice(0, 80) || "";
    if (found.paid) {
      if (via && !found.gateway_method) {
        const patched = (await c.query("UPDATE orders SET gateway_method = $2 WHERE id = $1 RETURNING *", [found.id, via])).rows[0];
        return { order: toOrder(patched), justPaid: false, lang };
      }
      return { order: toOrder(found), justPaid: false, lang };
    }

    const timeline = Array.isArray(found.timeline) ? [...found.timeline] : [];
    timeline.push({ status: "paid", at: Date.now(), note: via ? `Fawaterak (${via})` : "Fawaterak" });
    const updated = (
      await c.query(
        "UPDATE orders SET paid = true, gateway_method = COALESCE(NULLIF($3, ''), gateway_method), timeline = $2 WHERE id = $1 RETURNING *",
        [found.id, JSON.stringify(timeline), via],
      )
    ).rows[0];
    return { order: toOrder(updated), justPaid: true, lang };
  });
}

/** Append an informational gateway event (failed / expired / refunded) to an order's timeline. */
export async function appendGatewayNote(
  lookup: { orderId?: string; invoiceId?: string; invoiceKey?: string; via?: string },
  note: string,
) {
  await tx(async (c) => {
    const rows = lookup.orderId
      ? (await c.query("SELECT * FROM orders WHERE id = $1 FOR UPDATE", [lookup.orderId])).rows
      : lookup.invoiceId
        ? (await c.query("SELECT * FROM orders WHERE invoice_id = $1 FOR UPDATE", [lookup.invoiceId])).rows
        : lookup.invoiceKey
          ? (await c.query("SELECT * FROM orders WHERE invoice_key = $1 FOR UPDATE", [lookup.invoiceKey])).rows
          : [];
    const found = rows[0];
    if (!found) return;
    const via = lookup.via?.trim().slice(0, 80) || "";
    const timeline = Array.isArray(found.timeline) ? [...found.timeline] : [];
    timeline.push({ status: "note", at: Date.now(), note: note.slice(0, 280) });
    await c.query(
      "UPDATE orders SET gateway_method = COALESCE(NULLIF($3, ''), gateway_method), timeline = $2 WHERE id = $1",
      [found.id, JSON.stringify(timeline), via],
    );
  });
}
