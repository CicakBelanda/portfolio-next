import Link from "next/link";
import { cn } from "@/lib/cn";

const BASE =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-control font-medium " +
  "transition-[background-color,border-color,color,translate,scale] duration-(--duration-fast) ease-out-quart " +
  // Steps up 1px on hover and presses 1px down on click (hover is fine-pointer only).
  "hover:-translate-y-px active:translate-y-px active:scale-[0.985] " +
  "disabled:pointer-events-none disabled:opacity-50 " +
  "aria-disabled:pointer-events-none aria-disabled:opacity-50";

const VARIANTS = {
  // Orange surface always carries dark text (PRD Section 3.2).
  primary: "bg-tertiary text-primary hover:bg-tertiary-hover",
  secondary:
    "border border-line-strong text-secondary hover:border-secondary hover:bg-surface-raised",
};

const SIZES = {
  md: "px-4 text-sm",
  lg: "min-h-12 px-6 text-base",
};

/**
 * Button or link styled as a button.
 * - With `href`: renders a Next.js Link for internal paths ("/..." or "#..."),
 *   or a plain <a> for external URLs and downloads.
 * - Without `href`: renders a <button> (type="button" unless overridden).
 * variant: "primary" | "secondary"; size: "md" | "lg".
 */
export default function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}) {
  const classes = cn(BASE, VARIANTS[variant], SIZES[size], className);

  if (href) {
    const isInternal = href.startsWith("/") || href.startsWith("#");

    if (isInternal && !props.download) {
      return (
        <Link href={href} className={classes} {...props}>
          {children}
        </Link>
      );
    }

    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
