import { cn } from "@/lib/cn";

/**
 * Base card: the single card style for the interface.
 * - `as` sets the element ("div" by default; use "article" or "li" where
 *   semantics call for it).
 * - `interactive` adds hover feedback for cards that contain a link or action.
 * - `padded` (default true) applies the standard inner padding; set it to
 *   false for cards with edge-to-edge media, and pad the content inside.
 */
export default function Card({
  as: Tag = "div",
  interactive = false,
  padded = true,
  className,
  children,
  ...props
}) {
  return (
    <Tag
      className={cn(
        "rounded-card border border-line bg-surface",
        padded && "p-6",
        interactive &&
          "transition-[background-color,border-color] duration-(--duration-base) ease-out-quart hover:border-line-strong hover:bg-surface-raised",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
