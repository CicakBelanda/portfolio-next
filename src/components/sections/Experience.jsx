import Reveal from "@/components/animations/Reveal";
import ExperienceCard from "@/components/experience/ExperienceCard";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { getExperienceGroups } from "@/services/experience";

/**
 * Experience (PRD Section 4.6), in two subsections with different layouts:
 * - Work experience: the expandable timeline (most recent first). On md+
 *   the period sits in a column beside each card; a dot marks each entry and
 *   turns Tertiary for the current role, on hover, and while a card is open.
 * - Organizations: a compact ledger of student-community roles (period,
 *   role and organization, the one responsibility), read at a glance.
 */
export default function Experience() {
  const { work, organizations } = getExperienceGroups();

  return (
    <Section id="experience" labelledBy="experience-title">
      <Container className="flex flex-col gap-14 md:gap-20">
        <Reveal index={0}>
          <SectionHeading
            id="experience-title"
            index="04"
            label="Experience"
            title="Where I’ve worked and led"
            description="Professional roles in iOS development and teaching, and leadership in student technology communities."
          />
        </Reveal>

        {work.length > 0 && (
          <section aria-labelledby="experience-work-title" className="flex flex-col gap-8">
            <SubsectionHeader id="experience-work-title" index="04.1" title="Work experience" count={work.length} unit="role" />
            <ol className="relative flex flex-col gap-6">
              <span
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-[7px] w-px bg-line md:left-[calc(10rem+2rem+7px)]"
              />
              {work.map((entry, index) => (
                <Reveal
                  as="li"
                  key={entry.id}
                  index={index % 3}
                  className="group/exp relative pl-9 md:grid md:grid-cols-[10rem_1fr] md:gap-8 md:pl-0"
                >
                  <p className="hidden pt-7 text-right font-mono text-label uppercase text-muted md:block">
                    {entry.period}
                  </p>
                  <div className="relative md:pl-9">
                    <span
                      aria-hidden="true"
                      data-current={entry.isCurrent}
                      className="timeline-dot absolute top-7 left-[-2.25rem] grid size-[15px] place-items-center rounded-full border border-line-strong bg-primary transition-[border-color] duration-(--duration-base) ease-out-quart group-hover/exp:border-tertiary group-has-[[aria-expanded=true]]/exp:border-tertiary data-[current=true]:border-tertiary md:left-0"
                    >
                      <span
                        className={cn(
                          "size-[7px] rounded-full transition-[background-color] duration-(--duration-base) ease-out-quart group-hover/exp:bg-tertiary group-has-[[aria-expanded=true]]/exp:bg-tertiary",
                          entry.isCurrent ? "bg-tertiary" : "bg-line-strong",
                        )}
                      />
                    </span>
                    <ExperienceCard entry={entry} defaultOpen={index === 0} />
                  </div>
                </Reveal>
              ))}
            </ol>
          </section>
        )}

        {organizations.length > 0 && (
          <section aria-labelledby="experience-org-title" className="flex flex-col gap-8">
            <SubsectionHeader
              id="experience-org-title"
              index="04.2"
              title="Organizations"
              count={organizations.length}
              unit="role"
            />
            <ol className="border-t border-line-strong">
              {organizations.map((entry, index) => (
                <Reveal
                  as="li"
                  key={entry.id}
                  index={index}
                  className="grid gap-3 border-b border-line py-6 md:grid-cols-[10rem_minmax(0,1fr)_minmax(0,1.25fr)] md:gap-8"
                >
                  <p className="font-mono text-label uppercase text-muted md:pt-1 md:text-right">{entry.period}</p>
                  <div className="flex min-w-0 flex-col gap-1">
                    <h4 className="text-h3">{entry.role}</h4>
                    <p className="text-muted">{entry.organization}</p>
                  </div>
                  <ul className="flex flex-col gap-2">
                    {entry.responsibilities.map((item) => (
                      <li key={item} className="text-sm text-muted">
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </ol>
          </section>
        )}
      </Container>
    </Section>
  );
}

/** Subsection title with its index and a count, on a hairline. */
function SubsectionHeader({ id, index, title, count, unit }) {
  return (
    <div className="flex items-baseline gap-4">
      <span aria-hidden="true" className="font-mono text-label text-tertiary">
        {index}
      </span>
      <h3 id={id} className="text-h3">
        {title}
      </h3>
      <span aria-hidden="true" className="h-px flex-1 self-center bg-line" />
      <span className="font-mono text-label uppercase text-muted">
        {String(count).padStart(2, "0")} {count === 1 ? unit : `${unit}s`}
      </span>
    </div>
  );
}
