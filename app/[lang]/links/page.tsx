import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowUpRight, Globe, Languages } from "lucide-react";
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { pageMeta } from "@/lib/meta";
import { hasLocale, SITE, waLink } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  return hasLocale(lang) ? pageMeta(lang, "/links") : {};
}

async function Links({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const ar = lang === "ar";
  const links = [
    { label: ar ? "موقع ديوان" : "Visit our website", href: `https://www.diwanroasters.com/${lang}`, Icon: Globe },
    { label: ar ? "واتساب" : "WhatsApp", href: waLink(), Icon: WhatsAppIcon },
    { label: ar ? "إنستجرام" : "Instagram", href: SITE.instagram, Icon: InstagramIcon },
    { label: ar ? "فيسبوك" : "Facebook", href: SITE.facebook, Icon: FacebookIcon },
    { label: ar ? "تيك توك" : "TikTok", href: SITE.tiktok, Icon: TikTokIcon },
  ];

  return (
    <main id="main" className="relative isolate flex min-h-svh flex-col justify-center bg-green px-5 py-12 text-sandy">
      <Image src="/assets/diwan/photo/pour-turkish.webp" alt="" fill preload sizes="100vw"
        className="-z-20 object-cover object-center opacity-45" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-green/25 via-green/65 to-green" />
      <a href={ar ? "/en/links" : "/ar/links"} lang={ar ? "en" : "ar"}
        className="absolute end-4 top-4 flex min-h-11 items-center gap-2 rounded-full border border-sandy/40 bg-green/60 px-4 text-sm hover:bg-green">
        <Languages size={16} aria-hidden />{ar ? "English" : "العربية"}
      </a>
      <div className="mx-auto w-full max-w-[440px] text-center">
        <h1>
          <Image src="/assets/diwan/Diwan_Logo_Slogan_Reverse_tight.png" width={836} height={1256}
            alt={ar ? "ديوان، الحكاية تبدأ بفنجان" : "Diwan Roastery, the story begins with a cup"}
            className="mx-auto w-[clamp(76px,12svh,112px)]" />
        </h1>
        <nav aria-label={ar ? "روابط ديوان" : "Diwan links"} className="mt-8 grid gap-3">
          {links.map(({ label, href, Icon }, i) => (
            <a key={href} href={href}
              className={`group flex min-h-16 items-center justify-between gap-3 rounded-2xl border px-5 py-3 font-semibold shadow-md motion-safe:transition motion-safe:hover:-translate-y-1 motion-safe:active:scale-[.98] focus-visible:outline-white ${i === 0 ? "border-sandy bg-sandy text-green hover:bg-white" : "border-sandy/40 bg-green/75 backdrop-blur-sm hover:bg-sandy hover:text-green"}`}>
              <Icon className="size-6" aria-hidden />
              <span className="text-lg">{label}{i === 0 && <span dir="ltr" className="block text-xs font-medium">www.diwanroasters.com</span>}</span>
              <ArrowUpRight aria-hidden className="size-5 rtl:-scale-x-100 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1" />
            </a>
          ))}
        </nav>
        <p dir="ltr" className="mt-8 text-xs font-semibold tracking-[.2em] text-sandy/80">DIWAN ROASTERY · CAIRO</p>
      </div>
    </main>
  );
}

export default function LinksPage(props: Props) {
  return <Suspense fallback={<div className="min-h-svh bg-green" />}><Links {...props} /></Suspense>;
}
