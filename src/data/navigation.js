// Primary portfolio navigation (PRD Section 4.1).
//
// Each item points to a homepage section by id. Only sections that exist
// are enabled; the phase that builds a section enables its item here.
export const primaryNavigation = [
  { id: "home", label: "Home", enabled: true },
  { id: "about", label: "About", enabled: true },
  { id: "projects", label: "Projects", enabled: true },
  { id: "skills", label: "Skills", enabled: true },
  { id: "experience", label: "Experience", enabled: true },
  { id: "contact", label: "Contact", enabled: true },
];

// Sections that are not in the primary navigation (PRD Section 4.1). They
// are reached by scrolling; `parentId` is the primary item the navbar keeps
// active while these sections are in view. No in-page link component shows
// them (the "Also see" links were removed).
export const sectionLinks = [
  { id: "education", label: "Education", parentId: "experience", enabled: true },
  { id: "publications", label: "Publications", parentId: "experience", enabled: true },
  { id: "certifications", label: "Certifications", parentId: "experience", enabled: true },
];
