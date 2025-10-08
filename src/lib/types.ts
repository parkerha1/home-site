export interface FrontMatter {
    title: string;
    date: string;
    description: string;
    tags: string[];
    category?: string;
    published?: boolean;
}

export interface Post {
    slug: string;
    frontMatter: FrontMatter;
    content: string;
    readingTime: string;
}

export interface Project {
    slug: string;
    title: string;
    description: string;
    tags: string[];
    github?: string;
    demo?: string;
    image?: string;
    featured?: boolean;
}

export interface Social {
    name: string;
    url: string;
    icon: string;
}

