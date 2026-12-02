import Reveal from "@/components/animations/Reveal";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getAboutContent } from "@/services/about";

/**
 * About (PRD Section 4.3): introduction, background, technical interests,
 * and career goals. Narrative on the left; profile facts and interests on
 * the right; stacked on small screens.
 */
export default function About() {
  const {
    label,
    title,
    introduction,
    background,
    careerGoals,
    technicalInterests,
    profileFacts,
  } = getAboutContent();

  return (
    <Section id="about" labelledBy="about-title" className="border-t border-line">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <Reveal index={0}>
            <SectionHeading id="about-title" index="01" label={label} title={title} />
          </Reveal>

          <Reveal as="p" index={1} className="max-w-reading text-lead text-secondary">
            {introduction}
          </Reveal>

          <Reveal index={2} className="flex max-w-reading flex-col gap-4">
            <h3 className="font-mono text-label uppercase text-muted">Background</h3>
            {background.map((paragraph) => (
              <p key={paragraph} className="text-muted">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal index={3} className="flex max-w-reading flex-col gap-4">
            <h3 className="font-mono text-label uppercase text-muted">Career goals</h3>
            <p className="text-muted">{careerGoals}</p>
          </Reveal>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-5 lg:pt-2">
          <Reveal index={1}>
            <Card as="section" aria-labelledby="about-facts-title" className="flex flex-col gap-5">
              <h3 id="about-facts-title" className="font-mono text-label uppercase text-muted">
                Profile
              </h3>
              <dl className="flex flex-col divide-y divide-line">
                {profileFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[7rem_1fr] sm:gap-4"
                  >
                    <dt className="font-mono text-label uppercase text-tertiary">{fact.label}</dt>
                    <dd className="text-sm text-secondary">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          </Reveal>

          <Reveal index={2}>
            <Card as="section" aria-labelledby="about-interests-title" className="flex flex-col gap-5">
              <h3 id="about-interests-title" className="font-mono text-label uppercase text-muted">
                Technical interests
              </h3>
              <ul className="flex flex-wrap gap-2">
                {technicalInterests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-control border border-line px-3 py-1.5 font-mono text-label uppercase text-secondary"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
