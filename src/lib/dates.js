// Fixed locale and UTC so the server and the browser always print the same
// text (no hydration mismatch), while still using Intl.DateTimeFormat.
const MONTH_YEAR = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });

/** "2026-03" → "Mar 2026". */
export function formatMonth(value) {
  if (!value) return null;
  const [year, month] = value.split("-").map(Number);
  return MONTH_YEAR.format(new Date(Date.UTC(year, month - 1, 1)));
}

/**
 * A period such as "Mar 2026 – Present" or "Sep 2023 – Mar 2027 (Expected)".
 * `end: null` means the role is ongoing.
 */
export function formatPeriod(start, end, { isExpected = false } = {}) {
  const from = formatMonth(start);
  const to = end ? formatMonth(end) : "Present";
  return `${from} – ${to}${isExpected ? " (Expected)" : ""}`;
}
