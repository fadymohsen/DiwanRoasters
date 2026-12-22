import type { Bi } from "@/lib/types";

export type BlendCoffeeType = "turkish" | "espresso";
export type BlendFamily = "robusta" | "arabica";
export type BlendRoast = "light" | "medium" | "dark";
export type GrindChoice = "beans" | "ground";

export const CUSTOM_BLEND_ID = "custom";
export const CUSTOM_BLEND_IMAGE = "/assets/diwan/photo/filming-beans.webp";
export const MIN_BLEND_WEIGHT = 50;
export const MAX_BLEND_WEIGHT = 10000;
export const DEFAULT_BLEND_WEIGHT = 200;
export const QUICK_BLEND_WEIGHTS = [200, 250, 500, 1000] as const;

export const COFFEE_TYPE_LABELS: Record<BlendCoffeeType, Bi> = {
  turkish: { ar: "قهوة تركي", en: "Turkish Coffee" },
  espresso: { ar: "إسبريسو", en: "Espresso" },
};

export const FAMILY_LABELS: Record<BlendFamily, Bi> = {
  arabica: { ar: "أرابيكا", en: "Arabica" },
  robusta: { ar: "روبوستا", en: "Robusta" },
};

export const BLEND_ROAST_LABELS: Record<BlendRoast, Bi> = {
  light: { ar: "فاتح", en: "Light" },
  medium: { ar: "وسط", en: "Medium" },
  dark: { ar: "غامق", en: "Dark" },
};

export const GRIND_LABELS: Record<GrindChoice, Bi> = {
  beans: { ar: "حبوب", en: "Whole Beans" },
  ground: { ar: "مطحون", en: "Ground" },
};

const round2 = (n: number) => Math.round(n * 100) / 100;

export function fmtDec(n: number): string {
  const r = round2(n);
  return Number.isInteger(r) ? String(r) : r.toFixed(2).replace(/0$/, "");
}

/** Format weights cleanly: >= 1000g renders as `1 كجم` / `1 kg` (or `1.5 كجم` / `1.5 kg`), < 1000g as `200 جم` / `200 g`. */
export function formatWeight(grams: number, lang: "en" | "ar"): string {
  const g = Math.max(0, Math.round(grams));
  if (g >= 1000) {
    const kg = fmtDec(g / 1000);
    return lang === "ar" ? `${kg} كجم` : `${kg} kg`;
  }
  return lang === "ar" ? `${g} جم` : `${g} g`;
}

/** Espresso and Specialty coffee products let the customer pick Whole Beans vs Ground. */
export function needsGrindChoice(categoryId: string): boolean {
  const c = categoryId.trim().toLowerCase();
  return c === "espresso" || c.includes("special");
}

export function splitGrindKey(variantKey: string): { baseKey: string; grind: GrindChoice | null } {
  if (variantKey.endsWith("@beans")) return { baseKey: variantKey.slice(0, -6), grind: "beans" };
  if (variantKey.endsWith("@ground")) return { baseKey: variantKey.slice(0, -7), grind: "ground" };
  return { baseKey: variantKey, grind: null };
}

export function withGrindKey(variantKey: string, grind: GrindChoice | null): string {
  const { baseKey } = splitGrindKey(variantKey);
  return grind ? `${baseKey}@${grind}` : baseKey;
}

export interface BlendBean {
  id: string;
  family: BlendFamily;
  name: Bi;
  /** Price in EGP per gram for each available roast; undefined/null means roast is not offered for this bean. */
  prices: Partial<Record<BlendRoast, number>>;
  /** Taste, notes, and body description. */
  notes: Bi;
  /** Recommended role in a blend. */
  role: Bi;
  /** Warm visual swatch used in the live blend vessel & composition bar. */
  swatch: string;
  active?: boolean;
}

export function allowedRoasts(bean: BlendBean): BlendRoast[] {
  return (["light", "medium", "dark"] as const).filter((r) => typeof bean.prices[r] === "number" && (bean.prices[r] ?? 0) > 0);
}

export interface BlendSpice {
  id: string;
  name: Bi;
  /** Fixed pre-measured dose in grams per 1,000 g (1 kg) of coffee beans. */
  gramsPerKg: number;
  /** Selling price per gram of spice in EGP. */
  pricePerGram: number;
  hint: Bi;
  active?: boolean;
}

export interface CustomBlendBeanPick {
  id: string;
  /** Integer 1..100; sum across selected beans must equal 100. */
  pct: number;
  r: BlendRoast;
}

