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

export default function ShippingPolicyPage() {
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
              {l({ en: "Shipping & Delivery Policy", ar: "سياسة الشحن والتوصيل" })}
            </h1>
            <p className="mt-4 text-sm text-sand/60">
              {l({ en: "Last updated: December 2026", ar: "آخر تحديث: ديسمبر 2026" })}
            </p>
          </Reveal>
        </section>

        {/* Body */}
        <section className="mx-auto max-w-[760px] px-5 py-16 md:py-24">
          <Reveal>
            <Section title={l({ en: "Delivery areas", ar: "مناطق التوصيل" })}>
              <p>
                {l({
                  en: "We currently deliver across Cairo and Giza. Delivery to other governorates may be available — contact us on WhatsApp to confirm before placing your order.",
                  ar: "نوصّل حاليًا في جميع أنحاء القاهرة والجيزة. التوصيل لمحافظات أخرى قد يكون متاحًا — تواصل معنا عبر واتساب للتأكيد قبل تثبيت طلبك.",
                })}
              </p>
            </Section>

            <Section title={l({ en: "Delivery timeframes", ar: "مواعيد التوصيل" })}>
              <p>
                {l({
                  en: "Orders within Cairo and Giza are typically delivered within 1–3 business days. We will contact you by phone or WhatsApp to arrange a suitable delivery window once your order is confirmed.",
                  ar: "تُوصَّل الطلبات داخل القاهرة والجيزة عادةً خلال 1–3 أيام عمل. سنتواصل معك هاتفيًا أو عبر واتساب لترتيب موعد توصيل مناسب بعد تأكيد طلبك.",
                })}
              </p>
              <p>
                {l({
                  en: "Delivery times may be longer during public holidays or peak periods. We will keep you informed of any delays.",
                  ar: "قد تطول مواعيد التوصيل في أيام الإجازات الرسمية أو أوقات الذروة. سنحرص على إبلاغك بأي تأخير.",
                })}
              </p>
            </Section>

            <Section title={l({ en: "Delivery fees", ar: "رسوم التوصيل" })}>
              <p>
                {l({
                  en: "Shipping fees vary by area and are calculated at checkout. Orders that reach the minimum threshold qualify for free delivery — the exact amount is shown when you complete your order.",
                  ar: "تتفاوت رسوم الشحن حسب المنطقة وتُحسب عند إتمام الطلب. الطلبات التي تتجاوز الحد الأدنى مؤهلة للشحن المجاني — يظهر المبلغ المحدد عند إكمال طلبك.",
                })}
              </p>
            </Section>

            <Section title={l({ en: "Payment on delivery", ar: "الدفع عند الاستلام" })}>
              <p>
                {l({
                  en: "We accept cash on delivery at the door. You can also pay in advance via Instapay or mobile wallet to receive a 5% discount on your total order.",
                  ar: "نقبل الدفع نقدًا عند الباب. يمكنك أيضًا الدفع مسبقًا عبر إنستاباي أو المحفظة الإلكترونية للحصول على خصم 5% على إجمالي طلبك.",
                })}
              </p>
            </Section>

            <Section title={l({ en: "Order confirmation", ar: "تأكيد الطلب" })}>
              <p>
                {l({
                  en: "After placing your order, you will receive a confirmation on the site. Our team will follow up with you directly to confirm the details and delivery schedule.",
                  ar: "بعد تثبيت طلبك، ستصلك رسالة تأكيد على الموقع. سيتابع معك فريقنا مباشرةً لتأكيد التفاصيل وجدول التوصيل.",
                })}
              </p>
            </Section>

            <Section title={l({ en: "Questions about your delivery", ar: "أسئلة عن توصيلك" })}>
              <p>
                {l({
                  en: "For any questions about your delivery, reach us on WhatsApp at",
                  ar: "لأي استفسار عن توصيلك، تواصل معنا عبر واتساب على",
                })}{" "}
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green underline underline-offset-2"
                  dir="ltr"
                >
                  {SITE.phone}
                </a>
                {l({ en: ".", ar: "." })}
              </p>
            </Section>
          </Reveal>
        </section>
      </main>

      <Footer />
    </>
  );
}
