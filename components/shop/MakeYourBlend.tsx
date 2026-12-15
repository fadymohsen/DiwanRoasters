"use client";

import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Check, Info } from "lucide-react";
import HeaderNav from "@/components/layout/HeaderNav";
import CartDrawer from "@/components/layout/CartDrawer";
import Footer from "@/components/layout/Footer";
import Link from "@/components/ui/LocLink";
import { useCatalogStore, lineKey, isLive, inStock } from "@/store/useCatalogStore";
import { useShopStore } from "@/store/useShopStore";
import { useLangStore, useLocalized } from "@/lib/i18n";
import { variantKey, ROAST_EN, type Roast } from "@/data/products";
import { roastMatrix } from "@/lib/catalog";
import { money } from "@/lib/format";
import { useToastStore } from "@/store/useToastStore";
import type { CatalogItem, CatalogVariant } from "@/lib/types";

// ─── Types ──────────────────────────────────────────────────────────────────

type CoffeeType = "espresso" | "turkish";
type SpiceChoice = "plain" | "spiced";

// NOTE: Confirm these tahweeg options with the client before launch.
const TAHWEEG_OPTIONS = [
  { key: "cardamom",        ar: "هيل",          en: "Cardamom" },
  { key: "ginger-cardamom", ar: "هيل وزنجبيل", en: "Cardamom & Ginger" },
  { key: "full-mix",        ar: "خلطة كاملة",   en: "Full Spice Mix" },
] as const;

type TahweegKey = (typeof TAHWEEG_OPTIONS)[number]["key"];

interface BlendState {
  coffeeType: CoffeeType | null;
  spice: SpiceChoice | null;
  productId: string | null;
  roast: Roast | null;
  tahweeg: TahweegKey | null;
  weightGrams: number;
}

const INIT: BlendState = {
  coffeeType: null,
  spice: null,
  productId: null,
  roast: null,
  tahweeg: null,
  weightGrams: 200,
};

type Screen = "type" | "spice" | "bean" | "tahweeg" | "weight";

// ─── State helpers ───────────────────────────────────────────────────────────

function getScreen(s: BlendState): Screen {
  if (!s.coffeeType) return "type";
  if (s.coffeeType === "turkish" && !s.spice) return "spice";
  if (!s.productId || (s.coffeeType === "turkish" && !s.roast)) return "bean";
  if (s.coffeeType === "turkish" && s.spice === "spiced" && !s.tahweeg) return "tahweeg";
  return "weight";
}

function goBack(s: BlendState): BlendState {
  const screen = getScreen(s);
  if (screen === "spice") return { ...s, coffeeType: null };
  if (screen === "bean") return s.coffeeType === "turkish" ? { ...s, spice: null } : { ...s, coffeeType: null };
  if (screen === "tahweeg") return { ...s, productId: null, roast: null };
  if (screen === "weight") {
    return s.coffeeType === "turkish" && s.spice === "spiced"
      ? { ...s, tahweeg: null }
      : { ...s, productId: null, roast: null };
  }
  return INIT;
}

// ─── Shared motion props ─────────────────────────────────────────────────────

const SLIDE = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
  transition: { duration: 0.22, ease: "easeOut" },
} as const;

// ─── Screen: Coffee type ──────────────────────────────────────────────────────

