# Quick Setup Guide

## What's Been Built

Your personal portfolio website is now complete with:

✅ **Home Page** - Hero section, featured projects, recent blog posts
✅ **About Page** - Personal information and background
✅ **Blog** - MDX-powered with search, tags, and ISR
✅ **Projects Page** - Showcase your work
✅ **Like System** - Visitors can like blog posts
✅ **Newsletter** - Email subscription system
✅ **Responsive Design** - Works on all devices
✅ **Dark Mode** - Automatic dark mode support

## Next Steps

### 1. Personalize Your Site

Update these files with your information:

```bash
# Parker Harris and navigation
src/components/Navigation.tsx

# Social media links
src/data/socials.ts

# Your projects
src/data/projects.ts

# Site metadata
src/app/layout.tsx
```

### 2. Customize About Page

Edit `src/app/about/page.tsx` with your bio, skills, and experience.

### 3. Write Blog Posts

Create new `.mdx` files in `content/blog/` with this format:

```markdown
---
title: "Your Amazing Post"
date: "2025-01-15"
description: "What your post is about"
tags: ["Tag1", "Tag2", "Tag3"]
category: "Category Name"
published: true
---

Your content here...
```

### 4. Add Your Projects

Edit `src/data/projects.ts`:

```typescript
{
  slug: 'my-project',
  title: 'My Awesome Project',
  description: 'What makes it awesome',
  tags: ['React', 'Next.js', 'TypeScript'],
  github: 'https://github.com/yourusername/repo',
  demo: 'https://your-demo.com',
  featured: true, // Shows on homepage
}
```

### 5. Update Social Links

Edit `src/data/socials.ts` with your actual profile URLs.

## Running Your Site

```bash
# Development (with hot reload)
npm run dev

# Build for production
npm run build

# Run production build
npm start
```

Visit http://localhost:3000 to see your site!

## Features You Can Use Right Away

### Blog Posts
- Write in Markdown with MDX support
- Automatic reading time calculation
- Tag-based filtering
- Search functionality
- Like system for reader engagement

### Projects
- Showcase unlimited projects
- Link to GitHub repos and live demos
- Tag projects by technology
- Mark favorites as featured

### Newsletter
- Collect email addresses
- Stored in `data/emails.json`
- Easy to integrate with email services later

## File Structure Overview

```
├── content/blog/          # Your blog posts (MDX)
├── src/
│   ├── app/              # Pages and routes
│   │   ├── api/          # Backend API routes
│   │   ├── blog/         # Blog pages
│   │   ├── projects/     # Projects page
│   │   └── about/        # About page
│   ├── components/       # Reusable UI components
│   ├── data/            # Static data (projects, socials)
│   └── lib/             # Utility functions
└── data/                # Runtime data (likes, emails)
```

## Customization Tips

### Colors & Styling
- Update Tailwind classes in components
- Modify `src/app/globals.css` for global styles

### ISR Timing
- Change revalidation in `src/app/blog/[slug]/page.tsx`
- Default: 1 hour (3600 seconds)

### Newsletter Integration
- Current: Saves to JSON file
- Future: Connect to Mailchimp, ConvertKit, or Resend
- API endpoint: `src/app/api/newsletter/route.ts`

## Deploy to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy! 🚀

Your site will be live with automatic deployments on every push.

## Need Help?

- Check `README.md` for detailed documentation
- All TypeScript types are in `src/lib/types.ts`
- Components are well-commented for easy understanding

Enjoy building your portfolio! 🎉

