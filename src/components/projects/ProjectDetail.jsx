import Image from "next/image";
import CharReveal from "@/components/animations/CharReveal";
import ProjectCard from "@/components/projects/ProjectCard";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import MediaPlaceholder from "@/components/ui/MediaPlaceholder";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";

/**
 * Project case study (PRD Section 4.4, Project Detail Pages).
 * Sections render only when they have content; on placeholder projects the
 * missing sections are listed in a labelled "awaiting content" card instead.
 *
 * Entrance (the "dramatic" project transition, PRD Section 5.3): the title
 * reveals character by character, a Tertiary rule wipes across, and blocks
 * rise in sequence. CSS only; no stagger on mobile; none under reduced motion.
 */
export default function ProjectDetail({ project, relatedProjects }) {
  const {
    title,
    summary,
    categoryNames,
    technologies,
    thumbnail,
    isPlaceholder,
    details,
    missingSections,
  } = project;

  return (
    <main id="main-content" className="flex-1 pt-28 pb-section md:pt-32">
      <Container className="flex flex-col gap-12 md:gap-16">
        <div className="detail-enter" style={{ "--enter-index": 0 }}>
          <Button href="/#projects" variant="secondary" transitionTypes={["page-open"]}>
            <span aria-hidden="true">←</span>
            Back to Projects
          </Button>
        </div>

        <header className="flex flex-col gap-6">
          {categoryNames.length > 0 && (
            <p className="detail-enter font-mono text-label uppercase text-tertiary" style={{ "--enter-index": 1 }}>
              {categoryNames.join(" · ")}
            </p>
          )}
          <h1 className="max-w-4xl text-h1">
            <CharReveal text={title} />
          </h1>
          <p className="detail-enter max-w-reading text-lead text-muted" style={{ "--enter-index": 2 }}>
            {summary}
          </p>
          {isPlaceholder && (
            <p className="detail-enter font-mono text-label uppercase text-muted" style={{ "--enter-index": 2 }}>
              Draft content · Placeholder
            </p>
          )}
          <span aria-hidden="true" className="detail-wipe mt-2 block h-px w-full bg-tertiary" />
        </header>

        <div
          className="detail-enter relative aspect-[16/9] overflow-hidden rounded-card border border-line bg-surface"
          style={{ "--enter-index": 3 }}
        >
          {thumbnail ? (
            <Image
              src={thumbnail.src}
              alt={thumbnail.alt}
              fill
              preload
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="object-cover"
            />
          ) : (
            <MediaPlaceholder label="Project image" className="absolute inset-0" />
          )}
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="detail-enter flex flex-col gap-12 lg:col-span-8" style={{ "--enter-index": 4 }}>
            {details.overview && (
              <DetailSection id="overview" title="Overview">
                <p>{details.overview}</p>
              </DetailSection>
            )}

            {(details.problem || details.objectives.length > 0) && (
              <DetailSection id="problem" title="Problem and objectives">
                {details.problem && <p>{details.problem}</p>}
                <BulletList items={details.objectives} />
              </DetailSection>
            )}

            {details.solution && (
              <DetailSection id="solution" title="Solution">
                <p>{details.solution}</p>
              </DetailSection>
            )}

            {(details.role || details.contributions.length > 0) && (
              <DetailSection id="role" title="Role and contributions">
                {details.role && <p>{details.role}</p>}
                <BulletList items={details.contributions} />
              </DetailSection>
            )}

            {details.implementation.length > 0 && (
              <DetailSection id="implementation" title="Technical implementation">
                {details.implementation.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </DetailSection>
            )}

            {details.features.length > 0 && (
              <DetailSection id="features" title="Key features">
                <BulletList items={details.features} />
              </DetailSection>
            )}

            {details.challenges.length > 0 && (
              <DetailSection id="challenges" title="Challenges and solutions">
                <dl className="flex flex-col gap-6">
                  {details.challenges.map((item) => (
                    <div key={item.challenge} className="flex flex-col gap-2">
                      <dt className="text-secondary">{item.challenge}</dt>
                      <dd>{item.solution}</dd>
                    </div>
                  ))}
                </dl>
              </DetailSection>
            )}
          </div>

          <aside className="detail-enter lg:col-span-4" style={{ "--enter-index": 5 }}>
            <Card as="section" aria-labelledby="project-facts-title" className="flex flex-col gap-6">
              <h2 id="project-facts-title" className="font-mono text-label uppercase text-muted">
                Project facts
              </h2>
              <dl className="flex flex-col gap-5">
                {details.context && <Fact label="Context">{details.context}</Fact>}
                {categoryNames.length > 0 && (
                  <Fact label="Categories">{categoryNames.join(" · ")}</Fact>
                )}
                {technologies.length > 0 && (
                  <Fact label="Technology stack">
                    <ul className="flex flex-wrap gap-2">
                      {technologies.map((technology) => (
                        <Tag key={technology}>{technology}</Tag>
                      ))}
                    </ul>
                  </Fact>
                )}
              </dl>
              {details.links.length > 0 && (
                <ul aria-label="Project links" className="flex flex-col gap-2">
                  {details.links.map((link) => (
                    <li key={link.kind}>
                      <Button href={link.href} variant="secondary" className="w-full justify-between">
                        {link.label}
                        <span aria-hidden="true">↗</span>
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </aside>
        </div>

        {details.screenshots.length > 0 && (
          <section aria-labelledby="screenshots-title" className="flex flex-col gap-6">
            <h2 id="screenshots-title" className="font-mono text-label uppercase text-tertiary">
              Screenshots
            </h2>
            <ul className="grid gap-6 md:grid-cols-2">
              {details.screenshots.map((screenshot) => (
                <li key={screenshot.src}>
                  <figure className="flex flex-col gap-3">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-card border border-line bg-surface">
                      <Image
                        src={screenshot.src}
                        alt={screenshot.alt}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="text-sm text-muted">{screenshot.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        )}

        {isPlaceholder && missingSections.length > 0 && (
          <Card as="section" aria-labelledby="pending-title" className="flex flex-col gap-4">
            <h2 id="pending-title" className="font-mono text-label uppercase text-tertiary">
              Placeholder · Awaiting content
            </h2>
            <p className="text-sm text-muted">
              These sections appear once their content is provided:
            </p>
            <ul className="flex flex-wrap gap-2">
              {missingSections.map((section) => (
                <Tag key={section} className="text-muted">
                  {section}
                </Tag>
              ))}
            </ul>
          </Card>
        )}

        {relatedProjects.length > 0 && (
          <section aria-labelledby="related-title" className="flex flex-col gap-8 border-t border-line pt-section">
            <SectionHeading id="related-title" label="More work" title="Related projects" />
            <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((relatedProject) => (
                <li key={relatedProject.id}>
                  <ProjectCard project={relatedProject} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </Container>
    </main>
  );
}

function DetailSection({ id, title, children }) {
  return (
    <section aria-labelledby={`${id}-title`} className="flex max-w-reading flex-col gap-4">
      <h2 id={`${id}-title`} className="font-mono text-label uppercase text-tertiary">
        {title}
      </h2>
      <div className="flex flex-col gap-4 text-muted">{children}</div>
    </section>
  );
}

function BulletList({ items }) {
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="font-mono text-tertiary">
            →
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Fact({ label, children }) {
  return (
    <div className="flex flex-col gap-2">
      <dt className="font-mono text-label uppercase text-muted">{label}</dt>
      <dd className="text-sm text-secondary">{children}</dd>
    </div>
  );
}
