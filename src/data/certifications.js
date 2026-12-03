// Certifications (PRD Section 4.9).
//
// Source: Rails portfolio (Personal-Website-Rails, db/seeds.rb at HEAD). The
// Rails model stores only the certification name and issuer, so issue
// dates, credential IDs, verification URLs, and certificate images are not
// available. They stay null and are hidden; add them only once verified.
//
// {
//   id: "unique-id",
//   title: "Certification title",
//   issuer: "Issuing organization",
//   issued: "YYYY-MM" | null,
//   credentialUrl: "https://..." | null,
//   image: { src, alt } | null,
//   order: 1,
//   isPlaceholder: false,
// }
export const certifications = [
  {
    id: "binus-computer-club-back-end-development",
    title: "Back-End Development",
    issuer: "Bina Nusantara Computer Club",
    issued: null,
    credentialUrl: null,
    image: null,
    order: 1,
    isPlaceholder: false,
  },
  {
    id: "microsoft-azure-ai-fundamentals",
    title: "Azure AI Fundamentals",
    issuer: "Microsoft",
    issued: null,
    credentialUrl: null,
    image: null,
    order: 2,
    isPlaceholder: false,
  },
  {
    id: "freecodecamp-data-visualization",
    title: "Data Visualization",
    issuer: "FreeCodeCamp",
    issued: null,
    credentialUrl: null,
    image: null,
    order: 3,
    isPlaceholder: false,
  },
  {
    id: "freecodecamp-machine-learning-with-python",
    title: "Machine Learning with Python",
    issuer: "FreeCodeCamp",
    issued: null,
    credentialUrl: null,
    image: null,
    order: 4,
    isPlaceholder: false,
  },
];
