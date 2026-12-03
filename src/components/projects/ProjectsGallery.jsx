"use client";

import { useState } from "react";
import ProjectCard from "@/components/projects/ProjectCard";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { cn } from "@/lib/cn";

const ALL = "all";

const FILTER_BUTTON =
  "inline-flex min-h-11 items-center gap-2 rounded-control border px-4 font-mono text-label uppercase " +
  "transition-[background-color,border-color,color] duration-(--duration-fast) ease-out-quart";

/**
 * Filterable project grid.
 * - `projects`: published projects from the projects service.
 * - `categories`: filterable categories with counts. "All projects" is
 *   always available.
 * Filtering happens in place (no reload). After the first filter change,
 * cards animate in with a short stagger (CSS, disabled under reduced motion).
 */
export default function ProjectsGallery({ projects, categories }) {
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [hasFiltered, setHasFiltered] = useState(false);

  if (projects.length === 0) {
    return (
      <Card className="flex flex-col items-start gap-3">
        <p className="font-mono text-label uppercase text-tertiary">No projects yet</p>
        <p className="text-muted">Published projects will appear here.</p>
      </Card>
    );
  }

  const visibleProjects =
    activeCategory === ALL
      ? projects
      : projects.filter((project) => project.categoryIds.includes(activeCategory));

  const filters = [{ id: ALL, name: "All projects", count: projects.length }, ...categories];

  function selectCategory(id) {
    setActiveCategory(id);
    setHasFiltered(true);
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {filters.map((filter) => {
            const isActive = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => selectCategory(filter.id)}
                className={cn(
                  FILTER_BUTTON,
                  isActive
                    ? "border-tertiary bg-tertiary text-primary"
                    : "border-line text-muted hover:border-line-strong hover:text-secondary",
                )}
              >
                {filter.name}
                <span aria-hidden="true" className={isActive ? "text-primary" : "text-muted"}>
                  {String(filter.count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className="font-mono text-label uppercase text-muted">
          Showing {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}
        </p>
      </div>

      {visibleProjects.length === 0 ? (
        <Card className="flex flex-col items-start gap-4">
          <p className="font-mono text-label uppercase text-tertiary">No projects in this category yet</p>
          <Button variant="secondary" onClick={() => selectCategory(ALL)}>
            Show All Projects
          </Button>
        </Card>
      ) : (
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <li
              key={hasFiltered ? `${activeCategory}-${project.id}` : project.id}
              className={hasFiltered ? "card-enter" : undefined}
              style={{ "--card-index": index }}
            >
              <ProjectCard project={project} number={index + 1} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
