import type { Metadata } from "next";
import { SITE, type Locale } from "@/lib/site";

type Bi = { en: string; ar: string };
interface Entry { title: Bi; description: Bi }

const HOME: Entry = {
  title: { en: "DIWAN ديوان | Coffee for every culture", ar: "ديوان | قهوة لكل ثقافة" },
  description: { en: "Cairo coffee roastery. Turkish, espresso and flavored blends.", ar: "محمصة قهوة في القاهرة. توليفات تركي وإسبريسو ومنكهة." },
};

export const PAGES: Record<string, Entry> = {
  "": HOME,
  "/shop": {
    title: { en: "Our products", ar: "منتجاتنا" },
    description: { en: "DIWAN coffee blends, in Egyptian pounds.", ar: "توليفات قهوة ديوان، بالجنيه المصري." },
  },
  "/our-story": {
    title: { en: "Our story", ar: "حكايتنا" },
    description: { en: "A Cairo roastery built on one idea: coffee tastes better together.", ar: "محمصة في القاهرة قامت على فكرة واحدة: القهوة أجمل حين نجتمع حولها." },
  },
  "/contact": {
    title: { en: "Contact", ar: "تواصل معنا" },
    description: { en: "Ask for a blend recommendation or help with an order.", ar: "اسألنا عن توليفة تناسبك أو عن طلبك." },
  },
  "/cart": { title: { en: "Your bag", ar: "سلتك" }, description: { en: "Review the blends in your bag.", ar: "راجع التوليفات في سلتك." } },
  "/checkout": { title: { en: "Checkout", ar: "إتمام الطلب" }, description: { en: "Place your order.", ar: "أكمل طلبك." } },
  "/gift-box": { title: { en: "Gift Box", ar: "بوكس الهدايا" }, description: { en: "DIWAN gift boxes, coming soon.", ar: "بوكسات هدايا ديوان، قريباً." } },
  "/privacy": { title: { en: "Privacy Policy", ar: "سياسة الخصوصية" }, description: { en: "How DIWAN collects, uses and protects your personal information.", ar: "كيف تجمع ديوان معلوماتك الشخصية وتستخدمها وتحميها." } },
  "/refund-policy": { title: { en: "Refund & Return Policy", ar: "سياسة الاسترداد والإرجاع" }, description: { en: "DIWAN's policy on returns, refunds and damaged items.", ar: "سياسة ديوان للإرجاع والاسترداد والمنتجات التالفة." } },
  "/cancellation-policy": { title: { en: "Cancellation Policy", ar: "سياسة الإلغاء" }, description: { en: "How and when you can cancel a DIWAN order.", ar: "كيف ومتى يمكنك إلغاء طلبك في ديوان." } },
  "/shipping-policy": { title: { en: "Shipping & Delivery Policy", ar: "سياسة الشحن والتوصيل" }, description: { en: "Delivery areas, timeframes and fees for DIWAN orders.", ar: "مناطق التوصيل والمواعيد والرسوم لطلبات ديوان." } },
};

const PRIVATE = new Set(["/cart", "/checkout"]);

/** Title, description, canonical and per-language alternates for one page. A product page passes its own entry. */
export function pageMeta(lang: Locale, path: string, productEntry?: Entry | null): Metadata {
  const e = path.startsWith("/shop/") ? productEntry : PAGES[path];
  if (!e) return {};
  const home = path === "";
  const product = path.startsWith("/shop/");
  return {
    title: home ? { absolute: e.title[lang] } : product ? { absolute: `${e.title[lang]} | DIWAN ديوان` } : e.title[lang],
    description: e.description[lang],
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { en: `/en${path}`, ar: `/ar${path}`, "x-default": `/en${path}` },
    },
    openGraph: { title: e.title[lang], description: e.description[lang], locale: lang === "ar" ? "ar_EG" : "en_US", url: `/${lang}${path}`, images: ["/assets/diwan/Diwan_OpenGraph_Green_1200x630.png"] },
    robots: PRIVATE.has(path) ? { index: false, follow: false } : undefined,
  };
}

export const siteBase = new URL(SITE.baseUrl);
