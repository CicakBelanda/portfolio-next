// Experience timeline (PRD Section 4.6).
//
// Source: the owner's resume (public/cv/kevin-joseph-handoyo-resume.pdf),
// "Work Experiences" and "Leadership and Organizations". Organizations, roles,
// dates, locations, responsibilities, and technologies are taken from the
// resume only. `summary` is draft copy written from those responsibilities, so
// it is marked `summaryIsPlaceholder: true` until the owner approves it.
//
// Dates use "YYYY-MM"; `end: null` means the role is ongoing ("Present").
// `technologies` lists only tools named in the resume for that role.
export const experienceEntries = [
  {
    id: "apple-developer-academy",
    type: "work",
    role: "Junior iOS Developer",
    organization: "Apple Developer Academy @BINUS",
    location: "Tangerang, Indonesia",
    start: "2026-03",
    end: null,
    summary:
      "Building native iOS applications with on-device machine learning, from computer vision pipelines to classification models.",
    summaryIsPlaceholder: true,
    responsibilities: [
      "Architected a Computer Vision pipeline for Vacato, a personalized camera application, integrating 3 Computer Vision models (FastViT, Depth Anything V2, and DETR ResNet-50 Segmentation) to analyze visual scenes and recommend optimal photography settings.",
      "Developed a Random Forest classification model for mold-growth risk assessment using 2,400+ synthetic samples, achieving 93% accuracy, alongside a YOLO-based mold area detection model integrated with LiDAR and trained on 500+ mold samples to support indoor mold-risk prevention.",
      "Built a hand-pose classification model for an AI-powered guitar learning application, recognizing 7+ guitar chords using a dataset of 1,000+ hand-pose samples.",
      "Developed 5+ native iOS applications using Swift, SwiftUI, UIKit, and Objective-C, with 3 applications distributed through TestFlight and 1 designated for ongoing App Store maintenance.",
    ],
    technologies: [
      "Swift",
      "SwiftUI",
      "UIKit",
      "Objective-C",
      "FastViT",
      "Depth Anything V2",
      "DETR ResNet-50",
      "Random Forest",
      "YOLO",
      "LiDAR",
      "TestFlight",
    ],
    isPlaceholder: false,
  },
  {
    id: "maker-education-group",
    type: "work",
    role: "Multimedia Coach",
    organization: "MAKER Education Group",
    location: "South Tangerang, Indonesia",
    start: "2025-07",
    end: "2026-01",
    summary: "Taught technology through hands-on projects to students aged 7–18.",
    summaryIsPlaceholder: true,
    responsibilities: [
      "Delivered 40+ technology lessons in software development, AI, robotics, game development, and IoT, mentoring 100+ students aged 7–18 through hands-on projects.",
    ],
    technologies: [],
    isPlaceholder: false,
  },
  {
    id: "gdg-on-campus-binus-malang",
    type: "leadership",
    role: "Product and Curriculum Core Team",
    organization: "Google Developer Group on Campus BINUS @Malang",
    location: null,
    start: "2024-09",
    end: "2025-10",
    summary: "Coordinated technology events for the GDG on Campus community.",
    summaryIsPlaceholder: true,
    responsibilities: [
      "Coordinated 4+ technology events for GDG members, engaging an average of 50+ participants per event through speaker selection, scheduling, and event execution.",
    ],
    technologies: [],
    isPlaceholder: false,
  },
  {
    id: "binus-lab-teaching-assistant",
    type: "work",
    role: "Laboratory Teaching Assistant",
    organization: "School of Computer Science, Bina Nusantara University",
    location: "Malang, Indonesia",
    start: "2024-09",
    end: "2024-12",
    summary: "Supported C programming lab classes as a teaching assistant.",
    summaryIsPlaceholder: true,
    responsibilities: [
      "Delivered hands-on C programming subjects across 3 lab classes, assessing assignments and quizzes for 70+ students while providing technical guidance to reinforce programming concepts.",
    ],
    technologies: ["C"],
    isPlaceholder: false,
  },
  {
    id: "bina-nusantara-computer-club",
    type: "leadership",
    role: "Learning and Training Staff",
    organization: "Bina Nusantara Computer Club",
    location: null,
    start: "2024-08",
    end: "2025-10",
    summary: "Coordinated the LnT Regular Class program as Learning and Training staff.",
    summaryIsPlaceholder: true,
    responsibilities: [
      "Coordinated the LnT Regular Class program for 200+ active participants, supporting the delivery of 14+ classes annually through program planning and subdivision coordination.",
    ],
    technologies: [],
    isPlaceholder: false,
  },
];

export const experienceTypes = {
  work: "Work",
  leadership: "Organization",
};
