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

// Section links (PRD Section 4.1): sections that are not in the primary
// navigation are reached through links inside a related primary section.
// `parentId` is the primary section that shows the links; the navbar keeps
// that item active while these sections are in view.
export const sectionLinks = [
  { id: "education", label: "Education", parentId: "experience", enabled: true },
  { id: "publications", label: "Publications", parentId: "experience", enabled: true },
  { id: "certifications", label: "Certifications", parentId: "experience", enabled: true },
];
