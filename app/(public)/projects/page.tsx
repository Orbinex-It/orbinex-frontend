import { ProjectsHero } from "@/modules/projects/components/ProjectsHero";
import { projectsMetadata } from "@/modules/projects/data/projects";

export const metadata = projectsMetadata;

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
    </>
  );
}
