import Reveal from "@/components/animations/Reveal";
import ProjectsGallery from "@/components/projects/ProjectsGallery";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getProjectGallery } from "@/services/projects";

/** Projects (PRD Section 4.4): filterable gallery of published projects. */
export default function Projects() {
  const { projects, categories } = getProjectGallery();

  return (
    <Section id="projects" labelledBy="projects-title" className="border-t border-line">
      <Container className="flex flex-col gap-12">
        <Reveal index={0}>
          <SectionHeading
            id="projects-title"
            index="02"
            label="Projects"
            title="Selected projects"
            description="Machine learning and iOS work, filterable by category."
          />
        </Reveal>
        <Reveal index={1}>
          <ProjectsGallery projects={projects} categories={categories} />
        </Reveal>
      </Container>
    </Section>
  );
}
