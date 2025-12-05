# PM-Test — Obermind

Web Developer Technical Assessment - Premier Markets Landing Page

## Overview

A fully responsive landing page for Premier Markets built with React, TypeScript, and Next.js. The project implements all sections from the Figma design with a focus on clean code architecture and component reusability.

## Tech Stack

- Next.js 16.0.7 (App Router)
- TypeScript 5.9.3
- Tailwind CSS 3.4.18
- React 18.3.1

## Installation & Running

### Prerequisites

- Node.js 18+ installed
- pnpm (recommended) or npm

### Commands

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

### Production Build

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

## Assumptions Made

1. **Colors**: Used red color palette (#DC2626) as primary brand color based on design reference images
2. **Images**: All assets (icons, logos, images) were exported directly from Figma. Images are optimized using Next.js Image component where appropriate
3. **Fonts**: Used Inter font family from Google Fonts
4. **Responsive Design**: Mobile-first approach with breakpoints at 768px (tablet) and 1024px (desktop)
5. **Navigation**: Dropdown menus are visual only (no actual dropdown functionality)
6. **Chart**: Used SVG path for chart visualization (can be replaced with real charting library)
7. **Forms**: Buttons are visual only (form handling can be added for registration/demo signup)
8. **Testimonials**: Manual carousel navigation (auto-play can be added if needed)

## What I Would Improve With More Time

1. **Testing**: Add unit tests with React Testing Library and E2E tests with Playwright
2. **Animations**: Implement scroll-triggered animations with Framer Motion
3. **SEO**: Add OpenGraph meta tags, Twitter cards, and structured data
4. **Accessibility**: Enhance ARIA labels, keyboard navigation, and screen reader support
5. **Performance**: Implement lazy loading for below-fold content and optimize bundle size
6. **Forms**: Add form validation with Zod and React Hook Form
7. **Real Data**: Integrate API for live market data and CMS for dynamic content
8. **Internationalization**: Add multi-language support
9. **Dark Mode**: Implement theme toggle with system preference detection
10. **Analytics**: Integrate Google Analytics with event tracking
