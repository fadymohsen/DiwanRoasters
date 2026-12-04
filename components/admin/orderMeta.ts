import type { Order, OrderStatus, PayMethod } from "@/store/useCatalogStore";

export const PAY_METHODS: { id: PayMethod; en: string; ar: string }[] = [
  { id: "cod", en: "Cash on delivery", ar: "الدفع عند الاستلام" },
  { id: "fawaterak", en: "Online (Fawaterak)", ar: "دفع إلكتروني (فواتيرك)" },
  { id: "instapay", en: "Instapay", ar: "إنستاباي" },
  { id: "wallet", en: "Mobile wallet", ar: "محفظة إلكترونية" },
];

/** Human-readable payment method for an order, including the exact Fawaterak channel (Visa, Fawry, Wallet, etc.) when available. */
export function payMethodLabel(payment: Order["payment"], lang: "en" | "ar"): string {
  if (payment.method === "fawaterak") {
    const ch = payment.channel?.trim();
    if (ch) return lang === "ar" ? `فواتيرك · ${ch}` : `Fawaterak · ${ch}`;
    return lang === "ar" ? "دفع إلكتروني (فواتيرك)" : "Online (Fawaterak)";
  }
  const found = PAY_METHODS.find((m) => m.id === payment.method);
  return found ? found[lang] : payment.method;
}

export const STATUSES: { id: OrderStatus; en: string; ar: string; cls: string }[] = [
  { id: "new", en: "New", ar: "جديد", cls: "bg-[#ffeb78] text-[#5e4200]" },
  { id: "confirmed", en: "Confirmed", ar: "مؤكد", cls: "bg-[#d4e7ff] text-[#0b3a78]" },
  { id: "packed", en: "Packed", ar: "تم التجهيز", cls: "bg-[#d9f0f2] text-[#0b4a52]" },
  { id: "shipped", en: "Shipped", ar: "تم الشحن", cls: "bg-[#e5d8ff] text-[#42237a]" },
  { id: "delivered", en: "Delivered", ar: "تم التسليم", cls: "bg-[#cdfee1] text-[#0c5132]" },
  { id: "cancelled", en: "Cancelled", ar: "ملغي", cls: "bg-[#e3e3e3] text-[#4a4a4a]" },
];

/** The happy path, in order. */
export const FLOW: OrderStatus[] = ["new", "confirmed", "packed", "shipped", "delivered"];

export const nextStatus = (s: OrderStatus): OrderStatus | null => {
  const i = FLOW.indexOf(s);
  return i >= 0 && i < FLOW.length - 1 ? FLOW[i + 1] : null;
};

export const COURIERS = ["Bosta", "Aramex", "J&T Express", "Mylerz", "Own delivery"];
