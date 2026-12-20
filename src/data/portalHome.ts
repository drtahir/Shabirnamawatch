import cricketImg from "@/assets/images/portal_cricket_stadium_1797602536051.jpg";
import techImg from "@/assets/images/portal_tech_workspace_1797602535164.jpg";
import agricultureImg from "@/assets/images/portal_agriculture_canal_1797602537684.jpg";
import heritageImg from "@/assets/images/portal_heritage_courtyard_1797602536656.jpg";

export interface PortalImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface PortalBreakingItem {
  id: string;
  title: string;
  sectionName: string;
  href: string;
}

export interface PortalHeadline {
  id: string;
  title: string;
  sectionName: string;
  sectionSlug: string;
  timestamp: string;
  href: string;
  summary?: string;
  image?: PortalImage;
}

export interface SectionBlockData {
  lead: PortalHeadline;
  headlines: PortalHeadline[];
}

export interface PhotoGalleryItem {
  id: string;
  title: string;
  caption: string;
  location: string;
  date: string;
  image: PortalImage;
}

export const PORTAL_MEDIA: Record<
  "newsroom" | "interview" | "cricket" | "tech" | "agriculture" | "heritage",
  PortalImage
> = {
  newsroom: {
    src: "/images/video-newsroom.jpg",
    width: 1280,
    height: 720,
    alt: "شبیر نامہ واچ ڈیجیٹل نیوز ڈیسک کا منظر",
  },
  interview: {
    src: "/images/video-interview.jpg",
    width: 1280,
    height: 720,
    alt: "خصوصی صحافتی مکالمہ اور اسٹوڈیو انٹرویو",
  },
  cricket: {
    src: cricketImg.src,
    width: cricketImg.width,
    height: cricketImg.height,
    alt: "شام کی روشنیوں میں کرکٹ اسٹیڈیم اور پچ کا منظر",
  },
  tech: {
    src: techImg.src,
    width: techImg.width,
    height: techImg.height,
    alt: "جدید ٹیکنالوجی ورک اسپیس میں نوجوان ماہرین کی ٹیم",
  },
  agriculture: {
    src: agricultureImg.src,
    width: agricultureImg.width,
    height: agricultureImg.height,
    alt: "پنجاب کے دیہی علاقوں میں نہر اور سرسبز گندم کے کھیت",
  },
  heritage: {
    src: heritageImg.src,
    width: heritageImg.width,
    height: heritageImg.height,
    alt: "لاہور کے تاریخی سرخ پتھر کے آثار اور صحن کا منظر",
  },
};

export const BREAKING_NEWS_ITEMS: PortalBreakingItem[] = [
  {
    id: "brk-1",
    title:
      "قومی اقتصادی رابطہ کمیٹی کا اجلاس: آئندہ سہ ماہی کے لیے توانائی نرخوں میں توازن اور برآمدی سہولیات کی منظوری",
    sectionName: "کاروبار",
    href: "/posts/maeeshat-aur-aam-aadmi/",
  },
  {
    id: "brk-2",
    title:
      "بڑے شہروں میں زیرِ زمین پانی کی گرتی سطح پر پارلیمانی کمیٹی نے ہنگامی رپورٹ طلب کر لی",
    sectionName: "پاکستان",
    href: "/posts/video-youtube-pani-ka-masla/",
  },
  {
    id: "brk-3",
    title:
      "ڈیجیٹل صحافت اور فیکٹ چیکنگ کے نئے مفت تربیتی بیچ کے لیے رجسٹریشن کا آغاز کر دیا گیا",
    sectionName: "تعلیم",
    href: "/courses/#signup",
  },
  {
    id: "brk-4",
    title:
      "موسمیاتی تبدیلی کے باعث گندم اور چاول کے بیجوں کی نئی مزاحمتی اقسام متعارف کرانے کی سفارش",
    sectionName: "پاکستان",
    href: "/posts/mosmiyati-tabdeeli-aur-zaraat/",
  },
  {
    id: "brk-5",
    title:
      "قومی ون ڈے سیریز کے لیے تربیتی کیمپ کا اعلان، نئے فاسٹ باؤلرز اسکواڈ میں شامل",
    sectionName: "کھیل",
    href: "/sections/sports/#sports-lead",
  },
];

