// Social and contact links (PRD Sections 4.10 and 4.11), shown as logo
// buttons in the footer and the Contact section.
//
// Source: provided by the owner (GitHub, LinkedIn, and email also appear on
// the resume). Only links with a real `href` and `isPlaceholder: false` are
// rendered. Never invent URLs.
//
// Logos: official single-color marks from Simple Icons (GitHub, Instagram,
// and Gmail from v16.39.0; LinkedIn from v13.21.0, the last release that
// includes it; LinkedIn's brand guidelines allow its logo for linking to a
// profile). Stored in public/logos/.
export const socialLinks = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/CicakBelanda",
    icon: "/logos/github.svg",
    isExternal: true,
    isPlaceholder: false,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kevin-joseph-handoyo/",
    icon: "/logos/linkedin.svg",
    isExternal: true,
    isPlaceholder: false,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/kkevin.jo/",
    icon: "/logos/instagram.svg",
    isExternal: true,
    isPlaceholder: false,
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:kevinnjooo@gmail.com",
    icon: "/logos/gmail.svg",
    isExternal: false,
    isPlaceholder: false,
  },
];
