"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Plus, Trash2, X } from "lucide-react";
import { PageHead, btnDark, btnLight, card, input } from "@/components/admin/AdminShell";
import { useCatalogStore, type BlogSection, type StoreBlog } from "@/store/useCatalogStore";
import { useToastStore } from "@/store/useToastStore";
import { useLangStore, useLocalized } from "@/lib/i18n";
import { askConfirm } from "@/lib/confirm";
import { useTrap } from "@/lib/useTrap";
import { ImageGallery } from "@/components/admin/ImageField";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const blank = (): StoreBlog => ({
  id: "",
  title: { en: "", ar: "" },
  subtitle: { en: "", ar: "" },
  category: { en: "", ar: "" },
  date: new Date().toISOString().slice(0, 10),
  readTime: 1,
  cover: "",
  coverAlt: { en: "", ar: "" },
  body: { en: [], ar: [] },
  status: "draft",
  sort: 0,
});

/* ---- Section (body) editor ---- */

function BodyEditor({
  sections,
  onChange,
}: {
  sections: BlogSection[];
  onChange: (s: BlogSection[]) => void;
}) {
  const l = useLocalized();

  const add = (type: BlogSection["type"]) =>
    onChange([
      ...sections,
      type === "ul" ? { type: "ul", items: [""] } : { type, text: "" },
    ]);

  const del = (i: number) => onChange(sections.filter((_, j) => j !== i));

  const move = (i: number, dir: -1 | 1) => {
    const next = i + dir;
    if (next < 0 || next >= sections.length) return;
    const s = [...sections];
    [s[i], s[next]] = [s[next], s[i]];
    onChange(s);
  };

  const setType = (i: number, type: BlogSection["type"]) =>
    onChange(
      sections.map((s, j) => {
        if (j !== i) return s;
        if (type === "ul")
          return { type: "ul", items: [(s as Extract<BlogSection, { type: "p" | "h2" }>).text ?? ""].filter(Boolean) };
        return { type, text: (s as Extract<BlogSection, { type: "ul" }>).items?.join("\n") ?? (s as Extract<BlogSection, { type: "p" | "h2" }>).text ?? "" };
      }),
    );

  const setText = (i: number, text: string) =>
    onChange(sections.map((s, j) => (j !== i ? s : ({ ...s, text } as BlogSection))));

  const setItems = (i: number, raw: string) =>
    onChange(sections.map((s, j) => (j !== i ? s : { type: "ul", items: raw.split("\n") })));

  return (
    <div className="space-y-3">
      {sections.map((s, i) => (
        <div key={i} className={`${card} p-3`}>
          <div className="mb-2 flex items-center gap-2">
            <select
              className={`${input} flex-1 text-sm`}
              value={s.type}
              onChange={(e) => setType(i, e.target.value as BlogSection["type"])}
            >
              <option value="p">{l({ en: "Paragraph", ar: "فقرة" })}</option>
              <option value="h2">{l({ en: "Heading", ar: "عنوان" })}</option>
              <option value="ul">{l({ en: "List", ar: "قائمة" })}</option>
            </select>
            <button
              type="button"
              onClick={() => move(i, -1)}
              disabled={i === 0}
              className="rounded p-1 hover:bg-black/5 disabled:opacity-30"
              aria-label="Move up"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => move(i, 1)}
              disabled={i === sections.length - 1}
              className="rounded p-1 hover:bg-black/5 disabled:opacity-30"
              aria-label="Move down"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => del(i)}
              className="rounded p-1 text-[#A8322F] hover:bg-[#A8322F]/10"
              aria-label="Delete section"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          {s.type === "ul" ? (
            <textarea
              className={`${input} min-h-[90px] font-mono text-sm`}
              value={s.items.join("\n")}
              onChange={(e) => setItems(i, e.target.value)}
              placeholder={l({ en: "One item per line", ar: "عنصر في كل سطر" })}
            />
          ) : (
            <textarea
              className={`${input} min-h-[60px] text-sm`}
              value={(s as Extract<BlogSection, { type: "p" | "h2" }>).text}
              onChange={(e) => setText(i, e.target.value)}
            />
          )}
        </div>
      ))}
      <div className="flex flex-wrap gap-2">
        <button type="button" className={btnLight} onClick={() => add("p")}>
          {l({ en: "+ Paragraph", ar: "+ فقرة" })}
        </button>
        <button type="button" className={btnLight} onClick={() => add("h2")}>
          {l({ en: "+ Heading", ar: "+ عنوان" })}
        </button>
        <button type="button" className={btnLight} onClick={() => add("ul")}>
          {l({ en: "+ List", ar: "+ قائمة" })}
        </button>
      </div>
    </div>
  );
}

