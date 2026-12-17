import type { UIStrings } from "./types";

export { tplStr } from "./format";

const modules = import.meta.glob<{ default: UIStrings }>("./lang/*.ts", {
  eager: true,
});

const translations: Record<string, UIStrings> = {};
for (const [path, mod] of Object.entries(modules)) {
  const locale = path.slice("./lang/".length, -".ts".length);
  translations[locale] = mod.default;
}

type ResolvedStrings = { [K in keyof UIStrings]: Required<UIStrings[K]> };

/**
 * Returns UI strings for the given locale, falling back to Urdu then English.
 */
export function useTranslations(locale: string = "ur"): ResolvedStrings {
  const ur = translations["ur"] ?? translations["en"];
  const t = translations[locale] ?? ur;
  return {
    ...t,
    nav: {
      videos: ur.nav.videos ?? "ویڈیوز",
      courses: ur.nav.courses ?? "مفت کورسز",
      contact: ur.nav.contact ?? "رابطہ",
      privacy: ur.nav.privacy ?? "رازداری کی پالیسی",
      ...t.nav,
    },
    post: {
      tableOfContents: ur.post.tableOfContents ?? "فہرستِ مضامین",
      readMore: ur.post.readMore ?? "مزید پڑھیں",
      copyCode: ur.post.copyCode ?? "نقل کریں",
      copiedCode: ur.post.copiedCode ?? "نقل ہو گیا",
      zoomImage: ur.post.zoomImage ?? "تصویر بڑی کریں",
      zoomImageWithAlt: ur.post.zoomImageWithAlt ?? "تصویر بڑی کریں: {{alt}}",
      imagePreview: ur.post.imagePreview ?? "تصویر کا پیش نظارہ",
      imagePreviewWithAlt:
        ur.post.imagePreviewWithAlt ?? "تصویر کا پیش نظارہ: {{alt}}",
      closeImagePreview:
        ur.post.closeImagePreview ?? "تصویر کا پیش نظارہ بند کریں",
      ...t.post,
    },
    pagination: {
      navLabel: ur.pagination.navLabel ?? "صفحہ بندی",
      ...t.pagination,
    },
    home: {
      rssFeed: ur.home.rssFeed ?? "آر ایس ایس فیڈ",
      latestVideos: ur.home.latestVideos ?? "تازہ ترین ویڈیوز",
      allVideos: ur.home.allVideos ?? "تمام ویڈیوز دیکھیں",
      courseCta: ur.home.courseCta ?? "مفت صحافتی کورس میں رجسٹریشن کریں",
      fullBio: ur.home.fullBio ?? "مکمل سوانح حیات دیکھیں",
      ...t.home,
    },
    pages: {
      aboutTitle: ur.pages.aboutTitle ?? "تعارف و سوانح حیات",
      aboutDesc:
        ur.pages.aboutDesc ??
        "صحافتی سفر، پیشہ ورانہ خدمات، اعزازات اور میڈیا پروگرامز۔",
      videosTitle: ur.pages.videosTitle ?? "ویڈیوز",
      videosDesc: ur.pages.videosDesc ?? "تازہ ترین ویڈیو رپورٹس اور تجزیے۔",
      coursesTitle: ur.pages.coursesTitle ?? "مفت کورسز",
      coursesDesc:
        ur.pages.coursesDesc ?? "نئے صحافیوں کے لیے مفت تربیتی کورسز۔",
      contactTitle: ur.pages.contactTitle ?? "رابطہ",
      contactDesc: ur.pages.contactDesc ?? "براہِ راست رابطے کی تفصیلات۔",
      privacyTitle: ur.pages.privacyTitle ?? "رازداری کی پالیسی",
      privacyDesc: ur.pages.privacyDesc ?? "رازداری اور ڈیٹا کا تحفظ۔",
      ...t.pages,
    },
    a11y: {
      skipTableOfContents:
        ur.a11y.skipTableOfContents ?? "فہرستِ مضامین چھوڑیں",
      breadcrumb: ur.a11y.breadcrumb ?? "بریڈ کرمب",
      ...t.a11y,
    },
  };
}
