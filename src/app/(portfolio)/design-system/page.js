import { notFound } from "next/navigation";
import ContactForm from "@/components/contact/ContactForm";
import ProjectsGallery from "@/components/projects/ProjectsGallery";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

// Development-only reference page for reviewing the design system.
// It returns 404 in production builds and is never linked from the site.
export const metadata = {
  title: "Design system (development only)",
  robots: { index: false, follow: false },
};

const COLORS = [
  { token: "primary", value: "#0E0E10", note: "Main background", swatch: "bg-primary" },
  { token: "secondary", value: "#ECE6DA", note: "Main text · 15.5:1", swatch: "bg-secondary" },
  { token: "tertiary", value: "#FF5B1A", note: "Accent · 6.2:1", swatch: "bg-tertiary" },
  { token: "surface", value: "4% mix", note: "Cards and panels", swatch: "bg-surface" },
  { token: "surface-raised", value: "7% mix", note: "Hover surface", swatch: "bg-surface-raised" },
  { token: "line", value: "12% mix", note: "Borders (decorative)", swatch: "bg-line" },
  { token: "line-strong", value: "24% mix", note: "Emphasized borders", swatch: "bg-line-strong" },
  { token: "muted", value: "72% mix", note: "Secondary text · 7.6:1", swatch: "bg-muted" },
];

// Gallery state samples (development only): one sample project, plus a
// category with no projects to show the empty-category state.
const SAMPLE_PROJECTS = [
  {
    id: "sample",
    slug: "sample",
    title: "Sample project",
    summary: "Development-only sample used to check gallery states.",
    technologies: ["Sample"],
    thumbnail: null,
    isPlaceholder: true,
    categoryIds: ["sample-a"],
    categoryNames: ["Sample category A"],
  },
];

const SAMPLE_CATEGORIES = [
  { id: "sample-a", name: "Sample category A", count: 1 },
  { id: "sample-empty", name: "Empty category", count: 0 },
];

const TYPE_SCALE = [
  { token: "text-display", className: "text-display" },
  { token: "text-h1", className: "text-h1" },
  { token: "text-h2", className: "text-h2" },
  { token: "text-h3", className: "text-h3" },
  { token: "text-lead", className: "text-lead" },
  { token: "text-base", className: "text-base" },
  { token: "text-sm", className: "text-sm" },
];

export default function DesignSystemPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <main id="main-content" className="flex-1 pt-16">
      <Section labelledBy="ds-colors">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            as="h1"
            id="ds-colors"
            index="01"
            label="Color tokens"
            title="Design system reference"
            description="Development-only page for checking tokens and components. Not part of the public site."
          />
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COLORS.map((color) => (
              <li key={color.token}>
                <Card className="flex flex-col gap-3 p-4">
                  <span
                    aria-hidden="true"
                    className={`h-16 rounded-control border border-line ${color.swatch}`}
                  />
                  <span className="font-mono text-label uppercase">{color.token}</span>
                  <span className="text-sm text-muted">
                    {color.value} · {color.note}
                  </span>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section labelledBy="ds-type" className="border-t border-line">
        <Container className="flex flex-col gap-10">
          <SectionHeading id="ds-type" index="02" label="Typography" title="Type scale" />
          <div className="flex flex-col gap-6">
            {TYPE_SCALE.map((item) => (
              <div
                key={item.token}
                className="flex flex-col gap-2 border-b border-line pb-6 md:flex-row md:items-baseline md:gap-8"
              >
                <span className="w-32 shrink-0 font-mono text-label uppercase text-muted">
                  {item.token}
                </span>
                <span className={`min-w-0 break-words ${item.className}`}>
                  Engineering identity
                </span>
              </div>
            ))}
            <p className="font-mono text-sm text-muted">
              Geist Mono · technical labels and metadata
            </p>
          </div>
        </Container>
      </Section>

      <Section labelledBy="ds-buttons" className="border-t border-line">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            id="ds-buttons"
            index="03"
            label="Buttons"
            title="Buttons and focus"
            description="Press Tab to check focus rings. Orange buttons use dark text."
          />
          <div className="flex flex-wrap items-center gap-4">
            <Button>Primary action</Button>
            <Button variant="secondary">Secondary action</Button>
            <Button size="lg">Large primary</Button>
            <Button size="lg" variant="secondary">
              Large secondary
            </Button>
            <Button href="#ds-buttons" variant="secondary">
              Link button
            </Button>
            <Button disabled>Disabled</Button>
          </div>
        </Container>
      </Section>

      <Section labelledBy="ds-cards" className="border-t border-line">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            id="ds-cards"
            index="04"
            label="Cards"
            title="Cards and headings"
            align="center"
            description="Centered heading variant above a responsive card grid."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card as="article" className="flex flex-col gap-3">
              <h3 className="text-h3">Static card</h3>
              <p className="text-muted">Surface background with a subtle border.</p>
            </Card>
            <Card as="article" interactive className="flex flex-col gap-3">
              <h3 className="text-h3">Interactive card</h3>
              <p className="text-muted">Border and surface respond to hover.</p>
            </Card>
            <Card as="article" className="flex flex-col gap-3">
              <p className="font-mono text-label uppercase text-tertiary">Metadata label</p>
              <h3 className="text-h3">Card with label</h3>
              <p className="text-muted">Geist Mono for technical details only.</p>
            </Card>
          </div>
        </Container>
      </Section>

      <Section labelledBy="ds-gallery" className="border-t border-line">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            id="ds-gallery"
            index="05"
            label="Project gallery"
            title="Gallery states"
            description="Empty collection, and a filter with no matching projects."
          />
          <ProjectsGallery projects={[]} categories={[]} />
          <ProjectsGallery projects={SAMPLE_PROJECTS} categories={SAMPLE_CATEGORIES} />
        </Container>
      </Section>

      <Section labelledBy="ds-contact" className="border-t border-line">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            id="ds-contact"
            index="06"
            label="Contact form"
            title="Form states"
            description="Submitting, sent, and not connected. Submit an empty form to see validation errors."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {["submitting", "success", "unavailable"].map((state) => (
              <Card key={state} className="flex flex-col gap-4">
                <p className="font-mono text-label uppercase text-tertiary">{state}</p>
                <ContactForm initialStatus={state} />
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
