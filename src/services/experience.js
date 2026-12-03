import { experienceEntries, experienceTypes } from "@/data/experience";
import { formatPeriod } from "@/lib/dates";

/**
 * Experience split into work (employment, including the paid university
 * teaching-assistant role the resume lists under Work Experiences) and
 * organizations (student communities), each most recent first.
 */
export function getExperienceGroups() {
  const entries = getExperienceTimeline();
  return {
    work: entries.filter((entry) => entry.type === "work"),
    organizations: entries.filter((entry) => entry.type === "leadership"),
  };
}

/**
 * Experience entries, most recent first (by start date, then end date, with
 * ongoing roles first). Dates are formatted for display.
 */
export function getExperienceTimeline() {
  return [...experienceEntries]
    .sort(
      (a, b) =>
        b.start.localeCompare(a.start) ||
        (b.end ?? "9999-12").localeCompare(a.end ?? "9999-12"),
    )
    .map((entry) => ({
      id: entry.id,
      role: entry.role,
      organization: entry.organization,
      location: entry.location,
      type: entry.type,
      typeLabel: experienceTypes[entry.type] ?? null,
      period: formatPeriod(entry.start, entry.end),
      isCurrent: entry.end === null,
      summary: entry.summary,
      responsibilities: entry.responsibilities,
      technologies: entry.technologies,
    }));
}
