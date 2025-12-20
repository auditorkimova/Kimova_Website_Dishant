# Component Library - Kimova AI

This project uses a modular component-based architecture. Components are categorized based on their scope and complexity.

## 📂 Structure

- `src/components/ui/`: Atomic, reusable UI elements (Buttons, Inputs, Modals).
- `src/components/Layouts/`: Large, structural components used across pages (Header, Footer, Hero Sections).
- `src/components/Analytics/`: Specialized tracking components.

## 🏷️ Key Components

### 🏗️ Layout Components

- **`HeroBanner.tsx`**: The main landing page banner with big typography and interactive gradients.
- **`AuditToolkit.tsx`**: A Bento Grid layout showcasing various audit tools.
- **`AuditWorkflow.tsx`**: A sticky scroll interaction explaining the audit process.
- **`Header.tsx`**: Floating glassmorphism header with a multi-column services dropdown.
- **`Footer.tsx`**: Comprehensive site footer.

### 🧩 UI Components

- **`Button/`**: Multi-variant button component with hover effects.
- **`Dropdown/`**: Accessible dropdown menus.
- **`MouseGradient.tsx`**: A subtle cursor-following gradient effect used for visual flair.
- **`YouTubeFrame.tsx`**: A wrapper for embedding YouTube videos with custom styling.
- **`ContactForm.tsx`**: A premium contact form with validation and animations.


## 🎨 Best Practices

1.  **Composition**: Build complex components by composing simpler ones from the `ui/` directory.
2.  **Responsiveness**: Always use Tailwind's responsive prefixes (`md:`, `lg:`, etc.) to ensure a great mobile experience.
3.  **Animations**: Wrap interactive elements in Framer Motion's `motion.div` or similar for polished transitions.
4.  **Documentation**: If a component is complex, create a `README.md` within its directory.

## ➕ Adding New Components

When creating a new component:
1.  Place it in the appropriate sub-directory (`ui/`, `Layouts/`, or a new one).
2.  Use PascalCase for filenames (e.g., `MyNewComponent.tsx`).
3.  Export it clearly for use in other parts of the application.

---

Back to [Architecture Overview](ARCHITECTURE.md)
