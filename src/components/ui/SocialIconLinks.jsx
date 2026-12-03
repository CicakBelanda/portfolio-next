import { cn } from "@/lib/cn";

/**
 * Social and contact links as logo buttons (44px targets). Each link is named
 * for assistive technology with `aria-label` (and shows its name as a tooltip
 * on hover); links that open a new tab say so. The logo is decorative and
 * drawn with a CSS mask (`.skill-logo`), so all marks share one color and
 * size; hover and focus turn it Tertiary. Renders nothing without links.
 */
export default function SocialIconLinks({ links, label = "Social links", className }) {
  if (links.length === 0) return null;

  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            title={link.label}
            aria-label={link.isExternal ? `${link.label} (opens in a new tab)` : link.label}
            {...(link.isExternal && { target: "_blank", rel: "noopener noreferrer" })}
            className="social-link grid size-11 place-items-center rounded-control border border-line transition-[border-color,background-color,translate] duration-(--duration-fast) ease-out-quart hover:-translate-y-px hover:border-tertiary hover:bg-surface-raised"
          >
            {link.icon ? (
              <span aria-hidden="true" className="skill-logo" style={{ "--logo": `url(${link.icon})` }} />
            ) : (
              <span aria-hidden="true" className="font-mono text-label text-secondary">
                {link.label.slice(0, 2)}
              </span>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
