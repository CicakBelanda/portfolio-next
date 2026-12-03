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
 * Hover: subtle magnetic drift (desktop only), brighter border and surface,
 * and a Tertiary accent line drawing across the top edge.
 * The title links to the detail page; the link's hit area stretches over the
 * whole card, and the card shows the focus ring while the link has focus.
 */
export default function ProjectCard({ project, headingLevel: Heading = "h3" }) {
  const cardRef = useRef(null);
  useMagnetic(cardRef, { strength: 4 });

  const { title, summary, categoryNames, technologies, thumbnail, href } = project;

  return (
    <Card
      ref={cardRef}
      as="article"
      interactive
      padded={false}
      className="magnetic group relative flex h-full flex-col overflow-hidden has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-tertiary"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-px origin-left scale-x-0 bg-tertiary transition-transform duration-500 ease-out-quart group-hover:scale-x-100"
      />

      <div className="relative aspect-[16/10] border-b border-line bg-primary">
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
      </div>
    </Card>
  );
}
