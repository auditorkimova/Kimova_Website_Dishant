# Layout Components - `src/components/Layouts`

This directory contains the major structural sections of the Kimova AI website. These components define the page's anatomy and hierarchy.

## 🏗️ Major Layout Components

### [Header.tsx](Header.tsx)
- **Role**: Site-wide navigation.
- **Features**: Sticky glassmorphism, multi-column services dropdown, theme toggle integration.

### [Footer.tsx](Footer.tsx)
- **Role**: Essential site information and links.
- **Features**: Grouped links, social icons, and copyright information.

### [HeroBanner.tsx](HeroBanner.tsx)
- **Role**: Visual entry point of the landing page.
- **Features**: Parallax backgrounds, big typography, and smooth intro animations.

### [AuditToolkit.tsx](AuditToolkit.tsx) & [AuditWorkflow.tsx](AuditWorkflow.tsx)
- **Role**: Explaining the Kimova AI value proposition.
- **Features**: Bento grid layouts and sticky scroll storytelling.

## 🎨 Best Practices for Layouts

1.  **Isolation**: Ensure layout components handle their own spacing but avoid hardcoded widths where possible.
2.  **Performance**: Use Server Components for layout structure whenever interactivity isn't required.
3.  **Consistency**: Use the central theme tokens for colors and typography.

---

Back to [Component library](../../docs/COMPONENTS.md)
