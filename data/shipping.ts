import type { ShippingRate } from "@/lib/types";

export interface ShippingArea {
  en: string;
  ar: string;
  /** When true (Cairo / Giza), checkout opens a second field for the specific district or city. */
  needsCity?: boolean;
}

/** Canonical delivery options shown in the checkout dropdown, matched dynamically against active admin shipping rates. */
export const SHIPPING_AREAS: ShippingArea[] = [
  // 65 EGP — Cairo & Giza
  { en: "Cairo", ar: "القاهرة", needsCity: true },
  { en: "Giza", ar: "الجيزة", needsCity: true },
  // 70 EGP
  { en: "First Settlement", ar: "التجمع الأول" },
  { en: "El Rehab", ar: "الرحاب" },
  { en: "Helwan", ar: "حلوان" },
  { en: "Mokattam", ar: "المقطم" },
  // 75 EGP
  { en: "Fifth Settlement", ar: "التجمع الخامس" },
  { en: "Madinaty", ar: "مدينتي" },
  { en: "El Shorouk", ar: "الشروق" },
  { en: "El Obour", ar: "العبور" },
  { en: "El Salam", ar: "السلام" },
  { en: "Katameya", ar: "القطامية" },
  { en: "6th of October", ar: "6 أكتوبر" },
  { en: "Sheikh Zayed", ar: "الشيخ زايد" },
  { en: "Hadayek El Ahram", ar: "حدائق الأهرام" },
  { en: "Abu El Nomros", ar: "أبو النمرس" },
  { en: "El Manawat", ar: "المنوات" },
  { en: "Saqqara", ar: "سقارة" },
  { en: "Manshiyat El Qanater", ar: "منشية القناطر" },
  { en: "Kerdasa", ar: "كرداسة" },
  { en: "Ossim", ar: "أوسيم" },
  { en: "El Manashi", ar: "المناشي" },
  { en: "El Mansouriya", ar: "المنصورية" },
  { en: "Abu Rawash", ar: "أبو رواش" },
  { en: "Nahya El Balad", ar: "ناهيا البلد" },
  // 80 EGP
  { en: "El Hawamdiya", ar: "الحوامدية" },
  { en: "El Badrashein", ar: "البدرشين" },
  { en: "Hadayek October", ar: "حدائق أكتوبر" },
  // 85 EGP
  { en: "Alexandria", ar: "الإسكندرية" },
  { en: "Gharbia", ar: "الغربية" },
  { en: "Dakahlia", ar: "الدقهلية" },
  { en: "Qalyubia", ar: "القليوبية" },
  { en: "Suez", ar: "السويس" },
  // 90 EGP
  { en: "Ismailia", ar: "الإسماعيلية" },
  { en: "Port Said", ar: "بورسعيد" },
  { en: "Monufia", ar: "المنوفية" },
  { en: "Sharqia", ar: "الشرقية" },
  { en: "Damietta", ar: "دمياط" },
  { en: "Beheira", ar: "البحيرة" },
  { en: "Kafr El Sheikh", ar: "كفر الشيخ" },
  // 105 EGP
  { en: "Minya", ar: "المنيا" },
  { en: "Beni Suef", ar: "بني سويف" },
  { en: "Sohag", ar: "سوهاج" },
  { en: "Fayoum", ar: "الفيوم" },
  { en: "El Saff", ar: "الصف" },
  { en: "El Ayat", ar: "العياط" },
  { en: "Assiut", ar: "أسيوط" },
  // 120 EGP
  { en: "Luxor", ar: "الأقصر" },
  { en: "Qena", ar: "قنا" },
  { en: "Aswan", ar: "أسوان" },
  // 150 EGP
  { en: "North Coast", ar: "الساحل الشمالي" },
  { en: "Matrouh", ar: "مطروح" },
  // 170 EGP
  { en: "Hurghada", ar: "الغردقة" },
];