function ScreenType({ onSelect }: { onSelect: (t: CoffeeType) => void }) {
  const l = useLocalized();

  return (
    <motion.div {...SLIDE}>
      <h2 className="mb-6 text-lg font-semibold text-ink">
        {l({ en: "What would you like to blend?", ar: "ما نوع القهوة اللي تبغاها؟" })}
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Espresso */}
        <button
          onClick={() => onSelect("espresso")}
          className="group flex flex-col overflow-hidden rounded-2xl border-2 border-n200 bg-n100 text-start transition hover:border-green active:scale-[0.99]"
        >
          <span className="h-2 w-full bg-green transition group-hover:bg-[#0b2f29]" />
          <span className="p-6">
            <span className="block font-editorial text-2xl font-semibold text-green">
              {l({ en: "Espresso", ar: "إسبريسو" })}
            </span>
            <span className="mt-1 block text-sm font-medium text-n400">Zad · Tayf · Layl</span>
            <span className="mt-3 block text-sm leading-relaxed text-n500">
              {l({
                en: "Rich and intense. Three blends with clear Arabica and Robusta ratios.",
                ar: "غني ومركّز. ثلاث توليفات بنسب أرابيكا وروبوستا واضحة.",
              })}
            </span>
          </span>
        </button>

        {/* Turkish Coffee */}
        <button
          onClick={() => onSelect("turkish")}
          className="group flex flex-col overflow-hidden rounded-2xl border-2 border-n200 bg-n100 text-start transition hover:border-green active:scale-[0.99]"
        >
          <span className="h-2 w-full bg-aqeeq transition group-hover:bg-[#8f3524]" />
          <span className="p-6">
            <span className="block font-editorial text-2xl font-semibold text-green">
              {l({ en: "Turkish Coffee", ar: "قهوة تركي" })}
            </span>
            <span className="mt-1 block text-sm font-medium text-n400">أُنس · مراد · مزاج</span>
            <span className="mt-3 block text-sm leading-relaxed text-n500">
              {l({
                en: "Familiar and slow-sipped. Three blends, plain or cardamom-spiced.",
                ar: "مألوفة وترشفها بهدوء. ثلاث توليفات، سادة أو محوج.",
              })}
            </span>
          </span>
        </button>
      </div>
    </motion.div>
  );
}

// ─── Screen: Spice choice (Turkish only) ─────────────────────────────────────

function ScreenSpice({ onSelect }: { onSelect: (s: SpiceChoice) => void }) {
  const l = useLocalized();

  return (
    <motion.div {...SLIDE}>
      <h2 className="mb-6 text-lg font-semibold text-ink">
        {l({ en: "Plain or spiced?", ar: "سادة ولا محوج؟" })}
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <button
          onClick={() => onSelect("plain")}
          className="flex flex-col rounded-2xl border-2 border-n200 bg-n100 p-6 text-start transition hover:border-green active:scale-[0.99]"
        >
          <span className="font-editorial text-2xl font-semibold text-green">
            {l({ en: "Plain", ar: "سادة" })}
          </span>
          <span className="mt-2 text-sm leading-relaxed text-n500">
            {l({ en: "Coffee on its own, clean and direct.", ar: "قهوة على طبيعتها، نقية ومباشرة." })}
          </span>
        </button>
        <button
          onClick={() => onSelect("spiced")}
          className="flex flex-col rounded-2xl border-2 border-n200 bg-n100 p-6 text-start transition hover:border-green active:scale-[0.99]"
        >
          <span className="font-editorial text-2xl font-semibold text-green">
            {l({ en: "Spiced", ar: "محوج" })}
          </span>
          <span className="mt-2 text-sm leading-relaxed text-n500">
            {l({ en: "With a spice mix (tahweeg) of your choice.", ar: "مع تهويجة على اختيارك." })}
          </span>
        </button>
      </div>
    </motion.div>
  );
}

// ─── Screen: Bean (+ roast for Turkish) ──────────────────────────────────────