export const HERO_STORY: PortalHeadline = {
  id: "hero-lead",
  title:
    "تحقیقی صحافت اور ڈیجیٹل دور کے تقاضے: شواہد پر مبنی رپورٹنگ عوامی اعتماد کیسے بحال کر سکتی ہے؟",
  summary:
    "تیز رفتار خبروں کی دوڑ میں سرکاری بجٹ دستاویزات، اوپن سورس تصدیق اور زمینی حقائق پر مبنی صحافت کی اہمیت پہلے سے بڑھ گئی ہے۔ شبیر نامہ واچ کی خصوصی فیچر رپورٹ میں بدلتے میڈیا منظرنامے کا تفصیلی جائزہ۔",
  sectionName: "پاکستان",
  sectionSlug: "pakistan",
  timestamp: "18 دسمبر 2026 · 09:30 صبح",
  href: "/posts/tehqiqi-sahafat-aur-digital-daur/",
  image: PORTAL_MEDIA.newsroom,
};

export const HERO_SIDE_STORIES: PortalHeadline[] = [
  {
    id: "side-1",
    title: "موسمیاتی تبدیلی اور پاکستان کا زرعی مستقبل: کاشتکاروں کو درپیش نئے چیلنجز",
    sectionName: "پاکستان",
    sectionSlug: "pakistan",
    timestamp: "18 دسمبر · 08:45 صبح",
    href: "/posts/mosmiyati-tabdeeli-aur-zaraat/",
    image: PORTAL_MEDIA.agriculture,
  },
  {
    id: "side-2",
    title: "معاشی بحران اور عام آدمی کی مشکلات: گھریلو بجٹ پر توانائی نرخوں کے اثرات",
    sectionName: "کاروبار",
    sectionSlug: "business",
    timestamp: "18 دسمبر · 07:20 صبح",
    href: "/posts/maeeshat-aur-aam-aadmi/",
    image: PORTAL_MEDIA.interview,
  },
  {
    id: "side-3",
    title: "مقامی حکومتیں اور عوامی مسائل کا حل: بلدیاتی اختیارات کی نچلی سطح پر منتقلی",
    sectionName: "سیاست",
    sectionSlug: "politics",
    timestamp: "17 دسمبر · 09:15 شب",
    href: "/posts/muqami-hukoomatein-aur-jamhooriyat/",
    image: PORTAL_MEDIA.heritage,
  },
  {
    id: "side-4",
    title: "نئے آئی ٹی برآمدی مراکز اور نوجوان فری لانسرز کے لیے ڈیجیٹل سکلز کا نیا فریم ورک",
    sectionName: "ٹیکنالوجی",
    sectionSlug: "technology",
    timestamp: "17 دسمبر · 06:40 شام",
    href: "/sections/technology/#technology-lead",
    image: PORTAL_MEDIA.tech,
  },
];

export const MOST_READ_STORIES: PortalHeadline[] = [
  {
    id: "mr-1",
    title: "تحقیقی صحافت اور ڈیجیٹل دور کے تقاضے: اوپن سورس ذرائع کا کردار",
    sectionName: "پاکستان",
    sectionSlug: "pakistan",
    timestamp: "آج · 14,820 مطالعے",
    href: "/posts/tehqiqi-sahafat-aur-digital-daur/",
  },
  {
    id: "mr-2",
    title: "معاشی بحران اور عام آدمی کی مشکلات: بالواسطہ ٹیکسوں کے بوجھ کا جائزہ",
    sectionName: "کاروبار",
    sectionSlug: "business",
    timestamp: "آج · 11,490 مطالعے",
    href: "/posts/maeeshat-aur-aam-aadmi/",
  },
  {
    id: "mr-3",
    title: "سوشل میڈیا پر جعلی خبر پہچاننے کے 3 آسان اور عملی طریقے",
    sectionName: "ٹیکنالوجی",
    sectionSlug: "technology",
    timestamp: "کل · 9,640 مطالعے",
    href: "/posts/video-tiktok-fact-checking-tips/",
  },
  {
    id: "mr-4",
    title: "موسمیاتی تبدیلی اور پاکستان کا زرعی مستقبل: ڈرپ ایریگیشن کی ضرورت",
    sectionName: "پاکستان",
    sectionSlug: "pakistan",
    timestamp: "کل · 8,215 مطالعے",
    href: "/posts/mosmiyati-tabdeeli-aur-zaraat/",
  },
  {
    id: "mr-5",
    title: "مقامی حکومتیں اور عوامی مسائل: بلدیاتی مالی خودمختاری کا سوال",
    sectionName: "سیاست",
    sectionSlug: "politics",
    timestamp: "2 دن قبل · 7,180 مطالعے",
    href: "/posts/muqami-hukoomatein-aur-jamhooriyat/",
  },
  {
    id: "mr-6",
    title: "موبائل جرنلزم: اسمارٹ فون سے معیاری ویڈیو رپورٹنگ کی مکمل رہنمائی",
    sectionName: "ویڈیوز",
    sectionSlug: "videos",
    timestamp: "3 دن قبل · 6,540 مطالعے",
    href: "/posts/video-youtube-mobile-journalism/",
  },
];

