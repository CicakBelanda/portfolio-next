import { certifications } from "@/data/certifications";
import { educationEntries } from "@/data/education";
import { publications, researchAreas } from "@/data/publications";
import { formatMonth, formatPeriod } from "@/lib/dates";

// Data-access layer for Education, Publications, and Certifications
// (PRD Sections 4.7–4.9).

const byOrder = (a, b) => a.order - b.order;

export function getEducation() {
  return [...educationEntries].sort(byOrder).map((entry) => ({
    id: entry.id,
    institution: entry.institution,
    location: entry.location,
    degree: entry.degree,
    period: formatPeriod(entry.start, entry.end, { isExpected: entry.isExpected }),
    facts: entry.facts,
    achievements: entry.achievements,
    research: entry.research,
  }));
}

/**
 * Publications with a resolved link (DOI first, then URL) and a
 * `isPlaceholder` flag for records still awaiting bibliographic details.
 */
export function getPublications() {
  return {
    researchAreas,
    items: [...publications].sort(byOrder).map((publication) => ({
      id: publication.id,
      title: publication.title,
      authors: publication.authors,
      venue: publication.venue,
      publisher: publication.publisher ?? null,
      published: formatMonth(publication.published) ?? (publication.year ? String(publication.year) : null),
      year: publication.year,
      description: publication.description,
      indexing: publication.indexing,
      href: publication.doi ? `https://doi.org/${publication.doi}` : publication.url,
      linkLabel: publication.doi ? `DOI ${publication.doi}` : "View publication",
      isPlaceholder: publication.isPlaceholder,
    })),
  };
}

export function getCertifications() {
  return [...certifications]
    .filter((certification) => !certification.isPlaceholder)
    .sort(byOrder)
    .map((certification) => ({
      id: certification.id,
      title: certification.title,
      issuer: certification.issuer,
      issued: formatMonth(certification.issued),
      credentialUrl: certification.credentialUrl,
      image: certification.image,
    }));
}