function ScreenBean({
  state,
  items,
  onSelect,
}: {
  state: BlendState;
  items: CatalogItem[];
  onSelect: (productId: string, roast: Roast | null) => void;
}) {
  const l = useLocalized();
  const lang = useLangStore((s) => s.lang);
  const ar = lang === "ar";
  const isTurkish = state.coffeeType === "turkish";

  const [localId, setLocalId] = useState<string | null>(null);
  const [localRoast, setLocalRoast] = useState<Roast | null>(null);

  const handleCardClick = (item: CatalogItem) => {
    if (!isTurkish) {
      onSelect(item.id, null);
    } else {
      setLocalId(item.id === localId ? null : item.id);
      setLocalRoast(null);
    }
  };

  const getFromPrice = (item: CatalogItem): number => {
    if (!isTurkish) return item.variants[0]?.price ?? 0;
    if (localRoast && state.spice && item.id === localId) {
      const spiceAr = state.spice === "plain" ? ("سادة" as const) : ("محوج" as const);
      return item.variants.find((v) => v.key === variantKey(localRoast, spiceAr))?.price ?? Math.min(...item.variants.map((v) => v.price));
    }
    return Math.min(...item.variants.map((v) => v.price));
  };

  const canContinue = isTurkish && !!localId && !!localRoast;

  return (
    <motion.div {...SLIDE}>
      <h2 className="mb-6 text-lg font-semibold text-ink">
        {l({ en: "Choose your bean", ar: "اختار الحبوب" })}
      </h2>

      <div className="space-y-3">
        {items.map((item) => {
          const isSelected = item.id === localId;
          const itemMatrix = isTurkish ? roastMatrix(item) : null;
          const fromPrice = getFromPrice(item);

          return (
            <div
              key={item.id}
              className={`overflow-hidden rounded-2xl border-2 transition-all duration-200 ${isSelected && isTurkish ? "border-green" : "border-n200"}`}
            >
              <button
                onClick={() => handleCardClick(item)}
                className="flex w-full items-center gap-4 p-5 text-start transition hover:bg-n200/40 active:scale-[0.995]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.name[lang]}
                  width={72}
                  height={72}
                  className="h-[72px] w-[72px] flex-shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-editorial text-xl font-semibold text-green">{item.name[lang]}</p>
                  <p className="mt-0.5 line-clamp-2 text-sm leading-relaxed text-n500">{item.description[lang]}</p>
                  {/* Ratio only for espresso — never for Turkish */}
                  {!isTurkish && item.details.ratio && (
                    <p className="mt-1 text-xs font-medium text-n400">
                      {item.details.ratio.robusta === 0
                        ? (ar ? `${item.details.ratio.arabica}% أرابيكا` : `${item.details.ratio.arabica}% Arabica`)
                        : (ar
                            ? `${item.details.ratio.arabica}% أرابيكا · ${item.details.ratio.robusta}% روبوستا`
                            : `${item.details.ratio.arabica}% Arabica · ${item.details.ratio.robusta}% Robusta`)}
                    </p>
                  )}
                  <p className="mt-1.5 text-xs font-semibold text-green">
                    <bdi>{money(fromPrice, lang)}</bdi>{" "}
                    <span className="font-normal text-n400">/ 200 {ar ? "جم" : "g"}</span>
                  </p>
                </div>

                {!isTurkish && (
                  <ChevronRight className={`h-5 w-5 flex-shrink-0 text-n400 ${ar ? "rotate-180" : ""}`} />
                )}
                {isTurkish && (
                  <span
                    className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 transition ${isSelected ? "border-green bg-green" : "border-n300"}`}
                  >
                    {isSelected && <Check className="h-3 w-3 text-sandy" />}
                  </span>
                )}
              </button>

              {/* Roast options — Turkish only, shown when this bean is selected */}
              {isTurkish && isSelected && itemMatrix && (
                <div className="border-t border-n200 bg-sandy/50 px-5 pb-5 pt-4">
                  <p className="mb-3 text-sm font-semibold text-green">
                    {l({ en: "Roast level", ar: "درجة التحميص" })}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {itemMatrix.roasts.map((roast) => (
                      <button
                        key={roast}
                        type="button"
                        aria-pressed={localRoast === roast}
                        onClick={() => setLocalRoast(roast)}
                        className={`rounded-xl border px-5 py-2.5 text-sm font-semibold transition active:scale-[0.97] ${localRoast === roast ? "border-green bg-green text-sandy" : "border-n300 text-green hover:border-green"}`}
                      >
                        {ar ? roast : ROAST_EN[roast]}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Continue button — Turkish only, appears when both bean and roast are selected */}
      <AnimatePresence>
        {canContinue && (
          <motion.div
            key="continue-btn"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="mt-8"
          >
            <button
              onClick={() => localId && localRoast && onSelect(localId, localRoast)}
              className="btn btn-primary"
            >
              {l({ en: "Continue", ar: "متابعة" })}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Screen: Tahweeg selection (Turkish spiced only) ─────────────────────────

function ScreenTahweeg({ onSelect }: { onSelect: (t: TahweegKey) => void }) {
  const l = useLocalized();
  const lang = useLangStore((s) => s.lang);
  const ar = lang === "ar";

  return (
    <motion.div {...SLIDE}>
      <h2 className="mb-2 text-lg font-semibold text-ink">
        {l({ en: "Choose your spice mix", ar: "اختار التهويجة" })}
      </h2>
      <p className="mb-6 text-sm text-n400">
        {l({
          en: "Select the tahweeg you want blended into your coffee.",
          ar: "اختار التهويجة اللي تحبها تتمزج مع قهوتك.",
        })}
      </p>
      <div className="space-y-3">
        {TAHWEEG_OPTIONS.map((opt) => (
          <button
            key={opt.key}
            onClick={() => onSelect(opt.key)}
            className="flex w-full items-center justify-between rounded-2xl border-2 border-n200 bg-n100 p-5 text-start transition hover:border-green active:scale-[0.99]"
          >
            <span className="font-semibold text-green">{ar ? opt.ar : opt.en}</span>
            <ChevronRight className={`h-5 w-5 flex-shrink-0 text-n400 ${ar ? "rotate-180" : ""}`} />
          </button>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Screen: Weight + summary + add to bag ────────────────────────────────────

function ScreenWeight({
  state,
  selectedItem,
  selectedVariant,
  pricePer200g,
  weightGrams,
  onWeightChange,
  onAdd,
}: {
  state: BlendState;
  selectedItem: CatalogItem | undefined;
  selectedVariant: CatalogVariant | null;
  pricePer200g: number;
  weightGrams: number;
  onWeightChange: (w: number) => void;
  onAdd: () => void;
}) {
  const l = useLocalized();
  const lang = useLangStore((s) => s.lang);
  const ar = lang === "ar";

  const packs = Math.ceil(Math.max(weightGrams, 200) / 200);
  const totalPrice = packs * pricePer200g;
  const actualGrams = packs * 200;
  const isRounded = weightGrams % 200 !== 0;
  const isAvailable = selectedVariant != null && inStock(selectedVariant);

  const tahweegLabel = state.tahweeg ? TAHWEEG_OPTIONS.find((t) => t.key === state.tahweeg) : null;

  return (
    <motion.div {...SLIDE} className="space-y-6">
      {/* Blend summary */}
      <div className="rounded-2xl border border-n200 bg-n100 p-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-n400">
          {l({ en: "Your blend", ar: "توليفتك" })}
        </p>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-n500">{l({ en: "Bean", ar: "الحبوب" })}</dt>
            <dd className="font-semibold text-ink">{selectedItem?.name[lang] ?? "—"}</dd>
          </div>
          {state.roast && (
            <div className="flex justify-between gap-4">
              <dt className="text-n500">{l({ en: "Roast", ar: "التحميص" })}</dt>
              <dd className="font-semibold text-ink">{ar ? state.roast : ROAST_EN[state.roast]}</dd>
            </div>
          )}
          {state.spice && (
            <div className="flex justify-between gap-4">
              <dt className="text-n500">{l({ en: "Style", ar: "الحالة" })}</dt>
              <dd className="font-semibold text-ink">
                {state.spice === "plain" ? l({ en: "Plain", ar: "سادة" }) : l({ en: "Spiced", ar: "محوج" })}
              </dd>
            </div>
          )}
          {tahweegLabel && (
            <div className="flex justify-between gap-4">
              <dt className="text-n500">{l({ en: "Tahweeg", ar: "التهويجة" })}</dt>
              <dd className="font-semibold text-ink">{ar ? tahweegLabel.ar : tahweegLabel.en}</dd>
            </div>
          )}
        </dl>
      </div>

      {/* Weight input */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-green" htmlFor="blend-weight">
          {l({ en: "Weight (grams)", ar: "الوزن (جرام)" })}
        </label>
        <div className="flex items-center gap-3">
          <input
            id="blend-weight"
            type="number"
            min={200}
            step={200}
            value={weightGrams}
            onChange={(e) => {
              const v = parseInt(e.target.value, 10);
              if (!isNaN(v) && v >= 1) onWeightChange(v);
            }}
            className="w-36 rounded-xl border border-n300 bg-white px-4 py-3 text-sm font-semibold text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
          />
          <span className="text-sm text-n500">{ar ? "جم" : "g"}</span>
        </div>
        <p className="mt-2 text-xs text-n400">
          {l({ en: "Minimum 200 g · Priced per 200 g pack", ar: "200 جم كحد أدنى · السعر لكل عبوة 200 جم" })}
        </p>
        {isRounded && weightGrams >= 200 && (
          <p className="mt-1 text-xs text-n400">
            {ar
              ? `سنجهّز ${actualGrams} جم (${packs} عبوة × 200 جم)`
              : `We'll prepare ${actualGrams} g (${packs} × 200 g packs)`}
          </p>
        )}
      </div>

      {/* Price */}
      {pricePer200g > 0 && (
        <div className="flex flex-wrap items-baseline gap-3">
          <span className="font-editorial text-4xl font-semibold text-green">
            <bdi>{money(totalPrice, lang)}</bdi>
          </span>
          <span className="text-sm text-n400">
            {ar
              ? `${packs} × ${money(pricePer200g, lang)} / 200 جم`
              : `${packs} × ${money(pricePer200g, lang)} / 200 g`}
          </span>
        </div>
      )}

      {/* Add to bag */}
      <button
        onClick={onAdd}
        disabled={!isAvailable || weightGrams < 200}
        className="btn btn-primary"
      >
        {isAvailable
          ? l({ en: "Add to Bag", ar: "أضف للسلة" })
          : l({ en: "Out of stock", ar: "غير متوفر حالياً" })}
      </button>

      {/* Tahweeg note */}
      {tahweegLabel && (
        <div className="flex items-start gap-2 rounded-xl border border-n200 bg-n100 px-4 py-3">
          <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-n400" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-n500">
            {l({
              en: "You will see an order notes field at checkout — please mention your tahweeg choice there.",
              ar: "ستجد حقل ملاحظات الطلب عند الدفع — اذكر فيه اختيارك للتهويجة.",
            })}
          </p>
        </div>
      )}
    </motion.div>
  );
}

// ─── Main wizard ──────────────────────────────────────────────────────────────

export default function MakeYourBlend() {
  const l = useLocalized();
  const lang = useLangStore((s) => s.lang);
  const ar = lang === "ar";
  const items = useCatalogStore((s) => s.items);
  const addToCart = useShopStore((s) => s.addToCart);
  const setCartOpen = useShopStore((s) => s.setCartOpen);
  const toast = useToastStore((s) => s.push);

  const [state, setState] = useState<BlendState>(INIT);
  const [added, setAdded] = useState(false);

  const screen = getScreen(state);

  const espressoItems = useMemo(
    () => items.filter((i) => i.categoryId === "espresso" && isLive(i)),
    [items],
  );
  const turkishItems = useMemo(
    () => items.filter((i) => i.categoryId === "turkish" && isLive(i)),
    [items],
  );

  const selectedItem = useMemo(
    () => items.find((i) => i.id === state.productId),
    [items, state.productId],
  );

  const selectedVariant = useMemo((): CatalogVariant | null => {
    if (!selectedItem) return null;
    if (state.coffeeType === "espresso") return selectedItem.variants[0] ?? null;
    if (state.roast && state.spice) {
      const spiceAr = state.spice === "plain" ? ("سادة" as const) : ("محوج" as const);
      const key = variantKey(state.roast, spiceAr);
      return selectedItem.variants.find((v) => v.key === key) ?? null;
    }
    return null;
  }, [selectedItem, state]);

  const pricePer200g = selectedVariant?.price ?? 0;
  const packs = Math.ceil(Math.max(state.weightGrams, 200) / 200);
  const totalPrice = packs * pricePer200g;

  const handleAddToBag = () => {
    if (!selectedItem || !selectedVariant) return;
    const key = lineKey(selectedItem.id, selectedVariant.key);
    addToCart(key, packs);
    setAdded(true);
    setCartOpen(true);
    if (state.tahweeg) {
      const opt = TAHWEEG_OPTIONS.find((t) => t.key === state.tahweeg);
      const label = opt ? (ar ? opt.ar : opt.en) : "";
      toast(
        l({
          en: `Blend added. When checking out, mention your tahweeg (${label}) in the order notes.`,
          ar: `تمت إضافة التوليفة. عند الدفع، اذكر التهويجة (${label}) في ملاحظات الطلب.`,
        }),
      );
    }
  };

  // Step indicator
  const totalSteps =
    state.coffeeType === "espresso" ? 3 : state.spice === "spiced" ? 5 : 4;
  const stepMap: Record<Screen, number> = {
    type: 1,
    spice: 2,
    bean: state.coffeeType === "turkish" ? 3 : 2,
    tahweeg: 4,
    weight: totalSteps,
  };
  const currentStep = stepMap[screen] ?? 1;

  const tahweegLabelForSuccess = state.tahweeg
    ? TAHWEEG_OPTIONS.find((t) => t.key === state.tahweeg)
    : null;

  return (
    <main id="main" data-header-solid className="page-in relative min-h-screen bg-sandy">
      <HeaderNav />
      <CartDrawer />

      <section className="mx-auto max-w-[760px] px-5 pb-32 pt-28 md:px-10 md:pt-36">
        {/* Page header */}
        <div className="mb-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/diwan/Diwan_Arch_Green_tight.png"
            alt=""
            aria-hidden="true"
            className="mb-4 h-8 w-auto"
          />
          <h1 className="font-editorial text-4xl font-semibold text-green md:text-5xl">
            {l({ en: "Make Your Blend", ar: "اصنع توليفتك" })}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-n500">
            {l({
              en: "Walk through the steps to find your perfect blend.",
              ar: "خطوة بخطوة للوصول لتوليفتك المثالية.",
            })}
          </p>
        </div>

        {/* Step dots */}
        {screen !== "type" && !added && (
          <div className="mb-8 flex items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${i + 1 === currentStep ? "w-6 bg-green" : i + 1 < currentStep ? "w-3 bg-green/50" : "w-3 bg-n300"}`}
              />
            ))}
          </div>
        )}

        {/* Back button */}
        {screen !== "type" && !added && (
          <button
            onClick={() => setState(goBack(state))}
            className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-n400 transition hover:text-green"
          >
            <ChevronLeft className={`h-4 w-4 ${ar ? "rotate-180" : ""}`} aria-hidden="true" />
            {l({ en: "Back", ar: "رجوع" })}
          </button>
        )}

        {/* Wizard screens */}
        <AnimatePresence mode="wait">
          {added ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-n200 bg-n100 p-8 text-center"
            >
              <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green text-sandy">
                <Check className="h-7 w-7" aria-hidden="true" />
              </span>
              <h2 className="font-editorial text-3xl font-semibold text-green">
                {l({ en: "Added to your bag", ar: "أُضيف للسلة" })}
              </h2>
              <p className="mt-3 text-sm text-n500">
                {ar
                  ? `${packs} × 200 جم من ${selectedItem?.name.ar ?? ""} · ${money(totalPrice, lang)}`
                  : `${packs} × 200 g of ${selectedItem?.name.en ?? ""} · ${money(totalPrice, lang)}`}
              </p>
              {tahweegLabelForSuccess && (
                <p className="mt-3 rounded-xl bg-sandy px-4 py-3 text-sm text-n500">
                  {l({
                    en: `Tahweeg: ${tahweegLabelForSuccess.en}. Please mention this in the order notes when checking out.`,
                    ar: `التهويجة: ${tahweegLabelForSuccess.ar}. اذكرها في ملاحظات الطلب عند الدفع.`,
                  })}
                </p>
              )}
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/cart" className="btn btn-primary">
                  {l({ en: "View Bag", ar: "عرض السلة" })}
                </Link>
                <button
                  onClick={() => { setState(INIT); setAdded(false); }}
                  className="btn btn-ghost"
                >
                  {l({ en: "Make Another", ar: "توليفة أخرى" })}
                </button>
              </div>
            </motion.div>
          ) : screen === "type" ? (
            <ScreenType
              key="type"
              onSelect={(coffeeType) => setState({ ...INIT, coffeeType })}
            />
          ) : screen === "spice" ? (
            <ScreenSpice
              key="spice"
              onSelect={(spice) => setState({ ...state, spice })}
            />
          ) : screen === "bean" ? (
            <ScreenBean
              key="bean"
              state={state}
              items={state.coffeeType === "espresso" ? espressoItems : turkishItems}
              onSelect={(productId, roast) => setState({ ...state, productId, roast })}
            />
          ) : screen === "tahweeg" ? (
            <ScreenTahweeg
              key="tahweeg"
              onSelect={(tahweeg) => setState({ ...state, tahweeg })}
            />
          ) : (
            <ScreenWeight
              key="weight"
              state={state}
              selectedItem={selectedItem}
              selectedVariant={selectedVariant}
              pricePer200g={pricePer200g}
              weightGrams={state.weightGrams}
              onWeightChange={(weightGrams) => setState({ ...state, weightGrams })}
              onAdd={handleAddToBag}
            />
          )}
        </AnimatePresence>
      </section>

      <Footer />
    </main>
  );
}
