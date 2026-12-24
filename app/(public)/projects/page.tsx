<<<<<<< HEAD
export default function ProjectsPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-4">Projects</h1>
      <p className="text-lg mb-8">
        Explore our diverse range of projects that showcase our expertise and
        commitment to excellence. Each project reflects our dedication to
        delivering high-quality solutions tailored to our clients' needs.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-white shadow-md rounded p-6">
          <h2 className="text-2xl font-semibold mb-4">Project One</h2>
          <p className="text-gray-700 mb-4">
            This project involved developing a comprehensive web application
            that streamlined business operations for our client, resulting in
            increased efficiency and productivity.
          </p>
          <a href="#" className="text-blue-500 hover:underline">
            Learn More
          </a>
        </div>
        <div className="bg-white shadow-md rounded p-6">
          <h2 className="text-2xl font-semibold mb-4">Project Two</h2>
          <p className="text-gray-700 mb-4">
            In this project, we designed and implemented a mobile application
            that enhanced user engagement and provided a seamless experience
            across multiple platforms.
          </p>
          <a href="#" className="text-blue-500 hover:underline">
            Learn More
          </a>
        </div>
        <div className="bg-white shadow-md rounded p-6">
          <h2 className="text-2xl font-semibold mb-4">Project Three</h2>
          <p className="text-gray-700 mb-4">
            Our team worked on a data analytics project that leveraged advanced
            algorithms to provide actionable insights, helping our client make
            informed business decisions.
          </p>
          <a href="#" className="text-blue-500 hover:underline">
            Learn More
          </a>
        </div>
      </div>
    </div>
=======
import { ProjectsHero } from "@/modules/projects/components/ProjectsHero";
import { projectsMetadata } from "@/modules/projects/data/projects";

export const metadata = projectsMetadata;

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
    </>
>>>>>>> c2ca048 (projects and contact page design)
  );
}
