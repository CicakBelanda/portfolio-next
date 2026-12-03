import { projectCategories } from "@/data/projectCategories";
import { projects } from "@/data/projects";

// Data-access layer for projects. Components receive the shapes returned
// here, never the raw data, so the source can move to Supabase (Phase 17) by
// changing only this file.

function byOrder(a, b) {
  return a.order - b.order;
}

/** All categories, default and custom, in display order. */
export function getProjectCategories() {
  return [...projectCategories].sort(byOrder);
}

/** Published projects in display order, with category names resolved. */
export function getPublishedProjects() {
  const categoriesById = new Map(projectCategories.map((category) => [category.id, category]));

  return projects
    .filter((project) => project.status === "published")
    .sort(byOrder)
    .map((project) => ({
      id: project.id,
      slug: project.slug,
      title: project.title,
      summary: project.summary,
      technologies: project.technologies,
      thumbnail: project.thumbnail,
      isPlaceholder: project.isPlaceholder,
      categoryIds: project.categoryIds.filter((id) => categoriesById.has(id)),
      categoryNames: project.categoryIds
        .map((id) => categoriesById.get(id)?.name)
        .filter(Boolean),
      href: `/projects/${project.slug}`,
    }));
}

/**
 * Everything the gallery needs: published projects, plus only the
 * categories that have at least one published project (with counts).
 */
export function getProjectGallery() {
  const publishedProjects = getPublishedProjects();

  const categories = getProjectCategories()
    .map((category) => ({
      id: category.id,
      name: category.name,
      count: publishedProjects.filter((project) => project.categoryIds.includes(category.id))
        .length,
    }))
    .filter((category) => category.count > 0);

  return { projects: publishedProjects, categories };
}

/** Slugs of published projects, for prerendering detail pages. */
export function getPublishedProjectSlugs() {
  return getPublishedProjects().map((project) => project.slug);
}

// Section keys a detail page can show, in page order. Used to list content
// that is still missing on placeholder projects.
const DETAIL_SECTIONS = [
  ["overview", "Overview"],
  ["problem", "Problem and objectives"],
  ["role", "Role and contributions"],
  ["implementation", "Technical implementation"],
  ["features", "Key features"],
  ["challenges", "Challenges and solutions"],
  ["screenshots", "Screenshot gallery"],
  ["links", "Project links"],
];

/**
 * A published project with its detail content, or null when the slug is
 * unknown or the project is not published (drafts are never public).
 * Missing detail fields become empty values; nothing is filled in.
 */
export function getProjectBySlug(slug) {
  const project = getPublishedProjects().find((item) => item.slug === slug);
  if (!project) return null;

  const raw = projects.find((item) => item.slug === slug)?.details ?? {};
  const links = [
    raw.links?.github && { kind: "github", label: "GitHub", href: raw.links.github },
    raw.links?.demo && { kind: "demo", label: "Live Demo", href: raw.links.demo },
    raw.links?.appStore && { kind: "appStore", label: "App Store", href: raw.links.appStore },
  ].filter(Boolean);

  const details = {
    context: raw.context ?? null,
    overview: raw.overview ?? null,
    problem: raw.problem ?? null,
    objectives: raw.objectives ?? [],
    solution: raw.solution ?? null,
    role: raw.role ?? null,
    contributions: raw.contributions ?? [],
    implementation: raw.implementation ?? [],
    features: raw.features ?? [],
    challenges: raw.challenges ?? [],
    screenshots: raw.screenshots ?? [],
    links,
  };

  const hasContent = {
    overview: Boolean(details.overview),
    problem: Boolean(details.problem) || details.objectives.length > 0,
    role: Boolean(details.role) || details.contributions.length > 0,
    implementation: details.implementation.length > 0,
    features: details.features.length > 0,
    challenges: details.challenges.length > 0,
    screenshots: details.screenshots.length > 0,
    links: links.length > 0,
  };

  return {
    ...project,
    details,
    missingSections: DETAIL_SECTIONS.filter(([key]) => !hasContent[key]).map(
      ([, label]) => label,
    ),
  };
}

/**
 * Related projects: other published projects that share at least one
 * category, ranked by the number of shared categories, then display order.
 * (Selection rule proposed in Phase 6.11.)
 */
export function getRelatedProjects(slug, limit = 3) {
  const published = getPublishedProjects();
  const current = published.find((project) => project.slug === slug);
  if (!current) return [];

  return published
    .filter((project) => project.slug !== slug)
    .map((project, index) => ({
      project,
      index,
      shared: project.categoryIds.filter((id) => current.categoryIds.includes(id)).length,
    }))
    .filter((entry) => entry.shared > 0)
    .sort((a, b) => b.shared - a.shared || a.index - b.index)
    .slice(0, limit)
    .map((entry) => entry.project);
}
