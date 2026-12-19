import type { Bi } from "@/lib/types";

export interface StoryValueItem {
  title: Bi;
  desc: Bi;
}

export interface SiteContent {
  storyPage: {
    heroTitle: Bi;
    heroSubtitle: Bi;
    heroImage: string;
    chapter1Title: Bi;
    chapter1P1: Bi;
    chapter1P2: Bi;
    chapter1Image: string;
    seedTitle: Bi;
    seedBody: Bi;
    seedImage: string;
    chapter2Title: Bi;
    chapter2P1: Bi;
    chapter2P2: Bi;
    chapter2Cta: Bi;
    chapter2Image: string;
    valuesTitle: Bi;
    values: StoryValueItem[];
    promiseTitle: Bi;
    promiseBody: Bi;
    promiseImage: string;
    closeTitle: Bi;
    closeCta: Bi;
    brandQuote: Bi;
  };
  categories: {
    title: Bi;
    subtitle: Bi;
    ctaLabel: Bi;
  };
  customBlendTeaser: {
    eyebrow: Bi;
    title: Bi;
    body: Bi;
    ctaLabel: Bi;
  };
  business: {
    eyebrow: Bi;
    title: Bi;
    body: Bi;
    whatsappLabel: Bi;
  };
}

const P = "/assets/diwan/photo";

