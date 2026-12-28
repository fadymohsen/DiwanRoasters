import type { Metadata } from "next";
import { SITE, type Locale } from "@/lib/site";

type Bi = { en: string; ar: string };
interface Entry { title: Bi; description: Bi }

const HOME: Entry = {
  title: { en: "DIWAN ديوان | Coffee for every culture", ar: "ديوان | قهوة لكل ثقافة" },
  description: {
    en: "DIWAN Roastery, Cairo — artisan Turkish coffee, espresso and flavored blends, all 200 g. Shop online with delivery across Egypt.",
    ar: "محمصة ديوان في القاهرة — قهوة تركي وإسبريسو ومنكهة، عبوات 200 جم. اطلب أونلاين وسنوصّل أينما كنت في مصر.",
  },
};

export const PAGES: Record<string, Entry> = {
  "": HOME,
  "/shop": {
    title: { en: "Our products", ar: "منتجاتنا" },
    description: {
      en: "Shop DIWAN coffee blends online: Turkish, espresso and flavored roasts. All 200 g packs, with delivery across Egypt.",
      ar: "تسوّق توليفات قهوة ديوان: قهوة تركي وإسبريسو وقهوة منكهة. عبوات 200 جم مع توصيل لأنحاء مصر.",
    },
  },
  "/custom-blend": {
    title: { en: "Craft Your Custom Blend", ar: "صمّم توليفتك الخاصة" },
    description: {
      en: "Design your own Turkish or espresso coffee blend from 9 Arabica and Robusta origins, custom ratios, roast levels and spices.",
      ar: "صمّم توليفة قهوتك التركي أو الإسبريسو بنفسك من 9 محاصيل أرابيكا وروبوستا مع تحديد النسب والتحميص والتحويجة.",
    },
  },
  "/our-story": {
    title: { en: "Our story", ar: "حكايتنا" },
    description: {
      en: "The story behind DIWAN Roastery: a Cairo coffee brand built around the diwan tradition of gathering, ritual and honest hospitality.",
      ar: "حكاية محمصة ديوان في القاهرة: علامة قهوة مصرية قامت على فكرة الديوان — الاجتماع والطقس وكرم الاستقبال.",
    },
  },
  "/contact": {
    title: { en: "Contact", ar: "تواصل معنا" },
    description: {
      en: "Get in touch with DIWAN Roastery in Cairo. Ask for a blend recommendation, help with your order, or inquire about wholesale.",
      ar: "تواصل مع ديوان في القاهرة: نساعدك في اختيار توليفتك، أو بأي استفسار عن طلبك أو التوريد.",
    },
  },
  "/cart": { title: { en: "Your bag", ar: "سلتك" }, description: { en: "Review the blends in your bag.", ar: "راجع التوليفات في سلتك." } },
  "/checkout": { title: { en: "Checkout", ar: "إتمام الطلب" }, description: { en: "Place your order.", ar: "أكمل طلبك." } },
  "/make-your-blend": {
    title: { en: "Make Your Blend", ar: "اصنع توليفتك" },
    description: {
      en: "Design your own DIWAN coffee blend step by step: espresso or Turkish, choose your bean, roast and weight. Order at shop prices with delivery across Egypt.",
      ar: "صمّم توليفة القهوة الخاصة بك من ديوان خطوة بخطوة: إسبريسو أو قهوة تركي، اختار الحبوب والتحميص والكمية. اطلب بأسعار المتجر مع توصيل لأنحاء مصر.",
    },
  },
  "/links": {
    title: { en: "Official links", ar: "روابط ديوان الرسمية" },
    description: {
      en: "Visit Diwan Roastery, chat on WhatsApp or follow us on Instagram, Facebook and TikTok.",
      ar: "زور موقع ديوان، كلمنا على واتساب أو تابعنا على إنستجرام وفيسبوك وتيك توك.",
    },
  },
  "/blog": {
    title: { en: "Blog", ar: "المدوّنة" },
    description: {
      en: "Articles about coffee, brewing rituals and everyday habits from DIWAN Roastery.",
      ar: "مقالات عن القهوة وطقوس التحضير والعادات اليومية من محمصة ديوان.",
    },
  },
  "/gift-box": {
    title: { en: "Gift Box", ar: "بوكس الهدايا" },
    description: {
      en: "DIWAN Roastery gift boxes: coffee blends in a branded set with a wax-sealed card, delivered across Egypt. Coming soon.",
      ar: "بوكسات هدايا ديوان: توليفات قهوة في علبة هدية مع ختم شمعي وكارت التوليفة، توصيل لأنحاء مصر. قريباً.",
    },
  },
  "/privacy": {
    title: { en: "Privacy Policy", ar: "سياسة الخصوصية" },
    description: {
      en: "How DIWAN Roastery collects, uses and protects your personal information when you shop online.",
      ar: "كيف تجمع ديوان معلوماتك الشخصية وتستخدمها وتحميها عند تسوّقك أونلاين.",
    },
  },
  "/refund-policy": {
    title: { en: "Refund & Return Policy", ar: "سياسة الاسترداد والإرجاع" },
    description: {
      en: "DIWAN Roastery's policy on returns, refunds and damaged items — what is covered and how to request it.",
      ar: "سياسة ديوان للإرجاع والاسترداد والمنتجات التالفة — ما الذي يشمله الضمان وكيف تطلبه.",
    },
  },
  "/cancellation-policy": {
    title: { en: "Cancellation Policy", ar: "سياسة الإلغاء" },
    description: {
      en: "How and when you can cancel a DIWAN Roastery order, and what happens if the order is already packed or shipped.",
      ar: "كيف ومتى يمكنك إلغاء طلبك في ديوان، وماذا يحدث إذا كان الطلب قد جُهّز أو شُحن بالفعل.",
    },
  },
  "/shipping-policy": {
    title: { en: "Shipping & Delivery Policy", ar: "سياسة الشحن والتوصيل" },
    description: {
      en: "Delivery areas, estimated timeframes and shipping fees for DIWAN Roastery orders across Egypt.",
      ar: "مناطق التوصيل والمواعيد المتوقعة ورسوم الشحن لطلبات ديوان في أنحاء مصر.",
    },
  },
};

const PRIVATE = new Set(["/cart", "/checkout"]);

const BRAND_OG = "/assets/diwan/Diwan_OpenGraph_Green_1200x630.png";

/** Title, description, canonical and per-language alternates for one page.
 *  A product page passes its own entry and optionally its product image URL. */
export function pageMeta(lang: Locale, path: string, productEntry?: Entry | null, imageOverride?: string): Metadata {
  const e = path.startsWith("/shop/") ? productEntry : PAGES[path];
  if (!e) return {};
  const home = path === "";
  const product = path.startsWith("/shop/");
  const ogImage = imageOverride ?? BRAND_OG;
  return {
    title: home ? { absolute: e.title[lang] } : product ? { absolute: `${e.title[lang]} | DIWAN ديوان` } : e.title[lang],
    description: e.description[lang],
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { en: `/en${path}`, ar: `/ar${path}`, "x-default": `/en${path}` },
    },
    openGraph: { title: e.title[lang], description: e.description[lang], locale: lang === "ar" ? "ar_EG" : "en_US", url: `/${lang}${path}`, images: [ogImage] },
    robots: PRIVATE.has(path) ? { index: false, follow: false } : undefined,
  };
}

export const siteBase = new URL(SITE.baseUrl);