/** Districts / neighbourhoods for areas that need a second field (Cairo & Giza). */
export const AREA_DISTRICTS: Record<string, Array<{ en: string; ar: string }>> = {
  Cairo: [
    { en: "Maadi", ar: "المعادي" },
    { en: "Nasr City", ar: "مدينة نصر" },
    { en: "Heliopolis", ar: "مصر الجديدة" },
    { en: "Zamalek", ar: "الزمالك" },
    { en: "Garden City", ar: "جاردن سيتي" },
    { en: "Downtown", ar: "وسط البلد" },
    { en: "Shubra", ar: "شبرا" },
    { en: "Ain Shams", ar: "عين شمس" },
    { en: "El Nozha", ar: "النزهة" },
    { en: "El Zeitoun", ar: "الزيتون" },
    { en: "El Matareyya", ar: "المطرية" },
    { en: "El Basatin", ar: "البساتين" },
    { en: "El Sayeda Zainab", ar: "السيدة زينب" },
    { en: "El Khalifa", ar: "الخليفة" },
    { en: "El Waili", ar: "الوايلي" },
    { en: "El Sharabiya", ar: "الشرابية" },
    { en: "Rod El Farag", ar: "روض الفرج" },
    { en: "El Marg", ar: "المرج" },
    { en: "Dar El Salam", ar: "دار السلام" },
    { en: "Bab El Shariya", ar: "باب الشعرية" },
    { en: "El Abbaseyya", ar: "العباسية" },
    { en: "El Daher", ar: "الظاهر" },
    { en: "El Zaytoun", ar: "الزيتون" },
  ],
  Giza: [
    { en: "Dokki", ar: "الدقي" },
    { en: "Mohandeseen", ar: "المهندسين" },
    { en: "Agouza", ar: "العجوزة" },
    { en: "Haram", ar: "الهرم" },
    { en: "Faisal", ar: "فيصل" },
    { en: "Imbaba", ar: "إمبابة" },
    { en: "Boulak Dakrour", ar: "بولاق الدكرور" },
    { en: "Omrania", ar: "العمرانية" },
    { en: "Warraq", ar: "الوراق" },
    { en: "Giza Center", ar: "وسط الجيزة" },
    { en: "El Talbia", ar: "الطالبية" },
    { en: "Badrawi", ar: "البدراوي" },
  ],
};

