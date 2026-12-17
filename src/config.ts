/**
 * Internal resolved configuration used throughout the codebase.
 *
 * Edit `astro-paper.config.ts` instead of this file.
 */
import userConfig from "@/astro-paper.config";
import type { ResolvedAstroPaperConfig } from "./types/config";
import { PUBLIC_GOOGLE_SITE_VERIFICATION } from "astro:env/client";

const DEFAULT_OG_IMAGE = "default-og.jpg";

const config: ResolvedAstroPaperConfig = {
  site: {
    ...userConfig.site,
    ogImage: userConfig.site.ogImage ?? DEFAULT_OG_IMAGE,
    lang: userConfig.site.lang ?? "ur",
    timezone: userConfig.site.timezone ?? "Asia/Karachi",
    dir: userConfig.site.dir ?? "rtl",
    googleVerification:
      userConfig.site.googleVerification || PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  journalist: {
    name: userConfig.journalist.name,
    role: userConfig.journalist.role,
    shortBio: userConfig.journalist.shortBio,
    photo: userConfig.journalist.photo,
    whatsapp: userConfig.journalist.whatsapp,
    email: userConfig.journalist.email,
    location: userConfig.journalist.location ?? "اسلام آباد، پاکستان",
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
  socials: userConfig.socials ?? [],
  shareLinks: userConfig.shareLinks ?? [],
};

export default config;
