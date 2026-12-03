import { cn } from "@/lib/cn";

/**
 * A page section with the shared vertical rhythm.
 * Pass `labelledBy` with the id of the section's heading so assistive
 * technology announces the section by name.
 * `continues` drops the top padding for a section that continues the ground
 * of the one before it (for example Publications after Education), so related
 * sections read as one band.
 */
export default function Section({
  id,
  labelledBy,
  continues = false,
  className,
  children,
  ...props
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(continues ? "pb-section" : "py-section", className)}
      {...props}
    >
      {children}
    </section>
  );
}
