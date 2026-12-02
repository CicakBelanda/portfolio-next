// Primary portfolio navigation (PRD Section 4.1).
//
// Each item points to a homepage section by id. Only sections that exist
// are enabled; the phase that builds a section enables its item here.
// Education, Publications, and Certifications can be added the same way once
// their sections exist and the navigation access decision is made.
export const primaryNavigation = [
  { id: "home", label: "Home", enabled: true },
  { id: "about", label: "About", enabled: false }, // Phase 4
  { id: "projects", label: "Projects", enabled: false }, // Phase 5
  { id: "skills", label: "Skills", enabled: false }, // Phase 7
  { id: "experience", label: "Experience", enabled: false }, // Phase 8
  { id: "contact", label: "Contact", enabled: false }, // Phase 10
];
