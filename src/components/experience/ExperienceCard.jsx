"use client";

import { useId, useState } from "react";
import Tag from "@/components/ui/Tag";
import { cn } from "@/lib/cn";

/**
 * Expandable experience card (PRD Section 4.6).
 * The role and organization form a disclosure button (aria-expanded,
 * aria-controls). Period, location, and summary stay visible; the panel holds
 * responsibilities and technologies. The panel opens with a CSS height
 * transition (`.expand-panel` in globals.css, instant under reduced motion)
 * and is `inert` while closed, so hidden content is not focusable or announced.
 */
export default function ExperienceCard({ entry, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const baseId = useId();
  const buttonId = `${baseId}-toggle`;
  const panelId = `${baseId}-panel`;

  return (
    <article
      data-open={isOpen}
      className="rounded-card border border-line bg-surface transition-[background-color,border-color] duration-(--duration-base) ease-out-quart hover:border-line-strong data-[open=true]:border-line-strong data-[open=true]:bg-surface-raised"
    >
      <h3 className="text-h3">
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
          className="group/toggle flex w-full items-start justify-between gap-4 rounded-card px-5 pt-5 text-left sm:px-6 sm:pt-6"
        >
          <span className="flex min-w-0 flex-col gap-1">
            <span>{entry.role}</span>
            <span className="text-base font-normal text-muted">{entry.organization}</span>
          </span>
          <span
            aria-hidden="true"
            className="relative mt-1 grid size-8 shrink-0 place-items-center rounded-control border border-line transition-[border-color,background-color] duration-(--duration-fast) ease-out-quart group-hover/toggle:border-tertiary"
          >
            <span className="absolute h-px w-3 bg-secondary" />
            <span
              className={cn(
                "absolute h-3 w-px bg-secondary transition-transform duration-(--duration-base) ease-out-quart",
                isOpen && "scale-y-0",
              )}
            />
          </span>
        </button>
      </h3>

      <div className="flex flex-col gap-3 px-5 pt-3 pb-5 sm:px-6 sm:pb-6">
        <p className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-label uppercase text-muted">
          <span className="md:hidden">{entry.period}</span>
          {entry.location && <span>{entry.location}</span>}
          {entry.typeLabel && <span className="text-tertiary">{entry.typeLabel}</span>}
        </p>
        <p className="max-w-reading text-sm text-secondary">{entry.summary}</p>
      </div>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        data-open={isOpen}
        inert={!isOpen}
        className="expand-panel"
      >
        <div>
          <div className="flex flex-col gap-6 border-t border-line px-5 py-5 sm:px-6 sm:py-6">
            <div className="flex flex-col gap-3">
              <h4 className="font-mono text-label uppercase text-muted">Responsibilities</h4>
              <ul className="flex max-w-reading flex-col gap-3">
                {entry.responsibilities.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-muted">
                    <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-tertiary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {entry.technologies.length > 0 && (
              <div className="flex flex-col gap-3">
                <h4 className="font-mono text-label uppercase text-muted">Technologies</h4>
                <ul className="flex flex-wrap gap-2">
                  {entry.technologies.map((technology) => (
                    <Tag key={technology}>{technology}</Tag>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
