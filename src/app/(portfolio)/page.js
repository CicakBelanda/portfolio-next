import Hero from "@/components/sections/Hero";

// Homepage: sections are added below the Hero in their own phases.
export default function HomePage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <Hero />
    </main>
  );
}
