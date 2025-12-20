# Architecture Guide - Kimova AI

This document provides a detailed overview of the technical architecture of the Kimova AI main website.

## 🏗️ High-Level Overview

The Kimova AI website is built as a high-performance, modern web application using **Next.js 15** with the **App Router**. It prioritizes visual excellence, smooth interactions, and SEO.

## 💻 Tech Stack

- **Core**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS 4 (PostCSS)
- **Animations**: Framer Motion (Scroll animations, transitions)
- **Utility**: Lenis (Smooth scrolling), `tailwind-merge`, `clsx`
- **Analytics**: Custom Google and Bing analytics components

## 📂 Project Structure

```text
src/
├── app/                  # Next.js App Router (Routes, Layouts, CSS)
│   ├── (main)/           # Main marketing pages (Home, About, Team, Services, Contact, AI Audit, Audit Scribe, Policy Analyser, Ask ISMS)
│   ├── (main)/legal/     # Legal documents (Impressum, Privacy, Cookies, Terms, etc.)
│   ├── blog/             # Blog and content pages
│   ├── globals.css       # Global styles and Tailwind imports
│   └── layout.tsx        # Root layout
├── components/           # Reusable UI components
│   ├── ui/               # Primary UI elements (Buttons, Inputs, etc.)
│   ├── Layouts/          # Major page sections (Header, Footer, Hero)
│   └── Analytics/        # Analytics tracking components
├── data/                 # Static data and mock content
├── lib/                  # Utilities, hooks, and shared logic
└── styles/               # Component-specific or legacy styles
```

## 🎨 Design System

We follow a modern "Dark Premium" aesthetic:
- **Color Palette**: Dark backgrounds with vibrant gradients and glassmorphism.
- **Typography**: Focused on readability and large, impactful headers.
- **Interactions**: Subtle hover states, smooth entry animations, and parallax effects.

## 📡 Data Flow

Currently, the project uses a mix of:
- **Static Content**: Defined in `src/data` for high performance.
- **Server Components**: Used for initial page renders and SEO optimization.
- **Client Components**: Used for interactive sections (Animations, Forms, Theme Toggles).

---

For development instructions, see [DEVELOPMENT.md](DEVELOPMENT.md).
