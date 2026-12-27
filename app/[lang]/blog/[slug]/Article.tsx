"use client";


import { useRef, useEffect, useState } from "react";

import { motion, useScroll } from "motion/react";
import { useLangStore } from "@/lib/i18n";
import type { BlogPost } from "@/data/blogs";
import Journal from "../Journal";

export default function Article({ post }: { post: BlogPost }) {
  const [active, setActive] = useState("");
  const lang = useLangStore(s => s.lang);
  const ar = lang === "ar";
  const article = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: article, offset: ["start 65%", "end 65%"] });
  useEffect(() => {
    const headings = Array.from(article.current?.querySelectorAll("h2") ?? []);
    function trackSection() {
      const current = headings.filter(h => h.getBoundingClientRect().top <= window.innerHeight * 0.4).pop();
      setActive(current?.id ?? "");
    }
    trackSection();
    window.addEventListener("scroll", trackSection, { passive: true });
    window.addEventListener("resize", trackSection);
    return () => {
      window.removeEventListener("scroll", trackSection);
      window.removeEventListener("resize", trackSection);
    };
  }, [post.slug]);
  const sections = post.body[lang];

  return (
    <Journal post={post}>
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-carnelian rtl:origin-right" style={{ scaleX: scrollYProgress }} />
      <div className="mx-auto mt-6 grid max-w-[1060px] items-start gap-9 md:mt-16 lg:grid-cols-[250px_1fr] lg:gap-20">
        <nav aria-label={ar ? "في المقال" : "Contents"} className="rounded-2xl border border-green/20 p-6 lg:sticky lg:top-28">
          <strong className="text-carnelian">{ar ? "في المقال" : "In this story"}</strong>
          {sections.map((section, i) => section.type === "h2" && (
            <a key={i} href={`#section-${i}`} aria-current={active === `section-${i}` ? "location" : undefined}
              className="journal-jump">{section.text}</a>
          ))}
        </nav>
        <article ref={article} className="journal-body mx-auto min-w-0 max-w-[70ch] text-lg leading-[2] md:text-xl">
          {sections.map((section, i) => {
            if (section.type === "h2") return <h2 id={`section-${i}`} key={i} className="mt-12 mb-4 scroll-mt-28 font-editorial text-3xl font-bold leading-snug md:text-4xl">{section.text}</h2>;
            if (section.type === "ul") return (
              <ul key={i} className="space-y-5 rounded-2xl bg-green/[0.06] p-4 md:p-8">
                {section.items.map((item, index) => (
                  <li key={item} className="flex items-baseline gap-4"><span aria-hidden className="shrink-0 font-editorial text-2xl font-bold text-carnelian">{String(index + 1).padStart(2, "0")}</span>{item}</li>
                ))}
              </ul>
            );
            return <p key={i} className={i === 0 ? "border-s-4 border-carnelian ps-4 font-editorial text-2xl leading-[1.8] md:text-3xl" : "mb-5"}>{section.text}</p>;
          })}
          {post.slug !== "how-to-choose-your-tahwiga" && (
            <a className="mt-6 inline-block text-base text-carnelian underline underline-offset-4" href="https://www.efsa.europa.eu/en/topics/topic/caffeine">{ar ? "للقراءة عن الكافيين من الهيئة الأوروبية لسلامة الغذاء" : "Further reading on caffeine from EFSA"}</a>
          )}
        </article>
      </div>
    </Journal>
  );
}
