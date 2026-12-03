/**
 * Project categories (PRD Section 4.4, hybrid model).
 *
 * Frontend data contract, ProjectCategory (v1, Phase 5.1):
 * @typedef {Object} ProjectCategory
 * @property {string}  id          Stable key, URL-safe (for example "ai-ml").
 * @property {string}  name        Display name.
 * @property {string|null} description  Optional; not shown publicly yet.
 * @property {number}  order       Sort order, ascending.
 * @property {boolean} isDefault   true for the four default categories,
 *                                 false for custom categories added later.
 *
 * Custom categories use the same shape with isDefault: false. The public
 * site never hardcodes category names: filters come from this data.
 *
 * "software-dev" is a custom category added by the Rails content migration:
 * the Rails project used "Software Development" as a category, and none of
 * the four defaults covers it.
 */
export const projectCategories = [
  { id: "ai-ml", name: "AI / Machine Learning", description: null, order: 1, isDefault: true },
  { id: "data-science", name: "Data Science", description: null, order: 2, isDefault: true },
  { id: "ios", name: "iOS Development", description: null, order: 3, isDefault: true },
  { id: "web", name: "Web Development", description: null, order: 4, isDefault: true },
  { id: "software-dev", name: "Software Development", description: null, order: 5, isDefault: false },
];
