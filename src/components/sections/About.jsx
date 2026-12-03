import Reveal from "@/components/animations/Reveal";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getAboutContent } from "@/services/about";

/**
 * About (PRD Section 4.3): a short editorial introduction. One statement set
 * large, two short paragraphs, and a single line of focus areas. Nothing that
 * other sections already show (education, work history, projects,
 * publications, skills) is repeated here.
 */
export default function About() {
  const { label, title, paragraphs, focusAreas } = getAboutContent();

  return (
    <Section id="about" labelledBy="about-title">
      <Container className="flex flex-col gap-10 md:gap-14">
        <Reveal index={0}>
          <SectionHeading id="about-title" index="01" label={label} title={title} size="statement" />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal index={1} className="flex flex-col gap-5 lg:col-span-7 lg:col-start-6">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-lead text-muted first:text-secondary">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal
            as="p"
            index={2}
            className="font-mono text-label uppercase text-tertiary lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:pt-2"
          >
            {focusAreas.join(" / ")}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