/** Default shipping zones (Black Horse Shipping Company). Seeded into Postgres and editable in /admin/shipping. */
export const DEFAULT_SHIPPING_RATES: ShippingRate[] = [
  {
    id: "zone-cairo-giza",
    name: { en: "Cairo & Giza", ar: "القاهرة والجيزة" },
    cities: ["القاهرة", "الجيزة", "cairo", "giza"],
    price: 65,
    freeOver: null,
    eta: { en: "1 to 2 days", ar: "من يوم إلى يومين" },
    active: true,
  },
  {
    id: "zone-new-cairo-1",
    name: { en: "1st Settlement, Rehab, Helwan & Mokattam", ar: "التجمع الأول، الرحاب، حلوان والمقطم" },
    cities: [
      "التجمع الأول", "الرحاب", "حلوان", "المقطم", "مقطم",
      "first settlement", "tagamoa 1", "rehab", "el rehab", "helwan", "mokattam",
    ],
    price: 70,
    freeOver: null,
    eta: { en: "1 to 2 days", ar: "من يوم إلى يومين" },
    active: true,
  },
  {
    id: "zone-greater-cairo-suburbs",
    name: { en: "5th Settlement, October, Zayed & Suburbs", ar: "التجمع الخامس، أكتوبر، زايد والأطراف" },
    cities: [
      "التجمع الخامس", "مدينتي", "مدنتي", "الشروق", "العبور", "السلام",
      "القطامية", "أكتوبر", "6 أكتوبر", "زايد", "الشيخ زايد",
      "حدائق الأهرام", "حدايق الاهرام", "أبو النمرس", "المنوات", "سقارة",
      "منشية القناطر", "كرداسة", "أوسيم", "أوسم", "المناشي", "المنصورية",
      "أبو رواش", "ناهيا البلد", "ناهيا",
      "fifth settlement", "tagamoa 5", "new cairo", "madinaty", "shorouk", "el shorouk",
      "obour", "el obour", "salam", "el salam", "katameya", "kattameya",
      "october", "6th of october", "6 october", "zayed", "sheikh zayed",
      "hadayek el ahram", "pyramids gardens", "abu el nomros", "manawat", "saqqara",
      "manshiyat el qanater", "kerdasa", "ossim", "awsim", "manashi", "mansouriya",
      "abu rawash", "nahya", "nahya el balad",
    ],
    price: 75,
    freeOver: null,
    eta: { en: "1 to 2 days", ar: "من يوم إلى يومين" },
    active: true,
  },
  {
    id: "zone-south-giza-hadayek-october",
    name: { en: "Hawamdiya, Badrashein & Hadayek October", ar: "الحوامدية، البدرشين وحدائق أكتوبر" },
    cities: [
      "الحوامدية", "البدرشين", "حدائق أكتوبر", "حدايق اكتوبر",
      "hawamdiya", "el hawamdiya", "badrashein", "el badrashein", "hadayek october", "october gardens",
    ],
    price: 80,
    freeOver: null,
    eta: { en: "1 to 3 days", ar: "من يوم إلى 3 أيام" },
    active: true,
  },
  {
    id: "zone-alex-delta-suez",
    name: { en: "Alexandria, Gharbia, Dakahlia, Qalyubia & Suez", ar: "الإسكندرية، الغربية، الدقهلية، القليوبية والسويس" },
    cities: [
      "الإسكندرية", "اسكندرية", "الغربية", "الدقهلية", "القليوبية", "السويس", "طنطا", "المنصورة", "بنها",
      "alexandria", "alex", "gharbia", "tanta", "dakahlia", "mansoura", "qalyubia", "banha", "suez",
    ],
    price: 85,
    freeOver: null,
    eta: { en: "2 to 3 days", ar: "من يومين إلى 3 أيام" },
    active: true,
  },
  {
    id: "zone-canal-delta",
    name: { en: "Ismailia, Port Said, Monufia, Sharqia & Delta", ar: "الإسماعيلية، بورسعيد، المنوفية، الشرقية والدلتا" },
    cities: [
      "الإسماعيلية", "اسماعيلية", "اسماعيله", "بورسعيد", "بور سعيد", "المنوفية", "منوفية",
      "الشرقية", "شرقية", "دمياط", "البحيرة", "بحيرة", "كفر الشيخ", "الزقازيق", "دمنهور",
      "ismailia", "port said", "portsaid", "monufia", "menofia", "sharqia", "sharkia",
      "zagazig", "damietta", "beheira", "damanhour", "kafr el sheikh", "kafr el-sheikh",
    ],
    price: 90,
    freeOver: null,
    eta: { en: "2 to 4 days", ar: "من يومين إلى 4 أيام" },
    active: true,
  },
  {
    id: "zone-upper-egypt",
    name: { en: "Minya, Beni Suef, Sohag, Fayoum & Assiut", ar: "المنيا، بني سويف، سوهاج، الفيوم وأسيوط" },
    cities: [
      "المنيا", "بني سويف", "سوهاج", "الفيوم", "الصف", "العياط", "أسيوط",
      "minya", "el minya", "beni suef", "bani suef", "sohag", "fayoum", "faiyum",
      "el saff", "saff", "el ayat", "ayat", "assiut", "asyut",
    ],
    price: 105,
    freeOver: null,
    eta: { en: "3 to 5 days", ar: "من 3 إلى 5 أيام" },
    active: true,
  },
  {
    id: "zone-far-upper-egypt",
    name: { en: "Luxor, Qena & Aswan", ar: "الأقصر، قنا وأسوان" },
    cities: ["الأقصر", "اقصر", "قنا", "أسوان", "luxor", "qena", "aswan"],
    price: 120,
    freeOver: null,
    eta: { en: "3 to 5 days", ar: "من 3 إلى 5 أيام" },
    active: true,
  },
  {
    id: "zone-north-coast-matrouh",
    name: { en: "North Coast & Matrouh", ar: "الساحل ومطروح" },
    cities: [
      "الساحل", "الساحل الشمالي", "مطروح", "مرسى مطروح",
      "north coast", "sahel", "el sahel", "matrouh", "marsa matrouh",
    ],
    price: 150,
    freeOver: null,
    eta: { en: "3 to 5 days", ar: "من 3 إلى 5 أيام" },
    active: true,
  },
  {
    id: "zone-hurghada",
    name: { en: "Hurghada", ar: "الغردقة" },
    cities: ["الغردقة", "البحر الأحمر", "hurghada", "red sea"],
    price: 170,
    freeOver: null,
    eta: { en: "3 to 5 days", ar: "من 3 إلى 5 أيام" },
    active: true,
  },
];
