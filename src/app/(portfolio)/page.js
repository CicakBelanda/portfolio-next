import Container from "@/components/ui/Container";
import { getSiteProfile } from "@/services/site";

// Temporary homepage. The "home" section is replaced by the Hero in Phase 3;
// later sections are added below it in their own phases.
export default function HomePage() {
  const { name, title } = getSiteProfile();

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section
        id="home"
        aria-labelledby="home-title"
        className="flex min-h-svh flex-col items-center justify-center pt-24 pb-section"
      >
        <Container className="flex flex-col items-center gap-3 text-center">
          <h1 id="home-title" className="text-h1">
            {name}
          </h1>
          <p className="font-mono text-label uppercase text-muted">{title}</p>
        </Container>
      </section>
    </main>
  );
}
