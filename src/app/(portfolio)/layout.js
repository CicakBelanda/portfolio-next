import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import SkipLink from "@/components/ui/SkipLink";
import { getPrimaryNavigation, getSiteProfile } from "@/services/site";

// Portfolio layout: wraps all public portfolio routes.
// Portfolio-specific UI (navbar, footer, and later the custom cursor, intro,
// and animation providers) lives here, never in the root layout.
// Every portfolio page renders <main id="main-content"> for the skip link.
export default function PortfolioLayout({ children }) {
  const navigation = getPrimaryNavigation();
  const { name } = getSiteProfile();

  return (
    <>
      <SkipLink />
      <Navbar items={navigation} siteName={name} />
      {children}
      <Footer />
    </>
  );
}
