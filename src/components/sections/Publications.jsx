import Reveal from "@/components/animations/Reveal";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import { getPublications } from "@/services/credentials";

/**
 * Publications (PRD Section 4.8). Records still awaiting bibliographic details
 * are shown as labelled placeholders: missing fields read "Awaiting details"
 * and no link is shown until a DOI or URL exists.
 */
export default function Publications() {
  const { researchAreas, items } = getPublications();

  return (
    <Section id="publications" labelledBy="publications-title" continues className="ground-alt">
      <Container className="flex flex-col gap-12">
        <Reveal index={0} className="flex flex-col gap-8">
          <SectionHeading
            id="publications-title"
            index="06"
            label="Publications"
            title="Research papers"
            description="Scopus-indexed international publications in AI and machine learning, and augmented reality."
          />
          {researchAreas.length > 0 && (
            <div className="flex flex-col gap-3">
              <h3 className="font-mono text-label uppercase text-muted">Research areas</h3>
              <ul className="flex flex-wrap gap-2">
                {researchAreas.map((area) => (
                  <Tag key={area}>{area}</Tag>
                ))}
              </ul>
            </div>
          )}
        </Reveal>

        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((publication, index) => (
            <Reveal as="li" key={publication.id} index={index % 3} className="flex">
              <PublicationCard publication={publication} number={index + 1} />
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

function PublicationCard({ publication, number }) {
  const titleId = `${publication.id}-title`;
  const label = String(number).padStart(2, "0");
  // Placeholders list every field ("Awaiting details"); verified records
  // show only the fields that have a value.
  const fields = [
    { label: "Authors", value: publication.authors.length ? publication.authors.join(", ") : null },
    { label: "Venue", value: publication.venue },
    { label: "Publisher", value: publication.publisher },
    { label: "Published", value: publication.published },
    { label: "Indexing", value: publication.indexing.join(", ") || null },
  ].filter((field) => field.value || (publication.isPlaceholder && field.label !== "Publisher"));

  return (
    <Card as="article" aria-labelledby={titleId} className="flex w-full flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <span aria-hidden="true" className="font-mono text-label whitespace-nowrap uppercase text-muted">
          P / {label}
        </span>
        {publication.isPlaceholder && (
          <span className="font-mono text-label uppercase text-tertiary">Placeholder · Awaiting details</span>
        )}
      </div>

      <h3 id={titleId} className={publication.title ? "text-h3" : "text-h3 text-muted"}>
        {publication.title ?? `Publication ${number} — title awaiting details`}
      </h3>

      {publication.description && <p className="text-sm text-muted">{publication.description}</p>}

      <dl className="mt-auto flex flex-col divide-y divide-line border-t border-line">
        {fields.map((field) => (
          <div key={field.label} className="grid grid-cols-[5.5rem_1fr] gap-3 py-2.5 last:pb-0">
            <dt className="font-mono text-label uppercase text-muted">{field.label}</dt>
            <dd className={field.value ? "text-sm text-secondary" : "text-sm text-muted italic"}>
              {field.value ?? "Awaiting details"}
            </dd>
          </div>
        ))}
      </dl>

      {publication.href && (
        <a
          href={publication.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 self-start text-sm text-tertiary underline-offset-4 hover:underline"
        >
          {publication.linkLabel}
          <span aria-hidden="true">↗</span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </Card>
  );
}
