'use client';

import { useState, useEffect } from 'react';
import { Post } from '@/lib/types';
import { BlogCard } from '@/components/BlogCard';
import { SearchBar } from '@/components/SearchBar';
import { TagList } from '@/components/TagList';
import { NewsletterForm } from '@/components/NewsletterForm';

export default function BlogPage() {
    const [allPosts, setAllPosts] = useState<Post[]>([]);
    const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
    const [allTags, setAllTags] = useState<string[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTag, setSelectedTag] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Fetch posts and tags on mount
        fetch('/api/blog/posts')
            .then((res) => res.json())
            .then((data) => {
                setAllPosts(data.posts);
                setFilteredPosts(data.posts);
                setAllTags(data.tags);
                setIsLoading(false);
            })
            .catch((error) => {
                console.error('Error fetching posts:', error);
                setIsLoading(false);
            });
    }, []);

    useEffect(() => {
        // Filter posts based on search and tag
        let filtered = allPosts;

        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter((post) => {
                const titleMatch = post.frontMatter.title.toLowerCase().includes(query);
                const descriptionMatch = post.frontMatter.description.toLowerCase().includes(query);
                const tagMatch = post.frontMatter.tags.some((tag) =>
                    tag.toLowerCase().includes(query)
                );
                return titleMatch || descriptionMatch || tagMatch;
            });
        }

        if (selectedTag) {
            filtered = filtered.filter((post) =>
                post.frontMatter.tags.includes(selectedTag)
            );
        }

        setFilteredPosts(filtered);
    }, [searchQuery, selectedTag, allPosts]);

    if (isLoading) {
        return (
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="animate-pulse space-y-4">
                    <div className="h-12 bg-gray-200 dark:bg-gray-800 rounded w-1/3"></div>
                    <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded w-1/2"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-12">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                    Blog
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                    Thoughts on software development, design, and technology
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* Search */}
                    <SearchBar
                        value={searchQuery}
                        onChange={setSearchQuery}
                        placeholder="Search posts..."
                    />

                    {/* Tags */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                            Filter by tag
                        </h3>
                        <TagList
                            tags={allTags}
                            selectedTag={selectedTag}
                            onTagSelect={setSelectedTag}
                        />
                    </div>

                    {/* Posts */}
                    <div className="space-y-6">
                        {filteredPosts.length === 0 ? (
                            <p className="text-gray-600 dark:text-gray-400 text-center py-8">
                                No posts found. Try adjusting your search or filters.
                            </p>
                        ) : (
                            filteredPosts.map((post) => (
                                <BlogCard key={post.slug} post={post} />
                            ))
                        )}
                    </div>
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1">
                    <div className="sticky top-8">
                        <NewsletterForm />
                    </div>
                </div>
            </div>
        </div>
    );
}

