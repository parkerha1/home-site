import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getAllPosts, getPostBySlug } from '@/lib/mdx';
import { MDXComponents } from '@/components/MDXComponents';
import { LikeButton } from '@/components/LikeButton';
import { NewsletterForm } from '@/components/NewsletterForm';
import { Clock, Calendar } from 'lucide-react';

// ISR: Revalidate every hour
export const revalidate = 3600;

interface BlogPostPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const posts = await getAllPosts();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
    const { slug } = await params;
    const post = await getPostBySlug(slug);

    if (!post) {
        return {
            title: 'Post Not Found',
        };
    }

    return {
        title: `${post.frontMatter.title} - Parker Harris`,
        description: post.frontMatter.description,
    };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const { slug } = await params;
    const post = await getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    const { frontMatter, content, readingTime } = post;

    return (
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Header */}
            <header className="mb-8">
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                    {frontMatter.title}
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-6">
                    <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4" />
                        <time dateTime={frontMatter.date}>
                            {format(new Date(frontMatter.date), 'MMMM d, yyyy')}
                        </time>
                    </div>
                    <span>•</span>
                    <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>{readingTime}</span>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                    {frontMatter.tags.map((tag) => (
                        <span
                            key={tag}
                            className="px-3 py-1 text-sm font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <p className="text-lg text-gray-600 dark:text-gray-400">
                    {frontMatter.description}
                </p>
            </header>

            {/* Content */}
            <div className="prose prose-gray dark:prose-invert max-w-none mb-12">
                <MDXRemote source={content} components={MDXComponents} />
            </div>

            {/* Like Button */}
            <div className="flex justify-center mb-12">
                <LikeButton slug={slug} />
            </div>

            {/* Newsletter */}
            <div className="mt-12">
                <NewsletterForm />
            </div>
        </article>
    );
}

