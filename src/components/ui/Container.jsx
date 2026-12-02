import { cn } from "@/lib/cn";

const SIZES = {
  site: "max-w-site",
  reading: "max-w-reading",
};

/**
 * Centers content with the shared page gutter.
 * size: "site" (default, 1280px) or "reading" (672px, long-form text).
 */
export default function Container({
  as: Tag = "div",
  size = "site",
  className,
  children,
  ...props
}) {
  return (
    <Tag
      className={cn("mx-auto w-full px-gutter", SIZES[size], className)}
      {...props}
    >
      {children}
    </Tag>
  );
}
