# GymFit Pro - Professional Gym Management System

![App Preview](https://imgix.cosmicjs.com/9fea6a90-8314-11f0-ae77-a10f7aa054c0-photo-1507003211169-0a1dd7228f2d-1756278503696.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A comprehensive gym management system built with Next.js 15 and Cosmic that provides professional-grade member management, equipment tracking, and membership plan administration.

## ✨ Features

- **Member Management Dashboard** - Complete member profiles with contact information and membership status
- **Equipment Inventory System** - Real-time equipment status monitoring and maintenance tracking
- **Membership Plans Overview** - Dynamic pricing display with feature comparisons
- **Responsive Analytics** - Member statistics and equipment status summaries
- **Advanced Filtering** - Multi-category equipment filtering and status-based sorting
- **Modern UI Components** - Status badges, progress indicators, and interactive elements
- **Real-time Data** - Dynamic content updates from Cosmic CMS
- **Mobile Optimized** - Fully responsive design for all devices

## Clone this Project

<!-- CLONE_PROJECT_BUTTON -->

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "buatkan aplikasi management gym"

### Code Generation Prompt

> Build a Next.js website that uses my existing objects in this bucket

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic** - Headless CMS for content management
- **React 18** - Modern React features
- **Next.js Image** - Optimized image handling

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account and bucket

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
   COSMIC_WRITE_KEY=your-write-key
   ```

4. Run the development server:
   ```bash
   bun dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📚 Cosmic SDK Examples

### Fetching Members
```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: members } = await cosmic.objects
  .find({ type: 'members' })
  .depth(1)
```

### Fetching Equipment by Category
```typescript
const { objects: equipment } = await cosmic.objects
  .find({ 
    type: 'equipment',
    'metadata.category.key': 'cardio'
  })
  .depth(1)
```

### Fetching Active Membership Plans
```typescript
const { objects: plans } = await cosmic.objects
  .find({ 
    type: 'membership-plans',
    'metadata.plan_active': true
  })
  .depth(1)
```

## 🎯 Cosmic CMS Integration

This application leverages your existing Cosmic content structure:

- **Members** - Complete member profiles with photos, contact info, and membership details
- **Membership Plans** - Pricing plans with features, colors, and activation status
- **Equipment** - Inventory management with categories, status tracking, and maintenance records

The app uses proper TypeScript interfaces that match your content model structure and implements error handling for robust data fetching.

## 🌐 Deployment Options

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Netlify
1. Push your code to GitHub
2. Connect your repository to Netlify
3. Add environment variables in Netlify dashboard
4. Deploy automatically

### Other Platforms
This Next.js application can be deployed to any platform that supports Node.js applications.

For production, make sure to set the required environment variables in your hosting platform's dashboard.