import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';

export default function ProjectSection() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-10 max-w-6xl mx-auto">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 dark:text-gray-100 mb-12">
        我的项目
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
