import config from "@/config";
import { getYouTubeVideoId } from "./postMedia";

export function safeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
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
      "@type": "Organization",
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
}

export function buildArticleJsonLd({
  title,
  description,
  url,
  image,
  pubDatetime,
  modDatetime,
  tags,
}: ArticleJsonLdInput) {
  const { site, journalist } = config;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    ...(description && { description }),
    ...(image && { image }),
    inLanguage: site.lang,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    ...(pubDatetime && { datePublished: pubDatetime.toISOString() }),
    ...(modDatetime && { dateModified: modDatetime.toISOString() }),
    ...(tags && tags.length > 0 && { keywords: tags.join(", ") }),
    author: {
      "@type": "Person",
      name: journalist.name,
      url: new URL("about/", site.url).href,
    },
    publisher: {
      "@type": "Organization",
      name: site.title,
      url: site.url,
    },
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
      url: new URL("about/", site.url).href,
    },
    publisher: {
      "@type": "Organization",
      name: site.title,
      url: site.url,
    },
  };
}
