export type BlogSection =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export interface BlogPost {
  slug: string;
  date: string; // ISO, e.g. "2026-11-15"
  readTime: number; // minutes
  cover: string;
  coverAlt: { en: string; ar: string };
  title: { en: string; ar: string };
  subtitle: { en: string; ar: string };
  body: { en: BlogSection[]; ar: BlogSection[] };
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-choose-your-tahwiga",
    date: "2026-11-15",
    readTime: 4,
    cover: "/assets/diwan/photo/pour-turkish.webp",
    coverAlt: {
      en: "Turkish coffee poured from a copper cezve into a small cup",
      ar: "سكب قهوة تركي من ركوة نحاسية في فنجان صغير",
    },
    title: {
      en: "How to Choose Your Tahwiga",
      ar: "كيف تختار تحويجتك المناسبة",
    },
    subtitle: {
      en: "Plain or spiced — a guide to finding the cardamom level that suits your cup.",
      ar: "سادة أو محوّج — دليلك لاختيار مستوى الهيل الذي يناسب فنجانك.",
    },
    body: {
      en: [
        {
          type: "p",
          text: "Tahwiga is a word most Egyptians know from their grandmothers' kitchens. It refers to the spice blend — usually led by cardamom — that gets ground and mixed with Turkish coffee before the cezve goes on the heat. Some households use a full tablespoon per cup. Others add just a pinch. And many prefer none at all.",
        },
        {
          type: "p",
          text: "There is no wrong answer. But there is a better way to find yours.",
        },
        { type: "h2", text: "What is tahwiga, exactly?" },
        {
          type: "p",
          text: "The word comes from the Arabic root for preparation and seasoning. In practice it is ground cardamom — sometimes mixed with a touch of ginger, cloves, or dried rose petals depending on the household. Egyptian tahwiga tends to be cardamom-forward and mild. Gulf varieties are often richer and more complex.",
        },
        { type: "h2", text: "Start with the roast" },
        {
          type: "p",
          text: "The first thing to consider is not the spice — it is the coffee underneath it. A lighter roast has more delicate, slightly fruity notes that can be overwhelmed by heavy cardamom. A darker roast can carry more spice without losing its character.",
        },
        {
          type: "p",
          text: "If you are starting with Mazaj — which roasts lighter — try it plain first. If you are working with Ons or Murad, the darker options handle cardamom well.",
        },
        { type: "h2", text: "A simple decision guide" },
        {
          type: "ul",
          items: [
            "You want to taste the coffee clearly: go plain (سادة). Let the blend speak.",
            "You want warmth without dominance: add a small pinch of cardamom to your cezve before brewing.",
            "You want the classic Egyptian cup: order it spiced (محوج). This is the traditional way.",
            "Not sure? Brew a cup plain first. You can always add.",
          ],
        },
        { type: "h2", text: "Our approach at DIWAN" },
        {
          type: "p",
          text: "We offer every Turkish blend in both plain and cardamom-spiced. The spice ratio in our محوج variants is consistent from bag to bag — so the cup you loved last time is the cup you will get again. We grind the cardamom into the blend so it is evenly distributed from the first scoop to the last.",
        },
        {
          type: "p",
          text: "The best tahwiga is the one you would not think to change.",
        },
      ],
      ar: [
        {
          type: "p",
          text: "التحويجة كلمة معظم المصريين عارفينها من مطابخ جداتهم. بتشير للخلطة من التوابل — الهيل في الغالب — اللي بتتحن وتتخلط مع القهوة التركي قبل ما الركوة تتحط على النار. في بيوت بيستخدموا ملعقة كاملة للفنجان. وفي ناس بيحطوا بس رشة. وكتير منهم مش بيحطوا حاجة خالص.",
        },
        {
          type: "p",
          text: "مفيش إجابة غلط. بس في طريقة أحسن تلاقي فيها اللي يناسبك.",
        },
        { type: "h2", text: "التحويجة... إيه هي بالظبط؟" },
        {
          type: "p",
          text: "الكلمة من جذر التجهيز والتتبيل. في العملي، هي الهيل المطحون — أحياناً معاه رشة زنجبيل أو قرنفل أو بتلات ورد مجففة على حسب المنطقة. التحويجة المصرية بتكون الهيل فيها واضح وخفيفة. الخليجية أحياناً أغنى وأكثر تركيباً.",
        },
        { type: "h2", text: "ابدأ بالتحميص" },
        {
          type: "p",
          text: "أول حاجة تفكر فيها مش التوابل — هو القهوة تحتها. التحميص الأفتح بيكون فيه نوتات أرق وأحياناً أكثر حموضة، وسهل يتغرق لو حطيت هيل كتير. التحميص الأغمق يقدر يتحمل توابل أكتر من غير ما يفقد طابعه.",
        },
        {
          type: "p",
          text: "لو بادئ بمزاج — اللي تحميصه أفتح — جربه ساده الأول. لو شغال على أُنس أو مراد، الأغمق بيتحمل الهيل كويس.",
        },
        { type: "h2", text: "دليل القرار البسيط" },
        {
          type: "ul",
          items: [
            "عايز تتذوق القهوة صافية: اختار سادة. خلي التوليفة تتكلم.",
            "عايز دفا من غير ما يطغى: حط رشة صغيرة هيل في الركوة قبل التحضير.",
            "عايز الفنجان المصري الكلاسيك: اطلبه محوّج. ده الأصل.",
            "مش متأكد: حضّر ساده وتذوق. بعدين حط رشة وجرب. هتعرف.",
          ],
        },
        { type: "h2", text: "مدخلنا في ديوان" },
        {
          type: "p",
          text: "بنقدم كل توليفة تركي في نسختين: سادة ومحوّج. نسبة التوابل في نسختنا المحوّجة ثابتة من كيس لكيس — الفنجان اللي أحببته المرة اللي فاتت هو نفسه اللي هتلاقيه تاني. بنطحن الهيل جوّا التوليفة عشان يكون موزّع بالتساوي من أول ملعقة لآخرها.",
        },
        {
          type: "p",
          text: "أحسن تحويجة هي اللي مش هتفكر تغيرها.",
        },
      ],
    },
  },

  {
    slug: "benefits-of-caffeine",
    date: "2026-11-28",
    readTime: 5,
    cover: "/assets/diwan/photo/friends-majlis.webp",
    coverAlt: {
      en: "Friends sharing coffee together in a calm sitting room",
      ar: "أصدقاء يتشاركون القهوة في غرفة جلوس هادئة",
    },
    title: {
      en: "The Benefits of Caffeine for Your Body",
      ar: "فوائد الكافيين لجسمك",
    },
    subtitle: {
      en: "What your morning cup actually does — and why the timing matters more than the amount.",
      ar: "ما يفعله فنجان الصباح حقاً — ولماذا التوقيت أهم من الكمية.",
    },
    body: {
      en: [
        {
          type: "p",
          text: "Before we say anything else: this is not a list of reasons to drink more coffee. Caffeine is a tool. Used thoughtfully, it supports focus, energy, and mood. Used carelessly — too much, too late, or on an empty stomach — it does the opposite.",
        },
        {
          type: "p",
          text: "Here is what actually happens when you drink that cup.",
        },
        { type: "h2", text: "What caffeine does" },
        {
          type: "p",
          text: "Caffeine blocks adenosine, a compound your brain produces throughout the day that makes you feel sleepy. By blocking it, caffeine keeps you alert and focused — temporarily. When the caffeine clears, the adenosine that was waiting rushes back, which is why the crash feels sharper if you relied on caffeine alone.",
        },
        {
          type: "p",
          text: "The effect kicks in within 15 to 45 minutes of drinking and lasts between 4 and 6 hours for most people.",
        },
        { type: "h2", text: "What it supports at moderate amounts" },
        {
          type: "ul",
          items: [
            "Focus and alertness, especially in the first half of the day.",
            "Short-term memory and reaction time.",
            "Physical endurance — a common reason athletes use it before training.",
            "Mood, through a mild effect on dopamine and serotonin activity.",
          ],
        },
        { type: "h2", text: "What to watch" },
        {
          type: "ul",
          items: [
            "Quantity: 200–400 mg per day is widely cited as a moderate range for healthy adults. A standard 200 ml cup of Turkish coffee has roughly 80–100 mg.",
            "Timing: drinking caffeine within 6 hours of sleep disrupts the quality of rest even if you fall asleep easily.",
            "Habit: the body adjusts. Regular caffeine use reduces the effect. That is not harmful, but it means more coffee does not always mean more focus.",
          ],
        },
        { type: "h2", text: "A note on Turkish coffee" },
        {
          type: "p",
          text: "A cup of Turkish coffee — brewed in the cezve with grounds — delivers caffeine more slowly than a shot of espresso because the water is cooler and the grounds steep longer. This makes the experience feel smoother and more sustained, which suits the slower pace of a morning ritual.",
        },
        {
          type: "p",
          text: "The cup is not magic. But a good one, at the right time, makes a real difference.",
        },
      ],
      ar: [
        {
          type: "p",
          text: "قبل أي حاجة: مش ده قائمة أسباب تشرب قهوة أكتر. الكافيين أداة. لو استخدمته بوعي، بيدعم التركيز والطاقة والمزاج. لو استخدمته بإهمال — كتير جداً، أو متأخر جداً، أو على معدة فاضية — النتيجة معكوسة.",
        },
        {
          type: "p",
          text: "ده اللي بيحصل فعلاً لما بتشرب الفنجان ده.",
        },
        { type: "h2", text: "الكافيين بيعمل إيه" },
        {
          type: "p",
          text: "الكافيين بيوقف عمل الأدينوسين، مادة بيفرزها مخك على مدار اليوم وبتحسسك بالنعاس. بحجبه، الكافيين بيخليك صاحي ومركّز — مؤقتاً. لما الكافيين ينتهي تأثيره، الأدينوسين اللي كان منتظر بيرجع دفعة واحدة، وده السبب لو اعتمدت على الكافيين بس هتحس بانخفاض أوضح.",
        },
        {
          type: "p",
          text: "التأثير بيبدأ بعد ما بين 15 و45 دقيقة من الشرب وبيفضل بين 4 لـ6 ساعات لمعظم الناس.",
        },
        { type: "h2", text: "اللي بيدعمه بكميات معتدلة" },
        {
          type: "ul",
          items: [
            "التركيز والانتباه، خصوصاً في النص الأول من اليوم.",
            "الذاكرة قصيرة المدى ووقت الاستجابة.",
            "التحمل البدني — سبب شائع إن الرياضيين بياخدوه قبل التمرين.",
            "المزاج، من خلال تأثير خفيف على نشاط الدوبامين والسيروتونين.",
          ],
        },
        { type: "h2", text: "الخطوط الحمراء" },
        {
          type: "ul",
          items: [
            "الكمية: من 200 لـ400 مجم في اليوم بيتذكر كنطاق معتدل للبالغين الأصحاء. فنجان قهوة تركي 200 مل فيه حوالي 80-100 مجم.",
            "التوقيت: شرب الكافيين في الـ6 ساعات قبل النوم بيأثر على جودة الراحة حتى لو قدرت تنام بسهولة.",
            "العادة: الجسم بيتكيف. الاستخدام المنتظم بيقلل التأثير. مش ضرر، لكن معناه قهوة أكتر مش دايماً معناها تركيز أكتر.",
          ],
        },
        { type: "h2", text: "ملحوظة عن القهوة التركي" },
        {
          type: "p",
          text: "فنجان القهوة التركي — بالتقل والتحضير في الركوة — بيوصّل الكافيين أبطأ من شوت الإسبريسو لأن الماء أقل حرارة والبودرة بتنقع وقت أطول. ده بيخلي التجربة تحسسك بأنها أسلس وأطول أمداً، اللي بيناسب إيقاع الصباح الأهدأ.",
        },
        {
          type: "p",
          text: "الفنجان مش معجزة. لكن الفنجان الكويس في الوقت الصح بيفرق فعلاً.",
        },
      ],
    },
  },

  {
    slug: "best-time-to-drink-coffee",
    date: "2026-12-10",
    readTime: 5,
    cover: "/assets/diwan/photo/table-kanaka-v60.webp",
    coverAlt: {
      en: "A copper cezve, a V60 and a cup resting on a marble table in morning light",
      ar: "ركوة نحاسية وV60 وفنجان على طاولة رخامية في ضوء الصباح",
    },
    title: {
      en: "The Best Time to Drink Coffee",
      ar: "أفضل وقت لشرب القهوة",
    },
    subtitle: {
      en: "Morning, mid-morning, or after lunch — when your body is actually ready for the cup.",
      ar: "الصباح أو منتصفه أو بعد الغداء — متى يكون جسمك مستعداً للفنجان.",
    },
    body: {
      en: [
        {
          type: "p",
          text: "Most people reach for coffee the moment they wake up. It makes sense intuitively — but physiologically, it is not the best window. Here is a more useful way to think about timing.",
        },
        { type: "h2", text: "The cortisol problem" },
        {
          type: "p",
          text: "When you wake up, your body is already producing cortisol — a hormone that handles alertness and focus naturally. For most people, this peaks in the first 30 to 60 minutes after waking. Drinking caffeine during this window does not add much; it mostly just competes with the cortisol your body is already making.",
        },
        {
          type: "p",
          text: "The practical result: you spend your coffee on a moment when your natural alertness is already at its highest.",
        },
        { type: "h2", text: "The better windows" },
        {
          type: "ul",
          items: [
            "90 minutes to 2 hours after waking — cortisol starts to drop, caffeine fills the gap. Focus is clearer and the energy is more sustained.",
            "Mid-morning, around 10–11 am — a natural dip for many people. A cup here lands well.",
            "Early afternoon, around 1–2 pm — another common low point, especially after lunch. Coffee here helps without being too late in the day.",
            "After 2–3 pm — if sleep is a priority, most people do better without caffeine this late, since it can linger for 6 hours or more.",
          ],
        },
        { type: "h2", text: "With food or without?" },
        {
          type: "p",
          text: "Coffee with or just after a meal slows caffeine absorption, which makes the effect feel gentler and more gradual. Drinking on an empty stomach speeds absorption, which can feel sharper but also causes discomfort for some people.",
        },
        { type: "h2", text: "The exception: Turkish coffee after a meal" },
        {
          type: "p",
          text: "In Egyptian culture, Turkish coffee after lunch or dinner is a tradition — not a productivity tool. The timing is later in the day, the quantity is small, and the purpose is ritual and hospitality rather than alertness. That is a completely different relationship with the cup, and a valid one.",
        },
        {
          type: "p",
          text: "The best time to drink coffee is when it fits your day — not someone else's schedule.",
        },
      ],
      ar: [
        {
          type: "p",
          text: "معظم الناس بيمد إيده لفنجان القهوة على طول لما بيصحى. منطقي إنك تحس كده بالفطرة — لكن من الناحية الجسدية، مش أحسن وقت. في طريقة تفكير أفيد للموضوع.",
        },
        { type: "h2", text: "مشكلة الكورتيزول" },
        {
          type: "p",
          text: "لما بتصحى، جسمك بيكون بيفرز الكورتيزول — هرمون بيتعامل مع الانتباه والتركيز بشكل طبيعي. لمعظم الناس، بيبقى في أعلى مستوياته في أول 30 لـ60 دقيقة بعد الصحيان. شرب الكافيين في الوقت ده مش بيضيف كتير — في الغالب بيكون في منافسة مع الكورتيزول اللي جسمك بالفعل بيصنعه.",
        },
        {
          type: "p",
          text: "النتيجة العملية: بتصرف فنجانك في لحظة انتباهك الطبيعي فيها في أعلى مستوياته أصلاً.",
        },
        { type: "h2", text: "النوافذ الأحسن" },
        {
          type: "ul",
          items: [
            "من 90 دقيقة لـساعتين بعد الصحيان — الكورتيزول بيبدأ ينخفض، الكافيين بيملأ الفراغ. التركيز بيكون أوضح والطاقة أطول.",
            "في وسط الصباح، حوالي 10-11 الصبح — انخفاض طبيعي لكتير من الناس. فنجان هنا بيجي بتوفيق.",
            "أول بعد الظهر، حوالي 1-2 الظهر — نقطة انخفاض شائعة تانية، خصوصاً بعد الأكل. القهوة هنا بتساعد من غير ما تتأخر في اليوم.",
            "بعد 2-3 بعد الظهر — لو النوم مهم ليك، معظم الناس بيكونوا أحسن من غير كافيين في الأوقات دي، لأنه ممكن يفضل في الجسم 6 ساعات أو أكتر.",
          ],
        },
        { type: "h2", text: "مع الأكل ولا من غيره؟" },
        {
          type: "p",
          text: "القهوة مع أو بعد الوجبة بتبطئ امتصاص الكافيين، اللي بيخلي التأثير يبان أهدأ وتدريجي أكتر. شربه على معدة فارغة بيسرع الامتصاص، اللي ممكن يحسسك بتأثير أسرع لكنه بيسبب إزعاج لبعض الناس.",
        },
        { type: "h2", text: "الاستثناء: القهوة التركي بعد الأكل" },
        {
          type: "p",
          text: "في الثقافة المصرية، القهوة التركي بعد الغداء أو العشاء تقليد — مش أداة إنتاجية. التوقيت بيكون بعد وسط اليوم، الكمية صغيرة، والغرض طقس وكرم ضيافة مش صحيان. ده علاقة مختلفة خالص بالفنجان، وعلاقة صح.",
        },
        {
          type: "p",
          text: "أحسن وقت لشرب القهوة هو لما يتناسب مع يومك — مش جدول حد تاني.",
        },
      ],
    },
  },
];
