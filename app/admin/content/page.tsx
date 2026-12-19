"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, Plus, RotateCcw, Trash2 } from "lucide-react";
import { PageHead, btnDark, btnLight, card, input } from "@/components/admin/AdminShell";
import { ImageGallery } from "@/components/admin/ImageField";

function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (url: string) => void }) {
  return (
    <div className="space-y-1.5">
      <p className="text-sm font-semibold text-[#1a1a1a]">{label}</p>
      <ImageGallery images={value ? [value] : []} max={1} onChange={(next) => onChange(next[0] ?? "")} />
    </div>
  );
}
import { askConfirm } from "@/lib/confirm";
import { useLocalized } from "@/lib/i18n";
import { DEFAULT_SITE_CONTENT, type SiteContent, type StoryValueItem } from "@/lib/siteContent";
import type { Bi } from "@/lib/types";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useToastStore } from "@/store/useToastStore";

function BiInput({
  label,
  value,
  onChange,
  multiline,
  rows = 3,
}: {
  label: string;
  value: Bi;
  onChange: (next: Bi) => void;
  multiline?: boolean;
  rows?: number;
}) {
  const l = useLocalized();
  return (
    <div className="space-y-1.5">
      <p className="text-sm font-semibold text-[#1a1a1a]">{label}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-xs font-medium text-[#616161]">
          {l({ en: "English", ar: "الإنجليزية" })}
          {multiline ? (
            <textarea
              rows={rows}
              dir="ltr"
              className={`${input} mt-1`}
              value={value.en}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
            />
          ) : (
            <input
              dir="ltr"
              className={`${input} mt-1`}
              value={value.en}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
            />
          )}
        </label>
        <label className="text-xs font-medium text-[#616161]">
          {l({ en: "Arabic", ar: "العربية" })}
          {multiline ? (
            <textarea
              rows={rows}
              dir="rtl"
              className={`${input} mt-1`}
              value={value.ar}
              onChange={(e) => onChange({ ...value, ar: e.target.value })}
            />
          ) : (
            <input
              dir="rtl"
              className={`${input} mt-1`}
              value={value.ar}
              onChange={(e) => onChange({ ...value, ar: e.target.value })}
            />
          )}
        </label>
      </div>
    </div>
  );
}

export default function AdminContentPage() {
  const l = useLocalized();
  const saved = useCatalogStore((s) => s.siteContent);
  const saveContent = useCatalogStore((s) => s.updateSiteContent);
  const push = useToastStore((s) => s.push);

  const [tab, setTab] = useState<"story" | "categories" | "custom-blend" | "business">("story");
  const [draft, setDraft] = useState<SiteContent>(saved);
  const [busy, setBusy] = useState(false);

  const patchStory = (patch: Partial<SiteContent["storyPage"]>) =>
    setDraft((d) => ({ ...d, storyPage: { ...d.storyPage, ...patch } }));

  const updateValue = (idx: number, patch: Partial<StoryValueItem>) =>
    patchStory({
      values: draft.storyPage.values.map((v, i) => (i === idx ? { ...v, ...patch } : v)),
    });

  const addValue = () =>
    patchStory({
      values: [...draft.storyPage.values, { title: { en: "", ar: "" }, desc: { en: "", ar: "" } }],
    });

  const removeValue = (idx: number) =>
    patchStory({ values: draft.storyPage.values.filter((_, i) => i !== idx) });

  const save = async () => {
    setBusy(true);
    const err = await saveContent(draft);
    setBusy(false);
    if (!err) push(l({ en: "Content saved", ar: "تم حفظ المحتوى بنجاح" }));
  };

  const restoreDefaults = () => {
    void askConfirm({
      title: l({ en: "Restore default site text and images?", ar: "استعادة النصوص والصور الافتراضية؟" }),
      body: l({
        en: "This resets the Story page and homepage section copy back to DIWAN's original defaults.",
        ar: "سيتم إعادة نصوص وصور صفحة الحكاية وأقسام الرئيسية إلى القيم الأصلية.",
      }),
      confirmLabel: l({ en: "Restore", ar: "استعادة" }),
      cancelLabel: l({ en: "Cancel", ar: "إلغاء" }),
      danger: true,
    }).then(async (ok) => {
      if (!ok) return;
      setDraft(DEFAULT_SITE_CONTENT);
      const err = await saveContent(DEFAULT_SITE_CONTENT);
      if (!err) push(l({ en: "Defaults restored", ar: "تمت استعادة الافتراضي" }));
    });
  };

  return (
    <>
      <PageHead
        title={l({ en: "Content & Components", ar: "المحتوى والأقسام" })}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={tab === "story" ? "/en/our-story" : "/en"}
              target="_blank"
              className={`${btnLight} inline-flex items-center gap-1.5`}
            >
              <span>{tab === "story" ? l({ en: "Preview Story", ar: "معاينة الحكاية" }) : l({ en: "Preview Home", ar: "معاينة الرئيسية" })}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button onClick={save} disabled={busy} className={btnDark}>
              {busy ? l({ en: "Saving...", ar: "جارٍ الحفظ..." }) : l({ en: "Save changes", ar: "حفظ التغييرات" })}
            </button>
          </div>
        }
      />

      <p className="mb-5 max-w-3xl text-sm text-[#616161]">
        {l({
          en: "Edit the text and images of the Story page and homepage components in both English and Arabic. Changes appear on the storefront immediately after saving.",
          ar: "عدّل نصوص وصور صفحة الحكاية وأقسام الصفحة الرئيسية بالعربية والإنجليزية. تظهر التعديلات في المتجر فور الحفظ.",
        })}
      </p>

      {/* Tabs */}
      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {(
          [
            { id: "story", en: "Story Component", ar: "مكوّن الحكاية" },
            { id: "categories", en: "Categories Header", ar: "عنوان الفئات" },
            { id: "custom-blend", en: "Custom Blend Banner", ar: "بانر التوليفة الخاصة" },
            { id: "business", en: "For Business", ar: "للأعمال" },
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

      {/* ─────────────── STORY TAB ─────────────── */}
      {tab === "story" && (
        <div className="space-y-5">
          <section className={`${card} space-y-5 p-5`}>
            <h2 className="text-base font-semibold text-[#1a1a1a]">{l({ en: "Hero opening", ar: "القسم الافتتاحي" })}</h2>
            <BiInput label={l({ en: "Headline", ar: "العنوان الرئيسي" })} value={draft.storyPage.heroTitle} onChange={(v) => patchStory({ heroTitle: v })} />
            <BiInput label={l({ en: "Subtitle", ar: "الوصف أسفل العنوان" })} value={draft.storyPage.heroSubtitle} onChange={(v) => patchStory({ heroSubtitle: v })} multiline rows={2} />
            <ImageField label={l({ en: "Background image", ar: "صورة الخلفية" })} value={draft.storyPage.heroImage} onChange={(url) => patchStory({ heroImage: url })} />
          </section>

          <section className={`${card} space-y-5 p-5`}>
            <h2 className="text-base font-semibold text-[#1a1a1a]">{l({ en: "Chapter 1 — The bean & name", ar: "الفصل الأول — حبة البن والاسم" })}</h2>
            <BiInput label={l({ en: "Section title", ar: "العنوان" })} value={draft.storyPage.chapter1Title} onChange={(v) => patchStory({ chapter1Title: v })} />
            <BiInput label={l({ en: "Paragraph 1", ar: "الفقرة الأولى" })} value={draft.storyPage.chapter1P1} onChange={(v) => patchStory({ chapter1P1: v })} multiline rows={4} />
            <BiInput label={l({ en: "Paragraph 2", ar: "الفقرة الثانية" })} value={draft.storyPage.chapter1P2} onChange={(v) => patchStory({ chapter1P2: v })} multiline rows={4} />
            <ImageField label={l({ en: "Image", ar: "الصورة" })} value={draft.storyPage.chapter1Image} onChange={(url) => patchStory({ chapter1Image: url })} />
          </section>

          <section className={`${card} space-y-5 p-5`}>
            <h2 className="text-base font-semibold text-[#1a1a1a]">{l({ en: "From seed to cup (green band)", ar: "من البذرة إلى الفنجان" })}</h2>
            <BiInput label={l({ en: "Section title", ar: "العنوان" })} value={draft.storyPage.seedTitle} onChange={(v) => patchStory({ seedTitle: v })} />
            <BiInput label={l({ en: "Body text", ar: "النص" })} value={draft.storyPage.seedBody} onChange={(v) => patchStory({ seedBody: v })} multiline rows={3} />
            <ImageField label={l({ en: "Illustration / image", ar: "الصورة" })} value={draft.storyPage.seedImage} onChange={(url) => patchStory({ seedImage: url })} />
          </section>

          <section className={`${card} space-y-5 p-5`}>
            <h2 className="text-base font-semibold text-[#1a1a1a]">{l({ en: "Chapter 2 — Coffee cultures", ar: "الفصل الثاني — احترام كل قهوة" })}</h2>
            <BiInput label={l({ en: "Section title", ar: "العنوان" })} value={draft.storyPage.chapter2Title} onChange={(v) => patchStory({ chapter2Title: v })} />
            <BiInput label={l({ en: "Paragraph 1", ar: "الفقرة الأولى" })} value={draft.storyPage.chapter2P1} onChange={(v) => patchStory({ chapter2P1: v })} multiline rows={3} />
            <BiInput label={l({ en: "Paragraph 2", ar: "الفقرة الثانية" })} value={draft.storyPage.chapter2P2} onChange={(v) => patchStory({ chapter2P2: v })} multiline rows={3} />
            <BiInput label={l({ en: "Link label", ar: "نص الرابط" })} value={draft.storyPage.chapter2Cta} onChange={(v) => patchStory({ chapter2Cta: v })} />
            <ImageField label={l({ en: "Image", ar: "الصورة" })} value={draft.storyPage.chapter2Image} onChange={(url) => patchStory({ chapter2Image: url })} />
          </section>

          <section className={`${card} space-y-5 p-5`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#1a1a1a]">{l({ en: "Values section", ar: "قسم القيم" })}</h2>
              <button type="button" onClick={addValue} className={btnLight}>
                <Plus className="me-1 inline h-4 w-4" />
                {l({ en: "Add value", ar: "إضافة قيمة" })}
              </button>
            </div>
            <BiInput label={l({ en: "Values heading", ar: "عنوان القسم" })} value={draft.storyPage.valuesTitle} onChange={(v) => patchStory({ valuesTitle: v })} />
            <div className="space-y-4">
              {draft.storyPage.values.map((val, idx) => (
                <div key={idx} className="rounded-xl border border-[#e5e5e5] bg-[#fafafa] p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#616161]">
                      {l({ en: `Value ${idx + 1}`, ar: `القيمة ${idx + 1}` })}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeValue(idx)}
                      aria-label={l({ en: "Remove value", ar: "حذف القيمة" })}
                      className="rounded-md p-1.5 text-[#A8322F] hover:bg-[#A8322F]/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <BiInput label={l({ en: "Title", ar: "العنوان" })} value={val.title} onChange={(title) => updateValue(idx, { title })} />
                  <BiInput label={l({ en: "Description", ar: "الوصف" })} value={val.desc} onChange={(desc) => updateValue(idx, { desc })} multiline rows={2} />
                </div>
              ))}
            </div>
          </section>

          <section className={`${card} space-y-5 p-5`}>
            <h2 className="text-base font-semibold text-[#1a1a1a]">{l({ en: "Our promise & closing", ar: "الوعد والخاتمة" })}</h2>
            <BiInput label={l({ en: "Promise title", ar: "عنوان الوعد" })} value={draft.storyPage.promiseTitle} onChange={(v) => patchStory({ promiseTitle: v })} />
            <BiInput label={l({ en: "Promise text", ar: "نص الوعد" })} value={draft.storyPage.promiseBody} onChange={(v) => patchStory({ promiseBody: v })} multiline rows={3} />
            <ImageField label={l({ en: "Promise image", ar: "صورة الوعد" })} value={draft.storyPage.promiseImage} onChange={(url) => patchStory({ promiseImage: url })} />
            <hr className="border-[#ececec]" />
            <BiInput label={l({ en: "Closing headline", ar: "عنوان الخاتمة" })} value={draft.storyPage.closeTitle} onChange={(v) => patchStory({ closeTitle: v })} />
            <BiInput label={l({ en: "Closing button label", ar: "نص زر الخاتمة" })} value={draft.storyPage.closeCta} onChange={(v) => patchStory({ closeCta: v })} />
            <hr className="border-[#ececec]" />
            <BiInput label={l({ en: "Short brand quote (used in Story section)", ar: "الاقتباس القصير لمكوّن الحكاية" })} value={draft.storyPage.brandQuote} onChange={(v) => patchStory({ brandQuote: v })} multiline rows={3} />
          </section>
        </div>
      )}

      {/* ─────────────── CATEGORIES HEADER TAB ─────────────── */}
      {tab === "categories" && (
        <section className={`${card} space-y-5 p-5`}>
          <h2 className="text-base font-semibold text-[#1a1a1a]">{l({ en: "Homepage Categories section", ar: "قسم الفئات في الصفحة الرئيسية" })}</h2>
          <BiInput
            label={l({ en: "Section title", ar: "العنوان" })}
            value={draft.categories.title}
            onChange={(title) => setDraft((d) => ({ ...d, categories: { ...d.categories, title } }))}
          />
          <BiInput
            label={l({ en: "Subtitle", ar: "الوصف" })}
            value={draft.categories.subtitle}
            onChange={(subtitle) => setDraft((d) => ({ ...d, categories: { ...d.categories, subtitle } }))}
          />
          <BiInput
            label={l({ en: "Browse button label", ar: "نص زر التصفح" })}
            value={draft.categories.ctaLabel}
            onChange={(ctaLabel) => setDraft((d) => ({ ...d, categories: { ...d.categories, ctaLabel } }))}
          />
        </section>
      )}

      {/* ─────────────── CUSTOM BLEND BANNER TAB ─────────────── */}
      {tab === "custom-blend" && (
        <section className={`${card} space-y-5 p-5`}>
          <h2 className="text-base font-semibold text-[#1a1a1a]">{l({ en: "Custom Blend homepage banner", ar: "بانر التوليفة الخاصة في الرئيسية" })}</h2>
          <BiInput
            label={l({ en: "Small eyebrow text", ar: "النص العلوي الصغير" })}
            value={draft.customBlendTeaser.eyebrow}
            onChange={(eyebrow) => setDraft((d) => ({ ...d, customBlendTeaser: { ...d.customBlendTeaser, eyebrow } }))}
          />
          <BiInput
            label={l({ en: "Headline", ar: "العنوان الرئيسي" })}
            value={draft.customBlendTeaser.title}
            onChange={(title) => setDraft((d) => ({ ...d, customBlendTeaser: { ...d.customBlendTeaser, title } }))}
          />
          <BiInput
            label={l({ en: "Description", ar: "الوصف" })}
            value={draft.customBlendTeaser.body}
            onChange={(body) => setDraft((d) => ({ ...d, customBlendTeaser: { ...d.customBlendTeaser, body } }))}
            multiline
            rows={3}
          />
          <BiInput
            label={l({ en: "Button label", ar: "نص الزر" })}
            value={draft.customBlendTeaser.ctaLabel}
            onChange={(ctaLabel) => setDraft((d) => ({ ...d, customBlendTeaser: { ...d.customBlendTeaser, ctaLabel } }))}
          />
        </section>
      )}

      {/* ─────────────── BUSINESS TAB ─────────────── */}
      {tab === "business" && (
        <section className={`${card} space-y-5 p-5`}>
          <h2 className="text-base font-semibold text-[#1a1a1a]">{l({ en: "For Business section", ar: "قسم ديوان للأعمال" })}</h2>
          <BiInput
            label={l({ en: "Small eyebrow text", ar: "النص العلوي الصغير" })}
            value={draft.business.eyebrow}
            onChange={(eyebrow) => setDraft((d) => ({ ...d, business: { ...d.business, eyebrow } }))}
          />
          <BiInput
            label={l({ en: "Headline", ar: "العنوان الرئيسي" })}
            value={draft.business.title}
            onChange={(title) => setDraft((d) => ({ ...d, business: { ...d.business, title } }))}
          />
          <BiInput
            label={l({ en: "Description", ar: "الوصف" })}
            value={draft.business.body}
            onChange={(body) => setDraft((d) => ({ ...d, business: { ...d.business, body } }))}
            multiline
            rows={3}
          />
          <BiInput
            label={l({ en: "WhatsApp button label", ar: "نص زر واتساب" })}
            value={draft.business.whatsappLabel}
            onChange={(whatsappLabel) => setDraft((d) => ({ ...d, business: { ...d.business, whatsappLabel } }))}
          />
        </section>
      )}

      {/* Footer Save & Reset Bar */}
      <div className={`${card} mt-5 flex flex-wrap items-center justify-between gap-3 p-4`}>
        <button onClick={restoreDefaults} className={`${btnLight} inline-flex items-center gap-1.5 text-[#A8322F]`}>
          <RotateCcw className="h-4 w-4" />
          {l({ en: "Restore defaults", ar: "استعادة الافتراضي" })}
        </button>
        <button onClick={save} disabled={busy} className={btnDark}>
          {busy ? l({ en: "Saving...", ar: "جارٍ الحفظ..." }) : l({ en: "Save changes", ar: "حفظ التغييرات" })}
        </button>
      </div>
    </>
  );
}
