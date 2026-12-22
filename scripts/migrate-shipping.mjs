/**
 * One-time migration: replace all shipping_rates rows with the updated zones.
 * Run: node --env-file=.env scripts/migrate-shipping.mjs
 */
import pg from "pg";

// Inline the new shipping rates to avoid TS compilation.
// Keep this in sync with data/shipping.ts → DEFAULT_SHIPPING_RATES.
const NEW_RATES = [
  {
    id: "zone-cairo-giza",
    name_en: "Cairo & Giza (Standard Areas)",
    name_ar: "القاهرة والجيزة (المناطق الرئيسية)",
    cities: [
      "القاهرة","الجيزة","cairo","giza",
      "مدينة نصر","مصر الجديدة","النزهة","شيراتون","المطار","جسر السويس","عين شمس",
      "ألف مسكن","حلمية الزيتون","الزيتون","حدائق القبة","سراي القبة","الأميرية",
      "المطرية","المرج","المرج الجديدة","عزبة النخل","السلام","النهضة","المعادي الجديدة",
      "الزمالك","جاردن سيتي","السيدة زينب","عابدين","باب اللوق","المنيرة","القصر العيني",
      "ماسبيرو","بولاق أبو العلا","وسط البلد","التحرير","رمسيس","العتبة","الموسكي",
      "الغورية","الحسين","الجمالية","الدرب الأحمر","باب الخلق","قصر النيل","الأزبكية","الفجالة",
      "شبرا مصر","روض الفرج","الشرابية","الزاوية الحمراء","الوايلي",
      "العباسية","الدمرداش","غمرة","باب الشعرية","الظاهر",
      "المعادي","زهراء المعادي","صقر قريش","حدائق المعادي","دار السلام",
      "البساتين","طرة","المعصرة","مصر القديمة","المنيل","الفسطاط","الخليفة",
      "القاهرة الجديدة",
      "الدقي","العجوزة","المهندسين","بولاق الدكرور","العمرانية","الطالبية",
      "الجيزة القديمة","جزيرة الدهب",
      "ميدان الدقي","ميدان المساحة","جامعة الدول العربية","ميدان لبنان","سفنكس",
      "شارع الهرم","المريوطية","مشعل","التعاون","كعبيش","اللبيني","ترسا",
      "المطبعة","العشرين","الطوابق","المريوطية فيصل","كفر طهرمس",
      "منشأة البكاري","نزلة السمان","الرماية","كفر غطاطي","كفر نصار",
      "إمبابة","أرض الجمعية","المنيرة الغربية","الكيت كات","شارع الوحدة",
      "البراجيل","جزيرة محمد","الوراق","وراق العرب",
      "أوسيم","بشتيل","أرض اللواء","ميت عقبة","ناهيا",
      "nasr city","heliopolis","nozha","ain shams","marg","zamalek",
      "garden city","sayeda zainab","azbakeya","downtown","shubra",
      "maadi","old cairo","coptic cairo","manyal",
      "mohandeseen","agouza","dokki","haram","faisal",
      "imbaba","boulak dakrour","omrania","warraq","ossim","awsim",
    ],
    price: 75,
    free_over: null,
    eta_en: "1 to 2 days",
    eta_ar: "من يوم إلى يومين",
    active: true,
  },
  {
    id: "zone-greater-cairo-80",
    name_en: "Greater Cairo – 80 EGP Areas",
    name_ar: "القاهرة الكبرى – مناطق 80 جنيه",
    cities: [
      "التجمع الأول","التجمع الثالث","التجمع الخامس","القطامية",
      "حلوان","15 مايو","المقطم","الرحاب","مدينتي","الشروق",
      "المنيب","صفط اللبن","حدائق الأهرام","كرداسة","كفر حكيم",
      "المعتمدية","برك الخيام","مدينة 6 أكتوبر","6 أكتوبر","الشيخ زايد",
      "الحي السادس عشر","بيت الوطن","زايد الجديدة","أبو رواش","أبو النمرس",
      "first settlement","tagamoa 1","tagamoa awal","third settlement",
      "fifth settlement","tagamoa 5","katameya","kattameya","helwan",
      "15 mayo","mokattam","rehab","el rehab","madinaty","shorouk","el shorouk",
      "manib","saft el laban","hadayek el ahram","kerdasa","kerdassa",
      "6 october","6th of october","october","sheikh zayed","zayed",
      "abu el nomros","abu rawash",
    ],
    price: 80,
    free_over: null,
    eta_en: "1 to 2 days",
    eta_ar: "من يوم إلى يومين",
    active: true,
  },
  {
    id: "zone-greater-cairo-85",
    name_en: "Greater Cairo – 85 EGP Areas",
    name_ar: "القاهرة الكبرى – مناطق 85 جنيه",
    cities: [
      "التبين","هليوبوليس الجديدة",
      "طناش","الحي المتميز","غرب سوميد","جنوب الأحياء",
      "حدائق أكتوبر","دريم لاند","أكتوبر الجديدة","مدينة الإنتاج الإعلامي",
      "tibbin","new heliopolis","hadayek october","october gardens",
      "dreamland","dream land","media production city","new october",
    ],
    price: 85,
    free_over: null,
    eta_en: "1 to 3 days",
    eta_ar: "من يوم إلى 3 أيام",
    active: true,
  },
  {
    id: "zone-badr-city",
    name_en: "Badr City",
    name_ar: "مدينة بدر",
    cities: ["مدينة بدر","بدر","badr","badr city","madinat badr"],
    price: 90,
    free_over: null,
    eta_en: "1 to 3 days",
    eta_ar: "من يوم إلى 3 أيام",
    active: true,
  },
  {
    id: "zone-giza-south-100",
    name_en: "South Giza (100 EGP)",
    name_ar: "جنوب الجيزة – 100 جنيه",
    cities: [
      "الحوامدية","البدرشين","شبرامنت",
      "hawamdiya","el hawamdiya","badrashein","el badrashein","shabramant",
    ],
    price: 100,
    free_over: null,
    eta_en: "2 to 3 days",
    eta_ar: "من يومين إلى 3 أيام",
    active: true,
  },
  {
    id: "zone-giza-south-110",
    name_en: "South Giza (110 EGP)",
    name_ar: "جنوب الجيزة – 110 جنيه",
    cities: [
      "منشأة القناطر","سقارة","دهشور","المرازيق","الحرانية",
      "نزلة الأشطر","طموه","المنوات",
      "manshiyat el qanater","saqqara","dahshour","maraziq",
      "haraniya","tamouh","el manawat",
    ],
    price: 110,
    free_over: null,
    eta_en: "2 to 3 days",
    eta_ar: "من يومين إلى 3 أيام",
    active: true,
  },
  {
    id: "zone-delta-canal-95",
    name_en: "Alexandria, Delta & Canal Zone",
    name_ar: "الإسكندرية والدلتا وقناة السويس",
    cities: [
      "الإسكندرية","البحيرة","الغربية","كفر الشيخ",
      "القليوبية","الإسماعيلية","بورسعيد","السويس",
      "alexandria","alex","beheira","gharbia","kafr el sheikh","kafr elshiekh",
      "qalyubia","qalyubiyya","ismailia","ismailiya","port said","borsaid","suez",
    ],
    price: 95,
    free_over: null,
    eta_en: "2 to 3 days",
    eta_ar: "من يومين إلى 3 أيام",
    active: true,
  },
  {
    id: "zone-delta-north-100",
    name_en: "Northern Delta",
    name_ar: "شمال الدلتا",
    cities: [
      "المنوفية","الشرقية","دمياط",
      "monufia","menufia","sharqia","sharkeya","sharkia","damietta","domyat",
    ],
    price: 100,
    free_over: null,
    eta_en: "2 to 3 days",
    eta_ar: "من يومين إلى 3 أيام",
    active: true,
  },
  {
    id: "zone-mid-egypt-115",
    name_en: "Middle Egypt & Far South Giza",
    name_ar: "مصر الوسطى وجنوب الجيزة البعيد",
    cities: [
      "الفيوم","بني سويف","المنيا","أسيوط","سوهاج",
      "الصف","العياط",
      "fayoum","faiyum","beni suef","minya","menia","asyut","assiut","sohag",
      "el saff","saff","el ayat","ayat",
    ],
    price: 115,
    free_over: null,
    eta_en: "3 to 5 days",
    eta_ar: "من 3 إلى 5 أيام",
    active: true,
  },
  {
    id: "zone-far-upper-egypt",
    name_en: "Upper Egypt (Luxor / Qena / Aswan)",
    name_ar: "صعيد مصر (الأقصر وقنا وأسوان)",
    cities: [
      "الأقصر","قنا","أسوان",
      "luxor","qena","aswan",
    ],
    price: 130,
    free_over: null,
    eta_en: "4 to 6 days",
    eta_ar: "من 4 إلى 6 أيام",
    active: true,
  },
  {
    id: "zone-coast-sokhna",
    name_en: "North Coast, Ain Sokhna & Matrouh",
    name_ar: "الساحل الشمالي وعين السخنة ومطروح",
    cities: [
      "الساحل الشمالي","مرسى مطروح","مطروح","سيدي عبد الرحمن","عين السخنة",
      "north coast","sahel","marassi","hacienda","marina","matrouh","marsa matrouh",
      "ain sokhna","sokhna","galala","el galala",
    ],
    price: 170,
    free_over: null,
    eta_en: "3 to 5 days",
    eta_ar: "من 3 إلى 5 أيام",
    active: true,
  },
  {
    id: "zone-red-sea",
    name_en: "Red Sea Governorate",
    name_ar: "محافظة البحر الأحمر",
    cities: [
      "الغردقة","الغردقه","مرسى علم","الغجر","سفاجا","القصير","رأس غارب",
      "hurghada","hurgada","marsa alam","safaga","el quseir","quseer","ras gharib","red sea",
    ],
    price: 220,
    free_over: null,
    eta_en: "4 to 6 days",
    eta_ar: "من 4 إلى 6 أيام",
    active: true,
  },
];

const { Pool } = pg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function migrate() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // Delete all existing zones
    const deleted = await client.query("DELETE FROM shipping_rates RETURNING id");
    console.log(`Deleted ${deleted.rowCount} old shipping zone(s).`);

    // Insert new zones
    for (const r of NEW_RATES) {
      await client.query(
        `INSERT INTO shipping_rates
          (id, name_en, name_ar, cities, price, free_over, eta_en, eta_ar, active)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
        [
          r.id,
          r.name_en,
          r.name_ar,
          r.cities,
          r.price,
          r.free_over,
          r.eta_en,
          r.eta_ar,
          r.active,
        ]
      );
      console.log(`  ✓ ${r.id} — ${r.price} EGP`);
    }

    await client.query("COMMIT");
    console.log(`\nDone. ${NEW_RATES.length} zones inserted.`);
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Migration failed — rolled back:", err.message);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

migrate();
