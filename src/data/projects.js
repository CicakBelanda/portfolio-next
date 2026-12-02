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
 * @property {ProjectDetails} [details]  Optional detail-page content
 *                                     (Phase 6). Every field is optional;
 *                                     missing content is never invented.
 *
 * @typedef {Object} ProjectDetails
 * @property {string}   [context]        Where the work was done.
 * @property {string}   [overview]
 * @property {string}   [problem]
 * @property {string[]} [objectives]
 * @property {string}   [role]
 * @property {string[]} [contributions]
 * @property {string[]} [implementation] Paragraphs on technical
 *                                       implementation and architecture.
 * @property {string[]} [features]
 * @property {{challenge: string, solution: string}[]} [challenges]
 * @property {{src: string, alt: string, caption: string}[]} [screenshots]
 * @property {{github?: string, demo?: string, appStore?: string}} [links]
 *                                       Real URLs only; missing links are
 *                                       hidden.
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
    details: {
      context: "Apple Developer Academy @BINUS",
      role: "Architected the computer vision pipeline.",
      implementation: [
        "The computer vision pipeline integrates three models: FastViT, Depth Anything V2, and DETR ResNet-50 Segmentation. Together they analyze visual scenes so the app can recommend optimal photography settings.",
      ],
    },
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
    details: {
      context: "Apple Developer Academy @BINUS",
      objectives: ["Support indoor mold-risk prevention."],
      contributions: [
        "Developed a Random Forest classification model for mold-growth risk assessment.",
        "Developed a YOLO-based mold area detection model integrated with LiDAR.",
      ],
      implementation: [
        "Risk assessment uses a Random Forest classification model trained on 2,400+ synthetic samples, reaching 93% accuracy.",
        "Mold areas are detected with a YOLO-based model integrated with LiDAR and trained on 500+ mold samples.",
      ],
    },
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
    details: {
      context: "Apple Developer Academy @BINUS",
      contributions: ["Built a hand-pose classification model for the application."],
      implementation: [
        "The hand-pose classification model recognizes 7+ guitar chords and was trained on a dataset of 1,000+ hand-pose samples.",
      ],
    },
  },
];
