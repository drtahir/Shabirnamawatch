import type { CollectionEntry } from "astro:content";
import type { PortalHeadline } from "@/data/portalHome";
import { getPostUrl } from "./getPostPaths";
import { getPlatformLabel, getTypeLabel, getVideoThumbnailSrc } from "./postMedia";
import { toTransitionName } from "./toTransitionName";

export interface ArticleCardItem {
  id: string;
  title: string;
  href: string;
  summary?: string;
  image?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  /** Unboxed kicker text shown before the timestamp (e.g., section or category name) */
  kicker?: string;
  /** Optional link target for the kicker text */
  kickerHref?: string;
  /** Optional secondary unboxed metadata text (e.g., platform name or sub-category) */
  subMeta?: string;
  /** Optional sub-category slug used for client-side filtering on section pages */
  subCategorySlug?: string;
  /** Formatted Urdu timestamp or date string */
  timestamp?: string;
  /** Date object for semantic <time datetime="..."> */
  dateObj?: Date;
  /** Optional video platform icon key */
  platform?: "youtube" | "facebook" | "tiktok" | "none" | null;
  /** Optional external watch URL for video posts */
  externalVideoUrl?: string;
  /** Optional post type */
  type?: "article" | "video";
  /** Optional view transition name */
  transitionName?: string;
}

export function formatUrduShortDateTime(
  date: Date,
  timeZone = "Asia/Karachi"
): string {
  return new Intl.DateTimeFormat("ur-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }).format(date);
}

export function formatUrduDate(
  date: Date,
  timeZone = "Asia/Karachi"
): string {
  return new Intl.DateTimeFormat("ur-PK", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  }).format(date);
}

export function postEntryToCardItem(
  post: CollectionEntry<"posts">,
  locale: string,
  options?: {
    timeZone?: string;
    includeTime?: boolean;
    subCategorySlug?: string;
    subMeta?: string;
  }
): ArticleCardItem {
  const { data, id, filePath } = post;
  const href = getPostUrl(id, filePath, locale);
  const thumbSrc = getVideoThumbnailSrc(
    data.coverImage,
    data.platform,
    data.videoUrl
  );
  const stampDate = data.updatedDate ?? data.publishDate;
  const timeZone = options?.timeZone ?? "Asia/Karachi";
  const timestamp = options?.includeTime
    ? formatUrduShortDateTime(stampDate, timeZone)
    : formatUrduDate(stampDate, timeZone);

  const platformLabel = getPlatformLabel(data.platform);
  const kicker = data.tags[0] ?? getTypeLabel(data.type);

  return {
    id,
    title: data.title,
    href,
    summary: data.description,
    image: thumbSrc
      ? {
          src: thumbSrc,
          alt: data.coverImageAlt ?? data.title,
          width: 640,
          height: 360,
        }
      : undefined,
    kicker,
    subMeta: options?.subMeta ?? (platformLabel || undefined),
    subCategorySlug: options?.subCategorySlug,
    timestamp,
    dateObj: stampDate,
    platform: data.platform,
    externalVideoUrl: data.type === "video" ? data.videoUrl : undefined,
    type: data.type,
    transitionName: toTransitionName(id),
  };
}

export function portalHeadlineToCardItem(
  item: PortalHeadline,
  options?: {
    includeSectionLink?: boolean;
    subCategorySlug?: string;
    subMeta?: string;
    dateObj?: Date;
  }
): ArticleCardItem {
  return {
    id: item.id,
    title: item.title,
    href: item.href,
    summary: item.summary,
    image: item.image
      ? {
          src: item.image.src,
          alt: item.image.alt,
          width: item.image.width,
          height: item.image.height,
        }
      : undefined,
    kicker: item.sectionName,
    kickerHref:
      options?.includeSectionLink !== false
        ? `/sections/${item.sectionSlug}/`
        : undefined,
    subMeta: options?.subMeta,
    subCategorySlug: options?.subCategorySlug,
    timestamp: item.timestamp,
    dateObj: options?.dateObj,
  };
}
