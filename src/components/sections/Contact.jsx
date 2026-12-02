import Reveal from "@/components/animations/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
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
    <Section id="contact" labelledBy="contact-title" className="border-t border-line">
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
              <ul className="flex flex-col divide-y divide-line border-y border-line">
                {socialLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="group/social flex min-h-12 items-center justify-between gap-4 text-secondary transition-[color] duration-(--duration-fast) ease-out-quart hover:text-tertiary"
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className="text-muted transition-[translate,color] duration-(--duration-fast) ease-out-quart group-hover/social:translate-x-1 group-hover/social:text-tertiary"
                      >
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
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
