import { cacheLife } from "next/cache";
import Magnetic from "@/components/animations/Magnetic";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SocialIconLinks from "@/components/ui/SocialIconLinks";
import { getSiteProfile, getSocialLinks } from "@/services/site";

// The year is read inside a cached function so the footer can still be
// prerendered with Cache Components enabled. The "days" profile refreshes it
// once a day, instead of the default 15 minutes.
async function getCopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

/**
 * Minimal footer (PRD Section 4.11): copyright, social links, back to top.
 * Social links appear only once real URLs exist in src/data/social.js.
 */
export default async function Footer() {
  const { name } = getSiteProfile();
  const socialLinks = getSocialLinks();
  const year = await getCopyrightYear();

  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <p className="font-mono text-label uppercase text-muted">
          © {year} {name}
        </p>

        <SocialIconLinks links={socialLinks} />

        <Magnetic className="self-start md:self-auto">
          <Button href="#main-content" variant="secondary">
            Back to Top
            <span aria-hidden="true">↑</span>
          </Button>
        </Magnetic>
      </Container>
    </footer>
  );
}
