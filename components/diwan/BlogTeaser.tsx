"use client";

import Link from "@/components/ui/LocLink";
import Reveal from "@/components/ui/Reveal";
import { useLangStore } from "@/lib/lang";
import { useCatalogStore } from "@/store/useCatalogStore";

function formatDate(iso: string, lang: "en" | "ar") {
  return new Date(iso + "T00:00:00").toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogTeaser() {
  const lang = useLangStore((s) => s.lang);
  const ar = lang === "ar";
  const blogs = useCatalogStore((s) => s.blogs);
  const visible = blogs.filter((p) => p.status === "published").slice(0, 3);

  if (visible.length === 0) return null;

  return (
    <section className="bg-sand py-16 md:py-28">
      <div className="wrap">
        {/* Header row */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
          <div>
            <Reveal>
              <h2 className="font-serif text-4xl font-bold leading-normal text-green md:text-5xl">
                {ar ? "من المدوّنة" : "From the Blog"}
              </h2>
            </Reveal>
            <Reveal delay={0.07}>
              <p className="mt-3 max-w-sm text-ink/70">
                {ar
                  ? "مقالات عن القهوة، التحضير، والعادات اليومية."
                  : "Articles about coffee, brewing, and everyday habits."}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Link
              href="/blog"
              className="btn btn-ghost shrink-0 self-start border border-green md:self-auto"
            >
              {ar ? "جميع المقالات" : "All articles"}
            </Link>
          </Reveal>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((post, i) => (
            <Reveal key={post.id} delay={0.05 + i * 0.08} className="h-full">
              <Link
                href={`/blog/${post.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-[14px] bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="aspect-[16/9] shrink-0 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.cover}
                    alt={post.coverAlt[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <p className="mb-2 text-xs text-n400">
                    {formatDate(post.date, lang)}
                    <span aria-hidden="true" className="mx-2">·</span>
                    {ar ? post.readTime === 1 ? "دقيقة قراءة" : `${post.readTime} دقائق` : `${post.readTime} min`}
                  </p>
                  <h3 className="font-editorial text-xl font-semibold leading-snug text-green transition group-hover:text-aqeeq md:text-2xl">
                    {post.title[lang]}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-n500 md:text-base">
                    {post.subtitle[lang]}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