export interface BlendPreset {
  id: string;
  label: Bi;
  sub: Bi;
  type: BlendCoffeeType;
  grind?: GrindChoice;
  beans: CustomBlendBeanPick[];
  spices: string[];
  active?: boolean;
}

export interface CustomBlendConfig {
  enabled: boolean;
  enableTurkish: boolean;
  enableEspresso: boolean;
  minWeight: number;
  maxWeight: number;
  defaultWeight: number;
  quickWeights: number[];
  beans: BlendBean[];
  spices: BlendSpice[];
  presets: BlendPreset[];
}

/** Official DIWAN custom blend origins & selling prices (EGP per gram). */
export const BLEND_BEANS: BlendBean[] = [
  // ── Robusta (Light & Medium only, equal price per roast) ──
  {
    id: "ugandan",
    family: "robusta",
    name: { ar: "أوغندي", en: "Ugandan" },
    prices: { light: 0.9, medium: 0.9 },
    notes: { ar: "قوي، كاكاو وتوابل؛ قوام ثقيل", en: "Bold, cocoa & spice; heavy body" },
    role: { ar: "تركي وإسبريسو؛ قوة وقوام", en: "Turkish & espresso; strength and body" },
    swatch: "#5A3825",
    active: true,
  },
  {
    id: "indonesian",
    family: "robusta",
    name: { ar: "إندونيسي", en: "Indonesian" },
    prices: { light: 0.75, medium: 0.75 },
    notes: { ar: "ترابي، توابل؛ قوام ممتلئ", en: "Earthy, spicy; full body" },
    role: { ar: "تركي وإسبريسو؛ قاعدة قوية", en: "Turkish & espresso; strong base" },
    swatch: "#6B442A",
    active: true,
  },
  {
    id: "vietnamese",
    family: "robusta",
    name: { ar: "فيتنامي", en: "Vietnamese" },
    prices: { light: 0.75, medium: 0.75 },
    notes: { ar: "كاكاو، مرارة واضحة؛ قوام ثقيل", en: "Cocoa, distinct bitterness; heavy body" },
    role: { ar: "تركي وإسبريسو؛ كثافة وكريما", en: "Turkish & espresso; density and crema" },
    swatch: "#4D3122",
    active: true,
  },
  {
    id: "indian-robusta",
    family: "robusta",
    name: { ar: "هندي روبوستا", en: "Indian Robusta" },
    prices: { light: 0.9, medium: 0.9 },
    notes: { ar: "كاكاو وتوابل؛ قوام ممتلئ", en: "Cocoa & spice; full body" },
    role: { ar: "تركي وإسبريسو؛ دعم الكريما", en: "Turkish & espresso; crema support" },
    swatch: "#754C30",
    active: true,
  },
  // ── Arabica (Medium & Dark only) ──
  {
    id: "brazilian-rio",
    family: "arabica",
    name: { ar: "برازيلي ريو", en: "Brazilian Rio" },
    prices: { medium: 1.1, dark: 1.25 },
    notes: { ar: "طابع ريو حاد ومميز؛ قوام متوسط إلى ممتلئ", en: "Distinct, bold Rio character; medium to full body" },
    role: { ar: "تركي تقليدي؛ إسبريسو بحذر", en: "Traditional Turkish; espresso with care" },
    swatch: "#8C5835",
    active: true,
  },
  {
    id: "brazilian-santos",
    family: "arabica",
    name: { ar: "برازيلي سانتوس", en: "Brazilian Santos" },
    prices: { medium: 1.55, dark: 1.65 },
    notes: { ar: "شوكولاتة ومكسرات؛ قوام متوازن", en: "Chocolate & nuts; balanced body" },
    role: { ar: "تركي وإسبريسو؛ نعومة وتوازن", en: "Turkish & espresso; smoothness and balance" },
    swatch: "#9E663E",
    active: true,
  },
  {
    id: "indian-plantation",
    family: "arabica",
    name: { ar: "هندي بلانتيشن", en: "Indian Plantation" },
    prices: { medium: 1.65, dark: 1.7 },
    notes: { ar: "توابل خفيفة؛ قوام متوسط إلى ممتلئ", en: "Gentle spice; medium to full body" },
    role: { ar: "تركي وإسبريسو؛ عطر وتوازن", en: "Turkish & espresso; aroma and balance" },
    swatch: "#AE7448",
    active: true,
  },
  {
    id: "colombian-supremo",
    family: "arabica",
    name: { ar: "كولومبي سوبريمو", en: "Colombian Supremo" },
    prices: { medium: 1.85, dark: 1.9 },
    notes: { ar: "كراميل وفاكهة؛ قوام متوسط", en: "Caramel & fruit; medium body" },
    role: { ar: "تركي وإسبريسو؛ حلاوة وخصوصة", en: "Turkish & espresso; sweetness and character" },
    swatch: "#A8432C",
    active: true,
  },
  {
    id: "nicaraguan",
    family: "arabica",
    name: { ar: "نيكاراجوا", en: "Nicaraguan" },
    prices: { medium: 1.8, dark: 1.95 },
    notes: { ar: "شوكولاتة وكراميل؛ قوام متوسط", en: "Chocolate & caramel; medium body" },
    role: { ar: "تركي وإسبريسو؛ حلاوة وتوازن", en: "Turkish & espresso; sweetness and balance" },
    swatch: "#C1844E",
    active: true,
  },
];

