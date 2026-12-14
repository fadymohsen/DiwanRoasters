import type { Order } from "@/lib/types";
import { STATUSES } from "@/components/admin/orderMeta";
import { BLEND_ROAST_LABELS, COFFEE_TYPE_LABELS, GRIND_LABELS, fmtDec, formatWeight, parseCustomBlendKey } from "@/lib/customBlend";
import { useCatalogStore } from "@/store/useCatalogStore";

function egp(amount: number): string {
  return amount.toLocaleString("en-EG", { minimumFractionDigits: 0, maximumFractionDigits: 0 }) + " EGP";
}

function egpAr(amount: number): string {
  return amount.toLocaleString("ar-EG", { minimumFractionDigits: 0, maximumFractionDigits: 0 }) + " ج.م";
}

function fmt(ts: number, lang: "en" | "ar"): string {
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-EG" : "en-GB", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(ts);
}

function payLabel(payment: Order["payment"], lang: "en" | "ar"): string {
  if (payment.method === "fawaterak") {
    const ch = payment.channel?.trim();
    return lang === "ar"
      ? ch ? `فواتيرك · ${ch}` : "دفع إلكتروني (فواتيرك)"
      : ch ? `Fawaterak · ${ch}` : "Online (Fawaterak)";
  }
  const labels: Record<string, { en: string; ar: string }> = {
    cod: { en: "Cash on delivery", ar: "الدفع عند الاستلام" },
    instapay: { en: "Instapay", ar: "إنستاباي" },
    wallet: { en: "Mobile wallet", ar: "محفظة إلكترونية" },
  };
  return labels[payment.method]?.[lang] ?? payment.method;
}

function statusLabel(status: Order["status"], lang: "en" | "ar"): string {
  return STATUSES.find((s) => s.id === status)?.[lang] ?? status;
}

