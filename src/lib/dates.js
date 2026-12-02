const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-03" → "Mar 2026". Fixed English month names keep server and client output identical. */
export function formatMonth(value) {
  if (!value) return null;
  const [year, month] = value.split("-").map(Number);
  return `${MONTHS[month - 1]} ${year}`;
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
