"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import Card from "@/components/ui/Card";
import MediaPlaceholder from "@/components/ui/MediaPlaceholder";
import Tag from "@/components/ui/Tag";
import useMagnetic from "@/hooks/useMagnetic";

/**
 * Project card for the gallery (PRD Sections 4.4 and 5.6).
 * Hover (desktop): the card lifts 2px on top of its magnetic drift, the
 * border and surface brighten, a Tertiary line draws across the top edge,
 * the thumbnail zooms to 1.03 inside its frame, and the "View case study"
 * arrow steps 3px. `number` shows the card's position in the gallery.
 * The title links to the detail page; the link's hit area stretches over the
 * whole card, and the card shows the focus ring while the link has focus.
 */
export default function ProjectCard({ project, number, headingLevel: Heading = "h3" }) {
  const cardRef = useRef(null);
  useMagnetic(cardRef, { strength: 4 });

  const { title, summary, categoryNames, technologies, thumbnail, href } = project;

  return (
    <Card
      ref={cardRef}
      as="article"
      interactive
      padded={false}
      className="magnetic lift group relative flex h-full flex-col overflow-hidden has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-tertiary"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-px origin-left scale-x-0 bg-tertiary transition-transform duration-500 ease-out-quart group-hover:scale-x-100"
      />

      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-primary">
        <div className="absolute inset-0 transition-transform duration-[600ms] ease-out-quart group-hover:scale-[1.03]">
          {thumbnail ? (
            <Image
              src={thumbnail.src}
              alt={thumbnail.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <MediaPlaceholder label="Project thumbnail" decorative className="absolute inset-0" />
          )}
        </div>
        {number && (
          <span
            aria-hidden="true"
            className="absolute top-3 left-3 rounded-control border border-line bg-primary/85 px-2 py-1 font-mono text-label text-secondary tabular-nums"
          >
            {String(number).padStart(2, "0")}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        {categoryNames.length > 0 && (
          <p className="font-mono text-label uppercase text-tertiary">
            {categoryNames.join(" · ")}
          </p>
        )}
        <Heading className="text-h3">
          {href ? (
            <Link
              href={href}
              transitionTypes={["project-open"]}
              className="after:absolute after:inset-0 after:z-20 focus-visible:outline-none"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </Heading>
        <p className="text-sm text-muted">{summary}</p>

        {technologies.length > 0 && (
          <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-2 pt-2">
            {technologies.map((technology) => (
              <Tag key={technology}>{technology}</Tag>
            ))}
          </ul>
        )}

        {href && (
          <span
            aria-hidden="true"
            className="flex items-center justify-between border-t border-line pt-4 font-mono text-label uppercase text-muted transition-[color] duration-(--duration-fast) ease-out-quart group-hover:text-tertiary"
          >
            View case study
            <span className="transition-transform duration-(--duration-fast) ease-out-quart group-hover:translate-x-[3px]">
              →
            </span>
          </span>
        )}
      </div>
    </Card>
  );
}
