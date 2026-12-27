"use client";

import Link from "@/components/ui/LocLink";
import HeaderNav from "@/components/layout/HeaderNav";
import CartDrawer from "@/components/layout/CartDrawer";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/motion";
import { useLangStore } from "@/lib/i18n";
import { BLOG_POSTS } from "@/data/blogs";

function formatDate(iso: string, lang: "en" | "ar") {
  const d = new Date(iso);
  return d.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  const lang = useLangStore((s) => s.lang);
  const ar = lang === "ar";

  return (
    <main id="main" className="page-in relative bg-sandy">
      <HeaderNav />
      <CartDrawer />

      {/* Page header */}
      <section className="bg-green pt-32 pb-20 md:pt-44 md:pb-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-12">
          <Reveal>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-sandy/60">
              {ar ? "المدوّنة" : "The Blog"}
            </p>
            <SplitText
              as="h1"
              text={ar ? "من القهوة إلى الحياة" : "From Coffee to Life"}
              className="block max-w-3xl font-editorial text-[clamp(2.8rem,8vw,7rem)] font-semibold leading-[0.95] text-sandy"
            />
            <p className="mt-6 max-w-lg text-base leading-relaxed text-sandy/75 md:text-lg">
              {ar
                ? "مقالات عن القهوة، التحضير، والعادات اليومية — بدون تعقيد."
                : "Articles about coffee, brewing, and everyday habits — without the complexity."}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Blog cards */}
      <section className="mx-auto max-w-[1320px] px-5 py-16 md:px-12 md:py-24">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block overflow-hidden rounded-[14px] bg-white shadow-sm transition hover:shadow-md"
              >
                {/* Cover image */}
                <div className="relative aspect-[16/9] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.cover}
                    alt={post.coverAlt[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Card body */}
                <div className="p-6">
                  <div className="mb-3 flex items-center gap-3 text-xs text-n400">
                    <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
                    <span aria-hidden="true">·</span>
                    <span>
                      {ar
                        ? `${post.readTime} دقائق قراءة`
                        : `${post.readTime} min read`}
                    </span>
                  </div>

                  <h2 className="mb-2 font-editorial text-xl font-semibold leading-snug text-green transition group-hover:text-aqeeq md:text-2xl">
                    {post.title[lang]}
                  </h2>

                  <p className="text-sm leading-relaxed text-n500 md:text-base">
                    {post.subtitle[lang]}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-green transition group-hover:text-aqeeq">
                    {ar ? "اقرأ المقال" : "Read article"}
                    <svg
                      aria-hidden="true"
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      className={`transition-transform group-hover:translate-x-0.5 ${ar ? "rotate-180 group-hover:-translate-x-0.5 group-hover:translate-x-0" : ""}`}
                    >
                      <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
