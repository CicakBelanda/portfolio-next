/**
 * Tools & Skills (PRD Section 4.5): technologies only.
 *
 * @typedef {Object} Skill
 * @property {string}  id
 * @property {string}  name
 * @property {string}  abbreviation  Text fallback shown when no authentic
 *                                   logo is available.
 * @property {string|null} icon      Path to an authentic logo in
 *                                   public/logos/, or null for the text
 *                                   fallback.
 * @property {string|null} brandColor The mark's official color (Simple Icons),
 *                                   shown on hover; null when it falls under
 *                                   3:1 contrast on the page background.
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
 * No skill is listed without a source. Practices (Agile, SDLC, and so on)
 * are not technologies and are not listed here.
 *
 * Logos: official single-color brand marks from Simple Icons v16.39.0
 * (https://simpleicons.org, CC0 icon data; each mark remains its owner's
 * trademark and is used only to identify the technology). Concepts without
 * an official mark (Computer Vision, NLP, SQL, LSTM, CI/CD), Apple frameworks
 * without a published mark (SwiftUI, UIKit, Objective-C, TestFlight, LiDAR),
 * XGBoost, and marks withdrawn at their owners' request (Java, AWS) use the
 * text fallback. Never substitute an unrelated symbol.
 */
// Official brand colors with at least 3:1 contrast on #0E0E10. Next.js,
// NumPy, pandas, and YOLO marks are too dark on this ground and keep the
// foreground color.
const BRAND_COLORS = {
  python: "#3776AB",
  pytorch: "#EE4C2C",
  tensorflow: "#FF6F00",
  scikitlearn: "#F7931E",
  swift: "#F05138",
  git: "#F03C2E",
  c: "#A8B9CC",
  react: "#61DAFB",
  tailwindcss: "#06B6D4",
};

const skill = (id, name, abbreviation, icon = null, source = "resume", isPlaceholder = false) => ({
  id,
  name,
  abbreviation,
  icon: icon ? `/logos/${icon}.svg` : null,
  brandColor: (icon && BRAND_COLORS[icon]) || null,
  source,
  isPlaceholder,
});

export const skillGroups = [
  {
    id: "ai-ml",
    name: "AI / Machine Learning",
    order: 1,
    skills: [
      skill("python", "Python", "Py", "python"),
      skill("pytorch", "PyTorch", "PT", "pytorch"),
      skill("tensorflow", "TensorFlow", "TF", "tensorflow"),
      skill("scikit-learn", "Scikit-learn", "SK", "scikitlearn"),
      skill("computer-vision", "Computer Vision", "CV"),
      skill("nlp", "NLP", "NLP"),
      skill("yolo", "YOLO", "YO", "yolo"),
    ],
  },
  {
    id: "data-science",
    name: "Data Science",
    order: 2,
    skills: [
      skill("pandas", "Pandas", "Pd", "pandas"),
      skill("numpy", "NumPy", "Np", "numpy"),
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
      skill("swift", "Swift", "Sw", "swift"),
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
      skill("c", "C", "C", "c"),
      skill("git", "Git & GitHub", "Git", "git"),
      skill("aws", "AWS", "AWS"),
      skill("ci-cd", "CI/CD", "CI"),
      // From this repository's stack; not on the resume. Awaiting owner
      // confirmation.
      skill("nextjs", "Next.js", "Nx", "nextdotjs", "repository", true),
      skill("react", "React", "Re", "react", "repository", true),
      skill("tailwind", "Tailwind CSS", "Tw", "tailwindcss", "repository", true),
    ],
  },
];