/** Official DIWAN Turkish coffee spices (التحويجات — للقهوة التركي المحوج فقط). */
export const BLEND_SPICES: BlendSpice[] = [
  {
    id: "cardamom",
    name: { ar: "حبهان", en: "Cardamom" },
    gramsPerKg: 30,
    pricePerGram: 5.0,
    hint: { ar: "عطر شرقي دافئ وكلاسيكي", en: "Classic warm aromatic cardamom" },
    active: true,
  },
  {
    id: "cloves",
    name: { ar: "قرنفل", en: "Cloves" },
    gramsPerKg: 5,
    pricePerGram: 2.15,
    hint: { ar: "لمسة توابل عميقة ودافئة", en: "Deep, warming spice note" },
    active: true,
  },
  {
    id: "ginseng",
    name: { ar: "جينسنج كوري", en: "Korean Ginseng" },
    gramsPerKg: 5,
    pricePerGram: 7.5,
    hint: { ar: "طابع عشبي مميز ومتوازن", en: "Distinct herbal depth" },
    active: true,
  },
  {
    id: "rosebuds",
    name: { ar: "زر ورد", en: "Rosebuds" },
    gramsPerKg: 5,
    pricePerGram: 1.0,
    hint: { ar: "نفحة وردية ناعمة في الفنجان", en: "Delicate floral aroma" },
    active: true,
  },
  {
    id: "maca",
    name: { ar: "ماكا", en: "Maca" },
    gramsPerKg: 5,
    pricePerGram: 7.5,
    hint: { ar: "نكهة محمصة لطيفة تميل للكراميل", en: "Subtle malted, caramel undertone" },
    active: true,
  },
  {
    id: "mastic",
    name: { ar: "مستكة", en: "Mastic" },
    gramsPerKg: 4,
    pricePerGram: 20.0,
    hint: { ar: "نكهة راتنجية رفيعة وعطرية مميزة", en: "Refined resinous aromatic note" },
    active: true,
  },
];

export const DEFAULT_BLEND_PRESETS: BlendPreset[] = [
  {
    id: "balanced-diwan",
    label: { ar: "توليفة ديوان المتوازنة", en: "Balanced Turkish Cup" },
    sub: { ar: "60% سانتوس · 40% إندونيسي · حبهان", en: "60% Santos · 40% Indonesian · Cardamom" },
    type: "turkish",
    beans: [
      { id: "brazilian-santos", pct: 60, r: "medium" },
      { id: "indonesian", pct: 40, r: "medium" },
    ],
    spices: ["cardamom"],
    active: true,
  },
  {
    id: "velvet-espresso",
    label: { ar: "إسبريسو غني بالكريما", en: "Rich Crema Espresso" },
    sub: { ar: "60% كولومبي · 25% سانتوس · 15% فيتنامي", en: "60% Colombian · 25% Santos · 15% Vietnamese" },
    type: "espresso",
    grind: "beans",
    beans: [
      { id: "colombian-supremo", pct: 60, r: "medium" },
      { id: "brazilian-santos", pct: 25, r: "dark" },
      { id: "vietnamese", pct: 15, r: "medium" },
    ],
    spices: [],
    active: true,
  },
  {
    id: "sweet-arabica",
    label: { ar: "أرابيكا صافية ناعمة", en: "Smooth 100% Arabica" },
    sub: { ar: "55% نيكاراجوا · 45% سانتوس", en: "55% Nicaraguan · 45% Santos" },
    type: "turkish",
    beans: [
      { id: "nicaraguan", pct: 55, r: "medium" },
      { id: "brazilian-santos", pct: 45, r: "medium" },
    ],
    spices: [],
    active: true,
  },
  {
    id: "bold-majlis",
    label: { ar: "تركي تقليدي ثقيل", en: "Bold Traditional Turkish" },
    sub: { ar: "50% ريو · 50% أوغندي · حبهان وزر ورد", en: "50% Rio · 50% Ugandan · Cardamom & Rose" },
    type: "turkish",
    beans: [
      { id: "brazilian-rio", pct: 50, r: "medium" },
      { id: "ugandan", pct: 50, r: "medium" },
    ],
    spices: ["cardamom", "rosebuds"],
    active: true,
  },
];

