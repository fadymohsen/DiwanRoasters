"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, MapPin, Search, X } from "lucide-react";
import { SHIPPING_AREAS, type ShippingArea } from "@/data/shipping";
import { findRate } from "@/lib/pricing";
import { money } from "@/lib/format";
import { useLangStore, useLocalized } from "@/lib/i18n";
import type { ShippingRate } from "@/lib/types";

export interface SelectedArea {
  en: string;
  ar: string;
  rateId: string;
  price: number;
  eta: { en: string; ar: string };
  needsCity: boolean;
}

function normSearch(s: string) {
  return s
    .trim()
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}

interface Props {
  id: string;
  rates: ShippingRate[];
  value: SelectedArea | null;
  onChange: (area: SelectedArea) => void;
  onBlur?: () => void;
  invalid?: boolean;
  describedBy?: string;
}

export default function CitySelect({ id, rates, value, onChange, onBlur, invalid, describedBy }: Props) {
  const l = useLocalized();
  const lang = useLangStore((s) => s.lang);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const activeRates = useMemo(() => rates.filter((r) => r.active), [rates]);

  /** Group selectable areas by active shipping rate so admin edits to prices/zones reflect immediately. */
  const groups = useMemo(() => {
    const byRate = new Map<string, { rate: ShippingRate; items: SelectedArea[] }>();
    for (const r of activeRates) byRate.set(r.id, { rate: r, items: [] });

    for (const a of SHIPPING_AREAS as ShippingArea[]) {
      const matched = findRate(activeRates, a.en) ?? findRate(activeRates, a.ar);
      if (!matched) continue;
      byRate.get(matched.id)?.items.push({
        en: a.en,
        ar: a.ar,
        rateId: matched.id,
        price: matched.price,
        eta: matched.eta,
        needsCity: !!a.needsCity,
      });
    }

    // Any custom zone added later in /admin/shipping still shows up automatically.
    for (const r of activeRates) {
      const bucket = byRate.get(r.id);
      if (bucket && bucket.items.length === 0) {
        const firstMatch = r.cities.find((c) => c !== "*") ?? r.name.en;
        bucket.items.push({
          en: r.name.en || firstMatch,
          ar: r.name.ar || firstMatch,
          rateId: r.id,
          price: r.price,
          eta: r.eta,
          needsCity: false,
        });
      }
    }

    return [...byRate.values()].filter((g) => g.items.length > 0);
  }, [activeRates]);

  const filtered = useMemo(() => {
    const nq = normSearch(q);
    if (!nq) return groups;
    return groups
      .map((g) => ({
        ...g,
        items: g.items.filter((a) => normSearch(a.en).includes(nq) || normSearch(a.ar).includes(nq)),
      }))
      .filter((g) => g.items.length > 0);
  }, [groups, q]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
        onBlur?.();
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        onBlur?.();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => searchRef.current?.focus(), 40);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [open, onBlur]);

  const pick = (area: SelectedArea) => {
    onChange(area);
    setOpen(false);
    setQ("");
  };

  return (
    <div ref={rootRef} className="relative mt-1.5">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        data-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border bg-n100 px-4 py-3 text-start text-sm font-normal outline-none transition focus:ring-2 ${
          invalid
            ? "border-[#A8322F] focus:ring-[#A8322F]/20"
            : open
              ? "border-green ring-2 ring-green/20"
              : "border-n300 hover:border-green/60 focus:border-green focus:ring-green/20"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <MapPin className={`h-4 w-4 shrink-0 ${value ? "text-carnelian" : "text-n400"}`} />
          <span className={`truncate ${value ? "font-medium text-ink" : "text-n400"}`}>
            {value ? value[lang] : l({ en: "Choose governorate or area", ar: "اختر المحافظة أو المنطقة" })}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-2">
          {value && (
            <span className="rounded-full bg-green/10 px-2.5 py-0.5 text-xs font-semibold text-green">
              <bdi>{money(value.price, lang)}</bdi>
            </span>
          )}
          <ChevronDown className={`h-4 w-4 text-green transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 z-40 mt-2 overflow-hidden rounded-2xl border border-green/20 bg-n100 shadow-xl"
          >
            <div className="border-b border-n200 bg-sandy/60 p-2.5">
              <div className="relative flex items-center">
                <Search className="pointer-events-none absolute start-3 h-4 w-4 text-n400" />
                <input
                  ref={searchRef}
                  type="text"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={l({ en: "Search your area...", ar: "ابحث عن منطقتك..." })}
                  className="w-full rounded-xl border border-n300 bg-n100 py-2 pe-8 ps-9 text-sm font-normal text-ink outline-none transition placeholder:text-n400 focus:border-green focus:ring-2 focus:ring-green/15"
                />
                {q && (
                  <button
                    type="button"
                    onClick={() => setQ("")}
                    aria-label={l({ en: "Clear search", ar: "مسح البحث" })}
                    className="absolute end-2 rounded-full p-1 text-n400 hover:bg-black/5 hover:text-ink"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div
              role="listbox"
              data-lenis-prevent
              className="max-h-72 overflow-y-auto overscroll-contain p-1.5"
            >
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center text-sm text-n400">
                  {l({ en: "No matching area found.", ar: "لم يتم العثور على منطقة مطابقة." })}
                </p>
              ) : (
                filtered.map(({ rate, items }) => (
                  <div key={rate.id} className="mb-1.5 last:mb-0">
                    <div className="sticky top-0 z-10 flex items-center justify-between gap-2 rounded-lg bg-sandy/95 px-3 py-1.5 text-[11px] font-semibold text-green backdrop-blur-sm">
                      <span className="truncate">{rate.name[lang]}</span>
                      <span className="shrink-0 rounded-full bg-green px-2 py-0.5 text-[11px] font-semibold text-sandy">
                        <bdi>{money(rate.price, lang)}</bdi>
                      </span>
                    </div>
                    <ul className="mt-1 space-y-0.5">
                      {items.map((area) => {
                        const selected = value?.en === area.en && value?.rateId === area.rateId;
                        return (
                          <li key={`${area.rateId}:${area.en}`}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={selected}
                              onClick={() => pick(area)}
                              className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-start text-sm transition ${
                                selected
                                  ? "bg-green font-semibold text-sandy"
                                  : "text-ink hover:bg-sandy/80 hover:text-green"
                              }`}
                            >
                              <span className="truncate">{area[lang]}</span>
                              <span className="flex shrink-0 items-center gap-2">
                                {selected && <Check className="h-4 w-4 text-sandy" />}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
