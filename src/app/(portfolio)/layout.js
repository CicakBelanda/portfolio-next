import SkipLink from "@/components/ui/SkipLink";

// Portfolio layout: wraps all public portfolio routes.
// Portfolio-specific UI (navbar, footer, custom cursor, intro, animation
// providers) is added here in later phases, never in the root layout.
// Every portfolio page renders <main id="main-content"> for the skip link.
export default function PortfolioLayout({ children }) {
  return (
    <>
      <SkipLink />
      {children}
    </>
  );
}