/** Content map for the 6 featured sections on the homepage (1 lead + 4 headline links each) */
export const SECTION_BLOCKS_CONTENT: Record<string, SectionBlockData> = {
  pakistan: {
    lead: {
      id: "pakistan-lead",
      title: "موسمیاتی تبدیلی اور پاکستان کا زرعی مستقبل: نہری نظام اور کسانوں کا تحفظ",
      summary:
        "بے وقت بارشوں اور درجہ حرارت میں اضافے کے بعد زرعی پالیسی میں اصلاحات، جدید آبپاشی اور بیجوں کی تحقیق پر میدانی رپورٹ۔",
      sectionName: "پاکستان",
      sectionSlug: "pakistan",
      timestamp: "18 دسمبر · 08:45 صبح",
      href: "/posts/mosmiyati-tabdeeli-aur-zaraat/",
      image: PORTAL_MEDIA.agriculture,
    },
    headlines: [
      {
        id: "pk-h1",
        title: "شہری پانی کا بحران: بڑے شہروں میں زیرِ زمین ذخائر محفوظ بنانے کا نیا منصوبہ",
        sectionName: "پاکستان",
        sectionSlug: "pakistan",
        timestamp: "18 دسمبر · 07:30 صبح",
        href: "/posts/video-youtube-pani-ka-masla/",
      },
      {
        id: "pk-h2",
        title: "تاریخی آثارِ قدیمہ کے تحفظ اور لاہور کے ثقافتی ورثے کی بحالی پر پیشرفت",
        sectionName: "پاکستان",
        sectionSlug: "pakistan",
        timestamp: "17 دسمبر · 05:15 شام",
        href: "/sections/pakistan/#pk-h2",
      },
      {
        id: "pk-h3",
        title: "صوبائی تعلیمی بورڈز میں امتحانی شفافیت کے لیے ڈیجیٹل مانیٹرنگ کا فیصلہ",
        sectionName: "پاکستان",
        sectionSlug: "pakistan",
        timestamp: "17 دسمبر · 02:10 دوپہر",
        href: "/sections/pakistan/#pk-h3",
      },
      {
        id: "pk-h4",
        title: "قومی شاہراہوں پر سردیوں کی دھند میں ٹریفک تحفظ کے لیے نئے رہنما اصول جاری",
        sectionName: "پاکستان",
        sectionSlug: "pakistan",
        timestamp: "16 دسمبر · 08:00 شب",
        href: "/sections/pakistan/#pk-h4",
      },
    ],
  },
  international: {
    lead: {
      id: "international-lead",
      title: "جنوبی ایشیا اور خلیجی ممالک کے درمیان علاقائی تجارت و توانائی راہداریوں پر نئے مذاکرات",
      summary:
        "علاقائی معیشت، سمندری تجارتی گزرگاہوں کی سلامتی اور توانائی کے مشترکہ منصوبوں پر سفارتی ماہرین کا جامع تجزیہ۔",
      sectionName: "انٹرنیشنل",
      sectionSlug: "international",
      timestamp: "18 دسمبر · 09:00 صبح",
      href: "/sections/international/#international-lead",
      image: PORTAL_MEDIA.newsroom,
    },
    headlines: [
      {
        id: "intl-h1",
        title: "عالمی موسمیاتی کانفرنس: ترقی پذیر ممالک کے لیے گرین فنانسنگ فنڈ پر پیش رفت",
        sectionName: "انٹرنیشنل",
        sectionSlug: "international",
        timestamp: "18 دسمبر · 06:50 صبح",
        href: "/sections/international/#intl-h1",
      },
      {
        id: "intl-h2",
        title: "یورپی منڈیوں میں غذائی اجناس کی ترسیل اور عالمی لاجسٹکس لاگت میں کمی",
        sectionName: "انٹرنیشنل",
        sectionSlug: "international",
        timestamp: "17 دسمبر · 10:30 شب",
        href: "/sections/international/#intl-h2",
      },
      {
        id: "intl-h3",
        title: "بین الاقوامی جامعات میں تحقیقی وظائف: پاکستانی طلبہ کے لیے نئے مواقع",
        sectionName: "انٹرنیشنل",
        sectionSlug: "international",
        timestamp: "17 دسمبر · 04:00 شام",
        href: "/sections/international/#intl-h3",
      },
      {
        id: "intl-h4",
        title: "عالمی میڈیا اور مصنوعی ذہانت: خبر رساں اداروں کے لیے اخلاقی ضابطہ کار",
        sectionName: "انٹرنیشنل",
        sectionSlug: "international",
        timestamp: "16 دسمبر · 07:45 شام",
        href: "/posts/tehqiqi-sahafat-aur-digital-daur/",
      },
    ],
  },
  politics: {
    lead: {
      id: "politics-lead",
      title: "مقامی حکومتیں اور عوامی مسائل کا حل: آئینی تحفظ اور بلدیاتی مالی خودمختاری کی بحث",
      summary:
        "شہری سہولیات کی فراہمی کے لیے نچلی سطح تک اختیارات کی منتقلی کیوں جمہوری استحکام کی اولین شرط ہے۔",
      sectionName: "سیاست",
      sectionSlug: "politics",
      timestamp: "18 دسمبر · 08:15 صبح",
      href: "/posts/muqami-hukoomatein-aur-jamhooriyat/",
      image: PORTAL_MEDIA.heritage,
    },
    headlines: [
      {
        id: "pol-h1",
        title: "پارلیمانی پبلک اکاؤنٹس کمیٹی کا اجلاس، ترقیاتی فنڈز کے شفاف آڈٹ کی ہدایت",
        sectionName: "سیاست",
        sectionSlug: "politics",
        timestamp: "17 دسمبر · 09:40 شب",
        href: "/sections/politics/#pol-h1",
      },
      {
        id: "pol-h2",
        title: "انتخابی فہرستوں کی ڈیجیٹل تصدیق اور اوورسیز ووٹرز کے لیے مشاورتی عمل",
        sectionName: "سیاست",
        sectionSlug: "politics",
        timestamp: "17 دسمبر · 03:25 دوپہر",
        href: "/sections/politics/#pol-h2",
      },
      {
        id: "pol-h3",
        title: "قومی اسمبلی کی قائمہ کمیٹی برائے اطلاعات میں ڈیجیٹل حقوق کا مسودہ زیرِ غور",
        sectionName: "سیاست",
        sectionSlug: "politics",
        timestamp: "16 دسمبر · 06:15 شام",
        href: "/sections/politics/#pol-h3",
      },
      {
        id: "pol-h4",
        title: "صوبائی مالیاتی ایوارڈ اور وسائل کی منصفانہ تقسیم پر مشترکہ سفارشات تیار",
        sectionName: "سیاست",
        sectionSlug: "politics",
        timestamp: "16 دسمبر · 11:50 صبح",
        href: "/sections/politics/#pol-h4",
      },
    ],
  },
  business: {
    lead: {
      id: "business-lead",
      title: "معاشی بحران اور عام آدمی کی مشکلات: مہنگائی، توانائی نرخ اور گھریلو بجٹ کا تجزیہ",
      summary:
        "بالواسطہ ٹیکسوں کے بوجھ، پیداواری شعبوں کی بحالی اور متوسط طبقے کو ریلیف فراہم کرنے کی عملی تجاویز۔",
      sectionName: "کاروبار",
      sectionSlug: "business",
      timestamp: "18 دسمبر · 07:50 صبح",
      href: "/posts/maeeshat-aur-aam-aadmi/",
      image: PORTAL_MEDIA.interview,
    },
    headlines: [
      {
        id: "biz-h1",
        title: "قومی بجٹ اور مہنگائی: ٹیکس پالیسی پر عوامی سوالات اور معاشی ماہرین کی آرا",
        sectionName: "کاروبار",
        sectionSlug: "business",
        timestamp: "17 دسمبر · 08:20 شب",
        href: "/posts/video-facebook-budget-tajziya/",
      },
      {
        id: "biz-h2",
        title: "ٹیکسٹائل اور آئی ٹی برآمدات میں گزشتہ سہ ماہی کے مقابلے میں مثبت اضافہ",
        sectionName: "کاروبار",
        sectionSlug: "business",
        timestamp: "17 دسمبر · 01:40 دوپہر",
        href: "/sections/business/#biz-h2",
      },
      {
        id: "biz-h3",
        title: "شمسی توانائی پینلز کی قیمتوں میں استحکام، چھوٹے کاروباروں کا متبادل بجلی پر انحصار",
        sectionName: "کاروبار",
        sectionSlug: "business",
        timestamp: "16 دسمبر · 05:30 شام",
        href: "/sections/business/#biz-h3",
      },
      {
        id: "biz-h4",
        title: "زرعی پیداوار میں اضافے کے لیے کسان کارڈ اور آسان قرضہ اسکیم کا دائرہ وسیع",
        sectionName: "کاروبار",
        sectionSlug: "business",
        timestamp: "15 دسمبر · 04:15 شام",
        href: "/sections/business/#biz-h4",
      },
    ],
  },
  sports: {
    lead: {
      id: "sports-lead",
      title: "چیمپئنز ٹرافی اور ہوم سیریز کی تیاریاں: اسٹیڈیمز کی اپ گریڈیشن اور نیا بولنگ کمبی نیشن",
      summary:
        "قومی کرکٹ ٹیم کے تربیتی کیمپ، نئے ٹیلنٹ کی شمولیت اور ڈے اینڈ نائٹ میچوں کے انتظامات پر خصوصی اسپورٹس رپورٹ۔",
      sectionName: "کھیل",
      sectionSlug: "sports",
      timestamp: "18 دسمبر · 09:10 صبح",
      href: "/sections/sports/#sports-lead",
      image: PORTAL_MEDIA.cricket,
    },
    headlines: [
      {
        id: "sp-h1",
        title: "قومی فرسٹ کلاس کرکٹ سیزن: نوجوان بلے بازوں کی شاندار کارکردگی سلیکٹرز کی توجہ کا مرکز",
        sectionName: "کھیل",
        sectionSlug: "sports",
        timestamp: "17 دسمبر · 10:05 شب",
        href: "/sections/sports/#sp-h1",
      },
      {
        id: "sp-h2",
        title: "قومی ہاکی کی بحالی کے لیے انڈر 21 اسکول و کالج چیمپئن شپ کا شیڈول جاری",
        sectionName: "کھیل",
        sectionSlug: "sports",
        timestamp: "17 دسمبر · 05:45 شام",
        href: "/sections/sports/#sp-h2",
      },
      {
        id: "sp-h3",
        title: "ویمنز کرکٹ لیگ کے لیے تربیتی ورکشاپس، فزیکل فٹنس معیار مزید بہتر بنانے کا ہدف",
        sectionName: "کھیل",
        sectionSlug: "sports",
        timestamp: "16 دسمبر · 06:30 شام",
        href: "/sections/sports/#sp-h3",
      },
      {
        id: "sp-h4",
        title: "انٹرنیشنل اسکواش ٹورنامنٹ میں پاکستانی کھلاڑیوں کی کوارٹر فائنل تک رسائی",
        sectionName: "کھیل",
        sectionSlug: "sports",
        timestamp: "15 دسمبر · 09:20 شب",
        href: "/sections/sports/#sp-h4",
      },
    ],
  },
  technology: {
    lead: {
      id: "technology-lead",
      title: "مصنوعی ذہانت، اوپن سورس تصدیق اور مقامی آئی ٹی صنعت: ڈیجیٹل معیشت کا نیا باب",
      summary:
        "نوجوان سافٹ ویئر ماہرین، ڈیجیٹل میڈیا ٹولز اور فیکٹ چیکنگ ٹیکنالوجی کس طرح روزگار اور صحافت کے معیار کو بدل رہی ہے۔",
      sectionName: "ٹیکنالوجی",
      sectionSlug: "technology",
      timestamp: "18 دسمبر · 08:30 صبح",
      href: "/sections/technology/#technology-lead",
      image: PORTAL_MEDIA.tech,
    },
    headlines: [
      {
        id: "tech-h1",
        title: "سوشل میڈیا پر جعلی خبر پہچاننے کے 3 آسان طریقے: ریورس امیج سرچ کی عملی مشق",
        sectionName: "ٹیکنالوجی",
        sectionSlug: "technology",
        timestamp: "17 دسمبر · 07:15 شام",
        href: "/posts/video-tiktok-fact-checking-tips/",
      },
      {
        id: "tech-h2",
        title: "موبائل جرنلزم: اسمارٹ فون سے معیاری ویڈیو رپورٹنگ اور صاف آڈیو کی تکنیک",
        sectionName: "ٹیکنالوجی",
        sectionSlug: "technology",
        timestamp: "17 دسمبر · 01:00 دوپہر",
        href: "/posts/video-youtube-mobile-journalism/",
      },
      {
        id: "tech-h3",
        title: "انٹرنیٹ رفتار اور فائبر آپٹک نیٹ ورک کی توسیع کے لیے نئے ٹیکنالوجی زونز کا اعلان",
        sectionName: "ٹیکنالوجی",
        sectionSlug: "technology",
        timestamp: "16 دسمبر · 04:40 شام",
        href: "/sections/technology/#tech-h3",
      },
      {
        id: "tech-h4",
        title: "سائبر سیکیورٹی آگاہی: آن لائن بینکنگ اور ذاتی ڈیٹا محفوظ رکھنے کے بنیادی اصول",
        sectionName: "ٹیکنالوجی",
        sectionSlug: "technology",
        timestamp: "15 دسمبر · 03:10 دوپہر",
        href: "/sections/technology/#tech-h4",
      },
    ],
  },
};

