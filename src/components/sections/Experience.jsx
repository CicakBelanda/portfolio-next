import Reveal from "@/components/animations/Reveal";
import ExperienceCard from "@/components/experience/ExperienceCard";
import SectionLinks from "@/components/layout/SectionLinks";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { getExperienceTimeline } from "@/services/experience";
import { getSectionLinks } from "@/services/site";

/**
 * Experience (PRD Section 4.6): a vertical timeline of expandable cards,
 * most recent first. On md+ the period sits in a column beside each card.
 * Timeline interaction: a dot marks each entry; it turns Tertiary for the
 * current role, on hover, and while the card is open.
 */
export default function Experience() {
  const entries = getExperienceTimeline();
  const sectionLinks = getSectionLinks("experience");

  return (
    <Section id="experience" labelledBy="experience-title" className="border-t border-line">
      <Container className="flex flex-col gap-12">
        <Reveal index={0} className="flex flex-col gap-8">
          <SectionHeading
            id="experience-title"
            index="04"
            label="Experience"
            title="Where I've worked and led"
            description="Roles in iOS development, teaching, and student technology communities. Open a card for responsibilities and technologies."
          />
          <SectionLinks label="Also see" links={sectionLinks} />
        </Reveal>

        {entries.length === 0 ? (
          <p className="text-muted">Experience will be added soon.</p>
        ) : (
          <ol className="relative flex flex-col gap-6">
            <span
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-[7px] w-px bg-line md:left-[calc(10rem+2rem+7px)]"
            />
            {entries.map((entry, index) => (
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
        )}
      </Container>
    </Section>
  );
}
