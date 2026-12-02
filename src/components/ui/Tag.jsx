import { cn } from "@/lib/cn";

/**
 * Small Geist Mono label for technologies, interests, and similar metadata.
 * Renders an <li> by default so tags sit inside a <ul>.
 */
export default function Tag({ as: Element = "li", className, children, ...props }) {
  return (
    <Element
      className={cn(
        "rounded-control border border-line px-3 py-1.5 font-mono text-label uppercase text-secondary",
        className,
      )}
      {...props}
    >
      {children}
    </Element>
  );
}
