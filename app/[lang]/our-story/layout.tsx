import type { ReactNode } from "react";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { hasLocale } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";
import { aboutPageSchema } from "@/lib/schemas";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? pageMeta(lang, "/our-story") : {};
}

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = hasLocale(lang) ? lang : "en";
  return (
    <>
      <JsonLd schema={aboutPageSchema(locale)} />
      {children}
    </>
  );
}