export const DEFAULT_SITE_CONTENT: SiteContent = {
  storyPage: {
    heroTitle: { en: "The story begins with a cup", ar: "الحكاية تبدأ بفنجان" },
    heroSubtitle: {
      en: "DIWAN is a Cairo roastery built on one idea: coffee is a reason to sit together.",
      ar: "ديوان محمصة قهوة في القاهرة. نؤمن أن الفنجان أجمل حين يجتمع حوله الناس.",
    },
    heroImage: `${P}/majlis-sofa.webp`,
    chapter1Title: { en: "The story begins with the bean", ar: "الحكاية بتبدأ من حبة البن" },
    chapter1P1: {
      en: "At DIWAN, we believe that great coffee starts with selecting the bean itself. That's why we carefully choose our coffee crops and pay close attention to every roasting detail until we reach the taste we're after. We always strive to maintain consistent quality from cup to cup.",
      ar: "في ديوان، بنؤمن إن القهوة المميزة بتبدأ من اختيار البن نفسه. عشان كده بنختار محاصيل البن بعناية، وبنهتم بأدق تفاصيل التحميص لحد ما نوصل للطعم اللي بندور عليه. وبنسعى دايمًا للحفاظ على ثبات الجودة من فنجان للتاني.",
    },
    chapter1P2: {
      en: "We drew our name from the diwan — the place that used to bring people together for conversation, company and stories. At DIWAN, we believe coffee is not one taste or one method; every person has their own taste, and every gathering has its story.",
      ar: "استوحينا اسمنا من الديوان، المكان اللي كان بيجمع الناس على القعدة واللمة والحكايات. وفي ديوان بنؤمن إن القهوة مش طعم واحد ولا طريقة واحدة؛ لكل شخص ذوقه، ولكل قعدة حكايتها.",
    },
    chapter1Image: `${P}/friends-majlis.webp`,
    seedTitle: { en: "From a seed to your cup", ar: "من البذرة إلى الفنجان" },
    seedBody: {
      en: "A seed, the picking, the drying, the roast and the grind. Then one line splits into three ways to brew, and they all end around the same table.",
      ar: "تبدأ بالبذرة، ثم القطف والتجفيف والتحميص والطحن. بعدها يتفرع الخط إلى ثلاث طرق للتحضير، وكلها تنتهي حول الطاولة نفسها.",
    },
    seedImage: `${P}/lid-story.webp`,
    chapter2Title: { en: "Every coffee culture, as it is", ar: "نحترم كل قهوة كما هي" },
    chapter2P1: {
      en: "We do not look down on Turkish coffee because it has Robusta, and we do not worship specialty because it is single origin.",
      ar: "لا نقلل من شأن القهوة التركي لأن فيها روبوستا، ولا نبالغ في مدح المختصة لأنها من منشأ واحد.",
    },
    chapter2P2: {
      en: "So there are three families: Turkish, espresso and flavored. Each one is described honestly, with its roast and its ratio.",
      ar: "لهذا قسمنا قهوتنا إلى ثلاثة أنواع: تركي وإسبريسو ومنكهة، ووصفنا كل توليفة بدرجة تحميصها ونسبتها.",
    },
    chapter2Cta: { en: "See the nine blends", ar: "تصفح التوليفات التسع" },
    chapter2Image: `${P}/pour-turkish.webp`,
    valuesTitle: { en: "What we hold to", ar: "قيمنا" },
    values: [
      {
        title: { en: "Attention to detail", ar: "العناية بالتفاصيل" },
        desc: {
          en: "From choosing the bean to closing the box, every step is measured.",
          ar: "من اختيار الحبة إلى إغلاق البوكس، كل خطوة محسوبة.",
        },
      },
      {
        title: { en: "Honesty in description", ar: "الصدق في الوصف" },
        desc: {
          en: "What we say about a blend is exactly what you will find in the cup.",
          ar: "ما نكتبه عن التوليفة هو ما ستجده في الفنجان.",
        },
      },
      {
        title: { en: "Warm hospitality", ar: "كرم الاستقبال" },
        desc: {
          en: "A host in how we treat you, a craftsman in the details.",
          ar: "نستقبلك كمضيف، ونصنع كحرفي.",
        },
      },
      {
        title: { en: "Simplicity", ar: "البساطة" },
        desc: {
          en: "We respect your time: a clear choice, with no complication.",
          ar: "نحترم وقتك: اختيار واضح بلا تعقيد.",
        },
      },
    ],
    promiseTitle: { en: "A taste you can rely on", ar: "طعم يعتمد عليه" },
    promiseBody: {
      en: "A taste made for the Egyptian palate, a clear choice, and the same experience in the product and in the service. If something is not right, we review it with you quickly, fix the cause and suggest a better option.",
      ar: "طعم مناسب للذوق المصري، واختيار واضح، وتجربة واحدة في المنتج والخدمة. وإذا حدث ما لا يرضيك، نراجعه معك بسرعة، ونصحح السبب، ونقترح البديل.",
    },
    promiseImage: `${P}/table-kanaka-v60.webp`,
    closeTitle: { en: "There is always room for a cup", ar: "هناك دائماً مساحة لفنجان" },
    closeCta: { en: "Choose your blend", ar: "اختر توليفتك" },
    brandQuote: {
      en: "At DIWAN, we believe that great coffee starts with selecting the bean itself. That's why we carefully choose our coffee crops and pay close attention to every roasting detail until we reach the taste we're after. We always strive to maintain consistent quality from cup to cup.",
      ar: "في ديوان، بنؤمن إن القهوة المميزة بتبدأ من اختيار البن نفسه. عشان كده بنختار محاصيل البن بعناية، وبنهتم بأدق تفاصيل التحميص لحد ما نوصل للطعم اللي بندور عليه. وبنسعى دايمًا للحفاظ على ثبات الجودة من فنجان للتاني.",
    },
  },
  categories: {
    title: { en: "Choose your cup", ar: "اختر فنجانك" },
    subtitle: {
      en: "Pick a family of coffee, then find your blend.",
      ar: "اختر نوع القهوة، ثم اختر توليفتك.",
    },
    ctaLabel: { en: "Browse all products", ar: "تصفّح كل المنتجات" },
  },
  customBlendTeaser: {
    eyebrow: { en: "SIGNATURE BLEND STUDIO", ar: "معمل توليفات ديوان" },
    title: { en: "Craft your own blend", ar: "صمّم توليفتك المفضلة بنفسك" },
    body: {
      en: "Choose Turkish or Espresso, blend from nine single-origin beans, pick each origin's roast and Turkish spices, and name the cup after yourself.",
      ar: "اختر قهوة تركي أو إسبريسو، وادمج من تسعة محاصيل بن بنسبك الخاصة ودرجة التحميص والتحويجة اللي على مزاجك، وسمِّ التوليفة باسمك.",
    },
    ctaLabel: { en: "Design your blend", ar: "ابدأ تصميم توليفتك" },
  },
  business: {
    eyebrow: { en: "FOR BUSINESS", ar: "للأعمال" },
    title: { en: "DIWAN for business", ar: "ديوان للأعمال" },
    body: {
      en: "Serve DIWAN in your café, office, hotel or event. Tell us what you serve and how much you need, and we reply with an offer that fits.",
      ar: "تقدّم قهوة ديوان في مقهاك أو مكتبك أو فندقك أو فعاليتك. اكتب لنا ما تقدّمه وكم تحتاج، وسنرد عليك بعرض مناسب.",
    },
    whatsappLabel: { en: "Or message us on WhatsApp", ar: "أو راسلنا على واتساب" },
  },
};

function mergeBi(fallback: Bi, raw?: Partial<Bi> | null): Bi {
  return {
    en: typeof raw?.en === "string" && raw.en.trim() ? raw.en : fallback.en,
    ar: typeof raw?.ar === "string" && raw.ar.trim() ? raw.ar : fallback.ar,
  };
}

