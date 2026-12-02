import { cn } from "@/lib/cn";

/**
 * A page section with the shared vertical rhythm.
 * Pass `labelledBy` with the id of the section's heading so assistive
 * technology announces the section by name.
 */
export default function Section({
  id,
  labelledBy,
  className,
  children,
  ...props
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("py-section", className)}
      {...props}
    >
      {children}
    </section>
  );
}
