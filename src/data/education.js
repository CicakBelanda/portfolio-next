// Education (PRD Section 4.7).
//
// Source: the owner's resume (public/cv/kevin-joseph-handoyo-resume.pdf),
// "Education". Every value is taken from the resume as written.
// Dates use "YYYY-MM"; `isExpected` marks an expected graduation date.
export const educationEntries = [
  {
    id: "binus-computer-science",
    institution: "Bina Nusantara University",
    location: "Jakarta, Indonesia",
    degree: "Bachelor of Computer Science",
    start: "2023-09",
    end: "2027-03",
    isExpected: true,
    facts: [{ label: "GPA", value: "4.00 / 4.00" }],
    achievements: [
      "Dean’s List 2025, School of Computer Science, BINUS University",
      "Best Research Paper Presentation Award, ISCBI 2026",
    ],
    research:
      "Authored 4 Scopus-indexed publications: 3 in AI/ML (Machine Learning, NLP with IndoBERT/RoBERTa, and predictive modeling with XGBoost/LSTM) and 1 in augmented reality.",
    order: 1,
    isPlaceholder: false,
  },
];
