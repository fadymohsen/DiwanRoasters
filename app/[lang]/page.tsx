import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { hasLocale } from "@/lib/site";
import HeaderNav from "@/components/layout/HeaderNav";
import CartDrawer from "@/components/layout/CartDrawer";
import Footer from "@/components/layout/Footer";
import DiwanSections from "@/components/diwan/DiwanSections";
import HeroVideo from "@/components/diwan/HeroVideo";
import JsonLd from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema, brewingHowToSchemas } from "@/lib/schemas";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? pageMeta(lang, "") : {};
}

export default function HomePage() {
  return (
    <>
      {/* Preload the hero video poster — it is the LCP element */}
      <link rel="preload" as="image" href="/video/poster.jpg" />
      <JsonLd schema={organizationSchema()} />
      <JsonLd schema={websiteSchema()} />
      <JsonLd schema={brewingHowToSchemas()} />
      <main id="main" className="relative">
        <HeaderNav />
        <HeroVideo />
        <DiwanSections />
        <Footer />
        <CartDrawer />
      </main>
    </>
  );
}
