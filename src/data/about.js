// About section content (PRD Section 4.3).
//
// Source: the owner's resume (public/cv/kevin-joseph-handoyo-resume.pdf).
// Facts are taken only from the resume. The wording is draft copy, so each
// text block is marked `isPlaceholder: true` until the owner approves or
// replaces it. Facts in `profileFacts` are quoted from the resume directly.
export const aboutContent = {
  heading: {
    label: "About",
    title: "Building AI into software people can use.",
    isPlaceholder: true,
  },
  introduction: {
    text: "I'm a Computer Science undergraduate at Bina Nusantara University and a Junior iOS Developer at the Apple Developer Academy @BINUS, working where artificial intelligence meets software development.",
    isPlaceholder: true,
  },
  background: {
    paragraphs: [
      "Over the past year I have developed and integrated machine learning solutions across more than five software projects, using Python, Swift, and on-device ML technologies, from computer vision pipelines to native iOS apps built with Swift, SwiftUI, and UIKit.",
      "Alongside building software, I do research: I have authored three Scopus-indexed international publications in machine learning, natural language processing, and predictive modeling.",
    ],
    isPlaceholder: true,
  },
  careerGoals: {
    text: "I aim to apply my AI engineering and research expertise to build impactful applications and to contribute to technical excellence in the teams I work with.",
    isPlaceholder: true,
  },
  technicalInterests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Computer Vision",
    "Natural Language Processing",
    "Data Science",
    "iOS Development",
    "Software Engineering",
  ],
  profileFacts: [
    { label: "Based in", value: "Tangerang, Banten, Indonesia" },
    { label: "Studying", value: "Bachelor of Computer Science, Bina Nusantara University (expected 2027)" },
    { label: "Currently", value: "Junior iOS Developer, Apple Developer Academy @BINUS" },
    { label: "Research", value: "3 Scopus-indexed publications in AI/ML" },
  ],
};
