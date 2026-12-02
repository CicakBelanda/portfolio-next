import { cn } from "@/lib/cn";

const HEADING_SIZES = {
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
};

/**
 * Reusable section heading: optional technical label, heading, and lead text.
 * - `label` appears in Geist Mono above the heading; `index` (for example
 *   "02") is a decorative prefix hidden from assistive technology.
 * - `as` sets the heading level ("h2" by default) and its matching size.
 * - `id` goes on the heading so the section can reference it with
 *   aria-labelledby.
 */
export default function SectionHeading({
  as: Heading = "h2",
  id,
  index,
  label,
  title,
  description,
  align = "start",
  className,
}) {
  return (
    <header
      className={cn(
        "flex max-w-reading flex-col gap-4",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      {label && (
        <p className="font-mono text-label uppercase text-tertiary">
          {index && <span aria-hidden="true">{index} / </span>}
          {label}
        </p>
      )}
      <Heading id={id} className={HEADING_SIZES[Heading] ?? "text-h2"}>
        {title}
      </Heading>
      {description && <p className="text-lead text-muted">{description}</p>}
    </header>
  );
}
