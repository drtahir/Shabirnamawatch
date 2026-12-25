/**
 * Browser-safe Urdu Gregorian & Hijri date formatting.
 *
 * Avoids Chromium/Android ICU bugs where `ur-PK-u-ca-islamic-umalqura` can
 * render wrong month names (e.g. "جولائی"), era ("قبل مسیح"), or truncated
 * Hijri years. Numeric parts are extracted via `en-US` and mapped to explicit
 * Urdu names, with a pure arithmetic fallback if `islamic-umalqura` is
 * unavailable or returns an out-of-range year.
 */

const URDU_WEEKDAYS: Record<string, string> = {
  Sun: "اتوار",
  Mon: "پیر",
  Tue: "منگل",
  Wed: "بدھ",
  Thu: "جمعرات",
  Fri: "جمعہ",
  Sat: "ہفتہ",
};

const URDU_GREGORIAN_MONTHS = [
  "جنوری",
  "فروری",
  "مارچ",
  "اپریل",
  "مئی",
  "جون",
  "جولائی",
  "اگست",
  "ستمبر",
  "اکتوبر",
  "نومبر",
  "دسمبر",
];

const URDU_HIJRI_MONTHS = [
  "محرم الحرام",
  "صفر المظفر",
  "ربیع الاول",
  "ربیع الثانی",
  "جمادی الاول",
  "جمادی الثانی",
  "رجب المرجب",
  "شعبان المعظم",
  "رمضان المبارک",
  "شوال المکرم",
  "ذوالقعدہ",
  "ذوالحجہ",
];

function getGregorianNumericParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    day: "numeric",
    month: "numeric",
    year: "numeric",
    timeZone,
  }).formatToParts(date);

  const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
  return {
    weekday: URDU_WEEKDAYS[map.weekday] ?? "",
    day: Number(map.day),
    month: Number(map.month),
    year: Number(map.year),
  };
}

/**
 * Pure arithmetic Gregorian → Hijri (tabular Islamic calendar fallback).
 */
function gregorianToHijriFallback(
  gYear: number,
  gMonth: number,
  gDay: number
): { day: number; month: number; year: number } {
  const a = Math.floor((14 - gMonth) / 12);
  const y = gYear + 4800 - a;
  const m = gMonth + 12 * a - 3;
  const jd =
    gDay +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045;

  let l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  const j =
    Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) +
    Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l =
    l -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;
  const month = Math.floor((24 * l) / 709);
  const day = l - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;
  return { day, month, year };
}

export function formatUrduGregorianDate(
  date: Date,
  timeZone = "Asia/Karachi"
): string {
  const { weekday, day, month, year } = getGregorianNumericParts(
    date,
    timeZone
  );
  const monthName = URDU_GREGORIAN_MONTHS[month - 1] ?? "";
  return [weekday, `${day} ${monthName} ${year}`].filter(Boolean).join("، ");
}

export function formatUrduHijriDate(
  date: Date,
  timeZone = "Asia/Karachi"
): string {
  let day = 0;
  let month = 0;
  let year = 0;

  try {
    const parts = new Intl.DateTimeFormat("en-US-u-ca-islamic-umalqura", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
      timeZone,
    }).formatToParts(date);

    const dayVal = parts.find(p => p.type === "day")?.value ?? "";
    const monthVal = parts.find(p => p.type === "month")?.value ?? "";
    const yearVal = (parts.find(p => p.type === "year")?.value ?? "").replace(
      /[^\d]/g,
      ""
    );

    day = Number(dayVal);
    month = Number(monthVal);
    year = Number(yearVal);
  } catch {
    year = 0;
  }

  // Guard against buggy/partial browser ICU implementations
  if (
    !Number.isInteger(year) ||
    year < 1400 ||
    year > 1550 ||
    !Number.isInteger(month) ||
    month < 1 ||
    month > 12 ||
    !Number.isInteger(day) ||
    day < 1 ||
    day > 30
  ) {
    const g = getGregorianNumericParts(date, timeZone);
    const fallback = gregorianToHijriFallback(g.year, g.month, g.day);
    day = fallback.day;
    month = fallback.month;
    year = fallback.year;
  }

  const monthName = URDU_HIJRI_MONTHS[month - 1] ?? "";
  return `${day} ${monthName} ${year} ہجری`;
}
