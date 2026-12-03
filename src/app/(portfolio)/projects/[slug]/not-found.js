import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

// Shown for unknown slugs and unpublished (draft) projects.
export default function ProjectNotFound() {
  return (
    <main id="main-content" className="flex flex-1 flex-col justify-center pt-28 pb-section">
      <Container className="flex flex-col items-start gap-6">
        <p className="font-mono text-label uppercase text-tertiary">404 · Project</p>
        <h1 className="text-h2">Project not found</h1>
        <p className="max-w-reading text-muted">
          This project doesn&rsquo;t exist or isn&rsquo;t published yet.
        </p>
        <Button href="/#projects" variant="secondary" transitionTypes={["page-open"]}>
          <span aria-hidden="true">←</span>
          Back to Projects
        </Button>
      </Container>
    </main>
  );
}
