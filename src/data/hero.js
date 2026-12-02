// Hero content (PRD Section 4.2). Name and title come from src/data/site.js.
//
// - tagline: draft copy based only on the approved technical domains in the
//   PRD (placeholder); replace with the owner's own introduction.
// - portrait and cv: owner-provided files served from /public. They move to
//   Supabase Storage in the backend phases.
export const heroContent = {
  tagline: {
    text: "Working across artificial intelligence, machine learning, data science, and iOS development.",
    isPlaceholder: true,
  },
  portrait: {
    src: "/images/profile.jpg",
    alt: "Portrait of Kevin Joseph Handoyo",
    isPlaceholder: false,
  },
  cv: {
    href: "/cv/kevin-joseph-handoyo-resume.pdf",
    isPlaceholder: false,
  },
};