export const PHOTO_GALLERY_ITEMS: PhotoGalleryItem[] = [
  {
    id: "photo-1",
    title: "ڈیجیٹل نیوز روم اور تحقیقی میز",
    caption: "شبیر نامہ واچ کے نیوز ڈیسک پر خصوصی رپورٹس کی تیاری اور دستاویزی تصدیق کے مراحل۔",
    location: "اسلام آباد",
    date: "18 دسمبر 2026",
    image: PORTAL_MEDIA.newsroom,
  },
  {
    id: "photo-2",
    title: "لاہور کا تاریخی معماری ورثہ",
    caption: "سہ پہر کی روشنی میں سرخ پتھر کے تاریخی محراب اور صحنِ عام کے منفرد سائے۔",
    location: "لاہور",
    date: "17 دسمبر 2026",
    image: PORTAL_MEDIA.heritage,
  },
  {
    id: "photo-3",
    title: "پنجاب کے نہری علاقے اور زراعت",
    caption: "مون سون بادلوں تلے سرسبز گندم کے کھیت اور دیہی آبپاشی کا روایتی نظام۔",
    location: "ملتان / جنوبی پنجاب",
    date: "16 دسمبر 2026",
    image: PORTAL_MEDIA.agriculture,
  },
  {
    id: "photo-4",
    title: "برقی قمقموں میں کرکٹ اسٹیڈیم",
    caption: "میچ سے قبل اسٹیڈیم کی روشنیاں، پچ کا معائنہ اور شائقین کی آمد۔",
    location: "لاہور / کراچی",
    date: "15 دسمبر 2026",
    image: PORTAL_MEDIA.cricket,
  },
  {
    id: "photo-5",
    title: "نوجوان ڈیجیٹل ماہرین کی ورکشاپ",
    caption: "جدید ٹیکنالوجی مرکز میں صحافیوں اور سافٹ ویئر ڈویلپرز کی مشترکہ نشست۔",
    location: "اسلام آباد ٹیک ہب",
    date: "14 دسمبر 2026",
    image: PORTAL_MEDIA.tech,
  },
  {
    id: "photo-6",
    title: "خصوصی مکالمہ اور پوڈکاسٹ اسٹوڈیو",
    caption: "عوامی پالیسی، معیشت اور موسمیاتی مسائل پر ماہرین کے ساتھ براہِ راست گفتگو۔",
    location: "اسٹوڈیو ڈیسک",
    date: "12 دسمبر 2026",
    image: PORTAL_MEDIA.interview,
  },
];
