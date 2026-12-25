import { AllProjects } from "@/modules/projects/components/AllProjects";
import { FeaturedProjects } from "@/modules/projects/components/FeaturedProjects";
import { ProjectsCTA } from "@/modules/projects/components/ProjectsCTA";
import { ProjectsHero } from "@/modules/projects/components/ProjectsHero";
import { projectsMetadata } from "@/modules/projects/data/projects";

export const metadata = projectsMetadata;

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <FeaturedProjects />
      <AllProjects />
      <ProjectsCTA />
    </>
  );
}
