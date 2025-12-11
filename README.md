main-website/
├── node_modules/
├── public/ # Static assets (images, fonts, favicons)
│ ├── images/
│ │ ├── logo.svg
│ │ └── hero-banner.jpg
│ ├── fonts/
│ └── favicon.ico
├── src/ # Main source code directory
│ ├── app/ # Next.js App Router directory
│ │ ├── (main)/ # Route Group for primary marketing pages
│ │ │ ├── page.tsx # Landing Page (Home - '/')
│ │ │ ├── about/
│ │ │ │ └── page.tsx # About Page ('/about')
│ │ │ ├── services/
│ │ │ │ ├── page.tsx # Services Overview Page ('/services')
│ │ │ │ └── [slug]/
│ │ │ │ └── page.tsx# Individual Service Page ('/services/tax-audit')
│ │ │ ├── contact/
│ │ │ │ └── page.tsx # Contact Page ('/contact')
│ │ │ ├── layout.tsx # Main layout for all marketing pages (Header/Footer)
│ │ │ └── loading.tsx # Loading UI for (main) route group
│ │ │
│ │ ├── blog/ # Route Group for Blog/Content pages
│ │ │ ├── page.tsx # Blog Listing Page ('/blog')
│ │ │ ├── [slug]/
│ │ │ │ └── page.tsx # Individual Blog Post Page ('/blog/latest-tax-rule')
│ │ │ ├── layout.tsx # Blog-specific layout (e.g., sidebar)
│ │ │ └── rss.xml # (Optional) RSS Feed generation
│ │ │
│ │ ├── globals.css # Main Tailwind CSS file
│ │ └── not-found.tsx # Custom 404 Page
│ │
│ ├── components/ # Reusable UI components
│ │ ├── ui/ # Small, generic UI elements (Button, Card, Input)
│ │ │ ├── Button.tsx
│ │ │ └── Card.tsx
│ │ ├── layouts/ # Layout components (Header, Footer, Sidebar)
│ │ │ ├── Header.tsx
│ │ │ └── Footer.tsx
│ │ ├── sections/ # Components for specific page sections (Hero, Testimonials)
│ │ │ ├── HeroSection.tsx
│ │ │ └── ServicesGrid.tsx
│ │ └── BlogPostCard.tsx # Specific complex component (e.g., Blog preview)
│ │
│ ├── lib/ # Project-wide utilities, hooks, and external API calls
│ │ ├── types.ts # Global TypeScript interfaces/types
│ │ ├── data.ts # Local/Mock data definitions (e.g., Service list)
│ │ ├── utils.ts # General utility functions
│ │ └── api.ts # Functions for fetching data from a CMS/backend
│ │
│ └── styles/ # For non-Tailwind or custom CSS modules (rarely needed)
│
├── tailwind.config.ts # Tailwind configuration
├── next.config.js # Next.js configuration
├── tsconfig.json # TypeScript configuration
└── package.json
