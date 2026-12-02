import { heroContent } from "@/data/hero";
import { getSiteProfile } from "@/services/site";

/**
 * Hero data for the homepage. Assets without a real file are returned as
 * null so components show their labelled placeholder state.
 */
export function getHeroContent() {
  const { name, title } = getSiteProfile();
  const { tagline, portrait, cv } = heroContent;

  return {
    name,
    title,
    tagline: tagline.text,
    portrait:
      portrait.src && !portrait.isPlaceholder
        ? { src: portrait.src, alt: portrait.alt }
        : null,
    cvHref: cv.href && !cv.isPlaceholder ? cv.href : null,
  };
}
