import { ProjectCard } from "./ProjectCard";
import type { Project } from "@/types/project";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <li key={project.slug}>
          <ProjectCard
            project={project}
            linkLabel="View Project"
            headingLevel="h2"
            eager={index === 0}
          />
        </li>
      ))}
    </ul>
  );
}
