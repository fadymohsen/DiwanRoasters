"use client";

import { useRef, type ReactNode } from "react";
import Link from "@/components/ui/LocLink";
import { motion, useScroll, useTransform } from "motion/react";
import HeaderNav from "@/components/layout/HeaderNav";
import CartDrawer from "@/components/layout/CartDrawer";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import { Magnetic, SplitText } from "@/components/ui/motion";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useLangStore, useLocalized } from "@/lib/i18n";

const P = "/assets/diwan/photo";

function Parallax({ src, alt, className = "", speed = 60 }: { src: string; alt: string; className?: string; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);
  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.img src={src} alt={alt} loading="lazy" style={{ y, scale: 1.15 }} className="absolute inset-0 h-full w-full object-cover" />
    </motion.div>
  );
}

function Chapter({ flip, title, body, media }: { flip?: boolean; title: string; body: ReactNode; media: ReactNode }) {
  return (
    <section className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-20 md:px-12 md:py-28">
      <Reveal className={flip ? "md:order-2" : ""}>{media}</Reveal>
      <Reveal delay={0.1}>
        <SplitText as="h2" text={title} className="block font-editorial text-4xl font-semibold leading-tight text-green md:text-6xl" />
        <div className="mt-6 max-w-[34rem] space-y-4 text-base leading-[1.8] text-n500 md:text-lg">{body}</div>
      </Reveal>
    </section>
  );
}

export default function OurStoryPage() {
  const l = useLocalized();
  const lang = useLangStore((s) => s.lang);
  const sp = useCatalogStore((s) => s.siteContent.storyPage);
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const heroFade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const values = sp.values.map((v) => ({ t: v.title[lang], d: v.desc[lang] }));

  return (
    <main id="main" data-header-solid className="page-in relative bg-sandy">
      <HeaderNav />
      <CartDrawer />

      {/* Opening */}
      <section ref={hero} className="relative flex min-h-[100svh] items-end overflow-hidden bg-green">
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sp.heroImage || `${P}/majlis-sofa.webp`} alt={l({ en: "A calm majlis with sofas, a low table and a view over Cairo", ar: "مجلس هادئ بكنبات وطاولة منخفضة وإطلالة على القاهرة" })} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-green via-green/55 to-green/10" aria-hidden="true" />
        </motion.div>
        <motion.div style={{ opacity: heroFade }} className="relative mx-auto w-full max-w-[1320px] px-5 pb-16 md:px-12 md:pb-24">
          <SplitText as="h1" delay={0.2} stagger={0.1} text={sp.heroTitle[lang]} className="block max-w-4xl font-editorial text-[clamp(3rem,9vw,8rem)] font-semibold leading-[0.95] text-sandy" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-sandy/85">
            {sp.heroSubtitle[lang]}
          </p>
        </motion.div>
      </section>

      <Chapter
        title={sp.chapter1Title[lang]}
        body={
          <>
            <p>{sp.chapter1P1[lang]}</p>
            <p>{sp.chapter1P2[lang]}</p>
          </>
        }
        media={<Parallax src={sp.chapter1Image || `${P}/friends-majlis.webp`} alt={l({ en: "Four friends sharing coffee in a majlis", ar: "أربعة أصدقاء يتشاركون القهوة في مجلس" })} className="aspect-[4/3] rounded-[14px]" />}
      />

      {/* Seed to cup, on green */}
      <section className="bg-green py-20 text-sandy md:py-32">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-20 md:px-12">
          <Reveal>
            <h2 className="font-editorial text-4xl font-semibold leading-tight md:text-6xl">{sp.seedTitle[lang]}</h2>
            <p className="mt-6 max-w-md text-base leading-[1.8] text-sandy/80 md:text-lg">
              {sp.seedBody[lang]}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={sp.seedImage || `${P}/lid-story.webp`} alt={l({ en: "Line drawing from seed to cup, ending with three friends in a majlis", ar: "رسم خطي من البذرة إلى الفنجان، ينتهي بثلاثة أصدقاء في مجلس" })} loading="lazy" className="w-full rounded-[14px]" />
          </Reveal>
        </div>
      </section>

      <Chapter
        flip
        title={sp.chapter2Title[lang]}
        body={
          <>
            <p>{sp.chapter2P1[lang]}</p>
            <p>{sp.chapter2P2[lang]}</p>
            <p><Link href="/shop" className="font-semibold text-green underline underline-offset-4 transition hover:text-aqeeq">{sp.chapter2Cta[lang]}</Link></p>
          </>
        }
        media={<Parallax src={sp.chapter2Image || `${P}/pour-turkish.webp`} alt={l({ en: "Turkish coffee poured from a copper cezve", ar: "سكب القهوة التركي من الركوة النحاسية" })} className="aspect-[4/3] rounded-[14px]" />}
      />

      {/* Values: set as type, not cards */}
      <section className="border-y border-n200 py-20 md:py-32">
        <div className="mx-auto max-w-[1100px] px-5 md:px-12">
          <Reveal><h2 className="font-editorial text-4xl font-semibold text-green md:text-6xl">{sp.valuesTitle[lang]}</h2></Reveal>
          <dl className="mt-12 divide-y divide-n200 border-t border-n200">
            {values.map((v, i) => (
              <Reveal key={`${v.t}-${i}`} delay={i * 0.05}>
                <div className="grid gap-2 py-7 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12 md:py-9">
                  <dt className="font-editorial text-2xl font-semibold text-green md:text-4xl">{v.t}</dt>
                  <dd className="self-center text-base leading-relaxed text-n500 md:text-lg">{v.d}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* The promise */}
      <section className="mx-auto max-w-[1320px] px-5 py-20 md:px-12 md:py-32">
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-20">
          <Reveal>
            <h2 className="font-editorial text-4xl font-semibold leading-tight text-green md:text-6xl">{sp.promiseTitle[lang]}</h2>
            <p className="mt-6 max-w-xl text-base leading-[1.8] text-n500 md:text-lg">
              {sp.promiseBody[lang]}
            </p>
          </Reveal>
          <Reveal delay={0.1}><Parallax src={sp.promiseImage || `${P}/table-kanaka-v60.webp`} alt={l({ en: "A copper cezve, a V60 and a cup on a marble table", ar: "ركوة نحاسية وV60 وفنجان على طاولة رخامية" })} className="aspect-[5/4] rounded-[14px]" speed={40} /></Reveal>
        </div>
      </section>


      {/* Close */}
      <section className="bg-green py-24 text-center text-sandy md:py-36">
        <Reveal>
          <h2 className="mx-auto max-w-3xl px-5 font-editorial text-4xl font-semibold leading-tight md:text-7xl">{sp.closeTitle[lang]}</h2>
          <Magnetic className="mt-10 inline-block"><Link href="/shop" className="inline-flex rounded-full bg-sandy px-8 py-4 text-sm font-semibold text-green transition hover:bg-white active:scale-[0.97]">{sp.closeCta[lang]}</Link></Magnetic>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
