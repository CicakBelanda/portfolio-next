import { aboutContent } from "@/data/about";

/** About section data for the homepage. */
export function getAboutContent() {
  const { heading, introduction, background, careerGoals, technicalInterests, profileFacts } =
    aboutContent;

  return {
    label: heading.label,
    title: heading.title,
    introduction: introduction.text,
    background: background.paragraphs,
    careerGoals: careerGoals.text,
    technicalInterests,
    profileFacts,
  };
}
