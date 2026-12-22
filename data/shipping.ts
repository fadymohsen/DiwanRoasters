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

/** Official DIWAN shipping zones (from pricing sheet). Seeded into Postgres and editable in /admin/shipping. */
export const DEFAULT_SHIPPING_RATES: ShippingRate[] = [
  // ── Cairo & Giza standard areas (75 EGP) ──────────────────────────────────
  {
    id: "zone-cairo-giza",
    name: { en: "Cairo & Giza (Standard Areas)", ar: "القاهرة والجيزة (المناطق الرئيسية)" },
    cities: [
      // governorate-level
      "القاهرة", "الجيزة", "cairo", "giza",
      // Cairo – East (75 EGP)
      "مدينة نصر", "مصر الجديدة", "النزهة", "شيراتون", "المطار", "جسر السويس", "عين شمس",
      "ألف مسكن", "حلمية الزيتون", "الزيتون", "حدائق القبة", "سراي القبة", "الأميرية",
      "المطرية", "المرج", "المرج الجديدة", "عزبة النخل", "السلام", "النهضة", "المعادي الجديدة",
      // Cairo – West & Centre (75 EGP)
      "الزمالك", "جاردن سيتي", "السيدة زينب", "عابدين", "باب اللوق", "المنيرة", "القصر العيني",
      "ماسبيرو", "بولاق أبو العلا", "وسط البلد", "التحرير", "رمسيس", "العتبة", "الموسكي",
      "الغورية", "الحسين", "الجمالية", "الدرب الأحمر", "باب الخلق", "قصر النيل", "الأزبكية", "الفجالة",
      // Cairo – North (75 EGP)
      "شبرا مصر", "روض الفرج", "الشرابية", "الزاوية الحمراء", "الوايلي",
      "العباسية", "الدمرداش", "غمرة", "باب الشعرية", "الظاهر",
      // Cairo – South (75 EGP)
      "المعادي", "زهراء المعادي", "صقر قريش", "حدائق المعادي", "دار السلام",
      "البساتين", "طرة", "المعصرة", "مصر القديمة", "المنيل", "الفسطاط", "الخليفة",
      // Cairo – New Cairo (75 EGP)
      "القاهرة الجديدة",
      // Giza – Central (75 EGP)
      "الدقي", "العجوزة", "المهندسين", "بولاق الدكرور", "العمرانية", "الطالبية",
      "الجيزة القديمة", "جزيرة الدهب",
      "ميدان الدقي", "ميدان المساحة", "جامعة الدول العربية", "ميدان لبنان", "سفنكس",
      // Giza – Haram & Faisal (75 EGP)
      "شارع الهرم", "المريوطية", "مشعل", "التعاون", "كعبيش", "اللبيني", "ترسا",
      "المطبعة", "العشرين", "الطوابق", "المريوطية فيصل", "كفر طهرمس",
      "منشأة البكاري", "نزلة السمان", "الرماية", "كفر غطاطي", "كفر نصار",
      // Giza – North (75 EGP)
      "إمبابة", "أرض الجمعية", "المنيرة الغربية", "الكيت كات", "شارع الوحدة",
      "البراجيل", "جزيرة محمد", "الوراق", "وراق العرب",
      "أوسيم", "بشتيل", "أرض اللواء", "ميت عقبة", "ناهيا",
      // English variants
      "nasr city", "heliopolis", "nozha", "ain shams", "marg", "zamalek",
      "garden city", "sayeda zainab", "azbakeya", "downtown", "shubra",
      "maadi", "old cairo", "coptic cairo", "manyal",
      "mohandeseen", "agouza", "dokki", "haram", "faisal",
      "imbaba", "boulak dakrour", "omrania", "warraq", "ossim", "awsim",
    ],
    price: 75,
    freeOver: null,
    eta: { en: "1 to 2 days", ar: "من يوم إلى يومين" },
    active: true,
  },

  // ── Greater Cairo / Giza – 80 EGP areas ──────────────────────────────────
  {
    id: "zone-greater-cairo-80",
    name: { en: "Greater Cairo – 80 EGP Areas", ar: "القاهرة الكبرى – مناطق 80 جنيه" },
    cities: [
      // Cairo (80 EGP)
      "التجمع الأول", "التجمع الثالث", "التجمع الخامس", "القطامية",
      "حلوان", "15 مايو", "المقطم", "الرحاب", "مدينتي", "الشروق",
      // Giza (80 EGP)
      "المنيب", "صفط اللبن", "حدائق الأهرام", "كرداسة", "كفر حكيم",
      "المعتمدية", "برك الخيام", "مدينة 6 أكتوبر", "6 أكتوبر", "الشيخ زايد",
      "الحي السادس عشر", "بيت الوطن", "زايد الجديدة", "أبو رواش", "أبو النمرس",
      // English variants
      "first settlement", "tagamoa 1", "tagamoa awal", "third settlement",
      "fifth settlement", "tagamoa 5", "katameya", "kattameya", "helwan",
      "15 mayo", "mokattam", "rehab", "el rehab", "madinaty", "shorouk", "el shorouk",
      "manib", "saft el laban", "hadayek el ahram", "kerdasa", "kerdassa",
      "6 october", "6th of october", "october", "sheikh zayed", "zayed",
      "abu el nomros", "abu rawash",
    ],
    price: 80,
    freeOver: null,
    eta: { en: "1 to 2 days", ar: "من يوم إلى يومين" },
    active: true,
  },

  // ── Greater Cairo / Giza – 85 EGP areas ──────────────────────────────────
  {
    id: "zone-greater-cairo-85",
    name: { en: "Greater Cairo – 85 EGP Areas", ar: "القاهرة الكبرى – مناطق 85 جنيه" },
    cities: [
      // Cairo (85 EGP)
      "التبين", "هليوبوليس الجديدة",
      // Giza – October premium (85 EGP)
      "طناش", "الحي المتميز", "غرب سوميد", "جنوب الأحياء",
      "حدائق أكتوبر", "دريم لاند", "أكتوبر الجديدة", "مدينة الإنتاج الإعلامي",
      // English variants
      "tibbin", "new heliopolis", "hadayek october", "october gardens",
      "dreamland", "dream land", "media production city", "new october",
    ],
    price: 85,
    freeOver: null,
    eta: { en: "1 to 3 days", ar: "من يوم إلى 3 أيام" },
    active: true,
  },

  // ── Badr City – 90 EGP ───────────────────────────────────────────────────
  {
    id: "zone-badr-city",
    name: { en: "Badr City", ar: "مدينة بدر" },
    cities: ["مدينة بدر", "بدر", "badr", "badr city", "madinat badr"],
    price: 90,
    freeOver: null,
    eta: { en: "1 to 3 days", ar: "من يوم إلى 3 أيام" },
    active: true,
  },

  // ── South Giza – 100 EGP ─────────────────────────────────────────────────
  {
    id: "zone-giza-south-100",
    name: { en: "South Giza (100 EGP)", ar: "جنوب الجيزة – 100 جنيه" },
    cities: [
      "الحوامدية", "البدرشين", "شبرامنت",
      "hawamdiya", "el hawamdiya", "badrashein", "el badrashein", "shabramant",
    ],
    price: 100,
    freeOver: null,
    eta: { en: "2 to 3 days", ar: "من يومين إلى 3 أيام" },
    active: true,
  },

  // ── South Giza – 110 EGP ─────────────────────────────────────────────────
  {
    id: "zone-giza-south-110",
    name: { en: "South Giza (110 EGP)", ar: "جنوب الجيزة – 110 جنيه" },
    cities: [
      "منشأة القناطر", "سقارة", "دهشور", "المرازيق", "الحرانية",
      "نزلة الأشطر", "طموه", "المنوات",
      "manshiyat el qanater", "saqqara", "dahshour", "maraziq",
      "haraniya", "tamouh", "el manawat",
    ],
    price: 110,
    freeOver: null,
    eta: { en: "2 to 3 days", ar: "من يومين إلى 3 أيام" },
    active: true,
  },

  // ── Alexandria, Delta & Canal Zone – 95 EGP ──────────────────────────────
  {
    id: "zone-delta-canal-95",
    name: { en: "Alexandria, Delta & Canal Zone", ar: "الإسكندرية والدلتا ومحافظات القناة" },
    cities: [
      "الإسكندرية", "اسكندرية", "الغربية", "الدقهلية", "المنصورة", "القليوبية",
      "طنطا", "السويس", "الإسماعيلية", "اسماعيلية", "اسماعيله", "المنوفية", "منوفية",
      "alexandria", "alex", "iskandariya", "gharbia", "tanta", "dakahlia",
      "mansoura", "qalyubia", "qaliubia", "banha", "suez",
      "ismailia", "ismaileya", "monufia", "menofia",
    ],
    price: 95,
    freeOver: null,
    eta: { en: "2 to 3 days", ar: "من يومين إلى 3 أيام" },
    active: true,
  },

  // ── Northern Delta – 100 EGP ─────────────────────────────────────────────
  {
    id: "zone-delta-north-100",
    name: { en: "Northern Delta", ar: "شمال الدلتا" },
    cities: [
      "كفر الشيخ", "البحيرة", "بحيرة", "بورسعيد", "بور سعيد", "دمياط", "الشرقية", "شرقية",
      "الزقازيق", "دمنهور",
      "kafr el sheikh", "kafr el-sheikh", "beheira", "buheira", "damanhour",
      "port said", "portsaid", "damietta", "sharqia", "sharkia", "zagazig",
    ],
    price: 100,
    freeOver: null,
    eta: { en: "2 to 3 days", ar: "من يومين إلى 3 أيام" },
    active: true,
  },

  // ── Middle Egypt & Far South Giza – 115 EGP ──────────────────────────────
  {
    id: "zone-mid-egypt-115",
    name: { en: "Middle Egypt & Far South Giza", ar: "الصعيد الأوسط وأطراف جنوب الجيزة" },
    cities: [
      // Upper Egypt governorates (115 EGP)
      "الفيوم", "بني سويف", "المنيا", "سوهاج", "أسيوط",
      // Giza outskirts (115 EGP)
      "العياط", "الصف", "أطفيح", "منشأة دهشور",
      // English variants
      "fayoum", "faiyum", "beni suef", "bani suef", "minya", "el minya",
      "sohag", "assiut", "asyut",
      "el ayat", "ayat", "el saff", "saff", "atfih", "manshiyat dahshour",
    ],
    price: 115,
    freeOver: null,
    eta: { en: "3 to 5 days", ar: "من 3 إلى 5 أيام" },
    active: true,
  },

  // ── Upper Egypt – 130 EGP ────────────────────────────────────────────────
  {
    id: "zone-far-upper-egypt",
    name: { en: "Upper Egypt (Luxor, Qena & Aswan)", ar: "الصعيد الأعلى (الأقصر، قنا وأسوان)" },
    cities: ["الأقصر", "اقصر", "قنا", "أسوان", "luxor", "qena", "aswan"],
    price: 130,
    freeOver: null,
    eta: { en: "3 to 5 days", ar: "من 3 إلى 5 أيام" },
    active: true,
  },

  // ── North Coast, Ain Sokhna & Matrouh – 170 EGP ──────────────────────────
  {
    id: "zone-coast-sokhna",
    name: { en: "North Coast, Ain Sokhna & Matrouh", ar: "الساحل الشمالي، العين السخنة ومطروح" },
    cities: [
      "الساحل", "الساحل الشمالي", "العين السخنة", "السخنة", "مطروح", "مرسى مطروح",
      "north coast", "sahel", "el sahel", "ain sokhna", "sokhna", "matrouh", "marsa matrouh",
    ],
    price: 170,
    freeOver: null,
    eta: { en: "3 to 5 days", ar: "من 3 إلى 5 أيام" },
    active: true,
  },

  // ── Red Sea Governorate – 220 EGP ────────────────────────────────────────
  {
    id: "zone-red-sea",
    name: { en: "Red Sea Governorate", ar: "البحر الأحمر" },
    cities: [
      "البحر الأحمر", "الغردقة", "الغرداقة", "مرسى علم", "سفاجا",
      "red sea", "hurghada", "el gouna", "marsa alam", "safaga",
    ],
    price: 220,
    freeOver: null,
    eta: { en: "3 to 5 days", ar: "من 3 إلى 5 أيام" },
    active: true,
  },
];
