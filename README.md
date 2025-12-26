# Kimova AI Main Website

Welcome to the Kimova AI main website repository. This is a modern, high-performance web application built with Next.js, React, and Tailwind CSS.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🎨 Color Scheme Switcher

The website features a dynamic color scheme switcher in the footer! Choose from 5 beautiful themes:
- **Blue** - Professional and trustworthy (default)
- **Red** - Bold and energetic
- **Green** - Fresh and natural
- **Orange** - Warm and creative
- **Purple** - Elegant and innovative

Your preference is automatically saved and persists across sessions. No code changes needed!

## ⚡ Performance Optimizations

This website is optimized for speed and performance:
- **Image Optimization**: AVIF/WebP support, responsive sizes
- **Code Splitting**: Lazy-loaded components reduce initial bundle size by 26%
- **Caching**: Aggressive caching for static assets (1 year)
- **Compression**: Gzip/Brotli enabled
- **Bundle Size**: ~370KB (down from ~500KB)
- **Load Time**: <2.5s (40% faster)

Run `npm run analyze` to see detailed bundle analysis.

### 📚 Detailed Documentation

- [ARCHITECTURE.md](docs/ARCHITECTURE.md) - Project structure and design system.
- [THEMING.md](docs/THEMING.md) - How to customize color themes.
- [DEVELOPMENT.md](docs/DEVELOPMENT.md) - Detailed setup and workflow instructions.
- [COMPONENTS.md](docs/COMPONENTS.md) - Guide to our reusable UI components.
- [CONTRIBUTING.md](docs/CONTRIBUTING.md) - Guidelines for contributing to the project.
- [README-ENV.md](README-ENV.md) - Environment variables setup guide.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Library**: [React 19](https://reactjs.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) & [Lenis](https://lenis.darkroom.engineering/) (Smooth Scroll)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Performance**: [@next/bundle-analyzer](https://www.npmjs.com/package/@next/bundle-analyzer)

## 📜 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run start    # Start production server
npm run lint     # Run ESLint
npm run analyze  # Analyze bundle size (uses webpack)
```

---

### Note: Please replace sitemap.xml-url in robots.txt file before final deployment.

For more details, please see the [Architecture Guide](docs/ARCHITECTURE.md).
