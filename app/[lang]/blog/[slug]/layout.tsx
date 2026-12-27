import type { ReactNode } from "react";
import type { Metadata } from "next";
import { readBlogs } from "@/lib/server/catalog";
import { BLOG_POSTS } from "@/data/blogs";
import { hasLocale, type Locale, LOCALES } from "@/lib/site";
import { siteBase } from "@/lib/meta";

/** Pre-render the initial static posts at build time; admin-added posts are served dynamically. */
export function generateStaticParams() {
  return LOCALES.flatMap((lang) => BLOG_POSTS.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const locale = lang as Locale;

  let post: { title: { en: string; ar: string }; subtitle: { en: string; ar: string } } | undefined;
  try {
    const blogs = await readBlogs();
    post = blogs.find((b) => b.id === slug);
  } catch {
    post = BLOG_POSTS.find((p) => p.slug === slug);
  }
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
      images: [
        {
          url: "/assets/diwan/Diwan_OpenGraph_Green_1200x630.png",
          width: 1200,
          height: 630,
          alt: post.title[locale],
        },
      ],
      type: "article",
      locale: locale === "ar" ? "ar_EG" : "en_US",
      siteName: "DIWAN ديوان",
    },
    twitter: {
      card: "summary_large_image",
      site: "@diwan_eg",
      title: post.title[locale],
      description: post.subtitle[locale],
      images: ["/assets/diwan/Diwan_OpenGraph_Green_1200x630.png"],
    },
    metadataBase: siteBase,
  };
}

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
