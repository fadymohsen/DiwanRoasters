import { Suspense } from "react";
import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import { getPublicCatalog } from "@/lib/server/catalog";
import ProductView from "@/components/shop/ProductView";
import { pageMeta } from "@/lib/meta";
import { LOCALES, hasLocale } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";
import { productSchema, breadcrumbSchema } from "@/lib/schemas";
import { categoryName } from "@/lib/catalog";

export async function generateStaticParams() {
  const ids = await getPublicCatalog().then((c) => c.items.map((i) => i.id)).catch(() => PRODUCTS.map((p) => p.id));
  return LOCALES.flatMap((lang) => ids.map((id) => ({ lang, id })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; id: string }> }): Promise<Metadata> {
  const { lang, id } = await params;
  if (!hasLocale(lang)) return {};
  const catalog = await getPublicCatalog().catch(() => null);
  const item = catalog?.items.find((i) => i.id === id);
  const entry = item ? { title: item.name, description: { en: item.description.en.slice(0, 150), ar: item.description.ar.slice(0, 150) } } : null;
  return pageMeta(lang, `/shop/${id}`, entry, item?.image);
}

async function Product({ params }: { params: Promise<{ lang: string; id: string }> }) {
  const { lang, id } = await params;
  const locale = hasLocale(lang) ? lang : "en";
  const catalog = await getPublicCatalog().catch(() => null);
  const item = catalog?.items.find((i) => i.id === id);
  const catName = item && catalog ? categoryName(catalog.categories, item.categoryId, locale) : "";
  return (
    <>
      {item && (
        <>
          <JsonLd schema={productSchema(item, locale, catName)} />
          <JsonLd schema={breadcrumbSchema(locale, item, catName)} />
        </>
      )}
      <ProductView id={id} />
    </>
  );
}

export default function ProductPage({ params }: { params: Promise<{ lang: string; id: string }> }) {
  return (
    <Suspense fallback={<main id="main" className="min-h-screen bg-sandy" aria-busy="true" />}>
      <Product params={params} />
    </Suspense>
  );
}
