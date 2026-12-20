import type { CollectionEntry } from "astro:content";

type PostData = CollectionEntry<"posts">["data"];

export const PLATFORM_LABELS: Record<
  NonNullable<PostData["platform"]>,
  string
> = {
  youtube: "یوٹیوب",
  facebook: "فیس بک",
  tiktok: "ٹک ٹاک",
  none: "",
};

export const WATCH_ON_PLATFORM_LABELS: Record<
  NonNullable<PostData["platform"]>,
  string
> = {
  youtube: "یوٹیوب پر دیکھیں",
  facebook: "فیس بک پر دیکھیں",
  tiktok: "ٹک ٹاک پر دیکھیں",
  none: "ویڈیو دیکھیں",
};

export function getPlatformLabel(platform?: PostData["platform"]): string {
  if (!platform || platform === "none") return "";
  return PLATFORM_LABELS[platform] ?? "";
}

export function getWatchOnPlatformLabel(
  platform?: PostData["platform"]
): string {
  if (!platform || platform === "none") return WATCH_ON_PLATFORM_LABELS.none;
  return WATCH_ON_PLATFORM_LABELS[platform] ?? WATCH_ON_PLATFORM_LABELS.none;
}

export function getTypeLabel(type?: PostData["type"]): string {
  return type === "video" ? "ویڈیو" : "مضمون";
}

export function getThumbnailSrc(
  thumbnail?: PostData["coverImage"]
): string | undefined {
  if (!thumbnail) return undefined;
  return typeof thumbnail === "string" ? thumbnail : thumbnail.src;
}

export function getYouTubeVideoId(videoUrl?: string): string | null {
  if (!videoUrl) return null;
  try {
    const parsed = new URL(videoUrl);
    const host = parsed.hostname.replace(/^www\.|^m\./, "").toLowerCase();
    let candidate: string | null = null;

    if (host === "youtu.be") {
      candidate = parsed.pathname.split("/").filter(Boolean)[0] ?? null;
    } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      if (parsed.searchParams.has("v")) {
        candidate = parsed.searchParams.get("v");
      } else {
        const segments = parsed.pathname.split("/").filter(Boolean);
        if (
          segments.length >= 2 &&
          ["embed", "shorts", "live", "v"].includes(segments[0])
        ) {
          candidate = segments[1];
        }
      }
    }

    if (candidate && /^[a-zA-Z0-9_-]{3,}$/.test(candidate)) {
      return candidate;
    }
    return null;
  } catch {
    return null;
  }
}

export function getYouTubeThumbnailUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

export function getVideoThumbnailSrc(
  thumbnail?: PostData["coverImage"],
  platform?: PostData["platform"],
  videoUrl?: string
): string | undefined {
  const explicit = getThumbnailSrc(thumbnail);
  if (explicit) return explicit;

  if (platform === "youtube") {
    const videoId = getYouTubeVideoId(videoUrl);
    if (videoId) return getYouTubeThumbnailUrl(videoId);
  }

  return undefined;
}
