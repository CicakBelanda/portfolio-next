import CustomCursor from "@/components/animations/CustomCursor";
import ScrollProgress from "@/components/animations/ScrollProgress";
import SiteIntro from "@/components/animations/SiteIntro";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import SkipLink from "@/components/ui/SkipLink";
import { getPrimaryNavigation, getSiteProfile } from "@/services/site";

// Portfolio layout: wraps all public portfolio routes.
// Portfolio-specific UI (intro, navbar, footer, scroll progress, custom
// cursor) lives here, never in the root layout, so admin pages never load it.
// SiteIntro comes first so its inline script runs before the page paints.
// Every portfolio page renders <main id="main-content"> for the skip link.
export default function PortfolioLayout({ children }) {
  const navigation = getPrimaryNavigation();
  const { name, title } = getSiteProfile();

  return (
    <>
      <SiteIntro name={name} title={title} />
      <div aria-hidden="true" className="site-rails">
        <div />
      </div>
      <SkipLink />
      <ScrollProgress />
      <Navbar items={navigation} siteName={name} />
      {children}
      <Footer />
      <CustomCursor />
    </>
  );
}
