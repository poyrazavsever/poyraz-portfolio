/** "2026-07-22" as "22 Tem 2026"; anything else stays as written. */
export function formatArticleDate(date: string, locale: string) {
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T00:00:00Z`) : null;
  if (!parsed || Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "tr-TR", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

/** "16 min read" with the localized unit; values without a number stay as written. */
export function formatReadTime(readTime: string, unit: string) {
  const minutes = /\d+/.exec(readTime)?.[0];
  return minutes ? `${minutes} ${unit}` : readTime;
}
