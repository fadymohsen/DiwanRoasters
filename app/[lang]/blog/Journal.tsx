"use client";

import "./journal.css";
import Image from "next/image";
import { ArrowLeft, Clock3, Coffee, ArrowUp } from "lucide-react";
import Link from "@/components/ui/LocLink";
import HeaderNav from "@/components/layout/HeaderNav";
import CartDrawer from "@/components/layout/CartDrawer";
import Footer from "@/components/layout/Footer";
import { useLangStore } from "@/lib/i18n";
import { useCatalogStore } from "@/store/useCatalogStore";
import type { StoreBlog } from "@/lib/types";

function Meta({ post }: { post: StoreBlog }) {
  const lang = useLangStore(s => s.lang);
  const ar = lang === "ar";
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <time dateTime={post.date}>{new Date(post.date + "T00:00:00").toLocaleDateString(ar ? "ar-EG" : "en-GB", { dateStyle: "long" })}</time>
      <span className="h-1 w-1 rounded-full bg-current" />
      <span className="flex items-center gap-1.5"><Clock3 size={15} />{ar ? post.readTime === 1 ? "دقيقة قراءة" : post.readTime + " دقائق" : post.readTime + " min read"}</span>
    </div>
  );
}

function Cover({ post, hero = false }: { post: StoreBlog; hero?: boolean }) {
  const lang = useLangStore(s => s.lang);
  return (
    <div className={hero ? "relative aspect-[3/2] overflow-hidden md:aspect-auto md:min-h-[460px]" : "relative aspect-[16/10] overflow-hidden rounded-2xl"}>
      <Image fill preload={hero} sizes="(min-width: 768px) 46vw, 100vw" src={post.cover} alt={post.coverAlt[lang]} className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
      <span className="absolute start-5 top-5 rounded-full bg-sandy px-4 py-2 text-sm font-bold text-green">{post.category[lang]}</span>
    </div>
  );
}

const arrow = <ArrowLeft aria-hidden size={21} className="ltr:rotate-180" />;

export default function Journal({ post, children }: { post?: StoreBlog; children?: React.ReactNode }) {
  const lang = useLangStore(s => s.lang);
  const ar = lang === "ar";
  const blogs = useCatalogStore(s => s.blogs);
  const feature = post ?? blogs[0];

  if (!feature) {
    return (
      <main id="main" className="bg-sandy text-green">
        <HeaderNav />
        <CartDrawer />
        <div className="mx-auto max-w-[1320px] px-4 pt-22 pb-20 md:px-12 md:pt-32">
          <p className="text-center text-green/60">{ar ? "لا توجد مقالات بعد." : "No posts yet."}</p>
        </div>
        <Footer />
      </main>
    );
  }

  const hero = (
    <div className="journal-hero grid overflow-hidden rounded-[1.6rem] bg-green text-sandy md:grid-cols-2">
      <Cover post={feature} hero />
      <div className="flex flex-col items-start justify-center gap-4 p-5 md:p-10 lg:p-14">
        <Meta post={feature} />
        {post ? (
          <h1 className="font-editorial text-[clamp(2.2rem,4vw,4rem)] font-semibold leading-[1.35] text-balance">{feature.title[lang]}</h1>
        ) : (
          <h2 className="font-editorial text-[clamp(2.2rem,4vw,4rem)] font-semibold leading-[1.35] text-balance">{feature.title[lang]}</h2>
        )}
        <p className="text-base md:text-lg leading-[1.85] text-pretty text-sandy/85">{feature.subtitle[lang]}</p>
        {!post && <span className="mt-2 flex items-center gap-5 rounded-full bg-sandy px-6 py-3 font-bold text-green transition-colors group-hover:bg-carnelian group-hover:text-white">{ar ? "اقرأ المقال" : "Read the story"}{arrow}</span>}
      </div>
    </div>
  );

  return (
    <main id="main" className="bg-sandy text-green">
      <HeaderNav />
      <CartDrawer />
      <div className="mx-auto max-w-[1320px] px-4 pt-22 pb-20 md:px-12 md:pt-32">
        {post ? (
          <Link href="/blog" className="mb-6 inline-flex items-center gap-2 font-bold hover:text-carnelian"><span className="rotate-180">{arrow}</span>{ar ? "كل المقالات" : "All stories"}</Link>
        ) : (
          <header className="mb-6 md:mb-9 flex flex-wrap items-center justify-between gap-2 border-t border-green/25 pt-4">
            <h1 className="font-editorial text-5xl font-semibold leading-tight md:text-7xl">{ar ? "مدوّنة ديوان" : "Diwan Journal"}</h1>
            <p className="flex items-center gap-2 text-base md:text-lg text-carnelian"><Coffee aria-hidden />{ar ? "حكايات ونصايح على فنجان قهوة" : "Stories and tips over coffee"}</p>
          </header>
        )}
        {post ? hero : <Link className="group block rounded-[1.6rem]" href={`/blog/${feature.id}`}>{hero}</Link>}
        {children}
        <section className="mt-10 md:mt-16 border-t border-green/25 pt-8">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-editorial text-4xl font-semibold md:text-5xl">{post ? ar ? "اقرأ كمان" : "Keep reading" : ar ? "باقي المقالات" : "More stories"}</h2>
            <a href="#main" aria-label={ar ? "أعلى الصفحة" : "Back to top"} className="rounded-full border border-green/30 p-3 hover:bg-green hover:text-sandy"><ArrowUp size={19} /></a>
          </div>
          <div className="grid gap-10 md:grid-cols-2">
            {blogs.filter(item => item.id !== feature.id).map(item => (
              <Link key={item.id} href={`/blog/${item.id}`} className="journal-card group block space-y-4">
                <Cover post={item} />
                <Meta post={item} />
                <h3 className="flex items-center justify-between gap-4 font-editorial text-3xl font-semibold leading-snug text-balance group-hover:text-carnelian md:text-4xl">{item.title[lang]}<span className="shrink-0 rounded-full bg-carnelian p-3 text-white">{arrow}</span></h3>
                <p className="max-w-xl text-lg leading-relaxed text-green/80">{item.subtitle[lang]}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
