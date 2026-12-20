import type { CollectionEntry } from "astro:content";
import { getRelativeLocaleUrl } from "astro:i18n";
import type { PortalSection } from "@/config/sections";
import { PORTAL_MEDIA, SECTION_BLOCKS_CONTENT } from "@/data/portalHome";
import {
  formatUrduDate,
  portalHeadlineToCardItem,
  postEntryToCardItem,
  type ArticleCardItem,
} from "./articleCard";
import { getSortedPosts } from "./getSortedPosts";

export interface SectionArchiveItem extends ArticleCardItem {
  pubDate: Date;
}

const SECTION_FALLBACK_STORIES: Record<
  string,
  Array<{
    id: string;
    title: string;
    summary: string;
    imageKey: keyof typeof PORTAL_MEDIA;
    subSlug?: string;
    daysAgo: number;
  }>
> = {
  akhbar: [
    {
      id: "akh-1",
      title: "صبح کا اخبار: قومی اسمبلی، معاشی رابطہ کمیٹی اور موسمی صورتحال کا خلاصہ",
      summary: "آج کے دن کی تمام نمایاں قومی، صوبائی اور عالمی سرخیوں کا مستند احوال۔",
      imageKey: "newsroom",
      subSlug: "latest",
      daysAgo: 0,
    },
    {
      id: "akh-2",
      title: "خصوصی رپورٹ: سرکاری ہسپتالوں میں ادویات کی دستیابی اور عوامی سہولیات کا جائزہ",
      summary: "بڑے اضلاع کے سرکاری مراکزِ صحت کی زمینی رپورٹ اور ماہرین کی سفارشات۔",
      imageKey: "interview",
      subSlug: "special-reports",
      daysAgo: 1,
    },
    {
      id: "akh-3",
      title: "اداریہ: تعلیمی معیار کی بلندی اور مقامی زبانوں میں تحقیق کی ضرورت",
      summary: "جدید جامعات میں سائنسی و سماجی تحقیق کو عام فہم اردو میں منتقل کرنے کے تقاضے۔",
      imageKey: "heritage",
      subSlug: "columns",
      daysAgo: 2,
    },
    {
      id: "akh-4",
      title: "تازہ خبر: موسمِ سرما کے دوران ریلوے اور موٹروے ٹریفک کے لیے خصوصی انتظامات",
      summary: "شدید دھند میں مسافروں کی حفاظت کے لیے نئے اوقات اور ہدایت نامہ جاری۔",
      imageKey: "agriculture",
      subSlug: "latest",
      daysAgo: 3,
    },
  ],
  showbiz: [
    {
      id: "shb-1",
      title: "اردو تھیٹر اور معاصر ڈرامہ نگاری: نئے موضوعات کی طرف اہم پیش رفت",
      summary: "نوجوان مصنفین اور ہدایت کاروں کی کوششوں سے اسٹیج اور ٹیلی ویژن میں تخلیقی تنوع۔",
      imageKey: "interview",
      subSlug: "drama",
      daysAgo: 0,
    },
    {
      id: "shb-2",
      title: "کلاسیکی موسیقی اور جدید فیوژن: نئی نسل کا روایتی سازوں سے بڑھتا تعلق",
      summary: "لاہور اور کراچی میں منعقدہ ثقافتی میلوں میں نوجوان فنکاروں کی شاندار پرفارمنس۔",
      imageKey: "heritage",
      subSlug: "music",
      daysAgo: 2,
    },
    {
      id: "shb-3",
      title: "بین الاقوامی فلم فیسٹیولز میں پاکستانی دستاویزی فلموں کی پذیرائی",
      summary: "معاشرتی و ماحولیاتی موضوعات پر مبنی آزاد فلم سازی نے نئی شناخت قائم کی۔",
      imageKey: "newsroom",
      subSlug: "drama",
      daysAgo: 4,
    },
  ],
  health: [
    {
      id: "hlth-1",
      title: "سردیوں میں موسمی نزلہ زکام اور فضائی آلودگی سے بچاؤ کی طبی تدابیر",
      summary: "ماہرینِ صحت کی جانب سے بزرگ شہریوں اور بچوں کے لیے خصوصی حفاظتی مشورے۔",
      imageKey: "agriculture",
      subSlug: "public-health",
      daysAgo: 0,
    },
    {
      id: "hlth-2",
      title: "متوازن غذا اور روزانہ چہل قدمی: ذیابیطس اور بلڈ پریشر سے بچاؤ کی کلید",
      summary: "غذائی ماہرین کے مطابق سادہ گھریلو خوراک اور باقاعدہ ورزش صحت کی ضمانت ہے۔",
      imageKey: "interview",
      subSlug: "nutrition",
      daysAgo: 2,
    },
    {
      id: "hlth-3",
      title: "ذہنی صحت کی اہمیت: نوجوانوں میں ڈیجیٹل دباؤ اور مؤثر حل",
      summary: "اسکرین ٹائم میں توازن اور مشاورت کی سہولیات تک آسان رسائی ناگزیر ہے۔",
      imageKey: "tech",
      subSlug: "public-health",
      daysAgo: 4,
    },
  ],
  women: [
    {
      id: "wmn-1",
      title: "دیہی خواتین کا زرعی اور گھریلو معیشت میں نمایاں کردار",
      summary: "پنجاب اور سندھ کے دیہات میں چھوٹے کاروبار اور ہنر مندی کے نئے مواقع۔",
      imageKey: "agriculture",
      daysAgo: 0,
    },
    {
      id: "wmn-2",
      title: "ٹیکنالوجی اور ڈیجیٹل میڈیا میں پاکستانی خواتین کی بڑھتی ہوئی قیادت",
      summary: "آئی ٹی کمپنیوں، فیکٹ چیکنگ ڈیسک اور اسٹارٹ اپس میں خواتین کی مؤثر شرکت۔",
      imageKey: "tech",
      daysAgo: 2,
    },
    {
      id: "wmn-3",
      title: "ویمنز کرکٹ اور کھیلوں میں نئے ٹیلنٹ کے لیے جامعات کی سطح پر سہولیات",
      summary: "خواتین کھلاڑیوں کی تربیت اور مساوی مواقع کی فراہمی پر خصوصی رپورٹ۔",
      imageKey: "cricket",
      daysAgo: 4,
    },
  ],
  education: [
    {
      id: "edu-1",
      title: "اعلیٰ تعلیم میں ڈیجیٹل لائبریریوں اور آن لائن تحقیق کا فروغ",
      summary: "پاکستانی جامعات میں اوپن سورس تحقیقی جرائد اور طلبہ کے لیے نئے وظائف۔",
      imageKey: "tech",
      subSlug: "universities",
      daysAgo: 0,
    },
    {
      id: "edu-2",
      title: "مفت صحافتی تربیت: موبائل جرنلزم اور فیکٹ چیکنگ کے نئے بیچ کا آغاز",
      summary: "طلبہ اور مقامی رپورٹرز کے لیے عملی ورکشاپس اور سرٹیفکیشن پروگرام۔",
      imageKey: "newsroom",
      subSlug: "training",
      daysAgo: 1,
    },
    {
      id: "edu-3",
      title: "اسکول نصاب میں ماحولیاتی آگاہی اور ڈیجیٹل شہریت کی شمولیت",
      summary: "ماہرینِ تعلیم کے مطابق بچوں میں تنقیدی سوچ کا فروغ وقت کی اہم ضرورت ہے۔",
      imageKey: "heritage",
      subSlug: "universities",
      daysAgo: 3,
    },
  ],
  tourism: [
    {
      id: "trm-1",
      title: "لاہور کے قدیم دروازے اور مغلیہ طرزِ تعمیر: سیاحوں کے لیے ایک روزہ رہنمائی",
      summary: "شاہی قلعہ، تاریخی مساجد اور قدیم بازاروں کی ثقافتی خوبصورتی۔",
      imageKey: "heritage",
      subSlug: "heritage",
      daysAgo: 0,
    },
    {
      id: "trm-2",
      title: "سردیوں میں شمالی علاقہ جات کی سیاحت: حفاظتی انتظامات اور بہترین راستے",
      summary: "برف پوش وادیوں کا سفر شروع کرنے سے قبل موسمی الرٹ اور سفری تیاری۔",
      imageKey: "agriculture",
      subSlug: "northern",
      daysAgo: 2,
    },
    {
      id: "trm-3",
      title: "بونیر اور سوات کے تاریخی آثار و قدرتی مناظر میں سیاحتی دلچسپی میں اضافہ",
      summary: "قدیم بدھ مت آثار اور سرسبز پہاڑی سلسلوں کی دستاویزی جھلکیاں۔",
      imageKey: "heritage",
      subSlug: "northern",
      daysAgo: 5,
    },
  ],
  literature: [
    {
      id: "lit-1",
      title: "جدید اردو نثر اور سادہ اسلوب: نئی نسل کے قارئین سے مکالمہ",
      summary: "ادبی نقادوں کی نظر میں عصری افسانے، سفرنامے اور کتب بینی کا رجحان۔",
      imageKey: "heritage",
      subSlug: "essays",
      daysAgo: 0,
    },
    {
      id: "lit-2",
      title: "تبصرہ کتاب: پاکستان کی صحافتی تاریخ اور ذرائع ابلاغ کا ارتقا",
      summary: "پرنٹ سے ڈیجیٹل میڈیا تک کے سفر کا احاطہ کرنے والی اہم تحقیقی تصنیف۔",
      imageKey: "newsroom",
      subSlug: "reviews",
      daysAgo: 3,
    },
    {
      id: "lit-3",
      title: "ادبی کانفرنسز اور نوجوان شعرا و مصنفین کے لیے نئے پلیٹ فارمز",
      summary: "بڑے شہروں کے کتاب میلوں میں نوجوانوں کی بڑھتی ہوئی شرکت خوش آئند قرار۔",
      imageKey: "interview",
      subSlug: "essays",
      daysAgo: 6,
    },
  ],
  recipes: [
    {
      id: "rcp-1",
      title: "موسمِ سرما کی روایتی اور غذائیت سے بھرپور دیسی یخنی بنانے کی آسان ترکیب",
      summary: "گھریلو مصالحوں اور سادہ طریقے سے سردیوں میں صحت بخش روایتی ذائقہ۔",
      imageKey: "agriculture",
      daysAgo: 1,
    },
    {
      id: "rcp-2",
      title: "تازه سبزیوں اور دالوں پر مشتمل صحت بخش لنچ آئیڈیاز",
      summary: "دفاتر اور طلبہ کے لیے کم وقت میں تیار ہونے والے متوازن کھانے۔",
      imageKey: "heritage",
      daysAgo: 3,
    },
    {
      id: "rcp-3",
      title: "چائے کے ساتھ روایتی پشاوری اور پنجابی لوازمات کی جھلک",
      summary: "مہمان نوازی کی خوبصورت روایات اور علاقائی ذائقوں کا امتزاج۔",
      imageKey: "interview",
      daysAgo: 5,
    },
  ],
  islam: [
    {
      id: "isl-1",
      title: "برصغیر کی تاریخی مساجد اور اسلامی فنِ تعمیر کا لازوال ورثہ",
      summary: "خطاطی، سرخ پتھر کی نقاشی اور وسیع صحنوں کی معماری روایات۔",
      imageKey: "heritage",
      daysAgo: 0,
    },
    {
      id: "isl-2",
      title: "صحافتی ذمہ داری اور تصدیقِ خبر کے حوالے سے اسلامی تعلیمات",
      summary: "سنی سنائی بات پھیلانے سے گریز اور امانت داری کا سماجی تقاضا۔",
      imageKey: "newsroom",
      daysAgo: 3,
    },
    {
      id: "isl-3",
      title: "معاشرتی بھلائی، ہمدردی اور پڑوسیوں کے حقوق کی عملی اہمیت",
      summary: "مقامی سطح پر فلاحی سرگرمیوں میں شہریوں کی بڑھتی شمولیت۔",
      imageKey: "agriculture",
      daysAgo: 6,
    },
  ],
  interesting: [
    {
      id: "int-1",
      title: "دنیا کی قدیم ترین لائبریریاں جہاں آج بھی نادر مخطوطات محفوظ ہیں",
      summary: "علمی ورثے کو ڈیجیٹل بنانے کے عالمی منصوبوں پر دلچسپ تحریر۔",
      imageKey: "heritage",
      daysAgo: 0,
    },
    {
      id: "int-2",
      title: "ستاروں کی روشنی اور فلکیات: موسمِ سرما کے آسمان پر نظر آنے والے عجائبات",
      summary: "سائنسی شوقین افراد کے لیے رات کے آسمان میں اہم سیاروں کا مشاہدہ۔",
      imageKey: "cricket",
      daysAgo: 2,
    },
    {
      id: "int-3",
      title: "مصنوعی ذہانت کے ذریعے قدیم زبانوں اور دستاویزات کو پڑھنے کی کوشش",
      summary: "جدید الگورتھمز کس طرح صدیوں پرانی تحریروں کے راز افشا کر رہے ہیں۔",
      imageKey: "tech",
      daysAgo: 4,
    },
  ],
};

