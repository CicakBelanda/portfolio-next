import Reveal from "@/components/animations/Reveal";
import SkillTile from "@/components/skills/SkillTile";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getSkillGroups } from "@/services/skills";

/** Tools & Skills (PRD Section 4.5): categorized grid of technology tiles. */
export default function Skills() {
  const groups = getSkillGroups();

  return (
    <Section id="skills" labelledBy="skills-title" className="border-t border-line">
      <Container className="flex flex-col gap-12">
        <Reveal index={0}>
          <SectionHeading
            id="skills-title"
            index="03"
            label="Skills"
            title="Tools & skills"
            description="Technologies and practices from my AI, data, and iOS work, grouped by discipline."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {groups.map((group, index) => (
            <Reveal key={group.id} index={index % 2} className="flex">
              <Card
                as="section"
                aria-labelledby={`skills-${group.id}-title`}
                className="flex w-full flex-col gap-5"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 id={`skills-${group.id}-title`} className="text-h3">
                    {group.name}
                  </h3>
                  <span aria-hidden="true" className="font-mono text-label text-muted">
                    {String(group.skills.length).padStart(2, "0")}
                  </span>
                </div>
                <ul className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:grid-cols-3">
                  {group.skills.map((skill) => (
                    <SkillTile key={skill.id} skill={skill} />
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
