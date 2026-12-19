"use client";

import { useState } from "react";
import { ExternalLink, Pencil, Plus, RotateCcw, Trash2, X } from "lucide-react";
import Link from "next/link";
import { PageHead, btnDark, btnLight, card, input } from "@/components/admin/AdminShell";
import {
  BLEND_ROAST_LABELS,
  DEFAULT_CUSTOM_BLEND_CONFIG,
  FAMILY_LABELS,
  fmtDec,
  formatWeight,
  type BlendBean,
  type BlendRoast,
  type BlendSpice,
  type CustomBlendConfig,
} from "@/lib/customBlend";
import { askConfirm } from "@/lib/confirm";
import { useLangStore, useLocalized } from "@/lib/i18n";
import { useTrap } from "@/lib/useTrap";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useToastStore } from "@/store/useToastStore";

const SWATCHES = ["#5A3825", "#6B442A", "#4D3122", "#754C30", "#8C5835", "#9E663E", "#AE7448", "#A8432C", "#C1844E", "#0E3A33"];

const blankBean = (): BlendBean => ({
  id: "",
  family: "arabica",
  name: { en: "", ar: "" },
  prices: { medium: 1.0, dark: 1.1 },
  notes: { en: "", ar: "" },
  role: { en: "", ar: "" },
  swatch: "#8C5835",
  active: true,
});

const blankSpice = (): BlendSpice => ({
  id: "",
  name: { en: "", ar: "" },
  gramsPerKg: 10,
  pricePerGram: 1.0,
  hint: { en: "", ar: "" },
  active: true,
});

