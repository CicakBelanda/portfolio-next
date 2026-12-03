import { primaryNavigation, sectionLinks } from "@/data/navigation";
import { siteProfile } from "@/data/site";
import { socialLinks } from "@/data/social";

// Data-access layer for site-wide content. Presentation components call these
// functions instead of importing data files directly, so the source can move
// to Supabase later without changing the components.

export function getSiteProfile() {
  return siteProfile;
}

/**
 * Enabled navigation items, with links that work from any route.
 * `sectionIds` lists the item's own section plus any section links under it,
 * so the navbar can keep the item active across all of them.
 */
export function getPrimaryNavigation() {
  return primaryNavigation
    .filter((item) => item.enabled)
    .map(({ id, label }) => ({
      id,
      label,
      href: `/#${id}`,
      sectionIds: [id, ...getSectionLinks(id).map((link) => link.id)],
    }));
}

/** Enabled section links shown inside a primary section (PRD Section 4.1). */
export function getSectionLinks(parentId) {
  return sectionLinks
    .filter((link) => link.enabled && link.parentId === parentId)
    .map(({ id, label }) => ({ id, label, href: `/#${id}` }));
}

/** Social links that are ready to show: real URLs only, never placeholders. */
export function getSocialLinks() {
  return socialLinks
    .filter((link) => link.href && !link.isPlaceholder)
    .map(({ id, label, href, icon, isExternal }) => ({
      id,
      label,
      href,
      icon: icon ?? null,
      isExternal: Boolean(isExternal),
    }));
}
