import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * In-page links to sections that are not in the primary navigation
 * (PRD Section 4.1), for example Education, Publications, and Certifications
 * from the Experience section. Renders nothing when there are no links.
 */
export default function SectionLinks({ label, links, className }) {
  if (links.length === 0) return null;

  return (
    <nav aria-label={label} className={cn("flex flex-wrap items-center gap-x-4 gap-y-2", className)}>
      <span aria-hidden="true" className="font-mono text-label uppercase text-muted">
        {label}
      </span>
      <ul className="flex flex-wrap gap-2">
        {links.map((link) => (
          <li key={link.id}>
            <Link
              href={link.href}
              className="group/link inline-flex min-h-11 items-center gap-2 rounded-control border border-line px-3 text-sm text-secondary transition-[border-color,color] duration-(--duration-fast) ease-out-quart hover:border-tertiary"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="text-tertiary transition-transform duration-(--duration-fast) ease-out-quart group-hover/link:translate-y-0.5"
              >
                ↓
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
