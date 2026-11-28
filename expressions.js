export const expressionCategories = [
  { id: "all", label: "همه" },
  { id: "catchphrase", label: "Catchphrases", fa: "جمله‌های به‌یادماندنی" },
  { id: "idiom", label: "Idioms", fa: "اصطلاحات کنایه‌ای" },
  { id: "expression", label: "Expressions", fa: "عبارت‌های مکالمه" },
  { id: "slang", label: "Slang", fa: "زبان عامیانه" },
  { id: "phrasal", label: "Phrasal Expressions", fa: "افعال عبارتی" },
];

export const movieExpressions = [
  // CATCHPHRASES
  {
    id: 101,
    category: "catchphrase",
    phrase: "You've got to be kidding me!",
    pronunciation: "/juːv ɡɑːt tə bi ˈkɪdɪŋ miː/",
    meaning: "داری شوخی می‌کنی؟ / امکان نداره!",
    tone: "محاوره‌ای؛ تعجب، ناباوری یا کلافگی",
    example: "You've got to be kidding me. We missed the train again.",
    translation: "داری شوخی می‌کنی؟ دوباره قطار رو از دست دادیم."
  },
  {
    id: 102,
    category: "catchphrase",
    phrase: "I'll be right back.",
    pronunciation: "/aɪl bi raɪt bæk/",
    meaning: "الان برمی‌گردم.",
    tone: "روزمره و خنثی",
    example: "Wait here. I'll be right back.",
    translation: "اینجا منتظر بمون. الان برمی‌گردم."
  },
  {
    id: 103,
    category: "catchphrase",
    phrase: "Here we go again.",
    pronunciation: "/hɪr wi ɡoʊ əˈɡen/",
    meaning: "باز شروع شد! / دوباره رسیدیم به همون ماجرا.",
    tone: "محاوره‌ای؛ اغلب همراه با کلافگی یا طعنه",
    example: "He's complaining about the same thing. Here we go again.",
    translation: "باز داره از همون موضوع شکایت می‌کنه. باز شروع شد!"
  },
  {
    id: 104,
    category: "catchphrase",
    phrase: "This isn't over.",
    pronunciation: "/ðɪs ˈɪzənt ˈoʊvər/",
    meaning: "این ماجرا هنوز تموم نشده.",
    tone: "جدی و تهدیدآمیز یا مصمم",
    example: "You may have won today, but this isn't over.",
    translation: "شاید امروز برده باشی، اما این ماجرا هنوز تموم نشده."
  },
  {
    id: 105,
    category: "catchphrase",
    phrase: "May the best man win.",
    pronunciation: "/meɪ ðə best mæn wɪn/",
    meaning: "بهترین نفر برنده بشه.",
    tone: "رقابتی؛ دوستانه یا رسمی",
    example: "No hard feelings. May the best man win.",
    translation: "دلخوری‌ای در کار نباشه؛ بهترین نفر برنده بشه."
  },

  // IDIOMS
  {
    id: 201,
    category: "idiom",
    phrase: "A blessing in disguise",
    pronunciation: "/ə ˈblesɪŋ ɪn dɪsˈɡaɪz/",
    meaning: "اتفاقی که اول بد به نظر می‌رسه، اما در نهایت به نفع آدم تموم می‌شه.",
    tone: "خنثی؛ مکالمه روزمره",
    example: "Losing that job was a blessing in disguise.",
    translation: "از دست دادن اون کار در نهایت به نفعم تموم شد."
  },
  {
    id: 202,
    category: "idiom",
    phrase: "The last straw",
    pronunciation: "/ðə læst strɔː/",
    meaning: "آخرین اتفاقی که کاسه صبر آدم رو لبریز می‌کنه.",
    tone: "محاوره‌ای؛ خشم یا ناامیدی",
    example: "His rude comment was the last straw.",
    translation: "حرف بی‌ادبانه‌اش دیگه آخرین ضربه بود و صبرم رو تموم کرد."
  },
  {
    id: 203,
    category: "idiom",
    phrase: "Bite the bullet",
    pronunciation: "/baɪt ðə ˈbʊlɪt/",
    meaning: "با وجود سختی یا ناخوشایندی، کاری رو انجام دادن و تحمل کردن.",
    tone: "محاوره‌ای؛ روبه‌رو شدن با سختی",
    example: "I hate apologizing, but I'll bite the bullet.",
    translation: "از عذرخواهی متنفرم، ولی بالاخره انجامش می‌دم."
  },
  {
    id: 204,
    category: "idiom",
    phrase: "Speak of the devil",
    pronunciation: "/spiːk əv ðə ˈdevəl/",
    meaning: "از شیطان حرف می‌زنی، خودش پیداش شد!",
    tone: "خودمانی و شوخی‌آمیز",
    example: "Speak of the devil! We were just talking about you.",
    translation: "از شیطان حرف می‌زدیم، خودش پیداش شد! همین الان داشتیم درباره‌ات حرف می‌زدیم."
  },
  {
    id: 205,
    category: "idiom",
    phrase: "On thin ice",
    pronunciation: "/ɑːn θɪn aɪs/",
    meaning: "در موقعیت حساس و خطرناک بودن؛ در آستانه دردسر بودن.",
    tone: "هشداردهنده؛ گاهی تهدیدآمیز",
    example: "You're on thin ice after what happened yesterday.",
    translation: "بعد از اتفاق دیروز، حسابی روی لبه تیغی."
  },
    
  // EXPRESSIONS
  {
    id: 301,
    category: "expression",
    phrase: "Give me a break!",
    pronunciation: "/ɡɪv mi ə breɪk/",
    meaning: "بی‌خیال بابا! / دست از سرم بردار! / این حرف‌ها رو باور نمی‌کنم!",
    tone: "محاوره‌ای؛ کلافه یا ناباور",
    example: "Give me a break! You know I had no choice.",
    translation: "بی‌خیال بابا! خودت می‌دونی انتخاب دیگه‌ای نداشتم."
  },
  {
    id: 302,
    category: "expression",
    phrase: "Fair enough.",
    pronunciation: "/fer ɪˈnʌf/",
    meaning: "منطقیه؛ قبول دارم؛ حرفت قابل قبوله.",
    tone: "خودمانی و آرام",
    example: "You need more time? Fair enough.",
    translation: "وقت بیشتری لازم داری؟ باشه، منطقیه."
  },
  {
    id: 303,
    category: "expression",
    phrase: "I'm all ears.",
    pronunciation: "/aɪm ɔːl ɪrz/",
    meaning: "سراپا گوشم؛ با دقت گوش می‌دم.",
    tone: "دوستانه و مشتاق",
    example: "You said you have a plan. I'm all ears.",
    translation: "گفتی یه نقشه‌ای داری. سراپا گوشم."
  },
  {
    id: 304,
    category: "expression",
    phrase: "Don't push it.",
    pronunciation: "/doʊnt pʊʃ ɪt/",
    meaning: "دیگه زیاده‌روی نکن؛ از حدت نگذر.",
    tone: "هشداردهنده و قاطع",
    example: "I let you borrow my car. Don't push it.",
    translation: "اجازه دادم ماشینم رو قرض بگیری؛ دیگه از حدت نگذر."
  },
  {
    id: 305,
    category: "expression",
    phrase: "That's not the point.",
    pronunciation: "/ðæts nɑːt ðə pɔɪnt/",
    meaning: "بحث این نیست؛ موضوع اصلی این نیست.",
    tone: "محاوره‌ای؛ اصلاح مسیر بحث",
    example: "I know you're busy, but that's not the point.",
    translation: "می‌دونم سرت شلوغه، اما بحث این نیست."
  },

  // SLANG
  {
    id: 401,
    category: "slang",
    phrase: "I'm down.",
    pronunciation: "/aɪm daʊn/",
    meaning: "پایه‌ام؛ موافقم؛ من هم هستم.",
    tone: "عامیانه و دوستانه",
    example: "We're getting pizza. You coming? I'm down.",
    translation: "می‌خوایم پیتزا بگیریم. تو هم میای؟ پایه‌ام."
  },
  {
    id: 402,
    category: "slang",
    phrase: "No big deal.",
    pronunciation: "/noʊ bɪɡ diːl/",
    meaning: "چیز مهمی نیست؛ مسئله‌ای نیست.",
    tone: "خودمانی و آرام‌کننده",
    example: "You don't have to pay me back. It's no big deal.",
    translation: "لازم نیست پولم رو پس بدی؛ مسئله‌ای نیست."
  },
  {
    id: 403,
    category: "slang",
    phrase: "My bad.",
    pronunciation: "/maɪ bæd/",
    meaning: "اشتباه از من بود؛ تقصیر من بود.",
    tone: "عامیانه؛ پذیرش اشتباه",
    example: "My bad. I thought you said Tuesday.",
    translation: "اشتباه از من بود. فکر کردم گفتی سه‌شنبه."
  },
  {
    id: 404,
    category: "slang",
    phrase: "That's messed up.",
    pronunciation: "/ðæts mest ʌp/",
    meaning: "خیلی ناجوره؛ واقعاً ناعادلانه یا به‌هم‌ریخته است.",
    tone: "عامیانه؛ ناراحتی یا انتقاد",
    example: "They blamed her for something she didn't do. That's messed up.",
    translation: "تقصیر کاری رو گردنش انداختن که انجام نداده بود. واقعاً ناجوره."
  },
  {
    id: 405,
    category: "slang",
    phrase: "I'm broke.",
    pronunciation: "/aɪm broʊk/",
    meaning: "بی‌پولم؛ فعلاً پولی ندارم.",
    tone: "عامیانه و روزمره",
    example: "I can't go out tonight. I'm broke.",
    translation: "امشب نمی‌تونم بیام بیرون؛ بی‌پولم."
  },

  // PHRASAL EXPRESSIONS
  {
    id: 501,
    category: "phrasal",
    phrase: "Figure out",
    pronunciation: "/ˈfɪɡjər aʊt/",
    meaning: "فهمیدن، حل کردن یا سر درآوردن از چیزی.",
    tone: "روزمره و بسیار پرکاربرد",
    example: "We'll figure out a way to fix this.",
    translation: "یه راهی برای درست کردن این پیدا می‌کنیم."
  },
  {
    id: 502,
    category: "phrasal",
    phrase: "Get away with",
    pronunciation: "/ɡet əˈweɪ wɪð/",
    meaning: "بدون تنبیه یا پیامد از کاری قسر در رفتن.",
    tone: "محاوره‌ای؛ اغلب درباره کار نادرست",
    example: "You can't get away with lying forever.",
    translation: "نمی‌تونی تا ابد با دروغ گفتن قسر در بری."
  },
  {
    id: 503,
    category: "phrasal",
    phrase: "Bring up",
    pronunciation: "/brɪŋ ʌp/",
    meaning: "موضوعی رو مطرح کردن؛ پیش کشیدن.",
    tone: "خنثی و روزمره",
    example: "Why did you bring up his past?",
    translation: "چرا گذشته‌اش رو پیش کشیدی؟"
  },
  {
    id: 504,
    category: "phrasal",
    phrase: "Back off",
    pronunciation: "/bæk ɔːf/",
    meaning: "عقب کشیدن؛ دست از سر کسی برداشتن.",
    tone: "قاطع؛ گاهی تند یا تهدیدآمیز",
    example: "Back off. This is none of your business.",
    translation: "عقب بکش. این به تو ربطی نداره."
  },
  {
    id: 505,
    category: "phrasal",
    phrase: "Run into",
    pronunciation: "/rʌn ˈɪntuː/",
    meaning: "اتفاقی به کسی برخوردن؛ یا با مشکلی مواجه شدن.",
    tone: "روزمره و خنثی",
    example: "I ran into an old friend at the station.",
    translation: "توی ایستگاه اتفاقی به یکی از دوستای قدیمیم برخوردم."
  },
];
    
