/**
 * One date format for the whole store: day first (24/12/2026), Latin digits,
 * Cairo time. Every date the UI prints goes through here so the order cannot
 * drift between pages.
 */
const CAIRO = "Africa/Cairo";

const partsFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: CAIRO,
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

const longFormatter = new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
  timeZone: CAIRO,
  day: "numeric",
  month: "long",
  year: "numeric",
});

/** 2026-12-24T21:10:00Z -> "24/12/2026" */
export function formatDate(value: Date | string): string {
  const date = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return "";
  const parts = partsFormatter.formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? "";
  return `${get("day")}/${get("month")}/${get("year")}`;
}

/** 2026-12-24 -> "24 ديسمبر 2026" (long form for headings) */
export function formatLongDate(value: Date | string): string {
  const date = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return "";
  return longFormatter.format(date);
}
