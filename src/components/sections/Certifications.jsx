import Image from "next/image";
import Reveal from "@/components/animations/Reveal";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getCertifications } from "@/services/credentials";

/**
 * Certifications (PRD Section 4.9). Shows only verified certifications; with
 * none listed, a clear empty state is shown instead of example credentials.
 */
export default function Certifications() {
  const certifications = getCertifications();

  return (
    <Section id="certifications" labelledBy="certifications-title" continues className="ground-alt">
      <Container className="flex flex-col gap-12">
        <Reveal index={0}>
          <SectionHeading
            id="certifications-title"
            index="07"
            label="Certifications"
            title="Certifications"
            description="Professional certifications and credentials."
          />
        </Reveal>

        {certifications.length === 0 ? (
          <Reveal index={1}>
            <div className="placeholder-grid flex flex-col gap-2 rounded-card border border-dashed border-line-strong p-6 sm:p-8">
              <p className="font-mono text-label uppercase text-tertiary">No certifications listed yet</p>
              <p className="text-sm text-muted">Verified certifications will appear here once they are added.</p>
            </div>
          </Reveal>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((certification, index) => (
              <Reveal as="li" key={certification.id} index={index % 3} className="flex">
                <Card as="article" className="flex w-full flex-col gap-4">
                  {certification.image && (
                    <Image
                      src={certification.image.src}
                      alt={certification.image.alt}
                      width={640}
                      height={400}
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="aspect-[16/10] w-full rounded-control border border-line object-cover"
                    />
                  )}
                  <h3 className="text-h3">{certification.title}</h3>
                  <p className="text-sm text-muted">
                    {certification.issuer}
                    {certification.issued && <span> · {certification.issued}</span>}
                  </p>
                  {certification.credentialUrl && (
                    <a
                      href={certification.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex min-h-11 items-center gap-2 self-start text-sm text-tertiary underline-offset-4 hover:underline"
                    >
                      View credential
                      <span aria-hidden="true">↗</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  )}
                </Card>
              </Reveal>
            ))}
          </ul>
        )}
      </Container>
    </Section>
  );
}
