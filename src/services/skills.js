import { skillGroups } from "@/data/skills";

const TICKER_ROWS = 3;

function orderedSkills() {
  return [...skillGroups]
    .sort((a, b) => a.order - b.order)
    .flatMap((group) => group.skills)
    .map(({ id, name, abbreviation, icon, brandColor }) => ({ id, name, abbreviation, icon, brandColor }));
}

/** Every technology once, in group order (for the accessible list). */
export function getSkills() {
  return orderedSkills();
}

/**
 * Technologies split into three ticker rows of near-equal length, keeping
 * group order (related technologies stay together).
 */
export function getSkillTickerRows() {
  const skills = orderedSkills();
  const size = Math.ceil(skills.length / TICKER_ROWS);
  return Array.from({ length: TICKER_ROWS }, (_, index) =>
    skills.slice(index * size, (index + 1) * size),
  ).filter((row) => row.length > 0);
}
