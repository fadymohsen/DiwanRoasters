/**
 * JSON-LD schema generators for structured data / GEO.
 * All schemas are plain objects — render them with <JsonLd schema={...} />.
 */
import { SITE, type Locale } from "@/lib/site";
import type { CatalogItem } from "@/lib/types";
import { PRODUCTS } from "@/data/products";

const BASE = SITE.baseUrl;

/** Absolute URL helper: turns /relative/path into https://domain/relative/path */
function abs(path: string) {
  return path.startsWith("http") ? path : `${BASE}${path}`;
}

/** Organization + LocalBusiness combined node for the home page. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${BASE}/#organization`,
    name: "DIWAN Roastery",
    alternateName: "ديوان",
    url: BASE,
    logo: {
      "@type": "ImageObject",
      url: abs("/assets/diwan/Diwan_Logo_Colour_1024w.png"),
      width: 1024,
      height: 1024,
    },
    image: abs("/assets/diwan/Diwan_OpenGraph_Green_1200x630.png"),
    description:
      "Cairo coffee roastery. Turkish, espresso and flavored blends, delivered across Egypt.",
    telephone: "+201002745122",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cairo",
      addressCountry: "EG",
    },
    areaServed: { "@type": "Country", name: "Egypt" },
    servesCuisine: "Coffee",
    priceRange: "EGP 220–340",
    sameAs: [SITE.instagram, SITE.facebook, SITE.tiktok],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+201002745122",
      contactType: "customer service",
      contactOption: "TollFree",
      areaServed: "EG",
      availableLanguage: ["Arabic", "English"],
    },
  };
}

/** WebSite node — enables sitelinks search box if Google decides to show one. */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE}/#website`,
    name: "DIWAN ديوان",
    url: BASE,
    publisher: { "@id": `${BASE}/#organization` },
    inLanguage: ["en", "ar"],
  };
}

/** Product schema for a /shop/[id] page. */
export function productSchema(item: CatalogItem, lang: Locale, catName: string) {
  const name = item.name[lang];
  const description = item.description[lang];
  const prices = item.variants.map((v) => v.price);
  const low = Math.min(...prices);
  const high = Math.max(...prices);
  const inStock = item.variants.some((v) => v.stock === null || v.stock > 0);
  const availability = inStock
    ? "https://schema.org/InStock"
    : "https://schema.org/OutOfStock";
  const pageUrl = `${BASE}/${lang}/shop/${item.id}`;
  const imageUrl = abs(item.image);

  const offers =
    low === high
      ? {
          "@type": "Offer",
          price: low,
          priceCurrency: "EGP",
          availability,
          url: pageUrl,
          seller: { "@id": `${BASE}/#organization` },
        }
      : {
          "@type": "AggregateOffer",
          lowPrice: low,
          highPrice: high,
          offerCount: item.variants.length,
          priceCurrency: "EGP",
          availability,
          url: pageUrl,
          seller: { "@id": `${BASE}/#organization` },
        };

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: imageUrl,
    url: pageUrl,
    brand: { "@type": "Brand", name: "DIWAN", "@id": `${BASE}/#organization` },
    category: catName,
    offers,
  };
}

/** BreadcrumbList for a /shop/[id] page. */
export function breadcrumbSchema(
  lang: Locale,
  item: CatalogItem,
  catName: string,
) {
  const home = lang === "ar" ? "الرئيسية" : "Home";
  const shop = lang === "ar" ? "منتجاتنا" : "Shop";
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: home,
        item: `${BASE}/${lang}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: shop,
        item: `${BASE}/${lang}/shop`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: catName,
        item: `${BASE}/${lang}/shop?category=${item.categoryId}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: item.name[lang],
        item: `${BASE}/${lang}/shop/${item.id}`,
      },
    ],
  };
}

// ─── GEO / AI-search schemas ────────────────────────────────────────────────

function makeHowToSteps(stepsEn: string[]) {
  return stepsEn.map((text, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    text,
  }));
}

/**
 * Four HowTo schemas covering every brewing method on the home page.
 * Pass the array directly to <JsonLd schema={brewingHowToSchemas()} />.
 */
