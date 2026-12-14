"use client";

import Link from "@/components/ui/LocLink";
import { ArrowRight, Flame, Scale, Sliders } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/motion";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useLangStore, useLocalized } from "@/lib/i18n";

export default function CustomBlendTeaser() {
  const l = useLocalized();
  const ar = useLangStore((s) => s.lang) === "ar";
  const enabled = useCatalogStore((s) => s.customBlend.enabled);
  if (!enabled) return null;

  const pillars = [
    {
      Icon: Scale,
      t: { ar: "9 محاصيل أرابيكا وروبوستا", en: "9 Arabica & Robusta origins" },
      d: { ar: "ادمج النسب بالجرام بدقة حتى 100%", en: "Balance exact ratios down to the gram" },
    },
    {
      Icon: Flame,
      t: { ar: "تحميص مستقل لكل محصول", en: "Per-origin roast control" },
      d: { ar: "فاتح، وسط أو غامق حسب طبيعة كل بن", en: "Light, medium or dark tailored to each bean" },
    },
    {
      Icon: Sliders,
      t: { ar: "تحويجتك وسعرك لحظياً", en: "Custom spices & live pricing" },
      d: { ar: "حبهان، زر ورد، جنسنج، قرنفل أو ماكا", en: "Cardamom, rosebuds, ginseng, cloves or maca" },
    },
  ];

  return (
    <section className="bg-sand py-16 md:py-24" aria-labelledby="custom-blend-h">
      <div className="mx-auto max-w-[1440px] px-5 md:px-20">
        <div className="relative overflow-hidden rounded-[22px] bg-green px-6 py-12 text-sandy shadow-[0_28px_60px_-20px_rgba(14,58,51,0.5)] sm:px-10 md:px-16 md:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div>
              <Reveal>
                <p className="text-xs font-semibold tracking-[0.2em] text-sandy/75">
                  {l({ en: "SIGNATURE BLEND STUDIO", ar: "معمل توليفات ديوان" })}
                </p>
                <SplitText
                  as="h2"
                  text={l({ en: "Craft your own blend", ar: "صمّم توليفتك المفضلة بنفسك" })}
                  className="mt-2 block font-serif text-4xl font-bold leading-tight text-sandy md:text-6xl"
                />
                <p className="mt-4 max-w-xl text-base leading-relaxed text-sandy/80">
                  {l({
                    en: "Choose Turkish or Espresso, blend from nine single-origin beans, pick each origin's roast and Turkish spices, and name the cup after yourself.",
                    ar: "اختر قهوة تركي أو إسبريسو، وادمج من تسعة محاصيل بن بنسبك الخاصة ودرجة التحميص والتحويجة اللي على مزاجك، وسمِّ التوليفة باسمك.",
                  })}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/custom-blend"
                    className="inline-flex items-center gap-2.5 rounded-full bg-sandy px-7 py-3.5 text-sm font-bold text-green transition hover:bg-white active:scale-[0.98]"
                  >
                    <span>{l({ en: "Design your blend", ar: "ابدأ تصميم توليفتك" })}</span>
                    <ArrowRight className={`h-4 w-4 ${ar ? "rotate-180" : ""}`} />
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <ul className="space-y-3">
                {pillars.map(({ Icon, t, d }) => (
                  <li
                    key={t.en}
                    className="flex items-start gap-4 rounded-2xl border border-sandy/15 bg-sandy/10 p-4 backdrop-blur-sm"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sandy text-green">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-sandy">{l(t)}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-sandy/75">{l(d)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