export const DEFAULT_CUSTOM_BLEND_CONFIG: CustomBlendConfig = {
  enabled: true,
  enableTurkish: true,
  enableEspresso: true,
  minWeight: MIN_BLEND_WEIGHT,
  maxWeight: MAX_BLEND_WEIGHT,
  defaultWeight: DEFAULT_BLEND_WEIGHT,
  quickWeights: [...QUICK_BLEND_WEIGHTS],
  beans: BLEND_BEANS,
  spices: BLEND_SPICES,
  presets: DEFAULT_BLEND_PRESETS,
};

/** Sanitize and merge a saved DB config with defaults so missing fields never break the studio. */
export function normalizeCustomBlendConfig(raw?: Partial<CustomBlendConfig> | null): CustomBlendConfig {
  if (!raw || typeof raw !== "object") return DEFAULT_CUSTOM_BLEND_CONFIG;
  const minW = Math.max(10, Math.round(Number(raw.minWeight) || MIN_BLEND_WEIGHT));
  const maxW = Math.max(minW, Math.round(Number(raw.maxWeight) || MAX_BLEND_WEIGHT));
  const defW = Math.min(maxW, Math.max(minW, Math.round(Number(raw.defaultWeight) || DEFAULT_BLEND_WEIGHT)));
  const qw = Array.isArray(raw.quickWeights)
    ? [...new Set(raw.quickWeights.map((x) => Math.round(Number(x))).filter((x) => x >= minW && x <= maxW))].sort((a, b) => a - b)
    : [...QUICK_BLEND_WEIGHTS];

  return {
    enabled: raw.enabled ?? true,
    enableTurkish: raw.enableTurkish ?? true,
    enableEspresso: raw.enableEspresso ?? true,
    minWeight: minW,
    maxWeight: maxW,
    defaultWeight: defW,
    quickWeights: qw.length > 0 ? qw : [defW],
    beans: Array.isArray(raw.beans) ? raw.beans.map((b) => ({ ...b, active: b.active ?? true })) : BLEND_BEANS,
    spices: Array.isArray(raw.spices) ? raw.spices.map((s) => ({ ...s, active: s.active ?? true })) : BLEND_SPICES,
    presets: Array.isArray(raw.presets) ? raw.presets.map((p) => ({ ...p, active: p.active ?? true })) : DEFAULT_BLEND_PRESETS,
  };
}

export interface CustomBlendRecipe {
  /** Coffee type: turkish or espresso */
  t: BlendCoffeeType;
  /** Net coffee weight in grams before spices */
  w: number;
  /** Grind preference (only for espresso: "beans" | "ground") */
  g?: GrindChoice;
  /** Selected beans with percentage and independent roast level */
  b: CustomBlendBeanPick[];
  /** Selected spice IDs (only for turkish; empty/omitted = plain سادة) */
  s?: string[];
  /** Optional customer signature name for their blend */
  n?: string;
}

export interface EvaluatedBeanLine {
  bean: BlendBean;
  pct: number;
  grams: number;
  roast: BlendRoast;
  pricePerGram: number;
  subtotal: number;
}

export interface EvaluatedSpiceLine {
  spice: BlendSpice;
  grams: number;
  subtotal: number;
}

export interface EvaluatedCustomBlend {
  valid: boolean;
  coffeeType: BlendCoffeeType;
  weightGrams: number;
  grind: GrindChoice | null;
  customName: string;
  totalPct: number;
  arabicaPct: number;
  robustaPct: number;
  beans: EvaluatedBeanLine[];
  spices: EvaluatedSpiceLine[];
  beansTotal: number;
  spicesTotal: number;
  rawTotal: number;
  /** Rounded EGP unit price used in cart, database orders, and payment gateway. */
  unitPrice: number;
  title: Bi;
  summaryLabel: Bi;
}

