import { cn } from "@/lib/cn";

/**
 * Clearly labelled stand-in for a missing image (never a stock or fake image).
 * - `label`: what is missing, for example "Profile photo".
 * - `decorative`: hide it from assistive technology when nearby text already
 *   names the content (for example inside a titled project card).
 */
export default function MediaPlaceholder({ label, decorative = false, className }) {
  const a11y = decorative
    ? { "aria-hidden": true }
    : { role: "img", "aria-label": `${label} placeholder` };

  return (
    <div
      {...a11y}
      className={cn(
        "placeholder-grid flex flex-col items-center justify-center gap-2 text-center",
        className,
      )}
    >
      <span className="font-mono text-label uppercase text-muted">{label}</span>
      <span className="font-mono text-label uppercase text-tertiary">Placeholder</span>
    </div>
  );
}
