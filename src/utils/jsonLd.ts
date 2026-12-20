import config from "@/config";
import { getYouTubeVideoId } from "./postMedia";

export function safeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function resolveLogoUrl(): string {
  const { branding, site } = config;
  const candidate = branding?.logo?.imageUrl;
  const validLogo =
    candidate &&
    candidate !== "[LOGO_IMAGE_URL]" &&
    candidate.trim() !== ""
      ? candidate.trim()
      : `/${site.ogImage ?? "default-og.jpg"}`;
  return validLogo.startsWith("http")
    ? validLogo
    : new URL(validLogo.replace(/^\//, ""), site.url).href;
}

export function buildWebSiteJsonLd() {
  const { site } = config;
  const searchUrl = new URL("search/", site.url).href;

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.title,
    description: site.description,
    url: site.url,
    inLanguage: site.lang,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${searchUrl}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildOrganizationJsonLd() {
  const { site, journalist, socials } = config;
  const logoUrl = resolveLogoUrl();

  return {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: site.title,
    description: site.description,
    url: site.url,
    logo: {
      "@type": "ImageObject",
      url: logoUrl,
    },
    sameAs: socials
      .map(item => item.url)
      .filter(url => url.startsWith("http://") || url.startsWith("https://")),
    founder: {
      "@type": "Person",
      name: journalist.name,
      url: new URL("about/", site.url).href,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "editorial",
      email: journalist.email,
      telephone: journalist.whatsapp,
      availableLanguage: ["ur", "en"],
    },
    publishingPrinciples: new URL("terms/", site.url).href,
  };
}

export function buildPersonJsonLd() {
  const { site, journalist, socials } = config;
  const siteBase = site.url;

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: journalist.name,
    jobTitle: journalist.role,
    description: journalist.shortBio,
    url: new URL("about/", siteBase).href,
    image: new URL(journalist.photo.replace(/^\//, ""), siteBase).href,
    email: journalist.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: journalist.location,
    },
    sameAs: socials
      .map(item => item.url)
      .filter(url => url.startsWith("http://") || url.startsWith("https://")),
    worksFor: {
      "@type": "NewsMediaOrganization",
      name: site.title,
      url: siteBase,
    },
  };
}

interface ArticleJsonLdInput {
  title: string;
  description?: string;
  url: string;
  image?: string;
  pubDatetime?: Date;
  modDatetime?: Date | null;
  tags?: string[];
  articleSection?: string;
}

export function buildNewsArticleJsonLd({
  title,
  description,
  url,
  image,
  pubDatetime,
  modDatetime,
  tags,
  articleSection,
}: ArticleJsonLdInput) {
  const { site, journalist } = config;
  const resolvedImage = image ?? new URL(site.ogImage ?? "default-og.jpg", site.url).href;
  const logoUrl = resolveLogoUrl();

  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: title,
    ...(description && { description }),
    image: [resolvedImage],
    inLanguage: site.lang,
    isAccessibleForFree: true,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    ...(pubDatetime && { datePublished: pubDatetime.toISOString() }),
    ...(modDatetime
      ? { dateModified: modDatetime.toISOString() }
      : pubDatetime
        ? { dateModified: pubDatetime.toISOString() }
        : {}),
    ...(articleSection
      ? { articleSection }
      : tags && tags.length > 0
        ? { articleSection: tags[0] }
        : {}),
    ...(tags && tags.length > 0 && { keywords: tags.join(", ") }),
    author: [
      {
        "@type": "Person",
        name: journalist.name,
        url: new URL("author/", site.url).href,
      },
    ],
    publisher: {
      "@type": "NewsMediaOrganization",
      name: site.title,
      url: site.url,
      logo: {
        "@type": "ImageObject",
        url: logoUrl,
      },
    },
  };
}

export const buildArticleJsonLd = buildNewsArticleJsonLd;

export interface BreadcrumbJsonLdItem {
  name: string;
  url?: string;
}

export function buildBreadcrumbListJsonLd(items: BreadcrumbJsonLdItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      ...(item.url ? { item: item.url } : {}),
    })),
  };
}

interface VideoJsonLdInput {
  title: string;
  description?: string;
  url: string;
  thumbnailUrl?: string;
  pubDatetime?: Date;
  modDatetime?: Date | null;
  videoUrl?: string;
  platform?: "youtube" | "facebook" | "tiktok" | "none" | null;
}

export function buildVideoObjectJsonLd({
  title,
  description,
  url,
  thumbnailUrl,
  pubDatetime,
  modDatetime,
  videoUrl,
  platform,
}: VideoJsonLdInput) {
  const { site, journalist } = config;
  const youtubeId =
    platform === "youtube" ? getYouTubeVideoId(videoUrl) : null;

  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: title,
    ...(description && { description }),
    ...(thumbnailUrl && { thumbnailUrl }),
    ...(pubDatetime && { uploadDate: pubDatetime.toISOString() }),
    ...(modDatetime && { dateModified: modDatetime.toISOString() }),
    inLanguage: site.lang,
    url,
    ...(videoUrl && { contentUrl: videoUrl }),
    ...(youtubeId && {
      embedUrl: `https://www.youtube-nocookie.com/embed/${youtubeId}`,
    }),
    author: {
      "@type": "Person",
      name: journalist.name,
      url: new URL("author/", site.url).href,
    },
    publisher: {
      "@type": "NewsMediaOrganization",
      name: site.title,
      url: site.url,
    },
  };
}
