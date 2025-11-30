# São Paulo Facts Explorer

![App Preview](https://imgix.cosmicjs.com/326e7df0-ce21-11f0-92bd-670eb9786ad4-photo-1518709268805-4e9042af9f23-1764530235438.jpg?w=1200&h=300&fit=crop&auto=format,compress)

An interactive web application showcasing fascinating facts about São Paulo, Brazil - exploring its geography, economy, culture, and demographics through a modern, user-friendly interface.

## Features

- 📊 **Category-Based Filtering** - Browse facts by Geography, Economy, Culture, and Demographics
- 🎨 **Modern Card-Based Layout** - Beautiful, responsive design with smooth hover effects
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- 🖼️ **Image Optimization** - Imgix-powered image delivery with automatic compression
- 📝 **Rich Content Display** - Markdown-formatted detailed information
- 🔍 **Individual Fact Pages** - Detailed view for each fact with full content
- ⚡ **Fast Performance** - Built with Next.js 16 and React Server Components
- 🎯 **SEO Optimized** - Proper meta tags and semantic HTML

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=692c96dfc5646c2bd110e8fb&clone_repository=692c9916c5646c2bd110e931)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "How Big Is Sao Paulo? | Facts About Sao Paulo"

### Code Generation Prompt

> Based on the content model I created for "How Big Is Sao Paulo? | Facts About Sao Paulo", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic CMS** - Headless CMS for content management
- **Imgix** - Image optimization and delivery
- **React Markdown** - Markdown rendering

## Getting Started

### Prerequisites

- Node.js 18+ or Bun runtime
- A Cosmic account with bucket access

### Installation

1. Clone this repository
2. Install dependencies:

```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Cosmic SDK Examples

### Fetching All Facts

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: facts } = await cosmic.objects
  .find({ type: 'facts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Facts by Category

```typescript
const { objects: facts } = await cosmic.objects
  .find({ 
    type: 'facts',
    'metadata.category': categoryId 
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching a Single Fact

```typescript
const { object: fact } = await cosmic.objects
  .findOne({ 
    type: 'facts',
    slug: 'cultural-diversity'
  })
  .depth(1)
```

## Cosmic CMS Integration

This application uses Cosmic as a headless CMS with the following content model:

### Facts Object Type
- **headline** (text) - Main title of the fact
- **short_description** (textarea) - Brief summary
- **detailed_information** (markdown) - Extended content with formatting
- **featured_image** (file) - Main image for the fact
- **category** (object) - Connected to Categories
- **statistic_value** (text) - Key metric or number

### Categories Object Type
- **name** (text) - Category name
- **description** (textarea) - Category description

The app automatically syncs with your Cosmic bucket and displays all published content.

## Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

1. Click the button above
2. Connect your GitHub repository
3. Add environment variables:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
4. Deploy!

### Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

1. Click the button above
2. Connect your repository
3. Add environment variables in Netlify dashboard
4. Deploy!

## Project Structure

```
├── app/
│   ├── facts/[slug]/     # Individual fact pages
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Homepage
├── components/
│   ├── CategoryFilter.tsx # Category filtering
│   ├── CosmicBadge.tsx   # Built with Cosmic badge
│   ├── FactCard.tsx      # Fact card component
│   └── Header.tsx        # Navigation header
├── lib/
│   └── cosmic.ts         # Cosmic SDK configuration
└── types.ts              # TypeScript type definitions
```

## Learn More

- [Cosmic Docs](https://www.cosmicjs.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

<!-- README_END -->