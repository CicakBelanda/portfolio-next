import { primaryNavigation } from "@/data/navigation";
import { siteProfile } from "@/data/site";
import { socialLinks } from "@/data/social";

// Data-access layer for site-wide content. Presentation components call these
// functions instead of importing data files directly, so the source can move
// to Supabase later without changing the components.

export function getSiteProfile() {
  return siteProfile;
}

/** Enabled navigation items, with links that work from any route. */
export function getPrimaryNavigation() {
  return primaryNavigation
    .filter((item) => item.enabled)
    .map(({ id, label }) => ({ id, label, href: `/#${id}` }));
}

/** Social links that are ready to show: real URLs only, never placeholders. */
export function getSocialLinks() {
  return socialLinks
    .filter((link) => link.href && !link.isPlaceholder)
    .map(({ id, label, href }) => ({ id, label, href }));
}
