"use client";

import { useEffect } from "react";
import HeaderNav from "@/components/layout/HeaderNav";
import CartDrawer from "@/components/layout/CartDrawer";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import { useLocalized } from "@/lib/i18n";
import { SITE, waLink } from "@/lib/site";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-n300 pt-8 mt-8 first:mt-0 first:border-t-0 first:pt-0">
      <h2 className="font-editorial text-xl font-semibold text-green mb-3">{title}</h2>
      <div className="space-y-3 text-base leading-[1.8] text-n500">{children}</div>
    </div>
  );
}

export default function RefundPolicyPage() {
  const l = useLocalized();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <HeaderNav />
      <CartDrawer />

      <main className="bg-sand min-h-screen">
        {/* Hero */}
        <section data-header-solid className="bg-green px-5 py-20 text-center md:py-28">
          <Reveal>
            <p className="mb-3 font-latin text-xs uppercase tracking-widest text-sand/60">
              {l({ en: "Legal", ar: "القانوني" })}
            </p>
            <h1 className="font-editorial text-4xl font-semibold text-sand md:text-6xl">
              {l({ en: "Refund & Return Policy", ar: "سياسة الاسترداد والإرجاع" })}
            </h1>
            <p className="mt-4 text-sm text-sand/60">
              {l({ en: "Last updated: December 2025", ar: "آخر تحديث: ديسمبر 2025" })}
            </p>
          </Reveal>
        </section>

        {/* Body */}
        <section className="mx-auto max-w-[760px] px-5 py-16 md:py-24">
          <Reveal>
            <Section title={l({ en: "Our commitment", ar: "التزامنا" })}>
              <p>
                {l({
                  en: "We want every bag of DIWAN coffee to arrive in perfect condition and to meet your expectations. If something goes wrong on our end, we will make it right.",
                  ar: "نريد أن تصلك كل عبوة ديوان في حالة ممتازة وتلبّي توقعاتك. إذا حدث خطأ من جهتنا، سنتولى إصلاح الأمر.",
                })}
              </p>
            </Section>

            <Section title={l({ en: "When you can return an item", ar: "متى يمكنك إرجاع المنتج" })}>
              <p>
                {l({
                  en: "You may request a return or refund within 7 days of receiving your order if:",
                  ar: "يمكنك طلب الإرجاع أو الاسترداد خلال 7 أيام من استلام طلبك في الحالات التالية:",
                })}
              </p>
              <ul className="list-disc ps-5 space-y-1">
                <li>
                  {l({
                    en: "The bag is sealed and unopened and you received the wrong product.",
                    ar: "العبوة مغلقة ولم تُفتح، وتلقيت منتجًا مختلفًا عمّا طلبت.",
                  })}
                </li>
                <li>
                  {l({
                    en: "The product arrived visibly damaged during delivery.",
                    ar: "وصل المنتج مع ضرر ظاهر نتيجة عملية التوصيل.",
                  })}
                </li>
                <li>
                  {l({
                    en: "The order is significantly different from what was confirmed.",
                    ar: "الطلب يختلف اختلافًا جوهريًا عمّا تم تأكيده.",
                  })}
                </li>
              </ul>
            </Section>

            <Section title={l({ en: "What we cannot accept", ar: "ما لا يمكن قبوله" })}>
              <ul className="list-disc ps-5 space-y-1">
                <li>
                  {l({
                    en: "Opened or partially used bags — for hygiene and freshness reasons.",
                    ar: "العبوات المفتوحة أو المستخدمة جزئيًا — لأسباب تتعلق بالنظافة والنضارة.",
                  })}
                </li>
                <li>
                  {l({
                    en: "Returns requested more than 7 days after delivery.",
                    ar: "طلبات الإرجاع بعد مرور أكثر من 7 أيام على الاستلام.",
                  })}
                </li>
                <li>
                  {l({
                    en: "Change-of-mind returns for a correctly delivered, sealed product.",
                    ar: "الإرجاع بسبب تغيير الرأي لمنتج صحيح ومغلق تم تسليمه بشكل سليم.",
                  })}
                </li>
              </ul>
            </Section>

            <Section title={l({ en: "How to request a return", ar: "كيفية طلب الإرجاع" })}>
              <p>
                {l({
                  en: "Contact us on WhatsApp at",
                  ar: "تواصل معنا عبر واتساب على",
                })}{" "}
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green underline underline-offset-2"
                  dir="ltr"
                >
                  {SITE.phone}
                </a>{" "}
                {l({
                  en: "with your order number and a photo of the item. We will review your request and respond within one business day.",
                  ar: "مع رقم طلبك وصورة للمنتج. سنراجع طلبك ونرد عليك خلال يوم عمل واحد.",
                })}
              </p>
            </Section>

            <Section title={l({ en: "Refund process", ar: "عملية الاسترداد" })}>
              <p>
                {l({
                  en: "Once we confirm the return is valid, we will arrange collection of the item and issue your refund. Refunds for cash-on-delivery orders are processed via Instapay or mobile wallet within 3 business days of us receiving the returned item.",
                  ar: "بمجرد تأكيدنا لصحة طلب الإرجاع، سنرتب استلام المنتج ونُجري الاسترداد. تُعالَج المبالغ المستردة لطلبات الدفع عند الاستلام عبر إنستاباي أو المحفظة الإلكترونية خلال 3 أيام عمل من استلامنا للمنتج المُعاد.",
                })}
              </p>
            </Section>
          </Reveal>
        </section>
      </main>

      <Footer />
    </>
  );
}
