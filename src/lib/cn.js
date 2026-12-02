/**
 * Joins class names, skipping falsy values.
 * Example: cn("base", isActive && "active", className)
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
