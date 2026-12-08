"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, MapPin } from "lucide-react";
import { useLocalized } from "@/lib/i18n";

interface District {
  en: string;
  ar: string;
}

interface Props {
  id: string;
  districts: District[];
  value: string;
  onChange: (label: string) => void;
  onBlur?: () => void;
  invalid?: boolean;
  describedBy?: string;
  lang: "en" | "ar";
}

export default function DistrictSelect({ id, districts, value, onChange, onBlur, invalid, describedBy, lang }: Props) {
  const l = useLocalized();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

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
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onBlur]);

  const pick = (label: string) => {
    onChange(label);
    setOpen(false);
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
            {value || l({ en: "Select a district…", ar: "اختر الحي…" })}
          </span>
        </span>
        <span className="ms-2 me-1 shrink-0">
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
            <ul
              role="listbox"
              data-lenis-prevent
              className="max-h-64 overflow-y-auto overscroll-contain p-1.5"
            >
              {districts.map((d) => {
                const label = d[lang];
                const selected = value === label;
                return (
                  <li key={d.en}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => pick(label)}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-start text-sm transition ${
                        selected
                          ? "bg-green font-semibold text-sandy"
                          : "text-ink hover:bg-sandy/80 hover:text-green"
                      }`}
                    >
                      <span className="truncate">{label}</span>
                      {selected && <Check className="h-4 w-4 shrink-0 text-sandy" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
