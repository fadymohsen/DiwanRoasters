import type { Bi, Discount, ShippingRate } from "@/lib/types";

/** The few fields of a bag line that pricing needs. The storefront and the server both satisfy it. */
export interface PriceLine {
  qty: number;
  item: { categoryId: string };
  variant: { price: number };
}

export interface DiscountResult {
  ok: boolean;
  /** EGP taken off the subtotal */
  amount: number;
  freeShipping: boolean;
  discount?: Discount;
  error?: Bi;
}

/** Check a promo code against the bag. Every rule is re-read from the discount record. */
export function applyCode(code: string, lines: PriceLine[], subtotal: number, discounts: Discount[], now: number): DiscountResult {
  const c = code.trim().toLowerCase();
  const fail = (en: string, ar: string): DiscountResult => ({ ok: false, amount: 0, freeShipping: false, error: { en, ar } });
  if (!c) return fail("Enter a code.", "أدخل الكود.");
  const d = discounts.find((x) => x.code.toLowerCase() === c);
  if (!d || !d.active) return fail("This code is not valid.", "هذا الكود غير صحيح.");
  if (d.startsAt && now < d.startsAt) return fail("This code is not active yet.", "هذا الكود لم يبدأ بعد.");
  if (d.endsAt && now > d.endsAt) return fail("This code has expired.", "انتهت صلاحية هذا الكود.");
  if (d.usageLimit !== null && d.used >= d.usageLimit) return fail("This code has been used up.", "تم استخدام هذا الكود بالكامل.");

  const eligible = d.scope === "all" ? lines : lines.filter((l) => l.item.categoryId === d.scope);
  if (eligible.length === 0) return fail("This code does not apply to what is in your bag.", "هذا الكود لا ينطبق على منتجات سلتك.");
  const base = eligible.reduce((a, l) => a + l.qty * l.variant.price, 0);
  if (subtotal < d.minSubtotal) return fail(`Add ${d.minSubtotal - subtotal} EGP more to use this code.`, `أضف ${d.minSubtotal - subtotal} ج.م لاستخدام الكود.`);

  if (d.type === "shipping") return { ok: true, amount: 0, freeShipping: true, discount: d };
  const raw = d.type === "percent" ? Math.round((base * Math.min(100, d.value)) / 100) : d.value;
  return { ok: true, amount: Math.min(raw, base), freeShipping: false, discount: d };
}

/** Normalize Latin case and common Arabic letter variants (أ/إ/آ -> ا, ة -> ه, ى -> ي) for city matching. */
function normCity(s: string) {
  return s
    .trim()
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/\s+/g, " ");
}

export function findRate(rates: ShippingRate[], city: string) {
  const live = rates.filter((r) => r.active);
  const c = normCity(city);
  if (!c) return null;
  let best: ShippingRate | null = null;
  let bestLen = 0;
  for (const r of live) {
    for (const raw of r.cities) {
      if (raw === "*") continue;
      const x = normCity(raw);
      if (x && c.includes(x) && x.length > bestLen) {
        best = r;
        bestLen = x.length;
      }
    }
  }
  return best ?? live.find((r) => r.cities.includes("*")) ?? null;
}

export function shippingFor(rate: ShippingRate | null, subtotalAfterDiscount: number, freeShipping: boolean) {
  if (!rate) return null;
  const free = freeShipping || (rate.freeOver !== null && subtotalAfterDiscount >= rate.freeOver);
  return { rate, price: free ? 0 : rate.price, free };
}
