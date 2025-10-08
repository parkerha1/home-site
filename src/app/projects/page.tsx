import { Metadata } from 'next';
import { projects } from '@/data/projects';
import { ProjectCard } from '@/components/ProjectCard';

export const metadata: Metadata = {
    title: 'Projects - Parker Harris',
    description: 'A collection of my recent projects and work',
};

export default function ProjectsPage() {
    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-12">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                    Projects
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                    A collection of things I&apos;ve built
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                ))}
            </div>

            {projects.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-gray-600 dark:text-gray-400">
                        No projects yet. Check back soon!
                    </p>
                </div>
            )}
        </div>
    );
}

