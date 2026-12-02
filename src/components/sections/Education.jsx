import Reveal from "@/components/animations/Reveal";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getEducation } from "@/services/credentials";

/** Education (PRD Section 4.7): degree, period, academic facts, and achievements. */
export default function Education() {
  const entries = getEducation();

  return (
    <Section id="education" labelledBy="education-title" className="border-t border-line">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal index={0} className="lg:col-span-5">
          <SectionHeading
            id="education-title"
            index="05"
            label="Education"
            title="Academic background"
            description="Computer Science studies with a focus on machine learning research."
          />
        </Reveal>

        <div className="flex flex-col gap-6 lg:col-span-7">
          {entries.map((entry, index) => (
            <Reveal key={entry.id} index={index + 1}>
              <Card
                as="article"
                aria-labelledby={`education-${entry.id}-title`}
                className="flex flex-col gap-6 sm:p-8"
              >
                <header className="flex flex-col gap-2">
                  <p className="font-mono text-label uppercase text-tertiary">{entry.period}</p>
                  <h3 id={`education-${entry.id}-title`} className="text-h3">
                    {entry.degree}
                  </h3>
                  <p className="text-muted">
                    {entry.institution}
                    {entry.location && <span> · {entry.location}</span>}
                  </p>
                </header>

                {entry.facts.length > 0 && (
                  <dl className="flex flex-wrap gap-3">
                    {entry.facts.map((fact) => (
                      <div
                        key={fact.label}
                        className="flex items-baseline gap-3 rounded-control border border-line bg-primary px-4 py-3"
                      >
                        <dt className="font-mono text-label uppercase text-muted">{fact.label}</dt>
                        <dd className="font-mono text-lead text-secondary">{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {entry.achievements.length > 0 && (
                  <section aria-labelledby={`education-${entry.id}-achievements`} className="flex flex-col gap-3">
                    <h4
                      id={`education-${entry.id}-achievements`}
                      className="font-mono text-label uppercase text-muted"
                    >
                      Achievements
                    </h4>
                    <ul className="flex flex-col gap-3">
                      {entry.achievements.map((achievement) => (
                        <li key={achievement} className="flex gap-3 text-sm text-secondary">
                          <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-tertiary" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {entry.research && (
                  <section aria-labelledby={`education-${entry.id}-research`} className="flex flex-col gap-3">
                    <h4
                      id={`education-${entry.id}-research`}
                      className="font-mono text-label uppercase text-muted"
                    >
                      Research
                    </h4>
                    <p className="max-w-reading text-sm text-muted">{entry.research}</p>
                  </section>
                )}
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
