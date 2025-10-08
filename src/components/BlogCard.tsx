import Link from 'next/link';
import { format } from 'date-fns';
import { Post } from '@/lib/types';
import { Clock } from 'lucide-react';

interface BlogCardProps {
    post: Post;
}

export function BlogCard({ post }: BlogCardProps) {
    const { slug, frontMatter, readingTime } = post;

    return (
        <Link href={`/blog/${slug}`}>
            <article className="group p-6 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-gray-300 dark:hover:border-gray-700 transition-colors">
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
                    <time dateTime={frontMatter.date}>
                        {format(new Date(frontMatter.date), 'MMMM d, yyyy')}
                    </time>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{readingTime}</span>
                    </div>
                </div>

                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {frontMatter.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {frontMatter.description}
                </p>

                <div className="flex flex-wrap gap-2">
                    {frontMatter.tags.map((tag) => (
                        <span
                            key={tag}
                            className="px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </article>
        </Link>
    );
}

