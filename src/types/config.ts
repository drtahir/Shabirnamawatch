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

export interface BrandThemeColors {
  primary?: string;
  background: string;
  foreground: string;
  accent: string;
  accentForeground: string;
  muted: string;
  mutedForeground: string;
  border: string;
}

export interface BrandingLogoConfig {
  /** Path or URL to a custom logo image, or "[LOGO_IMAGE_URL]" placeholder to show the geometric SVG emblem */
  imageUrl?: string;
  /** Accessible alt text for the logo */
  alt: string;
  /** Whether to show site title text beside the logo mark */
  showTextWithLogo?: boolean;
}

export interface BrandingConfig {
  logo: BrandingLogoConfig;
  favicon?: string;
  colors: {
    light: BrandThemeColors;
    dark: BrandThemeColors;
    ticker: {
      background: string;
      text: string;
    };
  };
}

export interface AdsConfig {
  /** Safe Google AdSense Publisher ID (e.g., ca-pub-XXXXXXXXXXXXXXXX) */
  publisherId: string;
  /** Safe AdSense slot ID for header banner */
  headerSlotId: string;
  /** Safe AdSense slot ID for sidebar rectangle */
  sidebarSlotId: string;
  /** Safe AdSense slot ID for in-article placement */
  inArticleSlotId: string;
}

export interface EngagementConfig {
  /** Optional GitHub repository for Giscus comments (owner/repo) */
  giscusRepo: string;
  giscusRepoId: string;
  giscusCategory: string;
  giscusCategoryId: string;
  /** Optional Disqus shortname (used only if Giscus is not configured) */
  disqusShortname: string;
  /** Optional OneSignal App ID (UUID) for web push notifications */
  oneSignalAppId: string;
}

export type WeatherProviderType = "open-meteo" | "wttr" | "custom";

export interface WeatherWidgetConfig {
  /** Weather provider identifier: "open-meteo" (default, free), "wttr", or "custom" */
  provider: WeatherProviderType;
  /** Optional custom JSON endpoint template if provider is "custom" (supports {lat}, {lon}, {city}) */
  customEndpoint?: string;
  /** Default city slug on first visit */
  defaultCity?: string;
}

export interface PrayerWidgetConfig {
  /** Aladhan calculation method (1 = University of Islamic Sciences, Karachi) */
  method?: number;
  /** Aladhan juristic school (1 = Hanafi, 0 = Shafi) */
  school?: number;
  /** Default city slug on first visit */
  defaultCity?: string;
}

export interface WidgetsConfig {
  weather: WeatherWidgetConfig;
  prayer: PrayerWidgetConfig;
}

interface AstroPaperConfig {
  site: SiteConfig;
  branding?: BrandingConfig;
  widgets?: WidgetsConfig;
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
  Pick<SiteConfig, "profile" | "googleVerification"> & {
    favicon: string;
    footerText: string;
    youtubeChannelUrl?: string;
    whatsappChannelUrl?: string;
  };

export interface ResolvedAstroPaperConfig {
  site: ResolvedSiteConfig;
  branding: BrandingConfig;
  ads: AdsConfig;
  engagement: EngagementConfig;
  widgets: {
    weather: Required<WeatherWidgetConfig>;
    prayer: Required<PrayerWidgetConfig>;
  };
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
