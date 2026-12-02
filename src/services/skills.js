import { skillGroups } from "@/data/skills";

/** Skill groups in display order; empty groups are left out. */
export function getSkillGroups() {
  return [...skillGroups]
    .sort((a, b) => a.order - b.order)
    .map((group) => ({
      id: group.id,
      name: group.name,
      skills: group.skills.map(({ id, name, abbreviation, icon }) => ({
        id,
        name,
        abbreviation,
        icon,
      })),
    }))
    .filter((group) => group.skills.length > 0);
}
