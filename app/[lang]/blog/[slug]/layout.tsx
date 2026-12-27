import type { ReactNode } from "react";
import type { Metadata } from "next";
import { BLOG_POSTS } from "@/data/blogs";
import { hasLocale, type Locale } from "@/lib/site";
import { siteBase } from "@/lib/meta";
import { LOCALES } from "@/lib/site";

export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    BLOG_POSTS.map((post) => ({ lang, slug: post.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const locale = lang as Locale;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title[locale],
    description: post.subtitle[locale],
    alternates: {
      canonical: `/${locale}/blog/${slug}`,
      languages: {
        en: `/en/blog/${slug}`,
        ar: `/ar/blog/${slug}`,
        "x-default": `/en/blog/${slug}`,
      },
    },
    openGraph: {
      title: post.title[locale],
      description: post.subtitle[locale],
      url: `/${locale}/blog/${slug}`,
      images: [{ url: post.cover, alt: post.coverAlt[locale] }],
      type: "article",
      publishedTime: post.date,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      siteName: "DIWAN ديوان",
    },
    metadataBase: siteBase,
  };
}

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
