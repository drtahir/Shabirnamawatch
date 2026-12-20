export interface PortalCity {
  slug: string;
  nameUr: string;
  nameEn: string;
  lat: number;
  lon: number;
}

export const PORTAL_CITIES: PortalCity[] = [
  { slug: "lahore", nameUr: "لاہور", nameEn: "Lahore", lat: 31.5204, lon: 74.3587 },
  { slug: "karachi", nameUr: "کراچی", nameEn: "Karachi", lat: 24.8607, lon: 67.0011 },
  {
    slug: "islamabad",
    nameUr: "اسلام آباد",
    nameEn: "Islamabad",
    lat: 33.6844,
    lon: 73.0479,
  },
  {
    slug: "peshawar",
    nameUr: "پشاور",
    nameEn: "Peshawar",
    lat: 34.0151,
    lon: 71.5249,
  },
  { slug: "quetta", nameUr: "کوئٹہ", nameEn: "Quetta", lat: 30.1798, lon: 66.975 },
  { slug: "multan", nameUr: "ملتان", nameEn: "Multan", lat: 30.1575, lon: 71.5249 },
  {
    slug: "faisalabad",
    nameUr: "فیصل آباد",
    nameEn: "Faisalabad",
    lat: 31.4504,
    lon: 73.135,
  },
  { slug: "buner", nameUr: "بونیر", nameEn: "Buner", lat: 34.4943, lon: 72.4998 },
];

export const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

interface CachedPayload<T> {
  timestamp: number;
  data: T;
}

export function readWidgetCache<T>(
  key: string
): { data: T; timestamp: number; isFresh: boolean } | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedPayload<T>;
    if (!parsed || typeof parsed.timestamp !== "number" || !parsed.data) {
      return null;
    }
    const isFresh = Date.now() - parsed.timestamp < CACHE_TTL_MS;
    return { data: parsed.data, timestamp: parsed.timestamp, isFresh };
  } catch {
    return null;
  }
}

export function writeWidgetCache<T>(key: string, data: T): number {
  const timestamp = Date.now();
  try {
    const payload: CachedPayload<T> = { timestamp, data };
    localStorage.setItem(key, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private browsing errors cleanly
  }
  return timestamp;
}

export function getSavedPreference(key: string, fallback: string): string {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

export function savePreference(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Schedules callback only after the document is visible, the widget element
 * nears the viewport, and browser idle time is available so page load is never blocked.
 */
export function scheduleWhenVisible(
  element: HTMLElement,
  callback: () => void
): void {
  let triggered = false;
  let observer: IntersectionObserver | null = null;

  const scheduleIdle = () => {
    if (triggered) return;
    triggered = true;
    observer?.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);

    const run = () => {
      if ("requestIdleCallback" in window) {
        (
          window as unknown as {
            requestIdleCallback: (_cb: () => void, _opts?: { timeout: number }) => void;
          }
        ).requestIdleCallback(callback, { timeout: 600 });
      } else {
        setTimeout(callback, 60);
      }
    };

    if (document.readyState === "complete") {
      run();
    } else {
      window.addEventListener("load", run, { once: true });
    }
  };

  const checkAndTrigger = () => {
    if (triggered || document.visibilityState !== "visible") return;
    if (!("IntersectionObserver" in window)) {
      scheduleIdle();
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(
        entries => {
          if (
            entries.some(entry => entry.isIntersecting) &&
            document.visibilityState === "visible"
          ) {
            scheduleIdle();
          }
        },
        { rootMargin: "160px 0px" }
      );
      observer.observe(element);
    }
  };

  const onVisibility = () => {
    if (document.visibilityState === "visible") {
      checkAndTrigger();
    }
  };

  if (document.visibilityState === "visible") {
    checkAndTrigger();
  } else {
    document.addEventListener("visibilitychange", onVisibility);
  }
}

export function formatUpdatedTimeUr(ts: number): string {
  try {
    return new Intl.DateTimeFormat("ur-PK", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Karachi",
    }).format(new Date(ts));
  } catch {
    return new Date(ts).toLocaleTimeString();
  }
}

export function wmoCodeToUrdu(code: number): {
  label: string;
  icon: "sun" | "partly" | "cloud" | "fog" | "rain" | "storm" | "snow";
} {
  if (code === 0) return { label: "صاف آسمان", icon: "sun" };
  if (code === 1 || code === 2) return { label: "جزوی ابر آلود", icon: "partly" };
  if (code === 3) return { label: "ابر آلود", icon: "cloud" };
  if (code === 45 || code === 48) return { label: "دھند / کہرا", icon: "fog" };
  if ((code >= 51 && code <= 57) || code === 80) {
    return { label: "ہلکی بوندا باندی", icon: "rain" };
  }
  if ((code >= 61 && code <= 67) || code === 81 || code === 82) {
    return { label: "بارش", icon: "rain" };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return { label: "برفباری", icon: "snow" };
  }
  if (code >= 95) {
    return { label: "گرج چمک کے ساتھ بارش", icon: "storm" };
  }
  return { label: "معتدل موسم", icon: "partly" };
}
