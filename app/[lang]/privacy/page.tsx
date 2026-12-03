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

export default function PrivacyPage() {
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
              {l({ en: "Privacy Policy", ar: "سياسة الخصوصية" })}
            </h1>
            <p className="mt-4 text-sm text-sand/60">
              {l({ en: "Last updated: December 2025", ar: "آخر تحديث: ديسمبر 2025" })}
            </p>
          </Reveal>
        </section>

        {/* Body */}
        <section className="mx-auto max-w-[760px] px-5 py-16 md:py-24">
          <Reveal>
            <Section title={l({ en: "What information we collect", ar: "المعلومات التي نجمعها" })}>
              <p>
                {l({
                  en: "When you place an order, we collect your name, phone number, delivery address, and the details of your order. We do not collect payment card numbers — all payments are made in cash on delivery, via Instapay, or via mobile wallet.",
                  ar: "عند إتمام طلبك، نجمع اسمك ورقم هاتفك وعنوان التوصيل وتفاصيل طلبك. لا نجمع أي بيانات بطاقات بنكية — جميع الدفعات تتم نقدًا عند الاستلام أو عبر إنستاباي أو المحفظة الإلكترونية.",
                })}
              </p>
              <p>
                {l({
                  en: "If you fill in our contact or business enquiry form, we also store the message you send.",
                  ar: "إذا ملأت نموذج التواصل أو استفسار الأعمال، نحتفظ كذلك بالرسالة التي أرسلتها.",
                })}
              </p>
            </Section>

            <Section title={l({ en: "How we use it", ar: "كيف نستخدم معلوماتك" })}>
              <p>
                {l({
                  en: "We use your information solely to fulfil your order: processing, packing, dispatching, and contacting you about delivery. We may also reply to messages you send us.",
                  ar: "نستخدم معلوماتك حصريًا لإتمام طلبك: التجهيز والتعبئة والشحن والتواصل معك بشأن التوصيل. قد نرد أيضًا على رسائلك.",
                })}
              </p>
              <p>
                {l({
                  en: "We do not send unsolicited marketing messages.",
                  ar: "لا نرسل رسائل تسويقية غير مطلوبة.",
                })}
              </p>
            </Section>

            <Section title={l({ en: "Data sharing", ar: "مشاركة البيانات" })}>
              <p>
                {l({
                  en: "We do not sell, rent, or trade your personal information. Your details are shared only with the delivery partner responsible for bringing your order to you, and only to the extent needed to complete delivery.",
                  ar: "لا نبيع بياناتك الشخصية ولا نؤجرها ولا نتاجر بها. تُشارَك معلوماتك فقط مع شريك التوصيل المسؤول عن إيصال طلبك، وبالقدر الضروري لإتمام التوصيل فحسب.",
                })}
              </p>
            </Section>

            <Section title={l({ en: "Data storage and security", ar: "تخزين البيانات وحمايتها" })}>
              <p>
                {l({
                  en: "Order and message data is stored securely in our database. We retain order records for accounting and customer-service purposes. We take reasonable technical measures to protect your data from unauthorised access.",
                  ar: "تُخزَّن بيانات الطلبات والرسائل بأمان في قاعدة بياناتنا. نحتفظ بسجلات الطلبات لأغراض المحاسبة وخدمة العملاء. نتخذ إجراءات تقنية معقولة لحماية بياناتك من الوصول غير المصرح به.",
                })}
              </p>
            </Section>

            <Section title={l({ en: "Your rights", ar: "حقوقك" })}>
              <p>
                {l({
                  en: "You may request to view, correct, or delete the personal data we hold about you at any time. To do so, contact us on WhatsApp or by phone.",
                  ar: "يمكنك في أي وقت طلب الاطلاع على بياناتك الشخصية لدينا أو تصحيحها أو حذفها. تواصل معنا عبر واتساب أو الهاتف.",
                })}
              </p>
            </Section>

            <Section title={l({ en: "Contact", ar: "تواصل معنا" })}>
              <p>
                {l({
                  en: "Questions about this policy? Reach us on WhatsApp at",
                  ar: "لديك سؤال عن هذه السياسة؟ تواصل معنا عبر واتساب على",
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
