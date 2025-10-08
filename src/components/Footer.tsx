import { socials } from '@/data/socials';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Github,
    Linkedin,
    Twitter,
    Mail,
};

export function Footer() {
    return (
        <footer className="border-t border-gray-200 dark:border-gray-800 mt-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col items-center space-y-6">
                    <div className="flex space-x-6">
                        {socials.map((social) => {
                            const Icon = iconMap[social.icon];
                            return (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                                    aria-label={social.name}
                                >
                                    {Icon && <Icon className="h-5 w-5" />}
                                </a>
                            );
                        })}
                    </div>

                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        © {new Date().getFullYear()} Parker Harris. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

