"use client";

import Link from "@/components/ui/LocLink";
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { SITE, waLink } from "@/lib/site";
import { useLangStore, useLocalized } from "@/lib/i18n";
import { useCatalogStore } from "@/store/useCatalogStore";

const SOCIAL = [
  { name: "Instagram", href: SITE.instagram, Icon: InstagramIcon },
  { name: "Facebook", href: SITE.facebook, Icon: FacebookIcon },
  { name: "TikTok", href: SITE.tiktok, Icon: TikTokIcon },
  { name: "WhatsApp", href: waLink(), Icon: WhatsAppIcon },
];

export default function Footer() {
  const l = useLocalized();
  const lang = useLangStore((s) => s.lang);
  const settings = useCatalogStore((s) => s.settings);
  const categories = useCatalogStore((s) => s.categories);
  const customBlendEnabled = useCatalogStore((s) => s.customBlend.enabled);

  const col = "mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-sandy/70";
  const link = "group inline-flex items-center gap-1 text-sm text-sandy/80 transition hover:text-sandy";

  return (
    <footer className="bg-green text-sandy">
      <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-20 md:px-20">
        <div className="grid gap-12 border-t border-sandy/15 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/diwan/Diwan_Logo_Slogan_Reverse_tight.png" alt={l({ en: "DIWAN, the story begins with a cup", ar: "ديوان، الحكاية تبدأ بفنجان" })} className="w-32" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-sandy/70">
              {l({
                en: "A place to gather. We bring that feeling to everyday coffee: familiar rituals, measured details and blends that are easy to choose.",
                ar: "الديوان هو مجلس ومكان اجتماع. نأخذ هذا الإحساس إلى القهوة اليومية: طقوس مألوفة، تفاصيل محسوبة، وتوليفات سهلة الاختيار.",
              })}
            </p>
          </div>

          <nav aria-label={l({ en: "Shop", ar: "منتجاتنا" })}>
            <h3 className={col}>{l({ en: "Shop", ar: "منتجاتنا" })}</h3>
            <ul className="space-y-3">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link href={`/shop?category=${c.id}`} className={link}>{c.name[lang]}</Link>
                </li>
              ))}
              {customBlendEnabled && <li><Link href="/custom-blend" className={link}>{l({ en: "Custom Blend", ar: "صمّم توليفتك" })}</Link></li>}
              <li><Link href="/gift-box" className={link}>{l({ en: "Gift Box", ar: "بوكس الهدايا" })}</Link></li>
            </ul>
          </nav>

          <nav aria-label={l({ en: "DIWAN", ar: "ديوان" })}>
            <h3 className={col}>DIWAN</h3>
            <ul className="space-y-3">
              <li><Link href="/our-story" className={link}>{l({ en: "Our Story", ar: "حكايتنا" })}</Link></li>
              <li><Link href="/blog" className={link}>{l({ en: "Blog", ar: "المدوّنة" })}</Link></li>
              <li><Link href="/#brew" className={link}>{l({ en: "Brewing Guide", ar: "دليل التحضير" })}</Link></li>
              <li><Link href="/#business" className={link}>{l({ en: "For Business", ar: "للأعمال" })}</Link></li>
              <li><Link href="/contact" className={link}>{l({ en: "Contact", ar: "تواصل معنا" })}</Link></li>
            </ul>
          </nav>

          <div>
            <h3 className={col}>{l({ en: "Follow", ar: "تابعنا" })}</h3>
            <ul className="flex gap-3">
              {SOCIAL.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    className="grid h-11 w-11 place-items-center rounded-full border border-sandy/25 text-sandy transition duration-300 hover:-translate-y-1 hover:border-sandy hover:bg-sandy hover:text-green"
                  >
                    <s.Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
            {(
              <ul className="mt-5 space-y-1 text-sm text-sandy/80">
                <li><a href={`tel:${settings.phone || SITE.phone}`} dir="ltr" className="hover:text-sandy">{settings.phone || SITE.phone}</a></li>
                {settings.supportEmail && <li><a href={`mailto:${settings.supportEmail}`} dir="ltr" className="hover:text-sandy">{settings.supportEmail}</a></li>}
              </ul>
            )}
            <p className="mt-5 text-sm text-sandy/70"><bdi>@diwan_eg</bdi> · {l({ en: "Cairo, Egypt", ar: "القاهرة، مصر" })}</p>
          </div>
        </div>

        <div className="mt-14 border-t border-sandy/15 pt-6 text-xs text-sandy/70">
          <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
            <p>&copy; 2026 DIWAN ROASTERY · CAIRO</p>
            <p className="font-latin tracking-[0.2em]">{l({ en: "COFFEE FOR EVERY CULTURE", ar: "قهوة لكل ثقافة" })}</p>
          </div>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sandy/50">
            <li><Link href="/privacy" className="hover:text-sandy transition">{l({ en: "Privacy Policy", ar: "سياسة الخصوصية" })}</Link></li>
            <li><Link href="/refund-policy" className="hover:text-sandy transition">{l({ en: "Refund & Return Policy", ar: "سياسة الاسترداد والإرجاع" })}</Link></li>
            <li><Link href="/cancellation-policy" className="hover:text-sandy transition">{l({ en: "Cancellation Policy", ar: "سياسة الإلغاء" })}</Link></li>
            <li><Link href="/shipping-policy" className="hover:text-sandy transition">{l({ en: "Shipping & Delivery Policy", ar: "سياسة الشحن والتوصيل" })}</Link></li>
          </ul>
          <p className="mt-4 text-center text-xs text-sandy/40">
            {l({ en: "Powered by", ar: "مشغّل بواسطة" })}{" "}
            <a href="https://veliq.co" target="_blank" rel="noreferrer" className="hover:text-sandy transition">VELIQ</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
