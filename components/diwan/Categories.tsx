"use client";

import Link from "@/components/ui/LocLink";
import CategoryCard from "@/components/ui/CategoryCard";
import Reveal from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/motion";
import { useLangStore } from "@/lib/lang";
import { isLive, useCatalogStore } from "@/store/useCatalogStore";

/** The three coffee families, right under the hero: Turkish, espresso and flavored. */
export function Categories() {
  const lang = useLangStore((s) => s.lang);
  const items = useCatalogStore((s) => s.items);
  const copy = useCatalogStore((s) => s.siteContent.categories);
  const categories = useCatalogStore((s) => s.categories).filter((c) => items.some((i) => isLive(i) && i.categoryId === c.id));
  const tilt = [-2, 1.5, -1.5];
  return (
    <section id="categories" className="bg-sand py-16 md:py-24" aria-labelledby="categories-h">
      <div className="wrap text-center">
        <SplitText as="h2" text={copy.title[lang]} className="block font-serif text-4xl font-bold leading-tight text-green md:text-6xl" />
        <Reveal delay={0.1}>
          <p className="mx-auto mt-3 max-w-md text-ink/75">{copy.subtitle[lang]}</p>
        </Reveal>

        <div className="mt-10 grid grid-cols-3 gap-2 md:flex md:flex-wrap md:items-start md:justify-center md:gap-8">
          {categories.map((c, i) => (
            <CategoryCard key={c.id} category={c} defaultRotation={tilt[i % tilt.length]} />
          ))}
        </div>

        <Reveal delay={0.15}>
          <Link href="/shop" className="btn btn-primary mt-10">{copy.ctaLabel[lang]}</Link>
        </Reveal>
      </div>
    </section>
  );
}