export function printReceipt(order: Order, lang: "en" | "ar"): void {
  const ar = lang === "ar";
  const dir = ar ? "rtl" : "ltr";
  const money = ar ? egpAr : egp;

  const cfg = useCatalogStore.getState().customBlend;
  // Items rows
  const itemRows = order.lines
    .map((ln) => {
      const custom = parseCustomBlendKey(ln.key, cfg, { allowInactive: true });
      if (!custom) {
        return `
      <tr>
        <td>${ln.name[lang]}</td>
        <td class="grey">${ln.variant[lang]}</td>
        <td class="center">${ln.qty}</td>
        <td class="right">${money(ln.price)}</td>
        <td class="right bold">${money(ln.price * ln.qty)}</td>
      </tr>`;
      }
      const ev = custom.evaluated;
      const head = `${COFFEE_TYPE_LABELS[ev.coffeeType][lang]} · ${formatWeight(ev.weightGrams, lang)}${ev.grind ? ` · <strong>${GRIND_LABELS[ev.grind][lang]}</strong>` : ""}`;
      const beanLines = ev.beans
        .map((b) => `<div>• ${b.bean.name[lang]} (${BLEND_ROAST_LABELS[b.roast][lang]}): <strong>${b.pct}% = ${formatWeight(b.grams, lang)}</strong></div>`)
        .join("");
      const spiceLine =
        ev.coffeeType === "turkish"
          ? ev.spices.length > 0
            ? `<div style="margin-top:3px"><strong>${ar ? "التحويجة:" : "Spices:"}</strong> ${ev.spices.map((s) => `${s.spice.name[lang]} (${fmtDec(s.grams)} ${ar ? "جم" : "g"})`).join(" + ")}</div>`
            : `<div style="margin-top:3px">${ar ? "سادة" : "Plain"}</div>`
          : "";
      return `
      <tr>
        <td class="bold">${ln.name[lang]}</td>
        <td style="font-size:12px;line-height:1.55"><div>${head}</div>${beanLines}${spiceLine}</td>
        <td class="center">${ln.qty}</td>
        <td class="right">${money(ln.price)}</td>
        <td class="right bold">${money(ln.price * ln.qty)}</td>
      </tr>`;
    })
    .join("");

  const discountRow =
    order.discount
      ? `<tr class="green"><td colspan="4">${ar ? "كود الخصم" : "Promo code"} <span class="code">${order.discount.code}</span></td><td class="right">-${money(order.discount.amount)}</td></tr>`
      : "";

  const payDiscountRow =
    (order.payDiscount ?? 0) > 0
      ? `<tr class="green"><td colspan="4">${ar ? "خصم إنستاباي / محفظة" : "Instapay / wallet discount"}</td><td class="right">-${money(order.payDiscount ?? 0)}</td></tr>`
      : "";

  const shippingRow = order.shipping
    ? `<tr><td colspan="4" class="grey">${ar ? "التوصيل" : "Delivery"} · ${order.shipping.label[lang]}</td><td class="right">${order.shipping.price ? money(order.shipping.price) : ar ? "مجاني" : "Free"}</td></tr>`
    : `<tr><td colspan="4" class="grey">${ar ? "التوصيل" : "Delivery"}</td><td class="right grey">—</td></tr>`;

  const refundTotal = order.refunds.reduce((a, r) => a + r.amount, 0);
  const refundRow =
    refundTotal > 0
      ? `<tr class="red"><td colspan="4">${ar ? "المسترد" : "Refunded"}</td><td class="right">-${money(refundTotal)}</td></tr>`
      : "";

  // Gift section
  const giftSection = order.gift
    ? `<div class="section">
        <div class="section-title">${ar ? "هدية — التوصيل إلى" : "Gift — Deliver to"}</div>
        <div class="row-pair"><span class="label">${ar ? "الاسم" : "Name"}</span><span>${order.gift.name}</span></div>
        <div class="row-pair"><span class="label">${ar ? "الهاتف" : "Phone"}</span><span dir="ltr">${order.gift.phone}</span></div>
        ${order.gift.message ? `<div class="row-pair"><span class="label">${ar ? "رسالة" : "Message"}</span><span>"${order.gift.message}"</span></div>` : ""}
      </div>`
    : "";

  // Tracking section
  const trackingSection =
    order.tracking.courier || order.tracking.number
      ? `<div class="section">
          <div class="section-title">${ar ? "الشحن والتتبع" : "Shipping & Tracking"}</div>
          ${order.tracking.courier ? `<div class="row-pair"><span class="label">${ar ? "شركة الشحن" : "Courier"}</span><span>${order.tracking.courier}</span></div>` : ""}
          ${order.tracking.number ? `<div class="row-pair"><span class="label">${ar ? "رقم التتبع" : "Tracking #"}</span><span dir="ltr">${order.tracking.number}</span></div>` : ""}
        </div>`
      : "";

  const html = `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head>
  <meta charset="UTF-8" />
  <title>${ar ? "إيصال الطلب" : "Order Receipt"} · ${order.id}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: ${ar ? '"IBM Plex Sans Arabic", "Noto Sans Arabic",' : '"Inter", "Helvetica Neue",'} Arial, sans-serif;
      font-size: 13px;
      color: #16211e;
      background: #fff;
      padding: 32px 40px;
      max-width: 760px;
      margin: 0 auto;
      direction: ${dir};
    }
    /* ── header ── */
    .header { display: flex; align-items: flex-start; justify-content: space-between; padding-bottom: 20px; border-bottom: 2px solid #0E3A33; margin-bottom: 24px; }
    .brand { font-size: 26px; font-weight: 700; color: #0E3A33; letter-spacing: -0.5px; }
    .brand-sub { font-size: 11px; color: #6b7280; margin-top: 2px; }
    .receipt-label { font-size: 14px; font-weight: 600; color: #0E3A33; }
    .order-id { font-size: 22px; font-weight: 700; color: #0E3A33; direction: ltr; text-align: ${ar ? "right" : "left"}; }
    .order-meta { font-size: 11px; color: #6b7280; margin-top: 4px; }
    /* ── status pills ── */
    .pills { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; }
    .pill { display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 11px; font-weight: 600; }
    .pill-status { background: #f3f4f6; color: #374151; border: 1px solid #d1d5db; }
    .pill-paid { background: #d1fae5; color: #065f46; }
    .pill-unpaid { background: #fef3c7; color: #92400e; }
    /* ── sections ── */
    .section { margin-bottom: 20px; }
    .section-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #6b7280; margin-bottom: 8px; border-bottom: 1px solid #e5e7eb; padding-bottom: 4px; }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .row-pair { display: flex; justify-content: space-between; gap: 12px; padding: 2px 0; font-size: 13px; }
    .label { color: #6b7280; flex-shrink: 0; }
    /* ── items table ── */
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th { background: #f9fafb; padding: 7px 10px; font-size: 11px; font-weight: 600; color: #374151; text-align: start; border-bottom: 1px solid #e5e7eb; }
    td { padding: 7px 10px; border-bottom: 1px solid #f3f4f6; vertical-align: top; }
    tr:last-child td { border-bottom: none; }
    .grey { color: #6b7280; }
    .green { color: #065f46; }
    .red { color: #991b1b; }
    .bold { font-weight: 600; }
    .center { text-align: center; }
    .right { text-align: ${ar ? "left" : "right"}; }
    .totals-row td { padding-top: 5px; padding-bottom: 5px; }
    .grand-total td { padding-top: 10px; border-top: 2px solid #0E3A33 !important; font-size: 15px; font-weight: 700; color: #0E3A33; }
    .code { background: #f3f4f6; border-radius: 4px; padding: 1px 5px; font-family: monospace; font-size: 11px; }
    /* ── footer ── */
    .footer { margin-top: 32px; padding-top: 12px; border-top: 1px solid #e5e7eb; font-size: 11px; color: #9ca3af; display: flex; justify-content: space-between; }
    @media print {
      body { padding: 16px; }
      @page { margin: 1cm; size: A4; }
    }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">ديوان</div>
      <div class="brand-sub">DIWAN Roastery · Cairo</div>
    </div>
    <div style="text-align: ${ar ? "left" : "right"}">
      <div class="receipt-label">${ar ? "إيصال الطلب" : "Order Receipt"}</div>
      <div class="order-id">${order.id}</div>
      <div class="order-meta">${fmt(order.createdAt, lang)}</div>
    </div>
  </div>

  <div class="pills">
    <span class="pill pill-status">${statusLabel(order.status, lang)}</span>
    <span class="pill ${order.payment.paid ? "pill-paid" : "pill-unpaid"}">${order.payment.paid ? (ar ? "مدفوع" : "Paid") : (ar ? "غير مدفوع" : "Unpaid")}</span>
    <span class="pill pill-status">${payLabel(order.payment, lang)}</span>
    ${order.payment.invoiceId ? `<span class="pill pill-status" dir="ltr">Invoice #${order.payment.invoiceId}</span>` : ""}
    ${order.source === "draft" ? `<span class="pill pill-status">${ar ? "طلب يدوي" : "Manual order"}</span>` : ""}
  </div>

  <div class="two-col section">
    <div>
      <div class="section-title">${ar ? "بيانات العميل" : "Customer"}</div>
      <div class="row-pair"><span class="label">${ar ? "الاسم" : "Name"}</span><span>${order.customer.name}</span></div>
      <div class="row-pair"><span class="label">${ar ? "الهاتف" : "Phone"}</span><span dir="ltr">${order.customer.phone}</span></div>
      ${order.customer.email ? `<div class="row-pair"><span class="label">${ar ? "البريد" : "Email"}</span><span dir="ltr">${order.customer.email}</span></div>` : ""}
    </div>
    <div>
      <div class="section-title">${ar ? "عنوان التوصيل" : "Delivery Address"}</div>
      ${order.customer.city ? `<div class="row-pair"><span class="label">${ar ? "المدينة" : "City"}</span><span>${order.customer.city}</span></div>` : ""}
      ${order.customer.address ? `<div class="row-pair"><span class="label">${ar ? "العنوان" : "Address"}</span><span>${order.customer.address}</span></div>` : ""}
      ${order.customer.notes ? `<div class="row-pair"><span class="label">${ar ? "ملاحظات" : "Notes"}</span><span class="grey">${order.customer.notes}</span></div>` : ""}
    </div>
  </div>

  ${giftSection}

  <div class="section">
    <div class="section-title">${ar ? "المنتجات" : "Items"}</div>
    <table>
      <thead>
        <tr>
          <th>${ar ? "المنتج" : "Product"}</th>
          <th>${ar ? "النوع" : "Variant"}</th>
          <th class="center">${ar ? "الكمية" : "Qty"}</th>
          <th class="right">${ar ? "سعر الوحدة" : "Unit price"}</th>
          <th class="right">${ar ? "الإجمالي" : "Total"}</th>
        </tr>
      </thead>
      <tbody>
        ${itemRows}
      </tbody>
      <tfoot>
        <tr class="totals-row grey">
          <td colspan="4">${ar ? "المجموع الفرعي" : "Subtotal"}</td>
          <td class="right">${money(order.subtotal)}</td>
        </tr>
        ${discountRow}
        ${payDiscountRow}
        ${shippingRow}
        ${refundRow}
        <tr class="grand-total">
          <td colspan="4">${ar ? "الإجمالي" : "Total"}</td>
          <td class="right">${money(order.total)}</td>
        </tr>
      </tfoot>
    </table>
  </div>

  ${trackingSection}

  <div class="footer">
    <span>DIWAN Roastery — diwanroasters.com</span>
    <span>${ar ? "طُبع في" : "Printed"} ${fmt(Date.now(), lang)}</span>
  </div>
</body>
</html>`;

  const win = window.open("", "_blank", "width=820,height=700");
  if (!win) return;
  win.document.write(html);
  win.document.close();
  win.focus();
  // slight delay so fonts and layout settle before the print dialog
  setTimeout(() => { win.print(); }, 400);
}
