# Personal Portfolio Website

A modern, clean personal portfolio website built with Next.js 15, featuring a blog with MDX support, project showcase, and dynamic features.

## Features

### Blog
- 📝 **MDX-powered blog posts** - Write content in Markdown with React components
- 🔄 **Incremental Static Regeneration (ISR)** - Posts revalidate every hour
- 🔍 **Search functionality** - Filter posts by keywords
- 🏷️ **Tag filtering** - Organize and filter posts by tags
- ⏱️ **Reading time** - Automatic calculation for each post
- ❤️ **Like system** - Visitors can like posts (persisted in JSON)
- 📊 **Categories** - Organize posts by category

### Projects
- 💼 **Project showcase** - Display your work with descriptions and links
- 🔗 **GitHub & Demo links** - Direct links to code and live demos
- 🏷️ **Technology tags** - Show the tech stack for each project
- ⭐ **Featured projects** - Highlight your best work on the homepage

### General
- 📱 **Responsive design** - Mobile-first, works on all devices
- 🌙 **Dark mode support** - Built-in dark mode
- 📧 **Newsletter signup** - Collect email subscriptions
- 🔗 **Social links** - Connect to your GitHub, LinkedIn, Twitter, etc.
- ⚡ **Fast performance** - Optimized with Next.js and Turbopack

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Content**: MDX with next-mdx-remote
- **Icons**: Lucide React
- **Date Formatting**: date-fns
- **Content Parsing**: gray-matter
- **Reading Time**: reading-time

## Getting Started

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view your site.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Project Structure

```
├── content/
│   └── blog/              # MDX blog posts
├── src/
│   ├── app/               # Next.js App Router pages
│   │   ├── api/           # API routes (likes, newsletter, blog data)
│   │   ├── blog/          # Blog pages
│   │   ├── projects/      # Projects page
│   │   └── about/         # About page
│   ├── components/        # React components
│   ├── data/              # Static data (projects, socials)
│   └── lib/               # Utilities (MDX parsing, types)
├── data/                  # Runtime data (likes, emails) - gitignored
└── public/                # Static assets
```

## Configuration

### Personal Information

Update these files with your information:

1. **`src/data/socials.ts`** - Your social media links
2. **`src/data/projects.ts`** - Your projects
3. **`src/components/Navigation.tsx`** - Replace "Parker Harris" with Parker Harris
4. **`src/app/layout.tsx`** - Update site metadata

### Blog Posts

Create new blog posts in `content/blog/` with this frontmatter:

```markdown
---
title: "Your Post Title"
date: "2025-01-15"
description: "A brief description"
tags: ["Tag1", "Tag2"]
category: "Category"
published: true
---

Your content here...
```

### Projects

Edit `src/data/projects.ts` to add your projects:

```typescript
{
  slug: 'project-slug',
  title: 'Project Title',
  description: 'Project description',
  tags: ['React', 'TypeScript'],
  github: 'https://github.com/username/repo',
  demo: 'https://demo-url.com',
  featured: true,
}
```

## API Routes

### Likes
- **GET** `/api/likes?slug=post-slug` - Get like count for a post
- **POST** `/api/likes` with `{ slug: "post-slug" }` - Increment likes

### Newsletter
- **POST** `/api/newsletter` with `{ email: "user@example.com" }` - Subscribe to newsletter

### Blog Posts
- **GET** `/api/blog/posts` - Get all posts and tags

## Data Storage

The site uses simple JSON files for data persistence:

- `data/likes.json` - Post like counts
- `data/emails.json` - Newsletter email addresses

These files are automatically created when needed and are gitignored for privacy.

## Customization

### Styling

The site uses a clean, minimal design with Tailwind CSS. Customize colors and styling in:
- `src/app/globals.css` - Global styles and CSS variables
- Individual components - Update Tailwind classes

### ISR Configuration

Blog posts use ISR with a 1-hour revalidation period. To change this, edit `src/app/blog/[slug]/page.tsx`:

```typescript
export const revalidate = 3600; // seconds
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Deploy!

### Other Platforms

The site works on any platform that supports Next.js:
- Netlify
- Railway
- AWS Amplify
- Self-hosted with Node.js

## Future Enhancements

Consider adding:
- Integration with a newsletter service (Mailchimp, ConvertKit, Resend)
- Comments system (Giscus, Disqus)
- Analytics (Vercel Analytics, Google Analytics)
- RSS feed for blog posts
- Sitemap generation
- More interactive animations and transitions
- Code syntax highlighting for blog posts
- Image optimization and galleries

## License

This is your personal portfolio site. Use it however you'd like!
