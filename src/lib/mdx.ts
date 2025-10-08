import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import { Post, FrontMatter } from './types';

const contentDirectory = path.join(process.cwd(), 'content/blog');

export async function getAllPosts(): Promise<Post[]> {
    // Ensure directory exists
    if (!fs.existsSync(contentDirectory)) {
        return [];
    }

    const fileNames = fs.readdirSync(contentDirectory);

    const posts = fileNames
        .filter(fileName => fileName.endsWith('.mdx'))
        .map(fileName => {
            const slug = fileName.replace(/\.mdx$/, '');
            const fullPath = path.join(contentDirectory, fileName);
            const fileContents = fs.readFileSync(fullPath, 'utf8');
            const { data, content } = matter(fileContents);

            return {
                slug,
                frontMatter: data as FrontMatter,
                content,
                readingTime: readingTime(content).text,
            };
        })
        .filter(post => post.frontMatter.published !== false)
        .sort((a, b) => {
            const dateA = new Date(a.frontMatter.date);
            const dateB = new Date(b.frontMatter.date);
            return dateB.getTime() - dateA.getTime();
        });

    return posts;
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
    try {
        const fullPath = path.join(contentDirectory, `${slug}.mdx`);
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const { data, content } = matter(fileContents);

        return {
            slug,
            frontMatter: data as FrontMatter,
            content,
            readingTime: readingTime(content).text,
        };
    } catch {
        return null;
    }
}

export async function getPostsByTag(tag: string): Promise<Post[]> {
    const allPosts = await getAllPosts();
    return allPosts.filter(post =>
        post.frontMatter.tags.includes(tag)
    );
}

export async function getAllTags(): Promise<string[]> {
    const allPosts = await getAllPosts();
    const tags = new Set<string>();

    allPosts.forEach(post => {
        post.frontMatter.tags.forEach(tag => tags.add(tag));
    });

    return Array.from(tags).sort();
}

export async function searchPosts(query: string): Promise<Post[]> {
    const allPosts = await getAllPosts();
    const lowercaseQuery = query.toLowerCase();

    return allPosts.filter(post => {
        const titleMatch = post.frontMatter.title.toLowerCase().includes(lowercaseQuery);
        const descriptionMatch = post.frontMatter.description.toLowerCase().includes(lowercaseQuery);
        const contentMatch = post.content.toLowerCase().includes(lowercaseQuery);
        const tagMatch = post.frontMatter.tags.some(tag =>
            tag.toLowerCase().includes(lowercaseQuery)
        );

        return titleMatch || descriptionMatch || contentMatch || tagMatch;
    });
}

