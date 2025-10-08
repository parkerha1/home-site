import { Project } from '@/lib/types';
import { ExternalLink, Github } from 'lucide-react';

interface ProjectCardProps {
    project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
    return (
        <article className="p-6 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-gray-300 dark:hover:border-gray-700 transition-colors">
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                {project.title}
            </h3>

            <p className="text-gray-600 dark:text-gray-400 mb-4">
                {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                    <span
                        key={tag}
                        className="px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded"
                    >
                        {tag}
                    </span>
                ))}
            </div>

            <div className="flex space-x-4">
                {project.github && (
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                    >
                        <Github className="h-4 w-4" />
                        <span>Code</span>
                    </a>
                )}
                {project.demo && (
                    <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                    >
                        <ExternalLink className="h-4 w-4" />
                        <span>Demo</span>
                    </a>
                )}
            </div>
        </article>
    );
}

