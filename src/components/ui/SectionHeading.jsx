import { cn } from "@/lib/cn";

const HEADING_SIZES = {
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
};

/**
 * Reusable section heading: technical label line, heading, and lead text.
 * - `label` appears in Geist Mono above the heading, followed by a hairline
 *   that runs to the content edge; `index` (for example "02") is a
 *   decorative prefix hidden from assistive technology.
 * - Inside a <Reveal> below the fold, the hairline draws across and the
 *   title rises from a mask (`.heading-rule`, `.heading-title` in
 *   globals.css): the section's start is marked once, as it arrives.
 * - `as` sets the heading level ("h2" by default) and its matching size;
 *   `size="statement"` sets an h2 at the h1 size for a one-line statement
 *   (the About introduction) with a wider measure.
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
  size,
  className,
}) {
  const isStatement = size === "statement";
  const centered = align === "center";

  return (
    <header className={cn("flex flex-col gap-5", centered && "items-center text-center", className)}>
      {label && (
        <div className={cn("flex w-full items-center gap-4", centered && "max-w-reading")}>
          <p className="font-mono text-label whitespace-nowrap uppercase text-tertiary">
            {index && <span aria-hidden="true">{index} / </span>}
            {label}
          </p>
          <span aria-hidden="true" className="heading-rule h-px flex-1 bg-line" />
        </div>
      )}
      <div className={cn("flex flex-col gap-4", isStatement ? "max-w-5xl" : "max-w-3xl", centered && "items-center")}>
        <Heading
          id={id}
          className={cn("heading-title", isStatement ? "text-h1" : (HEADING_SIZES[Heading] ?? "text-h2"))}
        >
          {title}
        </Heading>
        {description && <p className="max-w-reading text-lead text-muted">{description}</p>}
      </div>
    </header>
  );
}
