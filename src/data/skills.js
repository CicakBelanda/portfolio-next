/**
 * Tools & Skills (PRD Section 4.5).
 *
 * @typedef {Object} Skill
 * @property {string}  id
 * @property {string}  name
 * @property {string}  abbreviation  Shown in the monogram tile when no icon
 *                                   asset exists (consistent fallback).
 * @property {string|null} icon      Path to an icon asset; null for now.
 *                                   Logo asset management is decided in a
 *                                   later design step (PRD Phase 7.3).
 * @property {"resume"|"repository"} source  Where the skill is verified.
 * @property {boolean} isPlaceholder true when not yet confirmed by the owner.
 *
 * @typedef {Object} SkillGroup
 * @property {string}  id
 * @property {string}  name
 * @property {number}  order
 * @property {Skill[]} skills
 *
 * Sources: the owner's resume (technical skills, work experience, research),
 * plus, marked as unconfirmed, the stack this portfolio repository uses.
 * No skill is listed without a source.
 */
const skill = (id, name, abbreviation, source = "resume", isPlaceholder = false) => ({
  id,
  name,
  abbreviation,
  icon: null,
  source,
  isPlaceholder,
});

export const skillGroups = [
  {
    id: "ai-ml",
    name: "AI / Machine Learning",
    order: 1,
    skills: [
      skill("python", "Python", "Py"),
      skill("pytorch", "PyTorch", "PT"),
      skill("tensorflow", "TensorFlow", "TF"),
      skill("scikit-learn", "Scikit-learn", "SK"),
      skill("computer-vision", "Computer Vision", "CV"),
      skill("nlp", "NLP", "NLP"),
      skill("yolo", "YOLO", "YO"),
    ],
  },
  {
    id: "data-science",
    name: "Data Science",
    order: 2,
    skills: [
      skill("pandas", "Pandas", "Pd"),
      skill("numpy", "NumPy", "Np"),
      skill("sql", "SQL", "SQL"),
      skill("xgboost", "XGBoost", "XG"),
      skill("lstm", "LSTM", "LS"),
    ],
  },
  {
    id: "ios",
    name: "iOS Development",
    order: 3,
    skills: [
      skill("swift", "Swift", "Sw"),
      skill("swiftui", "SwiftUI", "SU"),
      skill("uikit", "UIKit", "UK"),
      skill("objective-c", "Objective-C", "OC"),
      skill("testflight", "TestFlight", "Fl"),
      skill("lidar", "LiDAR", "Li"),
    ],
  },
  {
    id: "software-web",
    name: "Software & Web Development",
    order: 4,
    skills: [
      skill("java", "Java", "Jv"),
      skill("c", "C", "C"),
      skill("git", "Git & GitHub", "Git"),
      skill("aws", "AWS", "AWS"),
      skill("ci-cd", "CI/CD", "CI"),
      // From this repository's stack; not on the resume. Awaiting owner
      // confirmation.
      skill("nextjs", "Next.js", "Nx", "repository", true),
      skill("react", "React", "Re", "repository", true),
      skill("tailwind", "Tailwind CSS", "Tw", "repository", true),
    ],
  },
  {
    id: "practices",
    name: "Practices",
    order: 5,
    skills: [
      skill("agile", "Agile / Scrum", "Ag"),
      skill("design-thinking", "Design Thinking", "DT"),
      skill("sdlc", "SDLC", "SD"),
      skill("research", "Scientific Research", "SR"),
    ],
  },
];