/* ─────────────────────────── Bean Slide-over Editor ─────────────────────────── */
function BeanEditor({
  initial,
  onSave,
  onClose,
}: {
  initial: BlendBean;
  onSave: (bean: BlendBean) => void;
  onClose: () => void;
}) {
  const trap = useTrap(onClose);
  const l = useLocalized();
  const [b, setB] = useState<BlendBean>(initial);
  const [roastOn, setRoastOn] = useState<Record<BlendRoast, boolean>>({
    light: typeof initial.prices.light === "number" && initial.prices.light > 0,
    medium: typeof initial.prices.medium === "number" && initial.prices.medium > 0,
    dark: typeof initial.prices.dark === "number" && initial.prices.dark > 0,
  });
  const [roastVal, setRoastVal] = useState<Record<BlendRoast, string>>({
    light: initial.prices.light !== undefined ? String(initial.prices.light) : "0.80",
    medium: initial.prices.medium !== undefined ? String(initial.prices.medium) : "1.00",
    dark: initial.prices.dark !== undefined ? String(initial.prices.dark) : "1.10",
  });
  const [err, setErr] = useState("");

  const save = () => {
    if (!b.name.en.trim() || !b.name.ar.trim()) {
      return setErr(l({ en: "Enter the bean name in both English and Arabic.", ar: "أدخل اسم المحصول بالعربية والإنجليزية." }));
    }
    const prices: Partial<Record<BlendRoast, number>> = {};
    for (const r of ["light", "medium", "dark"] as const) {
      if (!roastOn[r]) continue;
      const p = Math.round(Number(roastVal[r]) * 100) / 100;
      if (!Number.isFinite(p) || p <= 0) {
        return setErr(l({ en: `Enter a valid price per gram for ${BLEND_ROAST_LABELS[r].en}.`, ar: `أدخل سعر جرام صحيح لتحميص ${BLEND_ROAST_LABELS[r].ar}.` }));
      }
      prices[r] = p;
    }
    if (Object.keys(prices).length === 0) {
      return setErr(l({ en: "Enable at least one roast level and set its price.", ar: "فعّل درجة تحميص واحدة على الأقل وحدد سعرها." }));
    }
    const id =
      b.id ||
      b.name.en
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") ||
      `bean-${Date.now().toString(36)}`;
    onSave({ ...b, id, prices });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={onClose}>
      <div
        ref={trap}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bean-ed-title"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-xl flex-col bg-[#f7f7f7]"
      >
        <div className="flex items-center justify-between border-b border-[#e1e1e1] bg-white px-5 py-4">
          <h2 id="bean-ed-title" className="text-lg font-semibold">
            {initial.id ? initial.name.en : l({ en: "Add coffee bean", ar: "إضافة محصول بن" })}
          </h2>
          <button onClick={onClose} className="rounded-md p-2 hover:bg-black/5" aria-label={l({ en: "Close", ar: "إغلاق" })}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          <div className={`${card} grid gap-4 p-4 sm:grid-cols-2`}>
            <label className="text-sm font-medium">
              {l({ en: "Bean name (English)", ar: "اسم المحصول (إنجليزي)" })}
              <input
                className={`${input} mt-1`}
                dir="ltr"
                placeholder="Ethiopian Sidamo"
                value={b.name.en}
                onChange={(e) => setB({ ...b, name: { ...b.name, en: e.target.value } })}
              />
            </label>
            <label className="text-sm font-medium">
              {l({ en: "Bean name (Arabic)", ar: "اسم المحصول (عربي)" })}
              <input
                className={`${input} mt-1`}
                dir="rtl"
                placeholder="إثيوبي سيدامو"
                value={b.name.ar}
                onChange={(e) => setB({ ...b, name: { ...b.name, ar: e.target.value } })}
              />
            </label>

            <label className="text-sm font-medium">
              {l({ en: "Bean family", ar: "نوع البن" })}
              <select
                className={`${input} mt-1`}
                value={b.family}
                onChange={(e) => setB({ ...b, family: e.target.value === "robusta" ? "robusta" : "arabica" })}
              >
                <option value="arabica">{l({ en: "Arabica", ar: "أرابيكا" })}</option>
                <option value="robusta">{l({ en: "Robusta", ar: "روبوستا" })}</option>
              </select>
            </label>

            <div className="text-sm font-medium">
              <span>{l({ en: "Visual color swatch", ar: "لون الطبقة البصري" })}</span>
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                {SWATCHES.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setB({ ...b, swatch: hex })}
                    aria-label={hex}
                    style={{ background: hex }}
                    className={`h-6 w-6 rounded-full border-2 transition ${b.swatch === hex ? "scale-110 border-[#1a1a1a]" : "border-white shadow"}`}
                  />
                ))}
                <input
                  type="color"
                  value={b.swatch}
                  onChange={(e) => setB({ ...b, swatch: e.target.value })}
                  className="h-7 w-8 cursor-pointer rounded border border-[#c9c9c9] bg-white p-0.5"
                />
              </div>
            </div>
          </div>

          {/* Roast availability & selling price per gram */}
          <div className={`${card} p-4`}>
            <h3 className="text-sm font-semibold text-[#1a1a1a]">
              {l({ en: "Roast levels & selling price per gram (EGP / g)", ar: "درجات التحميص وسعر البيع للجرام (ج.م / جم)" })}
            </h3>
            <p className="mt-0.5 text-xs text-[#616161]">
              {l({
                en: "Tick only the roasts allowed for this bean and set each roast's selling price per gram.",
                ar: "فعّل درجات التحميص المتاحة لهذا المحصول وحدد سعر الجرام لكل تحميص.",
              })}
            </p>

            <div className="mt-3 space-y-2.5">
              {(["light", "medium", "dark"] as const).map((r) => {
                const enabled = roastOn[r];
                const num = Number(roastVal[r]) || 0;
                return (
                  <div
                    key={r}
                    className={`rounded-lg border p-3 transition ${enabled ? "border-[#1a1a1a] bg-[#fafafa]" : "border-[#e5e5e5] bg-white opacity-70"}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <label className="flex items-center gap-2 text-sm font-semibold">
                        <input
                          type="checkbox"
                          checked={enabled}
                          onChange={(e) => setRoastOn({ ...roastOn, [r]: e.target.checked })}
                          className="h-4 w-4 accent-[#1a1a1a]"
                        />
                        <span>
                          {BLEND_ROAST_LABELS[r].en} · {BLEND_ROAST_LABELS[r].ar}
                        </span>
                      </label>

                      {enabled ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            step="0.05"
                            min="0.05"
                            dir="ltr"
                            value={roastVal[r]}
                            onChange={(e) => setRoastVal({ ...roastVal, [r]: e.target.value })}
                            className={`${input} !w-28 text-center font-semibold`}
                          />
                          <span className="text-xs text-[#616161]">{l({ en: "EGP / g", ar: "ج.م / جم" })}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-[#8a8a8a]">{l({ en: "Not available", ar: "غير متاح" })}</span>
                      )}
                    </div>
                    {enabled && num > 0 && (
                      <p className="mt-1.5 text-[11px] text-[#616161]">
                        {l({
                          en: `Preview: 200 g = EGP ${fmtDec(num * 200)} · 1 kg = EGP ${fmtDec(num * 1000)}`,
                          ar: `معاينة السعر: 200 جم = ${fmtDec(num * 200)} ج.م · 1 كجم = ${fmtDec(num * 1000)} ج.م`,
                        })}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Flavor notes & blend role */}
          <div className={`${card} grid gap-4 p-4 sm:grid-cols-2`}>
            <label className="text-sm font-medium">
              {l({ en: "Flavor & body notes (English)", ar: "النكهة والقوام (إنجليزي)" })}
              <input
                className={`${input} mt-1`}
                dir="ltr"
                placeholder="Chocolate & nuts; balanced body"
                value={b.notes.en}
                onChange={(e) => setB({ ...b, notes: { ...b.notes, en: e.target.value } })}
              />
            </label>
            <label className="text-sm font-medium">
              {l({ en: "Flavor & body notes (Arabic)", ar: "النكهة والقوام (عربي)" })}
              <input
                className={`${input} mt-1`}
                dir="rtl"
                placeholder="شوكولاتة ومكسرات؛ قوام متوازن"
                value={b.notes.ar}
                onChange={(e) => setB({ ...b, notes: { ...b.notes, ar: e.target.value } })}
              />
            </label>
            <label className="text-sm font-medium">
              {l({ en: "Role in blend (English)", ar: "الاستخدام في التوليفة (إنجليزي)" })}
              <input
                className={`${input} mt-1`}
                dir="ltr"
                placeholder="Turkish & espresso; smoothness"
                value={b.role.en}
                onChange={(e) => setB({ ...b, role: { ...b.role, en: e.target.value } })}
              />
            </label>
            <label className="text-sm font-medium">
              {l({ en: "Role in blend (Arabic)", ar: "الاستخدام في التوليفة (عربي)" })}
              <input
                className={`${input} mt-1`}
                dir="rtl"
                placeholder="تركي وإسبريسو؛ نعومة وتوازن"
                value={b.role.ar}
                onChange={(e) => setB({ ...b, role: { ...b.role, ar: e.target.value } })}
              />
            </label>
          </div>

          <label className="flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={b.active !== false}
              onChange={(e) => setB({ ...b, active: e.target.checked })}
              className="h-4 w-4 accent-[#1a1a1a]"
            />
            {l({ en: "Active (available for customers)", ar: "مفعّل (متاح للعملاء في المتجر)" })}
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-[#e1e1e1] bg-white px-5 py-4">
          <button className={btnDark} onClick={save}>
            {l({ en: "Save bean", ar: "حفظ المحصول" })}
          </button>
          <button className={btnLight} onClick={onClose}>
            {l({ en: "Cancel", ar: "إلغاء" })}
          </button>
          {err && (
            <p role="alert" className="text-sm text-[#A8322F]">
              {err}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Spice Slide-over Editor ─────────────────────────── */
function SpiceEditor({
  initial,
  onSave,
  onClose,
}: {
  initial: BlendSpice;
  onSave: (sp: BlendSpice) => void;
  onClose: () => void;
}) {
  const trap = useTrap(onClose);
  const l = useLocalized();
  const [sp, setSp] = useState<BlendSpice>(initial);
  const [doseStr, setDoseStr] = useState(String(initial.gramsPerKg));
  const [priceStr, setPriceStr] = useState(String(initial.pricePerGram));
  const [err, setErr] = useState("");

  const dose = Number(doseStr) || 0;
  const ppg = Number(priceStr) || 0;
  const per200g = (dose * 200) / 1000;
  const cost200 = per200g * ppg;
  const cost1kg = dose * ppg;

  const save = () => {
    if (!sp.name.en.trim() || !sp.name.ar.trim()) {
      return setErr(l({ en: "Enter the spice name in both English and Arabic.", ar: "أدخل اسم الإضافة بالعربية والإنجليزية." }));
    }
    if (dose <= 0) {
      return setErr(l({ en: "Dose per 1 kg must be greater than 0.", ar: "الكمية لكل كيلو يجب أن تكون أكبر من صفر." }));
    }
    if (ppg < 0) {
      return setErr(l({ en: "Price per gram cannot be negative.", ar: "سعر الجرام لا يكون سالباً." }));
    }
    const id =
      sp.id ||
      sp.name.en
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") ||
      `spice-${Date.now().toString(36)}`;
    onSave({
      ...sp,
      id,
      gramsPerKg: Math.round(dose * 100) / 100,
      pricePerGram: Math.round(ppg * 100) / 100,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={onClose}>
      <div
        ref={trap}
        role="dialog"
        aria-modal="true"
        aria-labelledby="spice-ed-title"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-lg flex-col bg-[#f7f7f7]"
      >
        <div className="flex items-center justify-between border-b border-[#e1e1e1] bg-white px-5 py-4">
          <h2 id="spice-ed-title" className="text-lg font-semibold">
            {initial.id ? initial.name.en : l({ en: "Add Turkish spice / add-on", ar: "إضافة تحويجة" })}
          </h2>
          <button onClick={onClose} className="rounded-md p-2 hover:bg-black/5" aria-label={l({ en: "Close", ar: "إغلاق" })}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          <div className={`${card} grid gap-4 p-4 sm:grid-cols-2`}>
            <label className="text-sm font-medium">
              {l({ en: "Name (English)", ar: "اسم الإضافة (إنجليزي)" })}
              <input
                className={`${input} mt-1`}
                dir="ltr"
                placeholder="Cardamom Seeds"
                value={sp.name.en}
                onChange={(e) => setSp({ ...sp, name: { ...sp.name, en: e.target.value } })}
              />
            </label>
            <label className="text-sm font-medium">
              {l({ en: "Name (Arabic)", ar: "اسم الإضافة (عربي)" })}
              <input
                className={`${input} mt-1`}
                dir="rtl"
                placeholder="بذر حبهان"
                value={sp.name.ar}
                onChange={(e) => setSp({ ...sp, name: { ...sp.name, ar: e.target.value } })}
              />
            </label>
            <label className="text-sm font-medium sm:col-span-2">
              {l({ en: "Short aroma description (English)", ar: "وصف مختصر للنكهة (إنجليزي)" })}
              <input
                className={`${input} mt-1`}
                dir="ltr"
                placeholder="Classic warm aromatic cardamom"
                value={sp.hint.en}
                onChange={(e) => setSp({ ...sp, hint: { ...sp.hint, en: e.target.value } })}
              />
            </label>
            <label className="text-sm font-medium sm:col-span-2">
              {l({ en: "Short aroma description (Arabic)", ar: "وصف مختصر للنكهة (عربي)" })}
              <input
                className={`${input} mt-1`}
                dir="rtl"
                placeholder="عطر شرقي دافئ وكلاسيكي"
                value={sp.hint.ar}
                onChange={(e) => setSp({ ...sp, hint: { ...sp.hint, ar: e.target.value } })}
              />
            </label>
          </div>

          <div className={`${card} grid gap-4 p-4 sm:grid-cols-2`}>
            <label className="text-sm font-medium">
              {l({ en: "Dose (grams per 1 kg coffee)", ar: "الكمية (جرام لكل 1 كجم بن)" })}
              <input
                type="number"
                step="1"
                min="0.5"
                dir="ltr"
                className={`${input} mt-1`}
                value={doseStr}
                onChange={(e) => setDoseStr(e.target.value)}
              />
            </label>
            <label className="text-sm font-medium">
              {l({ en: "Selling price per gram (EGP / g)", ar: "سعر الجرام (ج.م / جم)" })}
              <input
                type="number"
                step="0.05"
                min="0"
                dir="ltr"
                className={`${input} mt-1`}
                value={priceStr}
                onChange={(e) => setPriceStr(e.target.value)}
              />
            </label>

            <div className="rounded-lg bg-[#f3f3f3] p-3 text-xs text-[#303030] sm:col-span-2">
              <p className="font-semibold text-[#1a1a1a]">{l({ en: "Automatic price preview:", ar: "معاينة السعر التلقائية:" })}</p>
              <p className="mt-1">
                • {l({ en: "Per 200 g coffee:", ar: "لكل 200 جم بن:" })} <strong><bdi>{fmtDec(per200g)}</bdi> g</strong> ={" "}
                <strong>+<bdi>{fmtDec(cost200)}</bdi> EGP</strong>
              </p>
              <p className="mt-0.5">
                • {l({ en: "Per 1 kg coffee:", ar: "لكل 1 كجم بن:" })} <strong><bdi>{fmtDec(dose)}</bdi> g</strong> ={" "}
                <strong>+<bdi>{fmtDec(cost1kg)}</bdi> EGP</strong>
              </p>
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={sp.active !== false}
              onChange={(e) => setSp({ ...sp, active: e.target.checked })}
              className="h-4 w-4 accent-[#1a1a1a]"
            />
            {l({ en: "Active", ar: "مفعّل" })}
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-[#e1e1e1] bg-white px-5 py-4">
          <button className={btnDark} onClick={save}>
            {l({ en: "Save spice", ar: "حفظ الإضافة" })}
          </button>
          <button className={btnLight} onClick={onClose}>
            {l({ en: "Cancel", ar: "إلغاء" })}
          </button>
          {err && (
            <p role="alert" className="text-sm text-[#A8322F]">
              {err}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Main Admin Page ─────────────────────────── */
export default function AdminCustomBlendPage() {
  const l = useLocalized();
  const lang = useLangStore((s) => s.lang);
  const cfg = useCatalogStore((s) => s.customBlend);
  const saveCfg = useCatalogStore((s) => s.updateCustomBlend);
  const push = useToastStore((s) => s.push);

  const [tab, setTab] = useState<"beans" | "spices" | "settings">("beans");
  const [editBean, setEditBean] = useState<BlendBean | null>(null);
  const [editSpice, setEditSpice] = useState<BlendSpice | null>(null);

  const [weightsDraft, setWeightsDraft] = useState({
    min: String(cfg.minWeight),
    max: String(cfg.maxWeight),
    def: String(cfg.defaultWeight),
    quick: cfg.quickWeights.join(", "),
  });

  const persist = async (next: CustomBlendConfig, toastMsg: { en: string; ar: string }) => {
    const err = await saveCfg(next);
    if (!err) push(l(toastMsg));
  };

  const upsertBean = (bean: BlendBean) => {
    const exists = cfg.beans.some((x) => x.id === bean.id);
    const beans = exists ? cfg.beans.map((x) => (x.id === bean.id ? bean : x)) : [...cfg.beans, bean];
    void persist({ ...cfg, beans }, { en: "Coffee bean saved", ar: "تم حفظ محصول البن" });
    setEditBean(null);
  };

  const deleteBean = (bean: BlendBean) => {
    void askConfirm({
      title: l({ en: `Delete ${bean.name.en}?`, ar: `حذف ${bean.name.ar}؟` }),
      confirmLabel: l({ en: "Delete", ar: "حذف" }),
      cancelLabel: l({ en: "Cancel", ar: "إلغاء" }),
      danger: true,
    }).then((ok) => {
      if (!ok) return;
      const prev = cfg.beans;
      void saveCfg({ ...cfg, beans: prev.filter((x) => x.id !== bean.id) });
      push(l({ en: `${bean.name.en} deleted`, ar: `تم حذف ${bean.name.ar}` }), "ok", {
        label: l({ en: "Undo", ar: "تراجع" }),
        run: () => void saveCfg({ ...cfg, beans: prev }),
      });
    });
  };

  const upsertSpice = (sp: BlendSpice) => {
    const exists = cfg.spices.some((x) => x.id === sp.id);
    const spices = exists ? cfg.spices.map((x) => (x.id === sp.id ? sp : x)) : [...cfg.spices, sp];
    void persist({ ...cfg, spices }, { en: "Spice saved", ar: "تم حفظ التحويجة" });
    setEditSpice(null);
  };

  const deleteSpice = (sp: BlendSpice) => {
    void askConfirm({
      title: l({ en: `Delete ${sp.name.en}?`, ar: `حذف ${sp.name.ar}؟` }),
      confirmLabel: l({ en: "Delete", ar: "حذف" }),
      cancelLabel: l({ en: "Cancel", ar: "إلغاء" }),
      danger: true,
    }).then((ok) => {
      if (!ok) return;
      const prev = cfg.spices;
      void saveCfg({ ...cfg, spices: prev.filter((x) => x.id !== sp.id) });
      push(l({ en: `${sp.name.en} deleted`, ar: `تم حذف ${sp.name.ar}` }), "ok", {
        label: l({ en: "Undo", ar: "تراجع" }),
        run: () => void saveCfg({ ...cfg, spices: prev }),
      });
    });
  };

  const saveWeightsAndFlags = () => {
    const minWeight = Math.max(10, Math.round(Number(weightsDraft.min) || 50));
    const maxWeight = Math.max(minWeight, Math.round(Number(weightsDraft.max) || 10000));
    const defaultWeight = Math.min(maxWeight, Math.max(minWeight, Math.round(Number(weightsDraft.def) || 200)));
    const quickWeights = weightsDraft.quick
      .split(/[,،\s]+/)
      .map((x) => Math.round(Number(x)))
      .filter((x) => x >= minWeight && x <= maxWeight);
    void persist(
      {
        ...cfg,
        minWeight,
        maxWeight,
        defaultWeight,
        quickWeights: quickWeights.length > 0 ? [...new Set(quickWeights)].sort((a, b) => a - b) : [defaultWeight],
      },
      { en: "Weight settings saved", ar: "تم حفظ إعدادات الأوزان" },
    );
  };

  const restoreDefaults = () => {
    void askConfirm({
      title: l({ en: "Restore original DIWAN custom blend defaults?", ar: "استعادة بيانات وأسعار التوليفة الافتراضية؟" }),
      body: l({
        en: "This resets all beans, roast prices, spices and weights to the reference table.",
        ar: "سيتم إعادة المحاصيل وأسعار التحميص والتحويجات والأوزان إلى الجدول الأصلي.",
      }),
      confirmLabel: l({ en: "Restore", ar: "استعادة" }),
      cancelLabel: l({ en: "Cancel", ar: "إلغاء" }),
      danger: true,
    }).then((ok) => {
      if (!ok) return;
      setWeightsDraft({
        min: String(DEFAULT_CUSTOM_BLEND_CONFIG.minWeight),
        max: String(DEFAULT_CUSTOM_BLEND_CONFIG.maxWeight),
        def: String(DEFAULT_CUSTOM_BLEND_CONFIG.defaultWeight),
        quick: DEFAULT_CUSTOM_BLEND_CONFIG.quickWeights.join(", "),
      });
      void persist(DEFAULT_CUSTOM_BLEND_CONFIG, { en: "Defaults restored", ar: "تمت استعادة الإعدادات الافتراضية" });
    });
  };

  return (
    <>
      <PageHead
        title={l({ en: "Custom Blend Studio", ar: "إدارة التوليفة الخاصة" })}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/en/custom-blend" target="_blank" className={`${btnLight} inline-flex items-center gap-1.5`}>
              <span>{l({ en: "Preview studio", ar: "معاينة الصفحة" })}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            {tab === "beans" && (
              <button className={btnDark} onClick={() => setEditBean(blankBean())}>
                <Plus className="me-1 inline h-4 w-4" />
                {l({ en: "Add coffee bean", ar: "إضافة محصول بن" })}
              </button>
            )}
            {tab === "spices" && (
              <button className={btnDark} onClick={() => setEditSpice(blankSpice())}>
                <Plus className="me-1 inline h-4 w-4" />
                {l({ en: "Add spice", ar: "إضافة تحويجة" })}
              </button>
            )}
          </div>
        }
      />

      <p className="mb-5 max-w-3xl text-sm text-[#616161]">
        {l({
          en: "Control every coffee bean, allowed roast levels, per-gram roast prices, Turkish spices, and weight presets shown in the Custom Blend Studio.",
          ar: "تحكم كامل في محاصيل البن، درجات التحميص المتاحة، أسعار الجرام لكل تحميص، إضافات التحويجة، والأوزان المتاحة.",
        })}
      </p>

      {/* Tabs */}
      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {(
          [
            { id: "beans", en: `Coffee Beans (${cfg.beans.length})`, ar: `محاصيل البن (${cfg.beans.length})` },
            { id: "spices", en: `Spices & Add-ons (${cfg.spices.length})`, ar: `التحويجات (${cfg.spices.length})` },
            { id: "settings", en: "Weights & Types", ar: "الأوزان والإعدادات" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              tab === t.id ? "bg-[#1a1a1a] text-white" : "bg-white text-[#303030] shadow-[0_0_0_1px_#e1e1e1] hover:bg-[#fafafa]"
            }`}
          >
            {l(t)}
          </button>
        ))}
      </div>

      {/* ─────────────── TAB 1: COFFEE BEANS ─────────────── */}
      {tab === "beans" && (
        <div className={`${card} overflow-x-auto`}>
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="border-b border-[#e1e1e1] text-xs text-[#616161]">
                {[
                  { en: "Bean", ar: "المحصول" },
                  { en: "Family", ar: "النوع" },
                  { en: "Light (EGP/g)", ar: "فاتح (ج.م/جم)" },
                  { en: "Medium (EGP/g)", ar: "وسط (ج.م/جم)" },
                  { en: "Dark (EGP/g)", ar: "غامق (ج.م/جم)" },
                  { en: "Notes", ar: "النكهة والقوام" },
                  { en: "Status", ar: "الحالة" },
                ].map((h) => (
                  <th key={h.en} className="p-3 text-start font-medium">
                    {l(h)}
                  </th>
                ))}
                <th />
              </tr>
            </thead>
            <tbody>
              {cfg.beans.map((b) => (
                <tr key={b.id} className="border-b border-[#f0f0f0] last:border-0 hover:bg-[#fafafa]">
                  <td className="p-3">
                    <button onClick={() => setEditBean(b)} className="inline-flex items-center gap-2 font-semibold hover:underline">
                      <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: b.swatch }} />
                      <span>{b.name[lang]}</span>
                    </button>
                  </td>
                  <td className="p-3">
                    <span className="rounded-md bg-[#f0f0f0] px-2 py-0.5 text-xs font-medium">{FAMILY_LABELS[b.family][lang]}</span>
                  </td>
                  <td className="p-3 font-medium">
                    <bdi>{b.prices.light ? `${fmtDec(b.prices.light)}` : "—"}</bdi>
                  </td>
                  <td className="p-3 font-medium">
                    <bdi>{b.prices.medium ? `${fmtDec(b.prices.medium)}` : "—"}</bdi>
                  </td>
                  <td className="p-3 font-medium">
                    <bdi>{b.prices.dark ? `${fmtDec(b.prices.dark)}` : "—"}</bdi>
                  </td>
                  <td className="max-w-[15rem] truncate p-3 text-xs text-[#616161]">{b.notes[lang] || "—"}</td>
                  <td className="p-3">
                    <button
                      onClick={() =>
                        void persist(
                          { ...cfg, beans: cfg.beans.map((x) => (x.id === b.id ? { ...x, active: x.active === false } : x)) },
                          { en: "Status updated", ar: "تم تحديث الحالة" },
                        )
                      }
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        b.active !== false ? "bg-[#cdfee1] text-[#0c5132]" : "bg-[#e3e3e3] text-[#4a4a4a]"
                      }`}
                    >
                      {b.active !== false ? l({ en: "Active", ar: "مفعّل" }) : l({ en: "Off", ar: "متوقف" })}
                    </button>
                  </td>
                  <td className="whitespace-nowrap p-3 text-end">
                    <button
                      onClick={() => setEditBean(b)}
                      className="rounded-md p-2 text-[#4a4a4a] hover:bg-black/5"
                      aria-label={l({ en: `Edit ${b.name.en}`, ar: `تعديل ${b.name.ar}` })}
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => deleteBean(b)}
                      className="rounded-md p-2 text-[#A8322F] hover:bg-[#A8322F]/10"
                      aria-label={l({ en: `Delete ${b.name.en}`, ar: `حذف ${b.name.ar}` })}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ─────────────── TAB 2: SPICES & ADD-ONS ─────────────── */}
      {tab === "spices" && (
        <div className={`${card} overflow-x-auto`}>
          <table className="w-full min-w-[700px] text-sm">
            <thead>
              <tr className="border-b border-[#e1e1e1] text-xs text-[#616161]">
                {[
                  { en: "Spice / Add-on", ar: "الإضافة" },
                  { en: "Dose / 1 kg", ar: "جرام لكل كجم" },
                  { en: "Price / g", ar: "سعر الجرام" },
                  { en: "+ Price (200 g)", ar: "إضافة 200 جم" },
                  { en: "+ Price (1 kg)", ar: "إضافة 1 كجم" },
                  { en: "Status", ar: "الحالة" },
                ].map((h) => (
                  <th key={h.en} className="p-3 text-start font-medium">
                    {l(h)}
                  </th>
                ))}
                <th />
              </tr>
            </thead>
            <tbody>
              {cfg.spices.map((sp) => {
                const add200 = ((sp.gramsPerKg * 200) / 1000) * sp.pricePerGram;
                const add1kg = sp.gramsPerKg * sp.pricePerGram;
                return (
                  <tr key={sp.id} className="border-b border-[#f0f0f0] last:border-0 hover:bg-[#fafafa]">
                    <td className="p-3">
                      <button onClick={() => setEditSpice(sp)} className="font-semibold hover:underline">
                        {sp.name[lang]}
                      </button>
                      {sp.hint[lang] && <span className="block text-xs text-[#616161]">{sp.hint[lang]}</span>}
                    </td>
                    <td className="p-3">
                      <bdi>{fmtDec(sp.gramsPerKg)}</bdi> {lang === "ar" ? "جم" : "g"}
                    </td>
                    <td className="p-3">
                      <bdi>{fmtDec(sp.pricePerGram)}</bdi> {lang === "ar" ? "ج.م" : "EGP"}
                    </td>
                    <td className="p-3 font-semibold">
                      +<bdi>{fmtDec(add200)}</bdi> {lang === "ar" ? "ج.م" : "EGP"}
                    </td>
                    <td className="p-3 font-semibold">
                      +<bdi>{fmtDec(add1kg)}</bdi> {lang === "ar" ? "ج.م" : "EGP"}
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() =>
                          void persist(
                            { ...cfg, spices: cfg.spices.map((x) => (x.id === sp.id ? { ...x, active: x.active === false } : x)) },
                            { en: "Status updated", ar: "تم تحديث الحالة" },
                          )
                        }
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          sp.active !== false ? "bg-[#cdfee1] text-[#0c5132]" : "bg-[#e3e3e3] text-[#4a4a4a]"
                        }`}
                      >
                        {sp.active !== false ? l({ en: "Active", ar: "مفعّل" }) : l({ en: "Off", ar: "متوقف" })}
                      </button>
                    </td>
                    <td className="whitespace-nowrap p-3 text-end">
                      <button
                        onClick={() => setEditSpice(sp)}
                        className="rounded-md p-2 text-[#4a4a4a] hover:bg-black/5"
                        aria-label={l({ en: `Edit ${sp.name.en}`, ar: `تعديل ${sp.name.ar}` })}
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => deleteSpice(sp)}
                        className="rounded-md p-2 text-[#A8322F] hover:bg-[#A8322F]/10"
                        aria-label={l({ en: `Delete ${sp.name.en}`, ar: `حذف ${sp.name.ar}` })}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* ─────────────── TAB 3: STUDIO SETTINGS & PRESETS ─────────────── */}
      {tab === "settings" && (
        <div className="space-y-5">
          {/* Studio Availability & Coffee Types */}
          <section className={`${card} space-y-4 p-5`}>
            <h2 className="text-base font-semibold text-[#1a1a1a]">
              {l({ en: "Availability & coffee types", ar: "تفعيل القسم وأنواع القهوة المتاحة" })}
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="flex items-center gap-2.5 rounded-lg border border-[#e5e5e5] p-3 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={cfg.enabled}
                  onChange={(e) => void persist({ ...cfg, enabled: e.target.checked }, { en: "Updated", ar: "تم التحديث" })}
                  className="h-4 w-4 accent-[#1a1a1a]"
                />
                {l({ en: "Custom Blend Studio active", ar: "تفعيل قسم صمّم توليفتك" })}
              </label>
              <label className="flex items-center gap-2.5 rounded-lg border border-[#e5e5e5] p-3 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={cfg.enableTurkish}
                  onChange={(e) => {
                    if (!e.target.checked && !cfg.enableEspresso) return;
                    void persist({ ...cfg, enableTurkish: e.target.checked }, { en: "Updated", ar: "تم التحديث" });
                  }}
                  className="h-4 w-4 accent-[#1a1a1a]"
                />
                {l({ en: "Allow Turkish Coffee", ar: "إتاحة القهوة التركي" })}
              </label>
              <label className="flex items-center gap-2.5 rounded-lg border border-[#e5e5e5] p-3 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={cfg.enableEspresso}
                  onChange={(e) => {
                    if (!e.target.checked && !cfg.enableTurkish) return;
                    void persist({ ...cfg, enableEspresso: e.target.checked }, { en: "Updated", ar: "تم التحديث" });
                  }}
                  className="h-4 w-4 accent-[#1a1a1a]"
                />
                {l({ en: "Allow Espresso", ar: "إتاحة الإسبريسو" })}
              </label>
            </div>
          </section>

          {/* Weights Configuration */}
          <section className={`${card} space-y-4 p-5`}>
            <h2 className="text-base font-semibold text-[#1a1a1a]">
              {l({ en: "Weight limits & quick-select buttons", ar: "حدود الأوزان وأزرار الاختيار السريع" })}
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="text-sm font-medium">
                {l({ en: "Minimum weight (g)", ar: "أقل وزن مسموح (جرام)" })}
                <input
                  type="number"
                  min={10}
                  dir="ltr"
                  className={`${input} mt-1`}
                  value={weightsDraft.min}
                  onChange={(e) => setWeightsDraft({ ...weightsDraft, min: e.target.value })}
                />
              </label>
              <label className="text-sm font-medium">
                {l({ en: "Maximum weight (g)", ar: "أقصى وزن مسموح (جرام)" })}
                <input
                  type="number"
                  min={50}
                  dir="ltr"
                  className={`${input} mt-1`}
                  value={weightsDraft.max}
                  onChange={(e) => setWeightsDraft({ ...weightsDraft, max: e.target.value })}
                />
              </label>
              <label className="text-sm font-medium">
                {l({ en: "Default weight (g)", ar: "الوزن الافتراضي (جرام)" })}
                <input
                  type="number"
                  min={50}
                  dir="ltr"
                  className={`${input} mt-1`}
                  value={weightsDraft.def}
                  onChange={(e) => setWeightsDraft({ ...weightsDraft, def: e.target.value })}
                />
              </label>
            </div>

            <label className="block text-sm font-medium">
              {l({
                en: "Quick-pick weight buttons in grams (comma separated — 1000 automatically displays as 1 kg / 1 كجم)",
                ar: "أزرار الأوزان السريعة بالجرام مفصولة بفاصلة (1000 تظهر تلقائياً 1 كجم)",
              })}
              <input
                dir="ltr"
                className={`${input} mt-1`}
                value={weightsDraft.quick}
                onChange={(e) => setWeightsDraft({ ...weightsDraft, quick: e.target.value })}
                placeholder="200, 250, 500, 1000"
              />
            </label>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#616161]">{l({ en: "Button preview:", ar: "معاينة الأزرار:" })}</span>
              {weightsDraft.quick
                .split(/[,،\s]+/)
                .map((x) => Math.round(Number(x)))
                .filter((x) => x > 0)
                .map((w, idx) => (
                  <span key={`${w}-${idx}`} className="rounded-md bg-[#f0f0f0] px-2.5 py-1 font-semibold text-[#1a1a1a]">
                    <bdi>{formatWeight(w, lang)}</bdi>
                  </span>
                ))}
            </div>

            <div>
              <button className={btnDark} onClick={saveWeightsAndFlags}>
                {l({ en: "Save weight settings", ar: "حفظ إعدادات الأوزان" })}
              </button>
            </div>
          </section>

          {/* Danger / Reset Zone */}
          <section className={`${card} flex flex-wrap items-center justify-between gap-3 p-5`}>
            <div>
              <h2 className="text-sm font-semibold text-[#1a1a1a]">
                {l({ en: "Reset to reference table", ar: "استعادة الجدول الافتراضي" })}
              </h2>
              <p className="text-xs text-[#616161]">
                {l({
                  en: "Restore the original 9 beans, roast prices, 5 spices and default weights.",
                  ar: "إعادة المحاصيل التسعة وأسعار التحميص والتحويجات الخمسة إلى القيم الأصلية.",
                })}
              </p>
            </div>
            <button onClick={restoreDefaults} className={`${btnLight} inline-flex items-center gap-1.5 text-[#A8322F]`}>
              <RotateCcw className="h-4 w-4" />
              {l({ en: "Restore defaults", ar: "استعادة الافتراضي" })}
            </button>
          </section>
        </div>
      )}

      {editBean && <BeanEditor initial={editBean} onSave={upsertBean} onClose={() => setEditBean(null)} />}
      {editSpice && <SpiceEditor initial={editSpice} onSave={upsertSpice} onClose={() => setEditSpice(null)} />}
    </>
  );
}
