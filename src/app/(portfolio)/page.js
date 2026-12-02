import Container from "@/components/ui/Container";

// Temporary homepage for the project foundation.
// Replaced by the real portfolio sections from Phase 2 onwards.
export default function HomePage() {
  return (
    <main
      id="main-content"
      className="flex flex-1 flex-col items-center justify-center"
    >
      <Container className="flex flex-col items-center gap-3 text-center">
        <h1 className="text-h1">Kevin Joseph Handoyo</h1>
        <p className="font-mono text-label uppercase text-muted">
          AI Engineer &amp; Software Developer
        </p>
      </Container>
    </main>
  );
}
