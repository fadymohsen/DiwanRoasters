import type { ReactNode } from "react";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { hasLocale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMeta(lang, "/make-your-blend");
}

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
