import Reveal from "@/components/animations/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import SocialIconLinks from "@/components/ui/SocialIconLinks";
import { getContactContent } from "@/services/contact";
import { getSocialLinks } from "@/services/site";

/**
 * Get in Touch (PRD Section 4.10): invitation, contact links, and the form.
 * Email and social links render only when real URLs exist (src/data/social.js).
 */
export default function Contact() {
  const { title, description } = getContactContent();
  const socialLinks = getSocialLinks();

  return (
    <Section id="contact" labelledBy="contact-title" className="ground-halo">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <Reveal index={0}>
            <SectionHeading
              id="contact-title"
              index="08"
              label="Get in touch"
              title={title}
              description={description}
            />
          </Reveal>

          {socialLinks.length > 0 && (
            <Reveal index={1} className="flex flex-col gap-3">
              <h3 className="font-mono text-label uppercase text-muted">Elsewhere</h3>
              <SocialIconLinks links={socialLinks} label="Contact links" />
            </Reveal>
          )}
        </div>

        <Reveal index={1} className="lg:col-span-7">
          <Card as="div" className="sm:p-8">
            <ContactForm />
          </Card>
        </Reveal>
      </Container>
    </Section>
  );
}
