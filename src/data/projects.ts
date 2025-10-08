import { Project } from '@/lib/types';

export const projects: Project[] = [
    {
        slug: 'example-project-1',
        title: 'Example Project 1',
        description: 'A showcase project demonstrating full-stack development with modern technologies.',
        tags: ['React', 'TypeScript', 'Next.js'],
        github: 'https://github.com/yourusername/project1',
        demo: 'https://project1.demo.com',
        featured: true,
    },
    {
        slug: 'example-project-2',
        title: 'Example Project 2',
        description: 'An innovative solution for solving complex problems with elegant architecture.',
        tags: ['Node.js', 'PostgreSQL', 'API'],
        github: 'https://github.com/yourusername/project2',
        featured: true,
    },
    {
        slug: 'example-project-3',
        title: 'Example Project 3',
        description: 'A creative tool built with attention to user experience and performance.',
        tags: ['React', 'Tailwind CSS', 'UI/UX'],
        demo: 'https://project3.demo.com',
        featured: false,
    },
];

