import CharReveal from "@/components/animations/CharReveal";
import Magnetic from "@/components/animations/Magnetic";
import TextScramble from "@/components/animations/TextScramble";
import HeroPortrait from "@/components/sections/HeroPortrait";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { getHeroContent } from "@/services/hero";

/**
 * Hero (PRD Section 4.2): split layout with identity on the left and the
 * profile image on the right; stacked on small screens, text first.
 * All text is server-rendered and readable before any animation runs.
 */
export default function Hero() {
  const { name, title, tagline, portrait, cvHref } = getHeroContent();

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative flex min-h-svh items-center pt-28 pb-24 md:pt-32"
    >
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <h1 id="home-title" className="text-display">
            <CharReveal text={name} />
          </h1>

          <p className="font-mono text-sm uppercase tracking-[0.08em] text-secondary md:text-base">
            <span aria-hidden="true" className="text-tertiary">
              {"// "}
            </span>
            <TextScramble text={title} />
          </p>

          <p className="max-w-reading text-lead text-muted">{tagline}</p>

          <div className="flex flex-col items-start gap-3 pt-2">
            {cvHref ? (
              <Magnetic>
                <Button href={cvHref} size="lg" download>
                  Download CV
                </Button>
              </Magnetic>
            ) : (
              <>
                <Button size="lg" disabled aria-describedby="cv-placeholder-note">
                  Download CV
                </Button>
                <p
                  id="cv-placeholder-note"
                  className="font-mono text-label uppercase text-muted"
                >
                  Placeholder · CV file not yet provided
                </p>
              </>
            )}
          </div>
        </div>

        <div className="mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-5 lg:max-w-none">
          <HeroPortrait portrait={portrait} />
        </div>
      </Container>

      <ScrollIndicator />
    </section>
  );
}

/** Decorative cue at the bottom of the hero (desktop and tablet only). */
function ScrollIndicator() {
  return (
    <div
      aria-hidden="true"
      className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
    >
      <span className="font-mono text-label uppercase text-muted">Scroll</span>
      <span className="relative block h-12 w-px overflow-hidden bg-line">
        <span className="scroll-indicator-marker absolute inset-x-0 top-0 block h-4 bg-tertiary" />
      </span>
    </div>
  );
}