function parseEditorialDate(daysAgo: number): Date {
  const base = new Date("2026-12-18T08:00:00Z");
  base.setUTCDate(base.getUTCDate() - daysAgo);
  return base;
}

/**
 * Returns a deduplicated list of articles & stories for a given PortalSection:
 * 1) Real Astro content-collection posts matching section tags (or type==="video" for videos).
 * 2) Editorial block stories from SECTION_BLOCKS_CONTENT[section.slug].
 * 3) Curated fallback items for sections without homepage blocks so every section
 *    landing page has a hero story and paginated archive items.
 */
export function getSectionItems(
  section: PortalSection,
  allPosts: CollectionEntry<"posts">[],
  locale: string,
  timeZone = "Asia/Karachi"
): SectionArchiveItem[] {
  const sortedPosts = getSortedPosts(allPosts);
  const subCategories = section.subCategories ?? [];

  // 1) Matching collection posts (explicit section slug first, then tag match)
  const matchingPosts = sortedPosts.filter(post => {
    if (section.slug === "videos")
      return post.data.section === "videos" || post.data.type === "video";
    if (section.slug === "akhbar") return true;
    if (post.data.section === section.slug) return true;
    const matchTags = section.matchTags ?? [];
    if (matchTags.length === 0) return false;
    return post.data.tags.some(tag => matchTags.includes(tag));
  });

  const mappedPosts: SectionArchiveItem[] = matchingPosts.map((post, idx) => {
    let subSlug: string | undefined;
    if (section.slug === "videos" && post.data.platform !== "none") {
      subSlug = post.data.platform;
    } else if (subCategories.length > 0) {
      subSlug = subCategories[idx % subCategories.length]?.slug;
    }
    const subLabel = subCategories.find(s => s.slug === subSlug)?.name;
    const card = postEntryToCardItem(post, locale, {
      timeZone,
      includeTime: false,
      subCategorySlug: subSlug,
      subMeta: subLabel,
    });
    return {
      ...card,
      kicker: section.name,
      kickerHref: getRelativeLocaleUrl(locale, `sections/${section.slug}`),
      pubDate: post.data.updatedDate ?? post.data.publishDate,
    };
  });

  // 2) Homepage block editorial stories (if any)
  const block = SECTION_BLOCKS_CONTENT[section.slug];
  const blockItems: SectionArchiveItem[] = [];
  if (block) {
    const allBlock = [block.lead, ...block.headlines];
    allBlock.forEach((story, idx) => {
      const subSlug =
        subCategories.length > 0
          ? subCategories[idx % subCategories.length]?.slug
          : undefined;
      const subLabel = subCategories.find(s => s.slug === subSlug)?.name;
      const dateObj = parseEditorialDate(idx);
      const card = portalHeadlineToCardItem(story, {
        includeSectionLink: false,
        subCategorySlug: subSlug,
        subMeta: subLabel,
        dateObj,
      });
      blockItems.push({
        ...card,
        kicker: section.name,
        pubDate: dateObj,
      });
    });
  }

  // 3) Curated fallback items for sections without homepage blocks
  const fallbackList = SECTION_FALLBACK_STORIES[section.slug] ?? [];
  const fallbackItems: SectionArchiveItem[] = fallbackList.map(item => {
    const media = PORTAL_MEDIA[item.imageKey];
    const dateObj = parseEditorialDate(item.daysAgo);
    const subLabel = subCategories.find(s => s.slug === item.subSlug)?.name;
    return {
      id: item.id,
      title: item.title,
      summary: item.summary,
      href: getRelativeLocaleUrl(locale, `sections/${section.slug}#${item.id}`),
      image: {
        src: media.src,
        alt: media.alt,
        width: media.width,
        height: media.height,
      },
      kicker: section.name,
      subMeta: subLabel,
      subCategorySlug: item.subSlug,
      timestamp: formatUrduDate(dateObj, timeZone),
      dateObj,
      pubDate: dateObj,
    };
  });

  // Deduplicate by title so editorial items don't mirror an identical collection post
  const seenTitles = new Set<string>();
  const combined: SectionArchiveItem[] = [];

  for (const item of [...mappedPosts, ...blockItems, ...fallbackItems]) {
    const norm = item.title.trim();
    if (seenTitles.has(norm)) continue;
    seenTitles.add(norm);
    combined.push(item);
  }

  // If a section still has fewer than 6 items, append latest general posts so pagination feels real
  if (combined.length < 6) {
    for (const post of sortedPosts) {
      if (combined.length >= 6) break;
      const norm = post.data.title.trim();
      if (seenTitles.has(norm)) continue;
      seenTitles.add(norm);
      const card = postEntryToCardItem(post, locale, {
        timeZone,
        includeTime: false,
      });
      combined.push({
        ...card,
        kicker: post.data.tags[0] ?? section.name,
        pubDate: post.data.updatedDate ?? post.data.publishDate,
      });
    }
  }

  return combined;
}
