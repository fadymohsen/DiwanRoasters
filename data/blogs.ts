export type BlogSection =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export interface BlogPost {
  slug: string;
  category: { en: string; ar: string };
  date: string; // ISO, e.g. "2026-11-15"
  readTime: number; // minutes
  cover: string;
  coverAlt: { en: string; ar: string };
  title: { en: string; ar: string };
  subtitle: { en: string; ar: string };
  body: { en: BlogSection[]; ar: BlogSection[] };
}

const p = (text: string): BlogSection => ({ type: "p", text });
const heading = (text: string): BlogSection => ({ type: "h2", text });
const list = (...items: string[]): BlogSection => ({ type: "ul", items });

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-choose-your-tahwiga",
    date: "2026-11-15",
    readTime: 1,
    cover: "/assets/diwan/photo/pour-turkish.webp",
    coverAlt: { ar: "قهوة تركي بتتصب من كنكة نحاس", en: "Turkish coffee pouring from a copper pot" },
    category: { ar: "دليل التحضير", en: "Brewing guide" },
    title: { ar: "سادة ولا محوّج؟ إزاي تختار تحويجتك", en: "Plain or spiced? Find your tahwiga" },
    subtitle: { ar: "بكنكة واحدة وفنجانين ورشّة حبهان، هتعرف بتحب قهوتك إزاي قبل ما تشتري كيس كامل.", en: "One pot, two cups and a pinch of cardamom. Try this little tasting before you commit to a whole bag." },
    body: {
      ar: [
        p("فاكر آخر فنجان قهوة عجبك؟ لو أول حاجة جت في بالك ريحة الحبهان اللي ملَت المطبخ، غالبًا هتحب المحوّج. ولو فاكر طعم البن اللي فضِل في بقّك بعد آخر رشفة، خلّينا نبدأ بالسادة."),
        heading("إيه اللي في التحويجة؟"),
        p("التحويجة هي خلطة التوابل اللي بتتضاف للبن. عندنا في مصر، الحبهان هو أكتر ريحة هتتعرف عليها. وفي محامص بتضيف قرنفل أو مستكة. عشان كده لو جرّبت محوّج وحسّيت إن فيه طعم مش على مزاجك، اسأل عن مكوّناته قبل ما تستبعد الفكرة كلها."),
        heading("جرّب الفنجانين جنب بعض"),
        list("اعمل فنجان سادة بطريقتك المعتادة، وخد منه رشفة وهو دافي.", "بنفس البن وكمية الميّه والسكر، اعمل فنجان تاني. المرّة دي ضيف رشّة صغيرة من الحبهان المطحون قبل ما ترفع الكنكة على النار.", "استنى لحد ما الفنجانين يبقوا قريبين من بعض في الحرارة. خد رشفة من كل واحد، وبينهم شوية ميّه."),
        heading("تطلب إيه من المحمصة؟"),
        p("لو الريحة عجبتك بس طعم البن اختفى، اطلب تحويجة خفيفة. ولو لقيت إيدك بترجع للفنجان السادة، خليك فيه. وممكن تعمل زي بيوت كتير وتخلّي الحبهان في برطمان صغير جنب البن، وكل واحد يحوّج فنجانه على مزاجه."),
      ],
      en: [
        p("Think of the last coffee you really enjoyed. Was it the smell of cardamom drifting out of the kitchen, or the taste of the roast that lingered long after you put the cup down?"),
        heading("What goes into tahwiga?"),
        p("Tahwiga is the spice blend mixed into finely ground coffee. In Egypt, cardamom is usually the first thing you smell. Some roasters add cloves or mastic too. If one blend tasted a little too perfumed, ask what went into it before giving up on spiced coffee."),
        heading("Taste two cups side by side"),
        list("Brew a plain cup the way you usually do. Take a sip while it’s warm.", "Use the same coffee, water and sugar for the second cup. Add a small pinch of ground cardamom before the pot goes on the stove.", "Let the cups reach roughly the same temperature. Alternate sips, with a little water in between."),
        heading("What to ask for at the roastery"),
        p("Loved the aroma but lost track of the coffee? Ask for a lightly spiced blend. If you kept reaching for the plain cup, buy that one. You can always keep a jar of cardamom by the stove for the people in your house who like a pinch."),
      ],
    },
  },
  {
    slug: "benefits-of-caffeine",
    date: "2026-11-28",
    readTime: 1,
    cover: "/assets/diwan/photo/friends-majlis.webp",
    coverAlt: { ar: "أصحاب بيشربوا القهوة سوا", en: "Friends sharing coffee in a sitting room" },
    category: { ar: "علم القهوة", en: "Coffee science" },
    title: { ar: "الكافيين بيصحصحنا إزاي؟", en: "Why does coffee wake us up?" },
    subtitle: { ar: "لما تلاقي نفسك بتقرا نفس السطر للمرة التالتة، فنجان قهوة ممكن يساعدك. بس إيه اللي بيحصل بعد أول رشفة؟", en: "You’ve read the same line three times. What changes when you step away from the page for coffee?" },
    body: {
      ar: [
        p("بعد الغدا، واحد من صحابك بيطلب قهوة عشان يعرف يكمّل شغله، والتاني بيرفض عشان عارف إنه هيفضل صاحي بالليل. الاتنين فاهمين جسمهم كويس."),
        heading("إشارة النعاس"),
        p("طول ما إنت صاحي، مادة اسمها الأدينوسين بتتراكم في المخ وبتساهم في إحساسك بالنعاس. الكافيين بياخد مكانها مؤقتًا على بعض المستقبلات، فإشارة النعاس بتخفّ. وده يفسّر ليه ممكن تحس إنك فوقت ولسه محتاج تنام."),
        heading("إمتى تحس بالفرق؟"),
        p("جرّب تفتكر إحساسك بعد ما رجعت لشغلك. قدرت تتابع اللي بتقراه؟ ولا بقيت صاحي أكتر بس لسه بتتنقل بين خمس حاجات؟ الكافيين ممكن يزوّد انتباهك لفترة، إنما ترتيب الخمس حاجات دي لسه عليك."),
        heading("قبل ما تطلب فنجان تاني"),
        list("افتكر شربت إيه من أول اليوم. الشاي كمان فيه كافيين.", "لو كل اللي نفسك فيه هو طعم القهوة، جرّب فنجان أصغر أو بن منزوع الكافيين.", "لو نمت قليل امبارح، خُد إحساس التعب بجدية حتى لو القهوة صحصحتك."),
      ],
      en: [
        p("Lunch is over. One friend orders coffee to get through the afternoon. Another turns it down because she’ll still be awake at midnight. They’ve both learned something useful about themselves."),
        heading("Turning down the sleepy signal"),
        p("While you’re awake, a chemical called adenosine builds up in your brain and helps you feel sleepy. Caffeine temporarily occupies some of the receptors adenosine would bind to. That quiets the signal, which is how you can feel more awake and still need a nap."),
        heading("What does alertness feel like?"),
        p("Think about the last time you went back to your desk after coffee. Could you follow the paragraph again? Or were you wide awake and still switching between five tabs? Caffeine can help you stay alert for a while. Choosing which tab to close is still up to you."),
        heading("Before you order another cup"),
        list("Think back to breakfast. That pot of tea counts toward your caffeine intake too.", "If it’s the taste you miss, try a smaller pour or decaf.", "If you slept poorly last night, take that tired feeling seriously even after the coffee kicks in."),
      ],
    },
  },
  {
    slug: "best-time-to-drink-coffee",
    date: "2026-12-10",
    readTime: 1,
    cover: "/assets/diwan/photo/table-kanaka-v60.webp",
    coverAlt: { ar: "كنكة نحاس وقمع تقطير وفنجان في شمس الصبح", en: "A copper pot, dripper and cup in morning sunlight" },
    category: { ar: "عادات يومية", en: "Daily rituals" },
    title: { ar: "إمتى أحسن وقت تشرب فيه قهوتك؟", en: "When’s the best time for coffee?" },
    subtitle: { ar: "قهوة أول ما تصحى ولا بعد الفطار؟ عشان تلاقي معادك، ابدأ من آخر فنجان في اليوم.", en: "Before breakfast or after? To find your own rhythm, start with the last cup of the day." },
    body: {
      ar: [
        p("يمكن أجمل عشر دقايق في يومك هما اللي بتقضيهم في البلكونة، قبل ما البيت يصحى. لو فنجان الصبح جزء من العشر دقايق دول ومرتاح معاه، خلّيه في معاده. الفنجان اللي يستاهل تبصّ له هو اللي بتشربه آخر النهار."),
        heading("ابدأ من معاد نومك"),
        p("تأثير الكافيين ممكن يفضل لساعات، وبيختلف من شخص للتاني. قهوة الساعة خمسة ممكن تبقى عادية لحد بينام اتنين بالليل، وتضايق حد بيحاول ينام عشرة. وحتى لو مواعيدكم واحدة، استجابتكم ممكن تختلف."),
        heading("جرّب تغيّر حاجة واحدة"),
        list("لمدة كام يوم، اكتب شربت آخر فنجان الساعة كام، ونمت بسهولة ولا فضلت تتقلب.", "قدّم آخر فنجان ساعة، وثبّت نوع البن وحجم الفنجان على قد ما تقدر.", "بعد كام يوم قارن. لاحظت فرق في نومك أو في إحساسك أول ما صحيت؟"),
        heading("وقعدة القهوة بعد العشا؟"),
        p("لو دي القعدة الوحيدة اللي بتجمعكم طول اليوم، احتفظ بيها. ممكن تعمل كنكة صغيرة ببن منزوع الكافيين، أو تشرب حاجة دافية من غير كافيين. ساعات أكتر حاجة بنستناها في القعدة هي حكاية حد تاني عن يومه."),
      ],
      en: [
        p("Maybe the best ten minutes of your day are the ones on the balcony before the house wakes up. If morning coffee belongs in those ten minutes and feels right, keep it there. The cup worth a closer look is the one late in the day."),
        heading("Work back from bedtime"),
        p("Caffeine can linger for hours. A five o’clock coffee might suit someone who stays up until two and keep an early sleeper tossing and turning. Even people with the same bedtime can respond differently."),
        heading("Change one thing at a time"),
        list("For a few days, jot down the time of your last cup and how easily you fell asleep.", "Move that cup an hour earlier. Keep the brew and serving size as similar as you can.", "After a few more days, compare your notes. Did you settle down more easily? How did you feel when you woke up?"),
        heading("Keep the after-dinner ritual"),
        p("If dinner is the only time everyone gets together, stay for the coffee. Make a small pot of decaf or pick a caffeine-free drink. Sometimes the part you’ve been looking forward to all day is hearing how someone else’s day went."),
      ],
    },
  },
];
