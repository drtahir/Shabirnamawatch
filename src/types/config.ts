interface SiteConfig {
  /** Deployed URL of the site, e.g. "https://example.com" */
  url: string;
  /** Blog title shown in header and meta tags */
  title: string;
  /** Short description used in SEO meta and RSS feed */
  description: string;
  /** Default post author name */
  author: string;
  /** Author profile URL (used in structured data) */
  profile?: string;
  /** Fallback OG image filename in /public, e.g. "og.jpg" */
  ogImage?: string;
  /** HTML lang attribute, defaults to "ur" */
  lang?: string;
  /** IANA timezone for post dates, e.g. "Asia/Karachi" */
  timezone?: string;
  /** Text direction */
  dir?: "ltr" | "rtl" | "auto";
  /** Google Search Console verification meta tag value */
  googleVerification?: string;
}

export interface JournalistConfig {
  /** Journalist full name */
  name: string;
  /** Professional title / beat */
  role: string;
  /** Short bio displayed on the Home page */
  shortBio: string;
  /** Path to portrait photo inside /public */
  photo: string;
  /** WhatsApp number in international format, e.g. "+923001234567" */
  whatsapp: string;
  /** Primary contact email */
  email: string;
  /** City / Bureau location */
  location?: string;
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  summary: string;
}

export interface AwardEntry {
  year: string;
  title: string;
  issuer: string;
  note?: string;
}

export interface MediaAppearanceEntry {
  outlet: string;
  program: string;
  topic: string;
  date: string;
  url?: string;
}

export interface BiographyConfig {
  fullProfile: string[];
  timeline: TimelineEntry[];
  achievements: string[];
  awards: AwardEntry[];
  mediaAppearances: MediaAppearanceEntry[];
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  pubDate: string;
  duration: string;
  category: string;
  thumbnail: string;
  url: string;
  featured?: boolean;
}

export interface CourseItem {
  id: string;
  title: string;
  level: string;
  duration: string;
  format: string;
  description: string;
  modules: string[];
}

export interface CourseRegistrationConfig {
  /** Single endpoint URL for course sign-up submissions (Web3Forms, Formspree, Google Apps Script, or Firebase) */
  formEndpointUrl: string;
  /** WhatsApp Channel invite URL shown after successful registration */
  whatsappChannelUrl: string;
}

interface PostsConfig {
  /** Posts per page on paginated listing pages */
  perPage?: number;
  /** Posts shown on the index/home page */
  perIndex?: number;
  /**
   * @deprecated No longer has any effect.
   */
  scheduledPostMargin?: number;
}

interface FeaturesConfig {
  /** Enable light/dark mode toggle. Defaults to true. */
  lightAndDarkMode?: boolean;
  /** Generate dynamic OG images per post and provide `/og.png`. */
  dynamicOgImage?: boolean;
  /** Show the /archives page. Defaults to true. */
  showArchives?: boolean;
  /** Show back button on post detail pages. Defaults to true. */
  showBackButton?: boolean;
  /** "Edit page" link shown on post detail pages. */
  editPost?:
    | {
        enabled: true;
        url: string;
      }
    | { enabled: false };
  /** Search provider. */
  search?: "pagefind" | false;
  /** Table of contents on posts. */
  toc?: boolean;
}

interface SocialLink {
  /** Must match an SVG filename in src/assets/icons/socials/. */
  name: string;
  url: string;
  linkTitle?: string;
}

interface ShareLink {
  /** Must match an SVG filename in src/assets/icons/socials/. */
  name: string;
  url: string;
  linkTitle?: string;
}

interface AstroPaperConfig {
  site: SiteConfig;
  journalist: JournalistConfig;
  biography?: BiographyConfig;
  videos?: VideoItem[];
  courses?: CourseItem[];
  courseRegistration?: CourseRegistrationConfig;
  posts?: PostsConfig;
  features?: FeaturesConfig;
  socials?: SocialLink[];
  shareLinks?: ShareLink[];
}

type ResolvedSiteConfig = Required<
  Pick<
    SiteConfig,
    | "url"
    | "title"
    | "description"
    | "author"
    | "lang"
    | "timezone"
    | "dir"
    | "ogImage"
  >
> &
  Pick<SiteConfig, "profile" | "googleVerification">;

export interface ResolvedAstroPaperConfig {
  site: ResolvedSiteConfig;
  journalist: Required<JournalistConfig>;
  biography: BiographyConfig;
  videos: VideoItem[];
  courses: CourseItem[];
  courseRegistration: CourseRegistrationConfig;
  posts: Required<PostsConfig>;
  features: Required<FeaturesConfig>;
  socials: SocialLink[];
  shareLinks: ShareLink[];
}

/**
 * Type helper for astro-paper.config.ts.
 */
export function defineAstroPaperConfig(
  config: AstroPaperConfig
): AstroPaperConfig {
  return config;
}
