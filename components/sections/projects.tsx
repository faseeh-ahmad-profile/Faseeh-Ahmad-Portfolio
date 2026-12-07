import { flagship, projectFilters, projects } from "@/data/projects";
import { Reveal } from "@/components/motion/reveal";
import { ProjectExplorer } from "@/components/projects/project-explorer";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative isolate py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[28rem] bg-linear-to-b from-surface to-canvas"
      />
      <Container>
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Projects"
            titleId="projects-title"
            title="Selected work"
            description={`${projects.length} projects across EdTech, web and mobile. Each card covers the problem, what I built and what changed.`}
          />
        </Reveal>
        <ProjectExplorer projects={projects} flagship={flagship} filters={projectFilters} />
      </Container>
    </section>
  );
}
