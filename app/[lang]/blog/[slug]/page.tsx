"use client";

import { useParams, notFound } from "next/navigation";
import Link from "@/components/ui/LocLink";
import HeaderNav from "@/components/layout/HeaderNav";
import CartDrawer from "@/components/layout/CartDrawer";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/motion";
import { useLangStore } from "@/lib/i18n";
import { BLOG_POSTS, type BlogSection } from "@/data/blogs";

function formatDate(iso: string, lang: "en" | "ar") {
  const d = new Date(iso);
  return d.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function Section({ section }: { section: BlogSection }) {
  if (section.type === "h2") {
    return (
      <h2 className="mt-10 mb-4 font-editorial text-2xl font-semibold text-green md:text-3xl">
        {section.text}
      </h2>
    );
  }
  if (section.type === "ul") {
    return (
      <ul className="my-4 space-y-2 ps-5 [list-style:none]">
        {section.items.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-base leading-[1.8] text-n500 md:text-lg">
            <span aria-hidden="true" className="mt-[0.65em] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-carnelian" />
            {item}
          </li>
        ))}
      </ul>
    );
  }
  // paragraph
  return (
    <p className="my-4 text-base leading-[1.8] text-n500 md:text-lg">
      {section.text}
    </p>
  );
}

export default function BlogPostPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const lang = useLangStore((s) => s.lang);
  const ar = lang === "ar";

  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <main id="main" className="page-in relative bg-sandy">
      <HeaderNav />
      <CartDrawer />

      {/* Back link */}
      <div className="mx-auto max-w-[1320px] px-5 pt-28 md:px-12 md:pt-36">
        <Reveal>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-n400 transition hover:text-green"
          >
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              className={ar ? "rotate-180" : ""}
            >
              <path d="M13 7H1M6 12l-5-5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {ar ? "جميع المقالات" : "All articles"}
          </Link>
        </Reveal>
      </div>

      {/* Article header */}
      <article>
        <header className="mx-auto max-w-[860px] px-5 pt-10 pb-12 md:px-12 md:pt-14 md:pb-16">
          <Reveal>
            <div className="mb-5 flex items-center gap-3 text-sm text-n400">
              <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
              <span aria-hidden="true">·</span>
              <span>
                {ar
                  ? `${post.readTime} دقائق قراءة`
                  : `${post.readTime} min read`}
              </span>
            </div>
            <SplitText
              as="h1"
              text={post.title[lang]}
              className="block font-editorial text-[clamp(2.2rem,6vw,4.5rem)] font-semibold leading-[1.05] text-green"
            />
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-n500 md:text-xl">
              {post.subtitle[lang]}
            </p>
          </Reveal>
        </header>

        {/* Cover image */}
        <Reveal>
          <div className="mx-auto max-w-[1100px] px-5 md:px-12">
            <div className="aspect-[21/9] overflow-hidden rounded-[14px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.cover}
                alt={post.coverAlt[lang]}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        {/* Article body */}
        <div className="mx-auto max-w-[720px] px-5 py-14 md:px-12 md:py-20">
          {post.body[lang].map((section, i) => (
            <Section key={i} section={section} />
          ))}
        </div>
      </article>

      {/* Divider */}
      <div className="border-t border-n200" />

      {/* More articles */}
      {otherPosts.length > 0 && (
        <section className="mx-auto max-w-[1320px] px-5 py-16 md:px-12 md:py-24">
          <Reveal>
            <h2 className="mb-10 font-editorial text-3xl font-semibold text-green md:text-4xl">
              {ar ? "مقالات أخرى" : "More articles"}
            </h2>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-2">
            {otherPosts.map((other, i) => (
              <Reveal key={other.slug} delay={i * 0.08}>
                <Link
                  href={`/blog/${other.slug}`}
                  className="group flex gap-5 rounded-[14px] bg-white p-5 shadow-sm transition hover:shadow-md md:gap-6"
                >
                  <div className="aspect-square w-24 shrink-0 overflow-hidden rounded-[10px] md:w-28">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={other.cover}
                      alt={other.coverAlt[lang]}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="mb-1.5 text-xs text-n400">
                      {formatDate(other.date, lang)}
                    </p>
                    <h3 className="font-editorial text-lg font-semibold leading-snug text-green transition group-hover:text-aqeeq md:text-xl">
                      {other.title[lang]}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-n500">
                      {other.subtitle[lang]}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