export function brewingHowToSchemas() {
  const turkishSteps  = PRODUCTS.find((p) => p.id === "ons")?.stepsEn ?? [];
  const espressoSteps = PRODUCTS.find((p) => p.id === "zad")?.stepsEn ?? [];
  const flavoredSteps = PRODUCTS.find((p) => p.id === "fransawy")?.stepsEn ?? [];

  const v60HotSteps = [
    "15 g coffee (medium to fine grind)",
    "250 ml hot water",
    "Run water through the filter to rinse it, then empty the vessel",
    "Add the coffee, then pour slowly in circles up to 45 ml and leave it for 30–45 seconds",
    "Add the remaining water in circles up to 250 ml",
    "Let it drain fully, then serve",
  ];

  const v60IcedSteps = [
    "20 g coffee (medium to fine grind)",
    "Put 120 g ice in the server and spread it under the dripper",
    "Run water through the filter to rinse it, then empty the water",
    "Add the coffee, then pour slowly in circles up to 50 g and leave it for 45 seconds",
    "Pour in circles up to 120 g, then at 1:30 up to 180 g",
    "Swirl the server so the ice and coffee mix, then serve",
  ];

  return [
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "How to brew Turkish coffee",
      description: "Traditional Turkish coffee recipe from DIWAN Roastery, Cairo.",
      inLanguage: "en",
      image: abs("/assets/diwan/photo/pour-turkish.webp"),
      tool: [
        { "@type": "HowToTool", name: "brass cezve (coffee pot)" },
        { "@type": "HowToTool", name: "coffee cup" },
      ],
      supply: [
        { "@type": "HowToSupply", name: "DIWAN Turkish coffee, 8 g per cup" },
        { "@type": "HowToSupply", name: "water, 80 ml per cup" },
      ],
      step: makeHowToSteps(turkishSteps),
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "How to pull an espresso shot",
      description: "Espresso brewing guide from DIWAN Roastery, Cairo.",
      inLanguage: "en",
      tool: [
        { "@type": "HowToTool", name: "espresso machine" },
        { "@type": "HowToTool", name: "portafilter" },
        { "@type": "HowToTool", name: "tamper" },
      ],
      supply: [
        { "@type": "HowToSupply", name: "DIWAN espresso blend, 18 g" },
      ],
      step: makeHowToSteps(espressoSteps),
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "How to brew flavored coffee with milk",
      description: "Flavored ground coffee recipe from DIWAN Roastery, Cairo.",
      inLanguage: "en",
      tool: [
        { "@type": "HowToTool", name: "small pot or cezve" },
      ],
      supply: [
        { "@type": "HowToSupply", name: "DIWAN flavored coffee, 10 g" },
        { "@type": "HowToSupply", name: "milk, 80 ml" },
        { "@type": "HowToSupply", name: "water, 40 ml" },
      ],
      step: makeHowToSteps(flavoredSteps),
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "How to brew hot V60 pour-over coffee",
      description: "V60 pour-over recipe (hot) from DIWAN Roastery, Cairo.",
      inLanguage: "en",
      tool: [
        { "@type": "HowToTool", name: "V60 dripper" },
        { "@type": "HowToTool", name: "paper filter" },
        { "@type": "HowToTool", name: "kettle" },
        { "@type": "HowToTool", name: "coffee server" },
        { "@type": "HowToTool", name: "scale" },
      ],
      supply: [
        { "@type": "HowToSupply", name: "coffee, 15 g (medium to fine grind)" },
        { "@type": "HowToSupply", name: "hot water, 250 ml at 92–94 °C" },
      ],
      step: makeHowToSteps(v60HotSteps),
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "How to brew iced V60 coffee (Japanese method)",
      description: "Iced V60 pour-over recipe from DIWAN Roastery, Cairo.",
      inLanguage: "en",
      tool: [
        { "@type": "HowToTool", name: "V60 dripper" },
        { "@type": "HowToTool", name: "paper filter" },
        { "@type": "HowToTool", name: "kettle" },
        { "@type": "HowToTool", name: "coffee server" },
        { "@type": "HowToTool", name: "scale" },
      ],
      supply: [
        { "@type": "HowToSupply", name: "coffee, 20 g (medium to fine grind)" },
        { "@type": "HowToSupply", name: "hot water, 180 ml at 96 °C" },
        { "@type": "HowToSupply", name: "ice, 120 g" },
      ],
      step: makeHowToSteps(v60IcedSteps),
    },
  ];
}

/** AboutPage schema for /[lang]/our-story. Linked back to the Organization node. */
export function aboutPageSchema(lang: Locale) {
  const name = lang === "ar" ? "حكايتنا | ديوان" : "Our Story | DIWAN Roastery";
  const description =
    lang === "ar"
      ? "حكاية محمصة ديوان في القاهرة: علامة قهوة مصرية قامت على فكرة الديوان — الاجتماع والطقس وكرم الاستقبال."
      : "The story behind DIWAN Roastery: a Cairo coffee brand built around the diwan tradition of gathering, ritual and honest hospitality.";
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${BASE}/${lang}/our-story`,
    name,
    url: `${BASE}/${lang}/our-story`,
    description,
    inLanguage: lang === "ar" ? "ar" : "en",
    about: { "@id": `${BASE}/#organization` },
    publisher: { "@id": `${BASE}/#organization` },
  };
}
