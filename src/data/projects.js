/**
 * Projects (PRD Section 4.4).
 *
 * Frontend data contract, Project (v1, Phase 5.1). Detail-page fields are
 * added to this contract in Phase 6.
 * @typedef {Object} Project
 * @property {string}   id           Stable unique key.
 * @property {string}   slug         Unique, URL-safe; used by /projects/[slug].
 * @property {string}   title
 * @property {string}   summary      Short description for the gallery card.
 * @property {string[]} categoryIds  One or more ProjectCategory ids; the first
 *                                   is the primary category.
 * @property {string[]} technologies Technologies and models used.
 * @property {{src: string, alt: string}|null} thumbnail  null = placeholder.
 * @property {"published"|"draft"} status  Only "published" is shown publicly.
 * @property {number}   order        Sort order, ascending.
 * @property {boolean}  isPlaceholder  true while any content is draft or
 *                                     incomplete; excluded from production.
 *
 * Source for the entries below: the owner's resume (Apple Developer Academy
 * @BINUS experience). Facts, model names, and figures come only from the
 * resume. Titles marked as draft were not named in the resume, and no
 * project has a thumbnail, slug, or links confirmed yet, so every entry is
 * isPlaceholder: true until the owner reviews it.
 */
export const projects = [
  {
    id: "vacato",
    slug: "vacato",
    title: "Vacato",
    summary:
      "A personalized camera application. A computer vision pipeline integrating three models analyzes visual scenes and recommends optimal photography settings.",
    categoryIds: ["ai-ml", "ios"],
    technologies: ["FastViT", "Depth Anything V2", "DETR ResNet-50", "Computer Vision"],
    thumbnail: null,
    status: "published",
    order: 1,
    isPlaceholder: true,
  },
  {
    id: "mold-risk-assessment",
    slug: "mold-risk-assessment",
    title: "Mold-Risk Assessment", // Draft title: not named in the resume.
    summary:
      "Indoor mold-risk prevention combining a Random Forest risk classifier, trained on 2,400+ synthetic samples (93% accuracy), with YOLO-based mold area detection integrated with LiDAR.",
    categoryIds: ["ai-ml", "ios"],
    technologies: ["Random Forest", "YOLO", "LiDAR"],
    thumbnail: null,
    status: "published",
    order: 2,
    isPlaceholder: true,
  },
  {
    id: "guitar-chord-learning",
    slug: "guitar-chord-learning",
    title: "AI Guitar Learning App", // Draft title: not named in the resume.
    summary:
      "An AI-powered guitar learning application with a hand-pose classification model that recognizes 7+ guitar chords, trained on 1,000+ hand-pose samples.",
    categoryIds: ["ai-ml", "ios"],
    technologies: ["Hand-Pose Classification", "Computer Vision"],
    thumbnail: null,
    status: "published",
    order: 3,
    isPlaceholder: true,
  },
];