function mergeStr(fallback: string, raw?: unknown): string {
  return typeof raw === "string" && raw.trim() ? raw.trim() : fallback;
}

/** Merge saved DB content with defaults so missing or newly added fields always have valid copy. */
export function normalizeSiteContent(raw?: Partial<SiteContent> | null): SiteContent {
  if (!raw || typeof raw !== "object") return DEFAULT_SITE_CONTENT;
  const sp = raw.storyPage ?? ({} as Partial<SiteContent["storyPage"]>);
  const dsp = DEFAULT_SITE_CONTENT.storyPage;
  const cat = raw.categories ?? ({} as Partial<SiteContent["categories"]>);
  const dcat = DEFAULT_SITE_CONTENT.categories;
  const cb = raw.customBlendTeaser ?? ({} as Partial<SiteContent["customBlendTeaser"]>);
  const dcb = DEFAULT_SITE_CONTENT.customBlendTeaser;
  const biz = raw.business ?? ({} as Partial<SiteContent["business"]>);
  const dbiz = DEFAULT_SITE_CONTENT.business;

  const values: StoryValueItem[] =
    Array.isArray(sp.values) && sp.values.length > 0
      ? sp.values
          .filter((v) => v && typeof v === "object")
          .map((v) => ({
            title: {
              en: typeof v.title?.en === "string" ? v.title.en : "",
              ar: typeof v.title?.ar === "string" ? v.title.ar : "",
            },
            desc: {
              en: typeof v.desc?.en === "string" ? v.desc.en : "",
              ar: typeof v.desc?.ar === "string" ? v.desc.ar : "",
            },
          }))
      : dsp.values;

  return {
    storyPage: {
      heroTitle: mergeBi(dsp.heroTitle, sp.heroTitle),
      heroSubtitle: mergeBi(dsp.heroSubtitle, sp.heroSubtitle),
      heroImage: mergeStr(dsp.heroImage, sp.heroImage),
      chapter1Title: mergeBi(dsp.chapter1Title, sp.chapter1Title),
      chapter1P1: mergeBi(dsp.chapter1P1, sp.chapter1P1),
      chapter1P2: mergeBi(dsp.chapter1P2, sp.chapter1P2),
      chapter1Image: mergeStr(dsp.chapter1Image, sp.chapter1Image),
      seedTitle: mergeBi(dsp.seedTitle, sp.seedTitle),
      seedBody: mergeBi(dsp.seedBody, sp.seedBody),
      seedImage: mergeStr(dsp.seedImage, sp.seedImage),
      chapter2Title: mergeBi(dsp.chapter2Title, sp.chapter2Title),
      chapter2P1: mergeBi(dsp.chapter2P1, sp.chapter2P1),
      chapter2P2: mergeBi(dsp.chapter2P2, sp.chapter2P2),
      chapter2Cta: mergeBi(dsp.chapter2Cta, sp.chapter2Cta),
      chapter2Image: mergeStr(dsp.chapter2Image, sp.chapter2Image),
      valuesTitle: mergeBi(dsp.valuesTitle, sp.valuesTitle),
      values,
      promiseTitle: mergeBi(dsp.promiseTitle, sp.promiseTitle),
      promiseBody: mergeBi(dsp.promiseBody, sp.promiseBody),
      promiseImage: mergeStr(dsp.promiseImage, sp.promiseImage),
      closeTitle: mergeBi(dsp.closeTitle, sp.closeTitle),
      closeCta: mergeBi(dsp.closeCta, sp.closeCta),
      brandQuote: mergeBi(dsp.brandQuote, sp.brandQuote),
    },
    categories: {
      title: mergeBi(dcat.title, cat.title),
      subtitle: mergeBi(dcat.subtitle, cat.subtitle),
      ctaLabel: mergeBi(dcat.ctaLabel, cat.ctaLabel),
    },
    customBlendTeaser: {
      eyebrow: mergeBi(dcb.eyebrow, cb.eyebrow),
      title: mergeBi(dcb.title, cb.title),
      body: mergeBi(dcb.body, cb.body),
      ctaLabel: mergeBi(dcb.ctaLabel, cb.ctaLabel),
    },
    business: {
      eyebrow: mergeBi(dbiz.eyebrow, biz.eyebrow),
      title: mergeBi(dbiz.title, biz.title),
      body: mergeBi(dbiz.body, biz.body),
      whatsappLabel: mergeBi(dbiz.whatsappLabel, biz.whatsappLabel),
    },
  };
}
