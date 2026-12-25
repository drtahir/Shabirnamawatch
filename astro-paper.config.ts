import { defineAstroPaperConfig } from "./src/types/config";

/**
 * ============================================================================
 * مرکزی سیٹنگز فائل (Central Site Configuration)
 * اپنی ویب سائٹ کا نام، ڈومین، صحافی کا تعارف، تصویر، سوشل لنکس،
 * واٹس ایپ نمبر اور ای میل صرف اسی ایک فائل میں تبدیل کریں۔
 * ============================================================================
 */
export default defineAstroPaperConfig({
  // 1) ویب سائٹ کی بنیادی معلومات (Site Name & Domain)
  site: {
    // ویب سائٹ کا ڈومین (Domain) — اپنی اصل ویب سائٹ کا لنک درج کریں
    url: "https://example.com",

    // ویب سائٹ کا نام
    title: "Shabir Naama Watch",

    // سرچ انجن (SEO) اور آر ایس ایس فیڈ کے لیے مختصر تفصیل
    description:
      "تحقیقی صحافت، عوامی مسائل، تجزیوں اور مفت صحافتی تربیت پر مبنی اردو ویب سائٹ۔",

    // مضامین کا بنیادی مصنف
    author: "شبیر احمد",

    // مصنف کا مستقل پروفائل لنک
    profile: "https://example.com/about",

    // سوشل میڈیا شیئرنگ کے لیے ڈیفالٹ تصویر (public فولڈر سے)
    ogImage: "default-og.jpg",

    // زبان اور سمت (اردو کے لیے ur اور rtl برقرار رکھیں)
    lang: "ur",
    dir: "rtl",

    // تاریخ اور وقت کا منطقہ (Pakistan Standard Time)
    timezone: "Asia/Karachi",
  },

  // 1.5) لوگو اور رنگوں کے پلیس ہولڈر (Branding: Logo & Color Placeholders)
  // اپنی اصل برانڈنگ کے لیے imageUrl میں لوگو کا راستہ (مثلاً "/logo.svg") اور نیچے رنگ تبدیل کریں۔
  branding: {
    logo: {
      // لوگو تصویر کا پلیس ہولڈر — جب اپنا لوگو شامل کریں تو اسے "/images/logo.svg" سے بدل دیں
      imageUrl: "[LOGO_IMAGE_URL]",
      alt: "Shabir Naama Watch لوگو",
      showTextWithLogo: true,
    },
    colors: {
      // لائٹ موڈ رنگ (Light Mode Color Placeholders)
      light: {
        background: "#fdfdfd",
        foreground: "#1f242d",
        accent: "#0b5c8e",
        accentForeground: "#ffffff",
        muted: "#eef1f5",
        mutedForeground: "#525c6b",
        border: "#dde2ea",
      },
      // ڈارک موڈ رنگ (Dark Mode Color Placeholders)
      dark: {
        background: "#161c28",
        foreground: "#edf1f7",
        accent: "#f97316",
        accentForeground: "#ffffff",
        muted: "#242d40",
        mutedForeground: "#b4bfd1",
        border: "#334059",
      },
      // بریکنگ نیوز پٹی کے رنگ (Breaking Ticker Color Placeholders)
      ticker: {
        background: "#991b1b",
        text: "#ffffff",
      },
    },
  },

  // 1.6) سائیڈ بار ویجٹس سیٹنگز (Sidebar Widgets Configuration)
  // موسم کا فراہم کنندہ صرف یہاں سے تبدیل کریں: "open-meteo" (مفت) | "wttr" | "custom"
  widgets: {
    weather: {
      // موسم کے ڈیٹا کا فراہم کنندہ (Weather Provider Config)
      provider: "open-meteo",
      // اگر provider="custom" منتخب کریں تو اپنا JSON endpoint یہاں دیں ({lat}, {lon}, {city})
      customEndpoint: "",
      // ابتدائی شہر (lahore, karachi, islamabad, peshawar, quetta, multan, faisalabad, buner)
      defaultCity: "buner",
    },
    prayer: {
      // جامعۃ العلوم الاسلامیہ کراچی طریقہ (Method 1) اور حنفی مسلک (School 1)
      method: 1,
      school: 1,
      defaultCity: "buner",
    },
  },

  // 2) صحافی کی ذاتی تفصیلات اور رابطہ (Journalist Profile & Contact)
  journalist: {
    // صحافی کا پورا نام
    name: "شبیر احمد",

    // عہدہ / صحافتی شناخت
    role: "سینئر صحافی، کالم نگار اور ڈیجیٹل میڈیا ٹرینر",

    // مختصر تعارف (ہوم پیج کے تعارفی حصے میں دکھایا جائے گا)
    shortBio:
      "پندرہ سال سے قومی و بین الاقوامی صحافت، تحقیقی رپورٹنگ اور عوامی پالیسی کے تجزیے سے وابستہ۔ اس پلیٹ فارم پر اہم خبریں، کالم، ویڈیو تجزیے اور نئے صحافیوں کے لیے مفت تربیتی کورسز پیش کیے جاتے ہیں۔",

    // صحافی کی تصویر کا راستہ
    photo: "/assets/aistudio/file_00000000f7d09211a2856978e1d15e1a_2581be7a.png",

    // واٹس ایپ نمبر (ملکی کوڈ کے ساتھ، مثال: +923001234567)
    whatsapp: "+923001234567",

    // رابطے کا ای میل ایڈریس
    email: "contact@example.com",

    // شہر / بیورو مقام
    location: "بونیر، پاکستان",
  },

  // 3) سوشل میڈیا لنکس (Social Links)
  // آئیکنز src/assets/icons/socials/ میں موجود فائلوں کے نام سے مطابقت رکھتے ہیں
  socials: [
    {
      name: "youtube",
      url: "https://youtube.com/@shabirnamawatch?si=kedQTDUXCKA_B04H",
      linkTitle: "یوٹیوب چینل سبسکرائب کریں",
    },
    {
      name: "facebook",
      url: "https://www.facebook.com/Shabirnama06?mibextid=ZbWKwL",
      linkTitle: "فیس بک پیج دیکھیں",
    },
    {
      name: "instagram",
      url: "https://www.facebook.com/Shabirnama06?mibextid=ZbWKwL",
      linkTitle: "انسٹاگرام پر فالو کریں",
    },
    {
      name: "tiktok",
      url: "https://www.tiktok.com/@shabirnaamawatch?_t=8nbGCa4jlzj&_r=1",
      linkTitle: "ٹک ٹاک پر فالو کریں",
    },
    {
      name: "x",
      url: "https://x.com/username",
      linkTitle: "ایکس (ٹویٹر) پر فالو کریں",
    },
    {
      name: "linkedin",
      url: "https://www.linkedin.com/in/username/",
      linkTitle: "لنکڈ اِن پروفائل",
    },
    {
      name: "telegram",
      url: "https://t.me/username",
      linkTitle: "ٹیلی گرام چینل",
    },
    {
      name: "whatsapp",
      url: "https://wa.me/923001234567",
      linkTitle: "واٹس ایپ پر رابطہ کریں",
    },
    {
      name: "mail",
      url: "mailto:contact@example.com",
      linkTitle: "ای میل بھیجیں",
    },
  ],

  // 4) پوسٹس اور صفحہ بندی کی تعداد (Posts & Pagination)
  posts: {
    // پوسٹس صفحے پر فی صفحہ مضامین کی تعداد
    perPage: 6,
    // ہوم پیج پر تازہ ترین پوسٹس کی تعداد (تازہ ترین 6 پوسٹس)
    perIndex: 6,
  },

  // 5) تھیم کے فیچرز (Theme Features)
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
    toc: true,
  },

  // 6) مضمون شیئر کرنے کے بٹن (Article Share Links)
  shareLinks: [
    {
      name: "whatsapp",
      url: "https://wa.me/?text=",
      linkTitle: "واٹس ایپ پر شیئر کریں",
    },
    {
      name: "facebook",
      url: "https://www.facebook.com/sharer.php?u=",
      linkTitle: "فیس بک پر شیئر کریں",
    },
    {
      name: "x",
      url: "https://x.com/intent/post?url=",
      linkTitle: "ایکس پر شیئر کریں",
    },
    {
      name: "telegram",
      url: "https://t.me/share/url?url=",
      linkTitle: "ٹیلی گرام پر شیئر کریں",
    },
    {
      name: "mail",
      url: "mailto:?subject=مفید%20تحریر&body=",
      linkTitle: "ای میل کے ذریعے شیئر کریں",
    },
  ],

  // 7) مستقل سوانح حیات / تعارف (Biography Page Data)
  biography: {
    fullProfile: [
      "شبیر احمد گزشتہ پندرہ برسوں سے پرنٹ، براڈکاسٹ اور ڈیجیٹل صحافت کے میدان میں سرگرم ہیں۔ انہوں نے پارلیمانی امور، معیشت، موسمیاتی تبدیلی اور بنیادی انسانی حقوق جیسے اہم موضوعات پر درجنوں تحقیقی رپورٹس تحریر کی ہیں۔",
      "اپنے پیشہ ورانہ سفر کے دوران وہ ملک کے نمایاں اردو اخبارات اور نیوز چینلز سے بطور خصوصی نامہ نگار اور تجزیہ کار وابستہ رہے۔ فی الحال وہ آزاد صحافت کے ساتھ ساتھ نوجوان صحافیوں کو موبائل جرنلزم، فیکٹ چیکنگ اور تحقیقی رپورٹنگ کی مفت تربیت فراہم کر رہے ہیں۔",
    ],
    timeline: [
      {
        period: "2022 – تاحال",
        title: "آزاد تحقیقی صحافی اور ڈیجیٹل میڈیا ٹرینر",
        organization: "Shabir Naama Watch / آزاد نیوز نیٹ ورک",
        summary:
          "ڈیجیٹل تحقیقاتی رپورٹس کی اشاعت، ہفتہ وار ویڈیو تجزیے اور ابھرتے ہوئے صحافیوں کے لیے مفت آن لائن کورسز کی قیادت۔",
      },
      {
        period: "2018 – 2022",
        title: "سینئر بیورو چیف اور اینکر پرسن",
        organization: "قومی نیوز نیٹ ورک، اسلام آباد",
        summary:
          "پارلیمانی کوریج، پالیسی مباحثے اور خصوصی دستاویزی رپورٹس کی نگرانی۔",
      },
      {
        period: "2014 – 2018",
        title: "خصوصی نامہ نگار (تحقیقی ڈیسک)",
        organization: "روزنامہ خبر رساں، لاہور",
        summary:
          "مقامی حکومتوں، تعلیم، صحت اور آبی وسائل پر مبنی سلسلہ وار تحقیقی رپورٹس۔",
      },
      {
        period: "2011 – 2014",
        title: "اسٹاف رپورٹر و کالم نگار",
        organization: "ہفت روزہ افکارِ نو",
        summary:
          "سماجی و معاشی موضوعات پر فیچر اسٹوریز اور میدانِ عمل سے براہِ راست رپورٹنگ۔",
      },
    ],
    achievements: [
      "دیہی و شہری آبی وسائل کی تقسیم پر 12 حصوں پر مشتمل تحقیقی سیریز کی اشاعت، جس کے بعد صوبائی اسمبلی میں پالیسی اصلاحات پر بحث ہوئی۔",
      "پاکستان میں فیکٹ چیکنگ اور ذمہ دار ڈیجیٹل صحافت کے فروغ کے لیے 2,500 سے زائد طلبہ و مقامی صحافیوں کی مفت تربیت۔",
      "انتخابی شفافیت، بجٹ تجزیہ اور موسمیاتی آفات کی براہِ راست فیلڈ کوریج پر مبنی 300 سے زائد کالم اور خصوصی رپورٹس۔",
    ],
    awards: [
      {
        year: "2024",
        title: "قومی ایوارڈ برائے تحقیقی صحافت",
        issuer: "پاکستان پریس فورم",
        note: "ماحولیاتی و زرعی بحران پر خصوصی دستاویزی رپورٹنگ کے اعتراف میں۔",
      },
      {
        year: "2021",
        title: "بہترین ڈیجیٹل کالم نگار ایوارڈ",
        issuer: "ساؤتھ ایشیا میڈیا گلڈ",
        note: "عوامی معیشت اور مقامی حکومتوں پر مدلل تجزیوں کے لیے۔",
      },
      {
        year: "2017",
        title: "ینگ جرنلسٹ آف دی ایئر",
        issuer: "لاہور پریس اکیڈمی",
        note: "تعلیمی بجٹ اور اسکولوں کی صورتحال پر فیلڈ انویسٹی گیشن۔",
      },
    ],
    mediaAppearances: [
      {
        outlet: "پی ٹی وی ورلڈ / نیشنل ڈیسک",
        program: "پالیسی اور عوام",
        topic: "وفاقی بجٹ میں عام شہری کے لیے ریلیف اور معاشی ترجیحات",
        date: "2026-10-18",
        url: "/videos/#video-1",
      },
      {
        outlet: "ریڈیو پاکستان / پوڈکاسٹ سیریز",
        program: "گفتگو براہِ راست",
        topic: "موسمیاتی تبدیلی اور دریائی نظام کا تحفظ",
        date: "2026-09-05",
        url: "/videos/#video-2",
      },
      {
        outlet: "یونیورسٹی میڈیا سیمینار، اسلام آباد",
        program: "کلیدی خطاب",
        topic: "مصنوعی ذہانت کے دور میں خبروں کی تصدیق اور صحافتی اخلاقیات",
        date: "2026-07-22",
        url: "/videos/#video-3",
      },
    ],
  },

  // 8) ویڈیوز کی فہرست (Videos Page & Home Latest Videos)
  videos: [
    {
      id: "video-1",
      title: "تحقیقی رپورٹ: بڑے شہروں میں پینے کے پانی کا بحران اور حل",
      description:
        "بڑھتی ہوئی آبادی، زیرِ زمین پانی کی سطح میں کمی اور بلدیاتی نظام کی خامیوں پر خصوصی ویڈیو دستاویزی رپورٹ۔",
      pubDate: "2026-11-12",
      duration: "14:25",
      category: "دستاویزی رپورٹ",
      thumbnail: "/images/video-newsroom.jpg",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      featured: true,
    },
    {
      id: "video-2",
      title: "خصوصی مکالمہ: سوشل میڈیا پر فیک نیوز اور صحافی کی ذمہ داری",
      description:
        "ڈیجیٹل دور میں وائرل خبروں کی تصدیق کیسے کی جائے اور عوام تک درست معلومات پہنچانے کا عملی طریقہ کار کیا ہے۔",
      pubDate: "2026-10-28",
      duration: "22:10",
      category: "پوڈکاسٹ و مکالمہ",
      thumbnail: "/images/video-interview.jpg",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      featured: true,
    },
    {
      id: "video-3",
      title: "معاشی جائزہ: مہنگائی، توانائی کے نرخ اور گھریلو بجٹ",
      description:
        "حالیہ معاشی اشاریوں کا سادہ اردو زبان میں تجزیہ اور متوسط طبقے پر مرتب ہونے والے اثرات۔",
      pubDate: "2026-10-10",
      duration: "11:40",
      category: "تجزیہ",
      thumbnail: "/images/video-newsroom.jpg",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      featured: true,
    },
    {
      id: "video-4",
      title: "موبائل جرنلزم ورکشاپ: اسمارٹ فون سے معیاری ویڈیو رپورٹنگ",
      description:
        "نوجوان صحافیوں کے لیے آواز، روشنی، فریم اور تدوین (ایڈیٹنگ) کے بنیادی اصولوں پر عملی لیکچر۔",
      pubDate: "2026-09-19",
      duration: "18:50",
      category: "تربیتی سیشن",
      thumbnail: "/images/video-interview.jpg",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      featured: false,
    },
  ],

  // 9) مفت صحافتی کورسز (Free Courses Page)
  courses: [
    {
      id: "mojo-101",
      title: "موبائل جرنلزم (MoJo) اور ڈیجیٹل اسٹوری ٹیلنگ",
      level: "ابتدائی تا درمیانی",
      duration: "4 ہفتے (مکمل مفت)",
      format: "آن لائن ویڈیو اسباق + ہفتہ وار لائیو نشست",
      description:
        "اسمارٹ فون کی مدد سے پروفیشنل نیوز پیکج، انٹرویو، آواز کی ریکارڈنگ اور تیز رفتار ایڈیٹنگ سیکھیں۔",
      modules: [
        "اسمارٹ فون کیمرہ سیٹنگز اور فریمنگ کے اصول",
        "شوروغل میں صاف آڈیو ریکارڈنگ کی تکنیک",
        "فیلڈ انٹرویو اور اسکرپٹ رائٹنگ",
        "موبائل ایڈیٹنگ اور سوشل میڈیا پبلشنگ",
      ],
    },
    {
      id: "fact-checking",
      title: "فیکٹ چیکنگ اور اوپن سورس تحقیق (OSINT)",
      level: "تمام صحافی و طلبہ",
      duration: "3 ہفتے (مکمل مفت)",
      format: "عملی مشقیں + کیس اسٹڈیز",
      description:
        "جعلی تصاویر، گمراہ کن ویڈیوز اور سوشل میڈیا دعوؤں کی سائنسی و تکنیکی بنیادوں پر تصدیق کا مکمل کورس۔",
      modules: [
        "ریورس امیج سرچ اور میٹا ڈیٹا کی جانچ",
        "ویڈیو کے مقام اور وقت کی تصدیق (Geolocation)",
        "سرکاری اعداد و شمار اور عوامی ریکارڈ کا مطالعہ",
        "غلط معلومات کی تردید کا اخلاقی طریقہ کار",
      ],
    },
    {
      id: "urdu-column",
      title: "اردو کالم نگاری اور تحقیقی فیچر رائٹنگ",
      level: "لکھاری و صحافت کے طلبہ",
      duration: "4 ہفتے (مکمل مفت)",
      format: "تحریری مشقیں + ذاتی فیڈبیک",
      description:
        "مضبوط آغاز، شواہد پر مبنی استدلال، سادہ اور مؤثر اردو نثر اور اخبارات و ویب پورٹلز کے لیے معیاری تحریر لکھنے کا فن۔",
      modules: [
        "موضوع کا انتخاب اور ریسرچ کا خاکہ",
        "دلکش تمہید اور مدلل اختتامیہ",
        "ثابت شدہ حقائق اور آراء میں واضح فرق",
        "صحافتی قانون، ہتکِ عزت اور ذمہ داری",
      ],
    },
  ],

  // 10) مفت کورس رجسٹریشن فارم اور واٹس ایپ چینل (Courses Form & WhatsApp Channel)
  courseRegistration: {
    // فارم جمع کروانے کا واحد لنک — Web3Forms، Formspree، Google Apps Script یا Firebase کا URL درج کریں
    formEndpointUrl: "[FORM_ENDPOINT_URL]",
    // فارم کامیابی سے جمع ہونے کے بعد دکھائے جانے والے واٹس ایپ چینل کا لنک
    whatsappChannelUrl: "[WHATSAPP_CHANNEL_URL]",
  },
});