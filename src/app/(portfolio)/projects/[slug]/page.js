import { notFound } from "next/navigation";
import PageTransition from "@/components/animations/PageTransition";
import ProjectDetail from "@/components/projects/ProjectDetail";
import {
  getProjectBySlug,
  getPublishedProjectSlugs,
  getRelatedProjects,
} from "@/services/projects";

// Prerender every published project. With Cache Components this must return
// at least one entry, so an empty collection uses a sentinel slug that
// resolves to the not-found page. Unknown and draft slugs also render
// not-found (the service only returns published projects).
export async function generateStaticParams() {
  const slugs = getPublishedProjectSlugs();
  if (slugs.length === 0) return [{ slug: "__no-published-projects__" }];
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
    // Draft or incomplete content should not be indexed.
    robots: project.isPlaceholder ? { index: false, follow: true } : undefined,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <PageTransition>
      <ProjectDetail project={project} relatedProjects={getRelatedProjects(slug)} />
    </PageTransition>
  );
}
