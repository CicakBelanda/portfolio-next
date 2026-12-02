/**
 * First focusable element on the page. Hidden until it receives keyboard
 * focus, then shown above all other content.
 */
export default function SkipLink({
  href = "#main-content",
  children = "Skip to content",
}) {
  return (
    <a
      href={href}
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-control focus:bg-tertiary focus:px-4 focus:text-sm focus:font-medium focus:text-primary"
    >
      {children}
    </a>
  );
}
