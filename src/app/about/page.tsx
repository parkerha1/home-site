import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About - Parker Harris',
    description: 'Learn more about me, my background, and what I do',
};

export default function AboutPage() {
    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
                About Me
            </h1>

            <div className="prose prose-gray dark:prose-invert max-w-none">
                <p className="text-lg text-gray-700 dark:text-gray-300 leading-8 mb-6">
                    Hi there! I&apos;m a software developer with a passion for creating elegant solutions to complex problems.
                    I specialize in web development, working with modern technologies like React, Next.js, and TypeScript.
                </p>

                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
                    What I Do
                </h2>
                <p className="text-gray-700 dark:text-gray-300 leading-8 mb-6">
                    I build full-stack web applications with a focus on user experience, performance, and maintainability.
                    My work spans from crafting pixel-perfect user interfaces to architecting scalable backend systems.
                </p>

                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
                    Technologies I Work With
                </h2>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 mb-6">
                    <li>Frontend: React, Next.js, TypeScript, Tailwind CSS</li>
                    <li>Backend: Node.js, Express, PostgreSQL, MongoDB</li>
                    <li>Tools: Git, Docker, AWS, Vercel</li>
                    <li>Practices: Test-Driven Development, CI/CD, Agile Methodologies</li>
                </ul>

                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
                    Beyond Code
                </h2>
                <p className="text-gray-700 dark:text-gray-300 leading-8 mb-6">
                    When I&apos;m not coding, you can find me exploring new technologies, contributing to open source projects,
                    or sharing my knowledge through blog posts and tutorials. I believe in continuous learning and giving back
                    to the developer community.
                </p>

                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
                    Get in Touch
                </h2>
                <p className="text-gray-700 dark:text-gray-300 leading-8 mb-6">
                    I&apos;m always interested in hearing about new projects and opportunities. Feel free to reach out through
                    any of the social links in the footer, or send me an email. I&apos;d love to hear from you!
                </p>
            </div>
        </div>
    );
}

