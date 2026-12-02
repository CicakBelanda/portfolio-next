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
