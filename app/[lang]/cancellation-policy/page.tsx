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

export default function CancellationPolicyPage() {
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
              {l({ en: "Cancellation Policy", ar: "سياسة الإلغاء" })}
            </h1>
            <p className="mt-4 text-sm text-sand/60">
              {l({ en: "Last updated: December 2025", ar: "آخر تحديث: ديسمبر 2025" })}
            </p>
          </Reveal>
        </section>

        {/* Body */}
        <section className="mx-auto max-w-[760px] px-5 py-16 md:py-24">
          <Reveal>
            <Section title={l({ en: "Before your order is dispatched", ar: "قبل شحن طلبك" })}>
              <p>
                {l({
                  en: "You can cancel your order at any time before it is handed to the delivery courier. Contact us as soon as possible on WhatsApp and we will cancel it for you at no charge.",
                  ar: "يمكنك إلغاء طلبك في أي وقت قبل تسليمه لمندوب التوصيل. تواصل معنا في أقرب وقت عبر واتساب وسنلغيه لك دون أي رسوم.",
                })}
              </p>
            </Section>

            <Section title={l({ en: "After your order is dispatched", ar: "بعد شحن طلبك" })}>
              <p>
                {l({
                  en: "Once your order has been handed to the delivery courier, it cannot be cancelled. If you no longer want the order, you may refuse delivery when the courier arrives. In that case, the order will be returned to us and no charge will be collected.",
                  ar: "بمجرد تسليم طلبك لمندوب التوصيل، لا يمكن إلغاؤه. إذا لم تعد راغبًا في الطلب، يمكنك رفضه عند وصول المندوب. في هذه الحالة، سيُعاد الطلب إلينا ولن يُحصَّل منك أي مبلغ.",
                })}
              </p>
            </Section>

            <Section title={l({ en: "Paid orders (Instapay or wallet)", ar: "الطلبات المدفوعة مسبقًا (إنستاباي أو محفظة)" })}>
              <p>
                {l({
                  en: "If you pre-paid via Instapay or mobile wallet and your order is successfully cancelled before dispatch, we will refund the full amount within 3 business days via the same method.",
                  ar: "إذا دفعت مسبقًا عبر إنستاباي أو المحفظة الإلكترونية وتم إلغاء طلبك بنجاح قبل الشحن، سنستردّ المبلغ كاملًا خلال 3 أيام عمل بنفس طريقة الدفع.",
                })}
              </p>
            </Section>

            <Section title={l({ en: "How to cancel", ar: "كيفية الإلغاء" })}>
              <p>
                {l({
                  en: "Message us on WhatsApp at",
                  ar: "راسلنا على واتساب على",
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
                  en: "with your order number and the word 'cancel'. We will confirm the cancellation as quickly as possible.",
                  ar: 'برقم طلبك وكلمة "إلغاء". سنؤكد الإلغاء في أقرب وقت ممكن.',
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
