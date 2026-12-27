"use client";

import Link from "@/components/ui/LocLink";
import Reveal from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/motion";
import { useLangStore } from "@/lib/lang";
import { BLOG_POSTS } from "@/data/blogs";

function formatDate(iso: string, lang: "en" | "ar") {
  return new Date(iso).toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogTeaser() {
  const lang = useLangStore((s) => s.lang);
  const ar = lang === "ar";

  return (
    <section className="bg-sand py-16 md:py-28" aria-labelledby="blog-teaser-h">
      <div className="wrap">
        {/* Header row */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
          <div>
            <Reveal>
              <SplitText
                as="h2"
                id="blog-teaser-h"
                text={ar ? "من المدوّنة" : "From the Blog"}
                className="block font-serif text-4xl font-bold leading-tight text-green md:text-5xl"
              />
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
          {BLOG_POSTS.map((post, i) => (
            <Reveal key={post.slug} delay={0.05 + i * 0.08}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block overflow-hidden rounded-[14px] bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.cover}
                    alt={post.coverAlt[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5 md:p-6">
                  <p className="mb-2 text-xs text-n400">
                    {formatDate(post.date, lang)}
                    <span aria-hidden="true" className="mx-2">·</span>
                    {ar ? `${post.readTime} دقائق` : `${post.readTime} min`}
                  </p>
                  <h3 className="font-editorial text-xl font-semibold leading-snug text-green transition group-hover:text-aqeeq md:text-2xl">
                    {post.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-n500 md:text-base">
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
