"use client";

import { useMemo, useState } from "react";
import Link from "@/components/ui/LocLink";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Flame, Leaf, Minus, Plus, RotateCcw, Scale, ShoppingBag, Sliders } from "lucide-react";
import HeaderNav from "@/components/layout/HeaderNav";
import CartDrawer from "@/components/layout/CartDrawer";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/motion";
import {
  BLEND_ROAST_LABELS,
  COFFEE_TYPE_LABELS,
  FAMILY_LABELS,
  GRIND_LABELS,
  allowedRoasts,
  encodeCustomBlendKey,
  evaluateCustomBlend,
  fmtDec,
  formatWeight,
  type BlendBean,
  type BlendCoffeeType,
  type BlendPreset,
  type BlendRoast,
  type CustomBlendBeanPick,
  type GrindChoice,
} from "@/lib/customBlend";
import { money } from "@/lib/format";
import { useLangStore, useLocalized } from "@/lib/i18n";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useShopStore } from "@/store/useShopStore";
import { useToastStore } from "@/store/useToastStore";

function roastShade(baseHex: string, roast: BlendRoast): string {
  if (roast === "light") return baseHex;
  if (roast === "dark") return "#2B1810";
  return baseHex;
}

/** Visual layered vessel showing real-time bean proportions, roast tones, and Turkish spice crown. */
function BlendVessel({
  segments,
  hasSpices,
  totalPct,
}: {
  segments: { id: string; pct: number; color: string; label: string }[];
  hasSpices: boolean;
  totalPct: number;
}) {
  const chamberTop = 36;
  const chamberHeight = 140;
  const clampedTotal = Math.min(100, Math.max(0, totalPct));
  const fillHeight = (chamberHeight * clampedTotal) / 100;

  const layers = segments
    .filter((s) => s.pct > 0)
    .reduce<{ items: { id: string; pct: number; color: string; label: string; y: number; h: number }[]; bottom: number }>(
      (acc, s) => {
        const h = totalPct > 0 ? (fillHeight * s.pct) / totalPct : 0;
        const y = acc.bottom - h;
        return { items: [...acc.items, { ...s, y, h }], bottom: y };
      },
      { items: [], bottom: chamberTop + chamberHeight },
    ).items;

  return (
    <div className="relative mx-auto flex w-44 flex-col items-center">
      <svg viewBox="0 0 160 206" className="h-48 w-40 drop-shadow-[0_12px_24px_rgba(0,0,0,0.22)]" aria-hidden="true">
        <defs>
          <clipPath id="diwan-jar-clip">
            <path d="M36 38 C36 30 42 26 50 26 L110 26 C118 26 124 30 124 38 L130 156 C131 170 120 180 106 180 L54 180 C40 180 29 170 30 156 Z" />
          </clipPath>
        </defs>

        <rect x="46" y="12" width="68" height="10" rx="5" fill="#CDA76C" />
        <rect x="58" y="6" width="44" height="7" rx="3.5" fill="#CDA76C" opacity="0.8" />

        <path
          d="M36 38 C36 30 42 26 50 26 L110 26 C118 26 124 30 124 38 L130 156 C131 170 120 180 106 180 L54 180 C40 180 29 170 30 156 Z"
          fill="rgba(244,236,220,0.10)"
        />

        <g clipPath="url(#diwan-jar-clip)">
          {layers.map((ly) => (
            <g key={ly.id}>
              <rect
                x="24"
                y={ly.y}
                width="112"
                height={Math.max(0, ly.h + 0.8)}
                fill={ly.color}
                style={{ transition: "all 320ms cubic-bezier(0.22, 1, 0.36, 1)" }}
              />
              {ly.h > 8 && <line x1="28" x2="132" y1={ly.y} y2={ly.y} stroke="rgba(244,236,220,0.22)" strokeWidth="1" />}
            </g>
          ))}

          {hasSpices && fillHeight > 6 && (
            <g style={{ transition: "transform 320ms ease" }} transform={`translate(0, ${chamberTop + chamberHeight - fillHeight})`}>
              <rect x="26" y="-5" width="108" height="6" fill="#CDA76C" opacity="0.85" />
              <circle cx="52" cy="-2" r="2" fill="#F4ECDC" />
              <circle cx="74" cy="-3" r="1.8" fill="#0E3A33" />
              <circle cx="95" cy="-2" r="2" fill="#F4ECDC" />
              <circle cx="110" cy="-2.5" r="1.6" fill="#A8432C" />
            </g>
          )}
        </g>

        <path d="M44 40 L40 154" stroke="rgba(244,236,220,0.25)" strokeWidth="3" strokeLinecap="round" />
        <path
          d="M36 38 C36 30 42 26 50 26 L110 26 C118 26 124 30 124 38 L130 156 C131 170 120 180 106 180 L54 180 C40 180 29 170 30 156 Z"
          fill="none"
          stroke="rgba(244,236,220,0.45)"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

export default function CustomBlendPage() {
  const l = useLocalized();
  const lang = useLangStore((s) => s.lang);
  const ar = lang === "ar";
  const cfg = useCatalogStore((s) => s.customBlend);
  const addToCart = useShopStore((s) => s.addToCart);
  const setCartOpen = useShopStore((s) => s.setCartOpen);
  const pushToast = useToastStore((s) => s.push);

  const liveBeans = useMemo(() => cfg.beans.filter((b) => b.active !== false && allowedRoasts(b).length > 0), [cfg.beans]);
  const liveSpices = useMemo(() => cfg.spices.filter((s) => s.active !== false), [cfg.spices]);
  const livePresets = useMemo(
    () =>
      cfg.presets.filter(
        (p) =>
          p.active !== false &&
          (p.type === "turkish" ? cfg.enableTurkish : cfg.enableEspresso) &&
          p.beans.every((pk) => liveBeans.some((b) => b.id === pk.id)),
      ),
    [cfg.presets, cfg.enableTurkish, cfg.enableEspresso, liveBeans],
  );

  const availableTypes = useMemo(() => {
    const out: BlendCoffeeType[] = [];
    if (cfg.enableTurkish) out.push("turkish");
    if (cfg.enableEspresso) out.push("espresso");
    return out.length > 0 ? out : (["turkish"] as BlendCoffeeType[]);
  }, [cfg.enableTurkish, cfg.enableEspresso]);

  const [typePick, setCoffeeType] = useState<BlendCoffeeType>("turkish");
  const coffeeType: BlendCoffeeType = availableTypes.includes(typePick) ? typePick : availableTypes[0];

  // Precision weight state: kept in grams + clean text buffer & g/kg unit switcher
  const [unit, setUnit] = useState<"g" | "kg">("g");
  const [weightText, setWeightText] = useState<string>(String(cfg.defaultWeight));
  const weight = useMemo(() => {
    const num = Number(weightText);
    if (!Number.isFinite(num) || num <= 0) return 0;
    return Math.round(unit === "kg" ? num * 1000 : num);
  }, [weightText, unit]);
  const weightValid = weight >= cfg.minWeight && weight <= cfg.maxWeight;

  const setWeightGrams = (grams: number) => {
    const clamped = Math.max(cfg.minWeight, Math.min(cfg.maxWeight, Math.round(grams)));
    if (clamped >= 1000 && clamped % 250 === 0 && unit === "kg") {
      setWeightText(fmtDec(clamped / 1000));
    } else if (unit === "kg") {
      setWeightText(fmtDec(clamped / 1000));
    } else {
      setWeightText(String(clamped));
    }
  };

  const switchUnit = (nextUnit: "g" | "kg") => {
    if (nextUnit === unit) return;
    const currentGrams = weight > 0 ? weight : cfg.defaultWeight;
    setUnit(nextUnit);
    if (nextUnit === "kg") {
      setWeightText(fmtDec(currentGrams / 1000));
    } else {
      setWeightText(String(currentGrams));
    }
  };

  const stepWeight = (dir: -1 | 1) => {
    const base = weight > 0 ? weight : cfg.defaultWeight;
    const step = unit === "kg" ? 250 : base >= 1000 ? 100 : 50;
    const next = Math.max(cfg.minWeight, Math.min(cfg.maxWeight, Math.round((base + dir * step) / 50) * 50));
    setWeightGrams(next);
  };

  const [grind, setGrind] = useState<GrindChoice>("beans");
  const [picks, setPicks] = useState<CustomBlendBeanPick[]>(() => {
    const first = livePresets[0];
    if (first && first.beans.length > 0) return first.beans.map((x) => ({ ...x }));
    const b0 = liveBeans[0];
    return b0 ? [{ id: b0.id, pct: 100, r: allowedRoasts(b0)[0] }] : [];
  });
  const [spicedMode, setSpicedMode] = useState<"plain" | "spiced">(() =>
    livePresets[0]?.spices?.length ? "spiced" : "plain",
  );
  const [spices, setSpices] = useState<string[]>(() => livePresets[0]?.spices ?? []);
  const [blendName, setBlendName] = useState("");
  const [qty, setQty] = useState(1);
  const [copied, setCopied] = useState(false);

  const validPicks = useMemo(
    () =>
      picks
        .filter((p) => liveBeans.some((b) => b.id === p.id))
        .map((p) => {
          const bean = liveBeans.find((b) => b.id === p.id)!;
          const allowed = allowedRoasts(bean);
          return allowed.includes(p.r) ? p : { ...p, r: allowed[0] };
        }),
    [picks, liveBeans],
  );

  const activeSpices = useMemo(
    () =>
      coffeeType === "turkish" && spicedMode === "spiced"
        ? spices.filter((id) => liveSpices.some((s) => s.id === id))
        : [],
    [coffeeType, spicedMode, spices, liveSpices],
  );

  const recipe = useMemo(
    () => ({
      t: coffeeType,
      w: weight,
      ...(coffeeType === "espresso" ? { g: grind } : {}),
      b: validPicks,
      ...(activeSpices.length > 0 ? { s: activeSpices } : {}),
      ...(blendName.trim() ? { n: blendName.trim() } : {}),
    }),
    [coffeeType, weight, grind, validPicks, activeSpices, blendName],
  );

  const ev = useMemo(() => evaluateCustomBlend(recipe, cfg), [recipe, cfg]);

  const arabicaBeans = useMemo(() => liveBeans.filter((b) => b.family === "arabica"), [liveBeans]);
  const robustaBeans = useMemo(() => liveBeans.filter((b) => b.family === "robusta"), [liveBeans]);

  if (!cfg.enabled) {
    return (
      <main id="main" className="page-in relative min-h-screen bg-sand">
        <HeaderNav />
        <CartDrawer />
        <section className="mx-auto max-w-[720px] px-5 pb-32 pt-44 text-center">
          <h1 className="font-editorial text-4xl font-semibold text-green md:text-5xl">
            {l({ en: "Custom Blend Studio is temporarily closed", ar: "قسم التوليفة الخاصة متوقف مؤقتاً" })}
          </h1>
          <Link href="/shop" className="btn btn-primary mt-8">
            {l({ en: "Explore our ready blends", ar: "تصفّح توليفاتنا الجاهزة" })}
          </Link>
        </section>
        <Footer />
      </main>
    );
  }

  const toggleBean = (bean: BlendBean) => {
    const exists = validPicks.some((p) => p.id === bean.id);
    if (exists) {
      const next = validPicks.filter((p) => p.id !== bean.id);
      setPicks(next.length === 1 ? [{ ...next[0], pct: 100 }] : next);
      return;
    }

    const roasts = allowedRoasts(bean);
    const defaultRoast: BlendRoast = roasts.includes("medium") ? "medium" : roasts[0];
    if (validPicks.length === 0) {
      setPicks([{ id: bean.id, pct: 100, r: defaultRoast }]);
      return;
    }

    const sum = validPicks.reduce((s, x) => s + x.pct, 0);
    if (sum < 100) {
      setPicks([...validPicks, { id: bean.id, pct: 100 - sum, r: defaultRoast }]);
      return;
    }

    const share = validPicks.length === 1 ? 40 : 20;
    let maxIdx = 0;
    for (let i = 1; i < validPicks.length; i++) {
      if (validPicks[i].pct > validPicks[maxIdx].pct) maxIdx = i;
    }
    if (validPicks[maxIdx].pct > share) {
      const adjusted = validPicks.map((p, i) => (i === maxIdx ? { ...p, pct: p.pct - share } : p));
      setPicks([...adjusted, { id: bean.id, pct: share, r: defaultRoast }]);
    } else {
      setPicks([...validPicks, { id: bean.id, pct: 10, r: defaultRoast }]);
    }
  };

  const setBeanPct = (id: string, raw: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(Number.isNaN(raw) ? 0 : raw)));
    setPicks(validPicks.map((p) => (p.id === id ? { ...p, pct: clamped } : p)));
  };

  const setBeanRoast = (id: string, r: BlendRoast) => {
    setPicks(validPicks.map((p) => (p.id === id ? { ...p, r } : p)));
  };

  const distributeEvenly = () => {
    if (validPicks.length === 0) return;
    const base = Math.floor(100 / validPicks.length);
    const rem = 100 - base * validPicks.length;
    setPicks(validPicks.map((p, i) => ({ ...p, pct: base + (i < rem ? 1 : 0) })));
  };

  const normalizeTo100 = () => {
    if (validPicks.length === 0) return;
    const sum = validPicks.reduce((s, p) => s + p.pct, 0);
    if (sum <= 0) {
      distributeEvenly();
      return;
    }
    const scaled = validPicks.map((p) => Math.max(1, Math.round((p.pct * 100) / sum)));
    const diff = 100 - scaled.reduce((a, b) => a + b, 0);
    scaled[0] = Math.max(1, scaled[0] + diff);
    setPicks(validPicks.map((p, i) => ({ ...p, pct: scaled[i] })));
  };

  const fillRemainderOnBean = (id: string) => {
    const diff = 100 - ev.totalPct;
    if (diff === 0) return;
    setPicks(validPicks.map((p) => (p.id === id ? { ...p, pct: Math.max(1, Math.min(100, p.pct + diff)) } : p)));
  };

  const toggleSpice = (id: string) => {
    setSpices((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const applyPreset = (pr: BlendPreset) => {
    setCoffeeType(pr.type);
    if (pr.grind) setGrind(pr.grind);
    setPicks(pr.beans.map((b) => ({ ...b })));
    if (pr.type === "turkish") {
      if (pr.spices.length > 0) {
        setSpicedMode("spiced");
        setSpices([...pr.spices]);
      } else {
        setSpicedMode("plain");
        setSpices([]);
      }
    }
  };

  const resetAll = () => {
    setPicks([]);
    setUnit("g");
    setWeightText(String(cfg.defaultWeight));
    setSpicedMode("plain");
    setSpices([]);
    setBlendName("");
    setQty(1);
  };

  const copyRecipeText = () => {
    const lines = [
      blendName.trim() ? `${ar ? "اسم التوليفة" : "Blend"}: ${blendName.trim()}` : ar ? "توليفة ديوان الخاصة" : "DIWAN Custom Blend",
      `${COFFEE_TYPE_LABELS[coffeeType][lang]} · ${formatWeight(weight, lang)}${coffeeType === "espresso" ? ` · ${GRIND_LABELS[grind][lang]}` : ""}`,
      ...ev.beans.map((b) => `- ${b.pct}% ${b.bean.name[lang]} (${BLEND_ROAST_LABELS[b.roast][lang]} · ${formatWeight(b.grams, lang)})`),
      ...(coffeeType === "turkish"
        ? [
            ev.spices.length > 0
              ? `${ar ? "التحويجة" : "Spices"}: ${ev.spices.map((s) => `${s.spice.name[lang]} (${fmtDec(s.grams)} ${ar ? "جم" : "g"})`).join(" + ")}`
              : ar
                ? "سادة"
                : "Plain",
          ]
        : []),
    ];
    navigator.clipboard?.writeText(lines.join("\n")).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleAddToBag = () => {
    if (!ev.valid) return;
    if (coffeeType === "turkish" && spicedMode === "spiced" && activeSpices.length === 0) {
      pushToast(l({ en: "Pick at least one spice or switch to Plain.", ar: "اختر إضافة واحدة على الأقل أو اختر قهوة سادة." }), "error");
      return;
    }
    const key = encodeCustomBlendKey(recipe);
    addToCart(key, qty);
    pushToast(l({ en: `${ev.title.en} added to your bag`, ar: `تمت إضافة ${ev.title.ar} إلى السلة` }));
    setCartOpen(true);
  };

  const missingSpicesInSpicedMode = coffeeType === "turkish" && spicedMode === "spiced" && activeSpices.length === 0;
  const canAdd = ev.valid && !missingSpicesInSpicedMode;
  const pctDiff = 100 - ev.totalPct;

  const renderBeanCard = (bean: BlendBean) => {
    const selected = validPicks.find((p) => p.id === bean.id);
    const roasts = allowedRoasts(bean);
    const minP = Math.min(...roasts.map((r) => bean.prices[r] ?? 99));
    const maxP = Math.max(...roasts.map((r) => bean.prices[r] ?? 0));
    const priceTag =
      minP === maxP ? `${fmtDec(minP)} ${ar ? "ج.م / جم" : "EGP / g"}` : `${fmtDec(minP)}–${fmtDec(maxP)} ${ar ? "ج.م / جم" : "EGP / g"}`;

    return (
      <button
        key={bean.id}
        type="button"
        aria-pressed={!!selected}
        onClick={() => toggleBean(bean)}
        className={`group relative flex flex-col justify-between rounded-[14px] border-2 p-4 text-start transition duration-200 active:scale-[0.99] ${
          selected
            ? "border-green bg-green text-sandy shadow-[0_14px_28px_-12px_rgba(14,58,51,0.45)]"
            : "border-n200 bg-n100 text-ink hover:border-green/50"
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 shrink-0 rounded-full ring-2 ring-white/40" style={{ background: bean.swatch }} aria-hidden="true" />
              <span className={`font-editorial text-xl font-semibold ${selected ? "text-sandy" : "text-green"}`}>{bean.name[lang]}</span>
            </div>
            <span
              className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs transition ${
                selected ? "border-sandy bg-sandy text-green" : "border-n300 text-transparent group-hover:border-green/50"
              }`}
            >
              <Check className="h-3.5 w-3.5" />
            </span>
          </div>

          {bean.notes[lang] && <p className={`mt-2 text-xs leading-relaxed ${selected ? "text-sandy/90" : "text-n500"}`}>{bean.notes[lang]}</p>}
          {bean.role[lang] && <p className={`mt-1 text-[11px] ${selected ? "text-sandy/70" : "text-n400"}`}>{bean.role[lang]}</p>}
        </div>

        <div className={`mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-[11px] ${selected ? "border-sandy/20 text-sandy/85" : "border-n200 text-n500"}`}>
          <span>{roasts.map((r) => BLEND_ROAST_LABELS[r][lang]).join(" · ")}</span>
          <span className="font-semibold">
            <bdi>{priceTag}</bdi>
          </span>
        </div>
      </button>
    );
  };

  return (
    <main id="main" className="page-in relative min-h-screen w-full overflow-x-clip bg-sand">
      <HeaderNav />
      <CartDrawer />

      {/* Hero Header */}
      <section className="mx-auto w-full max-w-[1440px] px-4 pb-8 pt-28 sm:px-5 md:px-16 md:pt-40">
        <Reveal>
          <p className="font-latin text-xs tracking-[0.26em] text-carnelian">
            {l({ en: "DIWAN ROASTERY STUDIO", ar: "معمل توليفات ديوان" })}
          </p>
          <SplitText
            as="h1"
            text={l({ en: "Craft your favorite blend", ar: "صمّم توليفتك المفضلة بنفسك" })}
            className="mt-2 block font-editorial text-4xl font-semibold leading-tight text-green sm:text-5xl md:text-7xl"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-n500">
            {l({
              en: "Pick your single-origin beans, balance their exact percentages, set each bean's roast level and spices, and watch your cup come together with instant pricing.",
              ar: "اختر محاصيل البن، وحدد نسبة كل صنف ودرجة تحميصه وتحويجته، وتابع تفاصيل فنجانك وسعره لحظياً قبل إضافته للسلة.",
            })}
          </p>
        </Reveal>

        {/* Quick Inspiration Presets */}
        {(livePresets.length > 0 || validPicks.length > 0) && (
          <Reveal delay={0.08}>
            <div className="mt-7">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                {livePresets.length > 0 && (
                  <span className="text-xs font-semibold text-green">
                    {l({ en: "Start from a roaster's ratio or build from scratch:", ar: "ابدأ بنسب مقترحة من المحمصة أو صمّم من الصفر:" })}
                  </span>
                )}
                {validPicks.length > 0 && (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-carnelian transition hover:bg-carnelian/10"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {l({ en: "Start from scratch", ar: "ابدأ من الصفر" })}
                  </button>
                )}
              </div>
              {livePresets.length > 0 && (
                <div className="flex w-full max-w-full min-w-0 gap-2.5 overflow-x-auto pb-2">
                  {livePresets.map((pr) => (
                    <button
                      key={pr.id}
                      type="button"
                      onClick={() => applyPreset(pr)}
                      className="shrink-0 rounded-xl border border-n300 bg-n100 px-4 py-2.5 text-start transition hover:border-green hover:bg-sandy/80 active:scale-[0.98]"
                    >
                      <span className="block text-sm font-semibold text-green">{pr.label[lang]}</span>
                      <span className="mt-0.5 block text-[11px] text-n500">{pr.sub[lang]}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        )}
      </section>

      {/* Main Studio Grid */}
      <section className="mx-auto w-full max-w-[1440px] px-4 pb-24 sm:px-5 md:px-16">
        <div className="grid w-full grid-cols-[minmax(0,1fr)] items-start gap-6 sm:gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
          {/* ─────────────── LEFT: INTERACTIVE STEPS ─────────────── */}
          <div className="min-w-0 space-y-6 sm:space-y-8">
            {/* STEP 1: Coffee Type, Grind (for Espresso), and Redesigned Precision Weight Picker */}
            <div className="min-w-0 rounded-[14px] border border-n200 bg-n100 p-4 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-green text-sm font-bold text-sandy">
                  <bdi>1</bdi>
                </span>
                <h2 className="font-editorial text-2xl font-semibold text-green">
                  {l({ en: "Coffee type & weight", ar: "نوع القهوة والوزن" })}
                </h2>
              </div>

              {availableTypes.length > 1 && (
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {availableTypes.map((t) => {
                    const active = coffeeType === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setCoffeeType(t)}
                        className={`flex flex-col items-start rounded-xl border-2 p-4 text-start transition active:scale-[0.99] ${
                          active ? "border-green bg-green text-sandy" : "border-n300 bg-sand/50 text-ink hover:border-green/60"
                        }`}
                      >
                        <span className="text-base font-bold">{COFFEE_TYPE_LABELS[t][lang]}</span>
                        <span className={`mt-1 text-xs ${active ? "text-sandy/80" : "text-n500"}`}>
                          {t === "turkish"
                            ? l({ en: "Finely ground for cezve · plain or spiced", ar: "طحنة تركي ناعمة للكنكة · سادة أو محوج" })
                            : l({ en: "Whole beans or espresso-ground", ar: "متاح حبوب كاملة أو مطحون للإسبريسو" })}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Grind Option for Espresso */}
              <AnimatePresence initial={false}>
                {coffeeType === "espresso" && (
                  <motion.div
                    key="espresso-grind"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-5 border-t border-n200 pt-5">
                      <p className="mb-2.5 text-sm font-semibold text-green">
                        {l({ en: "Beans or ground", ar: "حبوب أو مطحون" })}
                      </p>
                      <div className="grid grid-cols-2 gap-3 sm:max-w-md">
                        {(["beans", "ground"] as const).map((g) => {
                          const active = grind === g;
                          return (
                            <button
                              key={g}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setGrind(g)}
                              className={`rounded-xl border-2 px-4 py-3 text-sm font-semibold transition active:scale-[0.98] ${
                                active ? "border-green bg-green text-sandy" : "border-n300 bg-sand/50 text-green hover:border-green"
                              }`}
                            >
                              {GRIND_LABELS[g][lang]}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Redesigned Precision Roastery Weight Selector */}
              <div className="mt-6 border-t border-n200 pt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <label htmlFor="blend-weight" className="block text-sm font-semibold text-green">
                      {l({ en: "Coffee weight", ar: "وزن البن المطلوب" })}
                    </label>
                    <p className="mt-0.5 text-xs text-n500">
                      {l({
                        en: "Net weight of roasted beans before any spices are added.",
                        ar: "الوزن المختار هو وزن البن الصافي قبل إضافة التحويجة.",
                      })}
                    </p>
                  </div>
                  {weightValid && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-green/10 px-3 py-1 text-xs font-bold text-green">
                      <Scale className="h-3.5 w-3.5" />
                      <bdi>{formatWeight(weight, lang)}</bdi>
                    </span>
                  )}
                </div>

                {/* Preset Weight Tiles (`200 جم` · `250 جم` · `500 جم` · `1 كجم`) */}
                {cfg.quickWeights.length > 0 && (
                  <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {cfg.quickWeights.map((w) => {
                      const active = weight === w;
                      return (
                        <button
                          key={w}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            if (w >= 1000 && w % 1000 === 0) {
                              setUnit("kg");
                              setWeightText(String(w / 1000));
                            } else {
                              setUnit("g");
                              setWeightText(String(w));
                            }
                          }}
                          className={`rounded-xl border-2 px-4 py-3 text-center text-sm font-bold transition active:scale-[0.98] ${
                            active
                              ? "border-green bg-green text-sandy shadow-[0_10px_20px_-10px_rgba(14,58,51,0.5)]"
                              : "border-n300 bg-sand/50 text-green hover:border-green"
                          }`}
                        >
                          <bdi>{formatWeight(w, lang)}</bdi>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Custom Weight Precision Scale Bar (no ugly browser spin arrows, built-in g / kg switcher & +/- steppers) */}
                <div className="mt-3.5 flex flex-col gap-3 rounded-2xl border border-n200 bg-sand/60 p-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs font-medium text-n500">
                    {l({ en: "Or enter any custom weight:", ar: "أو اكتب الوزن الذي تريده مباشرةً:" })}
                  </span>

                  <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:w-auto sm:justify-end">
                    <div
                      className={`inline-flex items-center rounded-xl border-2 bg-n100 p-1 transition ${
                        !weightValid
                          ? "border-[#A8322F] ring-2 ring-[#A8322F]/15"
                          : "border-n300 focus-within:border-green focus-within:ring-2 focus-within:ring-green/15"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => stepWeight(-1)}
                        disabled={weight <= cfg.minWeight}
                        aria-label={l({ en: "Decrease weight", ar: "تقليل الوزن" })}
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-green transition hover:bg-green hover:text-sandy active:scale-95 disabled:opacity-35"
                      >
                        <Minus className="h-4 w-4" />
                      </button>

                      <input
                        id="blend-weight"
                        type="text"
                        inputMode="decimal"
                        dir="ltr"
                        value={weightText}
                        onChange={(e) => {
                          const cleaned = e.target.value.replace(/[^0-9.]/g, "");
                          if ((cleaned.match(/\./g) ?? []).length <= 1) setWeightText(cleaned);
                        }}
                        placeholder={unit === "kg" ? "1" : "200"}
                        aria-invalid={!weightValid}
                        className="w-16 bg-transparent px-1.5 text-center text-base font-bold text-green outline-none sm:w-20 sm:px-2"
                      />

                      <button
                        type="button"
                        onClick={() => stepWeight(1)}
                        disabled={weight >= cfg.maxWeight}
                        aria-label={l({ en: "Increase weight", ar: "زيادة الوزن" })}
                        className="grid h-9 w-9 place-items-center rounded-lg text-green transition hover:bg-green hover:text-sandy active:scale-95 disabled:opacity-35"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Unit Segmented Switcher: جم | كجم */}
                    <div className="inline-flex rounded-xl border border-n300 bg-n100 p-1" role="radiogroup" aria-label={l({ en: "Weight unit", ar: "وحدة الوزن" })}>
                      {(
                        [
                          { id: "g", ar: "جم", en: "g" },
                          { id: "kg", ar: "كجم", en: "kg" },
                        ] as const
                      ).map((u) => (
                        <button
                          key={u.id}
                          type="button"
                          role="radio"
                          aria-checked={unit === u.id}
                          onClick={() => switchUnit(u.id)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                            unit === u.id ? "bg-green text-sandy" : "text-n500 hover:text-green"
                          }`}
                        >
                          {u[lang]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {!weightValid && (
                  <p role="alert" className="mt-2 text-xs text-[#A8322F]">
                    {l({
                      en: `Please choose a weight between ${formatWeight(cfg.minWeight, "en")} and ${formatWeight(cfg.maxWeight, "en")}.`,
                      ar: `يرجى إدخال وزن بين ${formatWeight(cfg.minWeight, "ar")} و ${formatWeight(cfg.maxWeight, "ar")}.`,
                    })}
                  </p>
                )}
              </div>
            </div>

            {/* STEP 2: Choose Beans */}
            <div className="min-w-0 rounded-[14px] border border-n200 bg-n100 p-4 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-green text-sm font-bold text-sandy">
                    <bdi>2</bdi>
                  </span>
                  <div>
                    <h2 className="font-editorial text-2xl font-semibold text-green">
                      {l({ en: "Choose your coffee beans", ar: "اختر محاصيل البن" })}
                    </h2>
                    <p className="text-xs text-n500">
                      {l({
                        en: "Pick a single origin or combine several beans to shape body, sweetness and crema.",
                        ar: "اختر صنفاً واحداً أو ادمج أكثر من محصول لتشكيل القوام والحلاوة والكريما.",
                      })}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-sand-deep px-3 py-1 text-xs font-semibold text-green">
                  <bdi>{validPicks.length}</bdi> {l({ en: "selected", ar: "محصول مختار" })}
                </span>
              </div>

              {arabicaBeans.length > 0 && (
                <div className="mt-6">
                  <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-green">
                      {FAMILY_LABELS.arabica[lang]}{" "}
                      <span className="font-normal text-n500">
                        · {l({ en: "Aroma, sweetness & smooth acidity", ar: "عطر وحلاوة ونعومة متوازنة" })}
                      </span>
                    </h3>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{arabicaBeans.map(renderBeanCard)}</div>
                </div>
              )}

              {robustaBeans.length > 0 && (
                <div className="mt-7 border-t border-n200 pt-6">
                  <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-green">
                      {FAMILY_LABELS.robusta[lang]}{" "}
                      <span className="font-normal text-n500">
                        · {l({ en: "Heavy body, depth & rich crema", ar: "قوام ثقيل وكثافة وكريما غنية" })}
                      </span>
                    </h3>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">{robustaBeans.map(renderBeanCard)}</div>
                </div>
              )}
            </div>

            {/* STEP 3: Blend Ratios & Per-Bean Independent Roast */}
            <div className="min-w-0 rounded-[14px] border border-n200 bg-n100 p-4 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-green text-sm font-bold text-sandy">
                    <bdi>3</bdi>
                  </span>
                  <div>
                    <h2 className="font-editorial text-2xl font-semibold text-green">
                      {l({ en: "Blend ratios & roast levels", ar: "نسب المكونات ودرجات التحميص" })}
                    </h2>
                    <p className="text-xs text-n500">
                      {l({
                        en: "Set each bean's percentage and independent roast level. Total must reach 100%.",
                        ar: "حدد نسبة كل محصول ودرجة تحميصه بشكل مستقل. يجب أن يكتمل المجموع 100%.",
                      })}
                    </p>
                  </div>
                </div>

                {validPicks.length > 1 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={distributeEvenly}
                      className="inline-flex items-center gap-1.5 rounded-full border border-n300 bg-sand/60 px-3 py-1.5 text-xs font-semibold text-green transition hover:border-green"
                    >
                      <Sliders className="h-3.5 w-3.5" />
                      {l({ en: "Equal split", ar: "توزيع متساوي" })}
                    </button>
                    {ev.totalPct !== 100 && (
                      <button
                        type="button"
                        onClick={normalizeTo100}
                        className="rounded-full bg-carnelian px-3.5 py-1.5 text-xs font-semibold text-sandy transition hover:opacity-90"
                      >
                        {l({ en: "Auto-fit to 100%", ar: "ضبط المجموع لـ 100%" })}
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-5 rounded-xl bg-sand/70 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                  <span className="text-ink">
                    {l({ en: "Total blend ratio", ar: "إجمالي النسب" })}:{" "}
                    <bdi className={ev.totalPct === 100 ? "text-green" : "text-carnelian"}>{ev.totalPct}%</bdi> / <bdi>100%</bdi>
                  </span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] ${ev.totalPct === 100 ? "bg-green text-sandy" : "bg-carnelian/15 text-carnelian"}`}>
                    {ev.totalPct === 100
                      ? l({ en: "100% Complete", ar: "مكتمل 100%" })
                      : pctDiff > 0
                        ? l({ en: `${pctDiff}% remaining`, ar: `متبقي ${pctDiff}%` })
                        : l({ en: `${Math.abs(pctDiff)}% over 100%`, ar: `زيادة ${Math.abs(pctDiff)}% عن 100%` })}
                  </span>
                </div>

                <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-sand-deep">
                  {ev.beans.map((b) => (
                    <div
                      key={b.bean.id}
                      style={{
                        width: `${Math.min(100, (b.pct / Math.max(100, ev.totalPct)) * 100)}%`,
                        background: roastShade(b.bean.swatch, b.roast),
                      }}
                      className="h-full transition-all duration-300 first:rounded-s-full last:rounded-e-full"
                      title={`${b.bean.name[lang]} ${b.pct}%`}
                    />
                  ))}
                </div>
              </div>

              {validPicks.length === 0 ? (
                <div className="mt-5 rounded-xl border border-dashed border-n300 py-10 text-center text-sm text-n500">
                  {l({
                    en: "Select at least one coffee bean in Step 2 above to configure its ratio and roast.",
                    ar: "اختر محصول بن واحد على الأقل من الخطوة الثانية بالأعلى لضبط النسبة والتحميص.",
                  })}
                </div>
              ) : (
                <ul className="mt-5 space-y-4">
                  {ev.beans.map(({ bean, pct, grams, roast, pricePerGram, subtotal }) => {
                    const roasts = allowedRoasts(bean);
                    return (
                      <li key={bean.id} className="rounded-xl border border-n200 bg-sand/40 p-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="h-2.5 w-2.5 rounded-full" style={{ background: bean.swatch }} />
                              <h3 className="font-editorial text-xl font-semibold text-green">{bean.name[lang]}</h3>
                              <span className="rounded-md bg-sand-deep px-2 py-0.5 text-[11px] font-medium text-ink">
                                {FAMILY_LABELS[bean.family][lang]}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-n500">
                              <bdi>{formatWeight(grams, lang)}</bdi> × <bdi>{fmtDec(pricePerGram)}</bdi> {ar ? "ج.م" : "EGP"} ={" "}
                              <strong className="text-green">
                                <bdi>{fmtDec(subtotal)}</bdi> {ar ? "ج.م" : "EGP"}
                              </strong>
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5" role="radiogroup" aria-label={l({ en: `${bean.name.en} roast`, ar: `تحميص ${bean.name.ar}` })}>
                            <Flame className="me-1 h-3.5 w-3.5 text-carnelian" aria-hidden="true" />
                            {roasts.map((r) => {
                              const active = roast === r;
                              const rPrice = bean.prices[r] ?? 0;
                              return (
                                <button
                                  key={r}
                                  type="button"
                                  role="radio"
                                  aria-checked={active}
                                  onClick={() => setBeanRoast(bean.id, r)}
                                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                                    active ? "border-green bg-green text-sandy" : "border-n300 bg-n100 text-green hover:border-green"
                                  }`}
                                >
                                  {BLEND_ROAST_LABELS[r][lang]}
                                  <span className={`ms-1 text-[10px] ${active ? "text-sandy/80" : "text-n400"}`}>
                                    (<bdi>{fmtDec(rPrice)}</bdi>)
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="mt-4 flex min-w-0 items-center gap-2 sm:gap-3">
                          <input
                            type="range"
                            min={1}
                            max={100}
                            step={1}
                            value={pct}
                            aria-label={l({ en: `${bean.name.en} percentage`, ar: `نسبة ${bean.name.ar}` })}
                            onChange={(e) => setBeanPct(bean.id, Number(e.target.value))}
                            className="h-2 min-w-0 flex-1 cursor-pointer accent-[#0E3A33]"
                          />
                          <div className="flex shrink-0 items-center rounded-xl border border-n300 bg-n100 px-2.5 py-1.5 focus-within:border-green sm:px-3">
                            <input
                              type="text"
                              inputMode="numeric"
                              dir="ltr"
                              value={pct}
                              aria-label={l({ en: `${bean.name.en} exact percent`, ar: `النسبة الدقيقة لـ ${bean.name.ar}` })}
                              onChange={(e) => setBeanPct(bean.id, Number(e.target.value.replace(/\D/g, "")))}
                              className="w-10 bg-transparent text-center text-sm font-bold text-green outline-none"
                            />
                            <span className="text-xs font-semibold text-n500">%</span>
                          </div>
                          {pctDiff !== 0 && pct + pctDiff >= 1 && pct + pctDiff <= 100 && (
                            <button
                              type="button"
                              onClick={() => fillRemainderOnBean(bean.id)}
                              className="shrink-0 rounded-lg border border-carnelian/40 bg-carnelian/10 px-2.5 py-1.5 text-[11px] font-semibold text-carnelian transition hover:bg-carnelian hover:text-sandy"
                              title={l({ en: "Snap this bean to complete 100%", ar: "اضبط هذا المحصول لإكمال 100%" })}
                            >
                              <bdi>{pctDiff > 0 ? `+${pctDiff}%` : `${pctDiff}%`}</bdi>
                            </button>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* STEP 4: Spices & Add-ons (Turkish Only) */}
            <AnimatePresence initial={false}>
              {coffeeType === "turkish" && liveSpices.length > 0 && (
                <motion.div
                  key="turkish-spices"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="min-w-0 rounded-[14px] border border-n200 bg-n100 p-4 sm:p-7"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-green text-sm font-bold text-sandy">
                      <bdi>4</bdi>
                    </span>
                    <div>
                      <h2 className="font-editorial text-2xl font-semibold text-green">
                        {l({ en: "Spices & add-ons", ar: "اختيار التحويجة والإضافات" })}
                      </h2>
                      <p className="text-xs text-n500">
                        {l({
                          en: "For Turkish coffee only. Doses scale automatically with your chosen coffee weight.",
                          ar: "للقهوة التركي فقط. الجرعات موزونة بدقة من محمصتنا وتتناسب تلقائياً مع وزن البن.",
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3 sm:max-w-sm">
                    {(
                      [
                        { id: "plain", ar: "سادة", en: "Plain" },
                        { id: "spiced", ar: "محوج", en: "Spiced" },
                      ] as const
                    ).map((m) => {
                      const active = spicedMode === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSpicedMode(m.id)}
                          className={`rounded-xl border-2 px-4 py-3 text-sm font-bold transition ${
                            active ? "border-green bg-green text-sandy" : "border-n300 bg-sand/50 text-green hover:border-green"
                          }`}
                        >
                          {m[lang]}
                        </button>
                      );
                    })}
                  </div>

                  {spicedMode === "spiced" && (
                    <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {liveSpices.map((sp) => {
                        const checked = spices.includes(sp.id);
                        const doseGrams = (sp.gramsPerKg * weight) / 1000;
                        const addPrice = doseGrams * sp.pricePerGram;
                        return (
                          <button
                            key={sp.id}
                            type="button"
                            aria-pressed={checked}
                            onClick={() => toggleSpice(sp.id)}
                            className={`flex flex-col justify-between rounded-xl border-2 p-4 text-start transition active:scale-[0.99] ${
                              checked ? "border-green bg-green text-sandy" : "border-n200 bg-sand/40 text-ink hover:border-green/50"
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 font-semibold">
                                  <Leaf className={`h-4 w-4 ${checked ? "text-sandy" : "text-green"}`} />
                                  {sp.name[lang]}
                                </span>
                                <span
                                  className={`grid h-5 w-5 place-items-center rounded-full border ${
                                    checked ? "border-sandy bg-sandy text-green" : "border-n300 text-transparent"
                                  }`}
                                >
                                  <Check className="h-3 w-3" />
                                </span>
                              </div>
                              {sp.hint[lang] && <p className={`mt-1.5 text-xs ${checked ? "text-sandy/85" : "text-n500"}`}>{sp.hint[lang]}</p>}
                            </div>

                            <div className={`mt-3 flex items-center justify-between border-t pt-2 text-xs ${checked ? "border-sandy/20 text-sandy" : "border-n200 text-green"}`}>
                              <span className={checked ? "text-sandy/80" : "text-n500"}>
                                <bdi>{fmtDec(doseGrams)}</bdi> {ar ? "جم" : "g"}
                              </span>
                              <span className="font-bold">
                                +<bdi>{fmtDec(addPrice)}</bdi> {ar ? "ج.م" : "EGP"}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ─────────────── RIGHT: STICKY LIVE BLEND SUMMARY ─────────────── */}
          <aside className="min-w-0 w-full lg:sticky lg:top-24">
            <div className="w-full overflow-hidden rounded-[18px] bg-green text-sandy shadow-[0_24px_50px_-18px_rgba(14,58,51,0.55)]">
              <div className="border-b border-sandy/15 bg-[radial-gradient(circle_at_50%_25%,rgba(205,167,108,0.16),transparent_68%)] px-4 pb-6 pt-6 sm:px-6 sm:pt-7">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-sandy/75">
                  <span>{l({ en: "YOUR LIVE BLEND", ar: "ملخص توليفتك" })}</span>
                  <span>
                    <bdi>{COFFEE_TYPE_LABELS[coffeeType][lang]}</bdi> · <bdi>{formatWeight(weight, lang)}</bdi>
                    {coffeeType === "espresso" ? ` · ${GRIND_LABELS[grind][lang]}` : ""}
                  </span>
                </div>

                <div className="mt-3">
                  <BlendVessel
                    segments={ev.beans.map((b) => ({
                      id: b.bean.id,
                      pct: b.pct,
                      color: roastShade(b.bean.swatch, b.roast),
                      label: b.bean.name[lang],
                    }))}
                    hasSpices={ev.spices.length > 0}
                    totalPct={ev.totalPct}
                  />
                </div>

                {ev.beans.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-xs text-sandy/85">
                    {ev.arabicaPct > 0 && (
                      <span className="rounded-full bg-sandy/12 px-3 py-1">
                        <bdi>{ev.arabicaPct}%</bdi> {FAMILY_LABELS.arabica[lang]}
                      </span>
                    )}
                    {ev.robustaPct > 0 && (
                      <span className="rounded-full bg-sandy/12 px-3 py-1">
                        <bdi>{ev.robustaPct}%</bdi> {FAMILY_LABELS.robusta[lang]}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-5 p-4 sm:p-6">
                <div>
                  <label htmlFor="blend-name" className="block text-xs font-semibold text-sandy/85">
                    {l({ en: "Name your blend (optional)", ar: "سمِّ توليفتك الخاصة (اختياري)" })}
                  </label>
                  <div className="mt-1.5 flex gap-2">
                    <input
                      id="blend-name"
                      type="text"
                      maxLength={48}
                      value={blendName}
                      onChange={(e) => setBlendName(e.target.value)}
                      placeholder={l({ en: "e.g. Morning Majlis", ar: "مثال: خلطة الصباح" })}
                      className="min-w-0 flex-1 rounded-xl border border-sandy/25 bg-sandy/10 px-3.5 py-2.5 text-sm text-sandy placeholder:text-sandy/45 outline-none transition focus:border-sandy"
                    />
                    {ev.beans.length > 0 && (
                      <button
                        type="button"
                        onClick={copyRecipeText}
                        title={l({ en: "Copy blend details", ar: "نسخ تفاصيل التوليفة" })}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-sandy/25 bg-sandy/10 px-3 py-2.5 text-xs font-semibold text-sandy transition hover:bg-sandy hover:text-green"
                      >
                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        {copied ? l({ en: "Copied", ar: "تم النسخ" }) : l({ en: "Copy", ar: "نسخ" })}
                      </button>
                    )}
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-sandy/70">
                    {l({
                      en: "Name your blend so next time you reorder, you can simply message us its name or details on WhatsApp and we'll prepare it right away without rebuilding it each time.",
                      ar: "سمِّ توليفتك باسمك المفضل، ولما تحب تطلب تاني ابعتلنا اسمها أو تفاصيلها وهنجهزهالك ونبعتهالك على طول بدل ما تدخل تصممها كل مرة.",
                    })}
                  </p>
                </div>

                <div className="rounded-xl bg-sandy/10 p-4 text-sm">
                  <div className="flex items-center justify-between border-b border-sandy/15 pb-2.5 text-xs text-sandy/75">
                    <span>{l({ en: "Ingredients & Roasts", ar: "المكونات والتحميص" })}</span>
                    <span>{l({ en: "Weight · Price", ar: "الوزن · السعر" })}</span>
                  </div>

                  {ev.beans.length === 0 ? (
                    <p className="py-4 text-center text-xs text-sandy/65">
                      {l({ en: "No beans selected yet.", ar: "لم تختر محاصيل البن بعد." })}
                    </p>
                  ) : (
                    <ul className="divide-y divide-sandy/10">
                      {ev.beans.map((b) => (
                        <li key={b.bean.id} className="flex items-center justify-between gap-2 py-2.5 text-xs">
                          <div className="min-w-0">
                            <span className="font-semibold text-sandy">
                              <bdi>{b.pct}%</bdi> {b.bean.name[lang]}
                            </span>
                            <span className="ms-1.5 text-sandy/70">({BLEND_ROAST_LABELS[b.roast][lang]})</span>
                          </div>
                          <div className="shrink-0 text-end">
                            <span className="text-sandy/75">
                              <bdi>{formatWeight(b.grams, lang)}</bdi>
                            </span>
                            <span className="mx-1.5 text-sandy/40">·</span>
                            <span className="font-semibold text-sandy">
                              <bdi>{fmtDec(b.subtotal)}</bdi> {ar ? "ج.م" : "EGP"}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}

                  {coffeeType === "turkish" && liveSpices.length > 0 && (
                    <div className="border-t border-sandy/15 pt-2.5 text-xs">
                      {spicedMode === "plain" ? (
                        <div className="flex justify-between text-sandy/80">
                          <span>{l({ en: "Spices", ar: "التحويجة" })}</span>
                          <span>{l({ en: "Plain (no spices)", ar: "سادة (بدون تحويجة)" })}</span>
                        </div>
                      ) : ev.spices.length === 0 ? (
                        <p className="text-[#FFD580]">
                          {l({ en: "Choose at least one spice above, or switch to Plain.", ar: "اختر تحويجة واحدة على الأقل، أو اختر سادة." })}
                        </p>
                      ) : (
                        <ul className="space-y-1.5">
                          {ev.spices.map((s) => (
                            <li key={s.spice.id} className="flex justify-between text-sandy/90">
                              <span>
                                + {s.spice.name[lang]}{" "}
                                <span className="text-sandy/65">
                                  (<bdi>{fmtDec(s.grams)}</bdi> {ar ? "جم" : "g"})
                                </span>
                              </span>
                              <span className="font-semibold">
                                <bdi>{fmtDec(s.subtotal)}</bdi> {ar ? "ج.م" : "EGP"}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-end justify-between gap-4 pt-1">
                  <div>
                    <span className="block text-xs text-sandy/70">
                      {l({ en: "Final pack price", ar: "السعر النهائي للتوليفة" })}
                    </span>
                    <span className="font-editorial text-4xl font-bold text-sandy">
                      <bdi>{money(ev.unitPrice * qty, lang)}</bdi>
                    </span>
                    {qty > 1 && (
                      <span className="ms-2 text-xs text-sandy/70">
                        (<bdi>{money(ev.unitPrice, lang)}</bdi> {l({ en: "each", ar: "للعبوة" })})
                      </span>
                    )}
                    {Math.abs(ev.rawTotal - ev.unitPrice) > 0.001 && (
                      <span className="mt-0.5 block text-[11px] text-sandy/65">
                        {l({
                          en: `Exact sum: EGP ${fmtDec(ev.rawTotal)} per pack`,
                          ar: `تفصيل الحسبة: ${fmtDec(ev.rawTotal)} ج.م للعبوة`,
                        })}
                      </span>
                    )}
                  </div>

                  <div className="inline-flex items-center rounded-full border border-sandy/30 bg-sandy/10">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label={l({ en: "Decrease quantity", ar: "تقليل الكمية" })}
                      className="rounded-full p-2.5 text-sandy transition hover:bg-sandy/15 active:scale-90"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-sandy" aria-live="polite">
                      <bdi>{qty}</bdi>
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(20, q + 1))}
                      aria-label={l({ en: "Increase quantity", ar: "زيادة الكمية" })}
                      className="rounded-full p-2.5 text-sandy transition hover:bg-sandy/15 active:scale-90"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {!canAdd && (
                  <p role="status" className="rounded-xl bg-sandy/12 px-3.5 py-2.5 text-xs text-[#FFD580]">
                    {!weightValid
                      ? l({
                          en: `Enter a weight between ${formatWeight(cfg.minWeight, "en")} and ${formatWeight(cfg.maxWeight, "en")}.`,
                          ar: `أدخل وزناً بين ${formatWeight(cfg.minWeight, "ar")} و ${formatWeight(cfg.maxWeight, "ar")}.`,
                        })
                      : ev.beans.length === 0
                        ? l({ en: "Pick at least one coffee origin to begin.", ar: "اختر محصول بن واحد على الأقل للبدء." })
                        : ev.totalPct !== 100
                          ? pctDiff > 0
                            ? l({
                                en: `Add ${pctDiff}% more so your blend totals 100% before adding to bag.`,
                                ar: `أكمل النسبة المتبقية (${pctDiff}%) ليصبح المجموع 100% قبل الإضافة للسلة.`,
                              })
                            : l({
                                en: `Reduce ratios by ${Math.abs(pctDiff)}% so your blend equals 100%.`,
                                ar: `قلّل النسب بمقدار ${Math.abs(pctDiff)}% ليصبح المجموع 100% بالضبط.`,
                              })
                          : l({
                              en: "Select at least one spice or switch to Plain Turkish coffee.",
                              ar: "اختر إضافة واحدة على الأقل للتحويجة أو اختر قهوة سادة.",
                            })}
                  </p>
                )}

                <button
                  type="button"
                  disabled={!canAdd}
                  onClick={handleAddToBag}
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-sandy px-6 py-4 text-sm font-bold text-green shadow-lg transition hover:bg-white active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>{l({ en: "Add custom blend to bag", ar: "أضف توليفتك إلى السلة" })}</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}
