import { aboutContent } from "@/data/about";

/** About section data for the homepage. */
export function getAboutContent() {
  const { heading, introduction, focusAreas } = aboutContent;

  return {
    label: heading.label,
    title: heading.title,
    paragraphs: introduction.paragraphs,
    focusAreas,
  };
}