/** Validate a recipe against the active store configuration and compute exact gram weights, sub-prices, and labels. */
export function evaluateCustomBlend(
  recipe: CustomBlendRecipe,
  config: CustomBlendConfig = DEFAULT_CUSTOM_BLEND_CONFIG,
  opts?: { allowInactive?: boolean },
): EvaluatedCustomBlend {
  const allowInactive = !!opts?.allowInactive;
  const coffeeType: BlendCoffeeType = recipe.t === "espresso" ? "espresso" : "turkish";
  const typeAllowed =
    allowInactive || (config.enabled && (coffeeType === "turkish" ? config.enableTurkish : config.enableEspresso));

  const parsedWeight = Math.round(Number(recipe.w) || 0);
  const validWeight = allowInactive
    ? parsedWeight >= 10 && parsedWeight <= 50000
    : parsedWeight >= config.minWeight && parsedWeight <= config.maxWeight;
  const weightGrams = Math.max(0, parsedWeight);
  const grind: GrindChoice | null = coffeeType === "espresso" ? (recipe.g === "beans" ? "beans" : "ground") : null;
  const customName = (recipe.n ?? "").trim().slice(0, 48);

  const beanPool = allowInactive
    ? [...config.beans, ...BLEND_BEANS.filter((d) => !config.beans.some((x) => x.id === d.id))]
    : config.beans.filter((b) => b.active !== false);

  const spicePool = allowInactive
    ? [...config.spices, ...BLEND_SPICES.filter((d) => !config.spices.some((x) => x.id === d.id))]
    : config.spices.filter((s) => s.active !== false);

  const seenBeans = new Set<string>();
  const beans: EvaluatedBeanLine[] = [];
  let validBeans = Array.isArray(recipe.b) && recipe.b.length >= 1 && recipe.b.length <= Math.max(1, beanPool.length);

  for (const pick of Array.isArray(recipe.b) ? recipe.b : []) {
    const bean = beanPool.find((x) => x.id === pick?.id);
    const pct = Math.round(Number(pick?.pct) || 0);
    if (!bean || seenBeans.has(bean.id)) {
      validBeans = false;
      continue;
    }
    seenBeans.add(bean.id);
    const allowed = allowedRoasts(bean);
    if (allowed.length === 0) {
      validBeans = false;
      continue;
    }
    const roast: BlendRoast = allowed.includes(pick.r) ? pick.r : allowed[0];
    if (pick.r !== roast) validBeans = false;
    if (pct < 1 || pct > 100) validBeans = false;
    const pricePerGram = bean.prices[roast] ?? 0;
    const grams = round2((weightGrams * Math.max(0, pct)) / 100);
    const subtotal = round2(grams * pricePerGram);
    beans.push({ bean, pct: Math.max(0, pct), grams, roast, pricePerGram, subtotal });
  }

  const totalPct = beans.reduce((s, x) => s + x.pct, 0);
  const arabicaPct = beans.filter((x) => x.bean.family === "arabica").reduce((s, x) => s + x.pct, 0);
  const robustaPct = beans.filter((x) => x.bean.family === "robusta").reduce((s, x) => s + x.pct, 0);

  const seenSpices = new Set<string>();
  const spices: EvaluatedSpiceLine[] = [];
  let validSpices = true;
  if (coffeeType === "turkish" && Array.isArray(recipe.s)) {
    for (const sid of recipe.s) {
      const spice = spicePool.find((x) => x.id === sid);
      if (!spice || seenSpices.has(sid)) {
        validSpices = false;
        continue;
      }
      seenSpices.add(sid);
      const grams = round2((spice.gramsPerKg * weightGrams) / 1000);
      const subtotal = round2(grams * spice.pricePerGram);
      spices.push({ spice, grams, subtotal });
    }
  } else if (coffeeType !== "turkish" && Array.isArray(recipe.s) && recipe.s.length > 0) {
    validSpices = false;
  }

  const beansTotal = round2(beans.reduce((s, x) => s + x.subtotal, 0));
  const spicesTotal = round2(spices.reduce((s, x) => s + x.subtotal, 0));
  const rawTotal = round2(beansTotal + spicesTotal);
  const unitPrice = rawTotal > 0 ? Math.max(1, Math.round(rawTotal)) : 0;
  const valid = typeAllowed && validWeight && validBeans && validSpices && beans.length >= 1 && totalPct === 100 && rawTotal > 0;

  const title: Bi = customName
    ? { ar: `توليفة خاصة: ${customName}`, en: `Custom Blend: ${customName}` }
    : { ar: "توليفة خاصة", en: "Custom Blend" };

  const beansAr = beans.map((x) => `${x.pct}% ${x.bean.name.ar} (${BLEND_ROAST_LABELS[x.roast].ar}، ${formatWeight(x.grams, "ar")})`).join(" + ");
  const beansEn = beans.map((x) => `${x.pct}% ${x.bean.name.en} (${BLEND_ROAST_LABELS[x.roast].en}, ${formatWeight(x.grams, "en")})`).join(" + ");

  const tailAr =
    coffeeType === "turkish"
      ? spices.length > 0
        ? `محوج (${spices.map((s) => `${s.spice.name.ar} ${fmtDec(s.grams)} جم`).join("، ")})`
        : "سادة"
      : GRIND_LABELS[grind ?? "ground"].ar;

  const tailEn =
    coffeeType === "turkish"
      ? spices.length > 0
        ? `Spiced (${spices.map((s) => `${s.spice.name.en} ${fmtDec(s.grams)} g`).join(", ")})`
        : "Plain"
      : GRIND_LABELS[grind ?? "ground"].en;

  const summaryLabel: Bi = {
    ar: `${COFFEE_TYPE_LABELS[coffeeType].ar} · ${formatWeight(weightGrams, "ar")} · ${tailAr} · ${beansAr}`,
    en: `${COFFEE_TYPE_LABELS[coffeeType].en} · ${formatWeight(weightGrams, "en")} · ${tailEn} · ${beansEn}`,
  };

  return {
    valid,
    coffeeType,
    weightGrams,
    grind,
    customName,
    totalPct,
    arabicaPct,
    robustaPct,
    beans,
    spices,
    beansTotal,
    spicesTotal,
    rawTotal,
    unitPrice,
    title,
    summaryLabel,
  };
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(b64: string): string {
  const pad = b64.length % 4 === 0 ? "" : "=".repeat(4 - (b64.length % 4));
  const bin = atob(b64.replace(/-/g, "+").replace(/_/g, "/") + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

/** Canonicalize and encode a custom blend recipe into a deterministic `custom:<token>` cart line key. */
export function encodeCustomBlendKey(recipe: CustomBlendRecipe): string {
  const clean: CustomBlendRecipe = {
    t: recipe.t === "espresso" ? "espresso" : "turkish",
    w: recipe.w,
    ...(recipe.t === "espresso" ? { g: recipe.g === "beans" ? "beans" : "ground" } : {}),
    b: [...recipe.b]
      .filter((x) => x.pct > 0)
      .sort((a, b) => a.id.localeCompare(b.id))
      .map((x) => ({ id: x.id, pct: Math.round(x.pct), r: x.r })),
    ...(recipe.t === "turkish" && recipe.s && recipe.s.length > 0 ? { s: [...new Set(recipe.s)].sort() } : {}),
    ...(recipe.n?.trim() ? { n: recipe.n.trim().slice(0, 48) } : {}),
  };
  return `${CUSTOM_BLEND_ID}:${toBase64Url(JSON.stringify(clean))}`;
}

export function isCustomBlendKey(key: string): boolean {
  return key.startsWith(`${CUSTOM_BLEND_ID}:`);
}

/** Decode and validate a `custom:<token>` line key against the given CustomBlendConfig. */
export function parseCustomBlendKey(
  key: string,
  config: CustomBlendConfig = DEFAULT_CUSTOM_BLEND_CONFIG,
  opts?: { allowInactive?: boolean },
): { recipe: CustomBlendRecipe; evaluated: EvaluatedCustomBlend } | null {
  if (!isCustomBlendKey(key)) return null;
  const token = key.slice(CUSTOM_BLEND_ID.length + 1);
  if (!token || token.length > 1600) return null;
  try {
    const raw = JSON.parse(fromBase64Url(token)) as CustomBlendRecipe;
    if (!raw || typeof raw !== "object") return null;
    const evaluated = evaluateCustomBlend(raw, config, opts);
    if (!evaluated.valid) return null;
    return { recipe: raw, evaluated };
  } catch {
    return null;
  }
}