/* ---- Editor drawer ---- */

function Editor({ initial, onClose }: { initial: StoreBlog; onClose: () => void }) {
  const trap = useTrap(onClose);
  const l = useLocalized();
  const upsert = useCatalogStore((s) => s.upsertBlog);
  const push = useToastStore((s) => s.push);
  const [b, setB] = useState<StoreBlog>(initial);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"en" | "ar">("en");
  const isNew = !initial.id;

  const save = () => {
    const id = b.id.trim();
    if (!id || !/^[a-z0-9-]+$/.test(id))
      return setError(l({ en: "Slug must be lowercase letters, numbers and dashes.", ar: "يجب أن يكون الـ Slug أحرفًا صغيرة وأرقامًا وشرطات." }));
    if (!b.title.en.trim())
      return setError(l({ en: "English title is required.", ar: "العنوان بالإنجليزية مطلوب." }));
    upsert({ ...b, id });
    push(l({ en: `"${b.title.en}" saved`, ar: `تم حفظ "${b.title.ar || b.title.en}"` }));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={onClose}>
      <div
        ref={trap}
        className="flex h-full w-full max-w-2xl flex-col bg-[#f7f7f7]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="blog-ed-title"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#e1e1e1] bg-white px-5 py-4">
          <h2 id="blog-ed-title" className="text-lg font-semibold">
            {isNew ? l({ en: "New post", ar: "مقال جديد" }) : b.title.en || b.id}
          </h2>
          <button
            onClick={onClose}
            className="rounded-md p-2 hover:bg-black/5"
            aria-label={l({ en: "Close", ar: "إغلاق" })}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {/* Slug */}
          <div className={`${card} p-4`}>
            <label className="block text-sm font-medium">
              {l({ en: "Slug (URL key)", ar: "الـ Slug (مفتاح الرابط)" })}
              <input
                className={`${input} mt-1 font-mono`}
                dir="ltr"
                value={b.id}
                readOnly={!isNew}
                placeholder="my-blog-post"
                onChange={(e) =>
                  isNew &&
                  setB({ ...b, id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") })
                }
              />
              {isNew && (
                <p className="mt-1 text-xs text-[#8a8a8a]">
                  {l({ en: "Cannot be changed after saving.", ar: "لا يمكن تغييره بعد الحفظ." })}
                </p>
              )}
            </label>
          </div>

          {/* Meta row */}
          <div className={`${card} grid gap-4 p-4 sm:grid-cols-3`}>
            <label className="block text-sm font-medium">
              {l({ en: "Date", ar: "التاريخ" })}
              <input
                type="date"
                className={`${input} mt-1`}
                dir="ltr"
                value={b.date}
                onChange={(e) => setB({ ...b, date: e.target.value })}
              />
            </label>
            <label className="block text-sm font-medium">
              {l({ en: "Read time (min)", ar: "وقت القراءة (دقيقة)" })}
              <input
                type="number"
                min={1}
                className={`${input} mt-1`}
                dir="ltr"
                value={b.readTime}
                onChange={(e) => setB({ ...b, readTime: Math.max(1, Number(e.target.value)) })}
              />
            </label>
            <label className="block text-sm font-medium">
              {l({ en: "Sort order", ar: "الترتيب" })}
              <input
                type="number"
                className={`${input} mt-1`}
                dir="ltr"
                value={b.sort}
                onChange={(e) => setB({ ...b, sort: Number(e.target.value) })}
              />
            </label>
          </div>

          {/* Status */}
          <div className={`${card} flex items-center gap-3 p-4`}>
            <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                className="h-4 w-4 accent-[#1a1a1a]"
                checked={b.status === "published"}
                onChange={(e) => setB({ ...b, status: e.target.checked ? "published" : "draft" })}
              />
              {l({ en: "Published", ar: "منشور" })}
            </label>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                b.status === "published"
                  ? "bg-[#cdfee1] text-[#0c5132]"
                  : "bg-[#e3e3e3] text-[#4a4a4a]"
              }`}
            >
              {b.status === "published"
                ? l({ en: "Published", ar: "منشور" })
                : l({ en: "Draft", ar: "مسودة" })}
            </span>
          </div>

          {/* Cover */}
          <div className={`${card} p-4`}>
            <p className="mb-2 text-sm font-medium">{l({ en: "Cover image", ar: "صورة الغلاف" })}</p>
            <ImageGallery
              images={b.cover ? [b.cover] : []}
              max={1}
              onChange={(urls) => setB({ ...b, cover: urls[0] ?? "" })}
            />
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                {l({ en: "Alt text (English)", ar: "النص البديل (إنجليزي)" })}
                <input
                  className={`${input} mt-1`}
                  dir="ltr"
                  value={b.coverAlt.en}
                  onChange={(e) => setB({ ...b, coverAlt: { ...b.coverAlt, en: e.target.value } })}
                />
              </label>
              <label className="block text-sm font-medium">
                {l({ en: "Alt text (Arabic)", ar: "النص البديل (عربي)" })}
                <input
                  className={`${input} mt-1`}
                  dir="rtl"
                  value={b.coverAlt.ar}
                  onChange={(e) => setB({ ...b, coverAlt: { ...b.coverAlt, ar: e.target.value } })}
                />
              </label>
            </div>
          </div>

          {/* Title / Subtitle / Category */}
          <div className={`${card} space-y-3 p-4`}>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                {l({ en: "Title (English)", ar: "العنوان (إنجليزي)" })}
                <input
                  className={`${input} mt-1`}
                  dir="ltr"
                  value={b.title.en}
                  onChange={(e) => {
                    const val = e.target.value;
                    setB((prev) => ({
                      ...prev,
                      title: { ...prev.title, en: val },
                      ...(isNew ? { id: slugify(val) } : {}),
                    }));
                  }}
                />
              </label>
              <label className="block text-sm font-medium">
                {l({ en: "Title (Arabic)", ar: "العنوان (عربي)" })}
                <input
                  className={`${input} mt-1`}
                  dir="rtl"
                  value={b.title.ar}
                  onChange={(e) => setB({ ...b, title: { ...b.title, ar: e.target.value } })}
                />
              </label>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                {l({ en: "Subtitle (English)", ar: "المقدمة (إنجليزي)" })}
                <textarea
                  className={`${input} mt-1 min-h-[70px]`}
                  dir="ltr"
                  value={b.subtitle.en}
                  onChange={(e) => setB({ ...b, subtitle: { ...b.subtitle, en: e.target.value } })}
                />
              </label>
              <label className="block text-sm font-medium">
                {l({ en: "Subtitle (Arabic)", ar: "المقدمة (عربي)" })}
                <textarea
                  className={`${input} mt-1 min-h-[70px]`}
                  dir="rtl"
                  value={b.subtitle.ar}
                  onChange={(e) => setB({ ...b, subtitle: { ...b.subtitle, ar: e.target.value } })}
                />
              </label>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                {l({ en: "Category (English)", ar: "الفئة (إنجليزي)" })}
                <input
                  className={`${input} mt-1`}
                  dir="ltr"
                  placeholder="Brewing guide"
                  value={b.category.en}
                  onChange={(e) => setB({ ...b, category: { ...b.category, en: e.target.value } })}
                />
              </label>
              <label className="block text-sm font-medium">
                {l({ en: "Category (Arabic)", ar: "الفئة (عربي)" })}
                <input
                  className={`${input} mt-1`}
                  dir="rtl"
                  placeholder="دليل التحضير"
                  value={b.category.ar}
                  onChange={(e) => setB({ ...b, category: { ...b.category, ar: e.target.value } })}
                />
              </label>
            </div>
          </div>

          {/* Body editor */}
          <div className={`${card} p-4`}>
            <div className="mb-3 flex items-center gap-3">
              <strong className="text-sm">{l({ en: "Body", ar: "المحتوى" })}</strong>
              <div className="flex overflow-hidden rounded border border-[#c9c9c9]">
                <button
                  type="button"
                  onClick={() => setTab("en")}
                  className={`px-3 py-1 text-xs font-medium ${tab === "en" ? "bg-[#1a1a1a] text-white" : "hover:bg-[#fafafa]"}`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setTab("ar")}
                  className={`px-3 py-1 text-xs font-medium ${tab === "ar" ? "bg-[#1a1a1a] text-white" : "hover:bg-[#fafafa]"}`}
                >
                  العربية
                </button>
              </div>
            </div>
            {tab === "en" ? (
              <BodyEditor
                sections={b.body.en}
                onChange={(sections) => setB({ ...b, body: { ...b.body, en: sections } })}
              />
            ) : (
              <div dir="rtl">
                <BodyEditor
                  sections={b.body.ar}
                  onChange={(sections) => setB({ ...b, body: { ...b.body, ar: sections } })}
                />
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center gap-3 border-t border-[#e1e1e1] bg-white px-5 py-4">
          <button className={btnDark} onClick={save}>
            {l({ en: "Save", ar: "حفظ" })}
          </button>
          <button className={btnLight} onClick={onClose}>
            {l({ en: "Cancel", ar: "إلغاء" })}
          </button>
          {error && (
            <p role="alert" className="text-sm text-[#A8322F]">
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---- Page ---- */

export default function BlogAdminPage() {
  const l = useLocalized();
  const lang = useLangStore((s) => s.lang);
  const blogs = useCatalogStore((s) => s.blogs);
  const upsert = useCatalogStore((s) => s.upsertBlog);
  const del = useCatalogStore((s) => s.deleteBlog);
  const push = useToastStore((s) => s.push);
  const [edit, setEdit] = useState<StoreBlog | null>(null);

  const fmt = (d: string) =>
    d
      ? new Intl.DateTimeFormat(lang === "ar" ? "ar-EG" : "en-GB", { dateStyle: "medium" }).format(
          new Date(d + "T00:00:00"),
        )
      : "—";

  return (
    <>
      <PageHead
        title={l({ en: "Blog", ar: "المدوّنة" })}
        action={
          <button className={btnDark} onClick={() => setEdit(blank())}>
            <Plus className="me-1 inline h-4 w-4" />
            {l({ en: "New post", ar: "مقال جديد" })}
          </button>
        }
      />
      <p className="mb-4 max-w-2xl text-sm text-[#616161]">
        {l({
          en: "Published posts appear on the blog and home page. Drafts are only visible here.",
          ar: "المقالات المنشورة تظهر في المدوّنة والصفحة الرئيسية. المسودات تظهر هنا فقط.",
        })}
      </p>

      <div className={`${card} overflow-x-auto`}>
        {blogs.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm text-[#616161]">
              {l({ en: "No blog posts yet.", ar: "لا توجد مقالات بعد." })}
            </p>
            <button className={`${btnDark} mt-4`} onClick={() => setEdit(blank())}>
              {l({ en: "Write your first post", ar: "اكتب أول مقال" })}
            </button>
          </div>
        ) : (
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-[#e1e1e1] text-xs text-[#616161]">
                {[
                  { en: "Title", ar: "العنوان" },
                  { en: "Category", ar: "الفئة" },
                  { en: "Date", ar: "التاريخ" },
                  { en: "Read", ar: "وقت القراءة" },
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
              {[...blogs].sort((a, b) => a.sort - b.sort || b.date.localeCompare(a.date)).map((post) => (
                <tr
                  key={post.id}
                  className="border-b border-[#f0f0f0] last:border-0 hover:bg-[#fafafa]"
                >
                  <td className="p-3">
                    <button
                      className="font-semibold hover:underline"
                      onClick={() => setEdit(post)}
                    >
                      {post.title[lang] || post.title.en}
                    </button>
                    <div className="font-mono text-xs text-[#8a8a8a]">{post.id}</div>
                  </td>
                  <td className="p-3 text-[#616161]">{post.category[lang] || "—"}</td>
                  <td className="p-3 text-[#616161]">{fmt(post.date)}</td>
                  <td className="p-3 text-[#616161]">
                    <bdi>{post.readTime} min</bdi>
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => upsert({ ...post, status: post.status === "published" ? "draft" : "published" })}
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        post.status === "published"
                          ? "bg-[#cdfee1] text-[#0c5132]"
                          : "bg-[#e3e3e3] text-[#4a4a4a]"
                      }`}
                    >
                      {post.status === "published"
                        ? l({ en: "Published", ar: "منشور" })
                        : l({ en: "Draft", ar: "مسودة" })}
                    </button>
                  </td>
                  <td className="p-3 text-end">
                    <button
                      className="rounded-md p-2 text-[#A8322F] hover:bg-[#A8322F]/10"
                      aria-label={l({ en: `Delete ${post.title.en}`, ar: `حذف ${post.title.ar || post.title.en}` })}
                      onClick={() =>
                        askConfirm({
                          title: l({ en: `Delete "${post.title.en}"?`, ar: `حذف "${post.title.ar || post.title.en}"؟` }),
                          confirmLabel: l({ en: "Delete", ar: "حذف" }),
                          cancelLabel: l({ en: "Cancel", ar: "إلغاء" }),
                          danger: true,
                        }).then(
                          (ok) =>
                            ok &&
                            (del(post.id),
                            push(
                              l({ en: `"${post.title.en}" deleted`, ar: `تم حذف "${post.title.ar || post.title.en}"` }),
                              "ok",
                              { label: l({ en: "Undo", ar: "تراجع" }), run: () => upsert(post) },
                            )),
                        )
                      }
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {edit && (
        <Editor key={edit.id || "new"} initial={edit} onClose={() => setEdit(null)} />
      )}
    </>
  );
}
