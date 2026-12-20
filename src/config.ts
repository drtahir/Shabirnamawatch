/**
 * Internal resolved configuration used throughout the codebase.
 *
 * Site name, tagline, logo, favicon, colors, social links, contact info,
 * footer text, and AdSense IDs are read from `src/data/site.json` (editable
 * in Sveltia CMS under /admin).
 */
import userConfig from "@/astro-paper.config";
import siteData from "@/data/site.json";
import type { ResolvedAstroPaperConfig } from "./types/config";
import { PUBLIC_GOOGLE_SITE_VERIFICATION } from "astro:env/client";

const DEFAULT_OG_IMAGE = "default-og.jpg";
const c = siteData.colors;

const config: ResolvedAstroPaperConfig = {
  site: {
    ...userConfig.site,
    url: siteData.url || userConfig.site.url,
    title: siteData.name || userConfig.site.title,
    description: siteData.tagline || userConfig.site.description,
    ogImage: siteData.ogImage || userConfig.site.ogImage || DEFAULT_OG_IMAGE,
    favicon: siteData.favicon || "/favicon.svg",
    footerText: siteData.footerText || "تمام حقوق محفوظ ہیں۔",
    youtubeChannelUrl: siteData.youtubeChannelUrl?.trim() || "",
    whatsappChannelUrl: siteData.whatsappChannelUrl?.trim() || "",
    lang: userConfig.site.lang ?? "ur",
    timezone: userConfig.site.timezone ?? "Asia/Karachi",
    dir: userConfig.site.dir ?? "rtl",
    googleVerification:
      userConfig.site.googleVerification || PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  branding: {
    logo: {
      imageUrl: siteData.logo || "",
      alt: siteData.logoAlt || `${siteData.name} لوگو`,
      showTextWithLogo: siteData.showTextWithLogo ?? true,
    },
    favicon: siteData.favicon || "/favicon.svg",
    colors: {
      light: {
        primary: c?.primary || c?.accent || "#0b5c8e",
        background: c?.background || "#fdfdfd",
        foreground: c?.foreground || "#1f242d",
        accent: c?.accent || "#0b5c8e",
        accentForeground: "#ffffff",
        muted: c?.muted || "#eef1f5",
        mutedForeground: c?.mutedForeground || "#525c6b",
        border: c?.border || "#dde2ea",
      },
      dark: {
        primary: c?.primary || c?.accentDark || "#f97316",
        background: c?.backgroundDark || "#161c28",
        foreground: c?.foregroundDark || "#edf1f7",
        accent: c?.accentDark || "#f97316",
        accentForeground: "#ffffff",
        muted: c?.mutedDark || "#242d40",
        mutedForeground: c?.mutedForegroundDark || "#b4bfd1",
        border: c?.borderDark || "#334059",
      },
      ticker: {
        background: c?.tickerBg || "#991b1b",
        text: c?.tickerText || "#ffffff",
      },
    },
  },
  ads: {
    publisherId: siteData.ads?.publisherId?.trim() || "",
    headerSlotId: siteData.ads?.headerSlotId?.trim() || "",
    sidebarSlotId: siteData.ads?.sidebarSlotId?.trim() || "",
    inArticleSlotId: siteData.ads?.inArticleSlotId?.trim() || "",
  },
  engagement: {
    giscusRepo: siteData.engagement?.giscusRepo?.trim() || "",
    giscusRepoId: siteData.engagement?.giscusRepoId?.trim() || "",
    giscusCategory: siteData.engagement?.giscusCategory?.trim() || "",
    giscusCategoryId: siteData.engagement?.giscusCategoryId?.trim() || "",
    disqusShortname: siteData.engagement?.disqusShortname?.trim() || "",
    oneSignalAppId: siteData.engagement?.oneSignalAppId?.trim() || "",
  },
  widgets: {
    weather: {
      provider: userConfig.widgets?.weather?.provider ?? "open-meteo",
      customEndpoint: userConfig.widgets?.weather?.customEndpoint ?? "",
      defaultCity: userConfig.widgets?.weather?.defaultCity ?? "buner",
    },
    prayer: {
      method: userConfig.widgets?.prayer?.method ?? 1,
      school: userConfig.widgets?.prayer?.school ?? 1,
      defaultCity: userConfig.widgets?.prayer?.defaultCity ?? "buner",
    },
  },
  journalist: {
    name: userConfig.journalist.name,
    role: userConfig.journalist.role,
    shortBio: userConfig.journalist.shortBio,
    photo: userConfig.journalist.photo,
    whatsapp: siteData.whatsapp || userConfig.journalist.whatsapp,
    email: siteData.contactEmail || userConfig.journalist.email,
    location: siteData.location || userConfig.journalist.location || "بونیر، پاکستان",
  },
  biography: userConfig.biography ?? {
    fullProfile: [],
    timeline: [],
    achievements: [],
    awards: [],
    mediaAppearances: [],
  },
  videos: userConfig.videos ?? [],
  courses: userConfig.courses ?? [],
  courseRegistration: {
    formEndpointUrl:
      userConfig.courseRegistration?.formEndpointUrl ?? "[FORM_ENDPOINT_URL]",
    whatsappChannelUrl:
      userConfig.courseRegistration?.whatsappChannelUrl ??
      "[WHATSAPP_CHANNEL_URL]",
  },
  posts: {
    perPage: userConfig.posts?.perPage ?? 6,
    perIndex: userConfig.posts?.perIndex ?? 6,
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: userConfig.features?.lightAndDarkMode ?? true,
    dynamicOgImage: userConfig.features?.dynamicOgImage ?? false,
    showArchives: userConfig.features?.showArchives ?? true,
    showBackButton: userConfig.features?.showBackButton ?? true,
    editPost: userConfig.features?.editPost ?? { enabled: false },
    search: userConfig.features?.search ?? "pagefind",
    toc: userConfig.features?.toc ?? true,
  },
  socials:
    Array.isArray(siteData.socials) && siteData.socials.length > 0
      ? siteData.socials
      : (userConfig.socials ?? []),
  shareLinks: userConfig.shareLinks ?? [],
};

export default config;
