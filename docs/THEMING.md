# Theming Guide - Kimova AI

Kimova AI uses a modular theme system based on CSS variables and Tailwind CSS 4. You can easily switch the primary accent color of the entire website using the built-in color scheme switcher or customize existing palettes.

## 🎨 How to Change Themes (User-Friendly)

**The easiest way to change themes is using the Color Scheme Switcher in the footer!**

1. Scroll to the bottom of any page
2. Find the "Color Scheme" section (below social media icons)
3. Click on any color dot to switch themes instantly
4. Your preference is automatically saved and persists across sessions

### Available Themes

| Theme | Color | Description |
| :--- | :--- | :--- |
| **Blue** 🔵 | `#439bff` | Professional & Trustworthy (default) |
| **Red** 🔴 | `#ef4444` | Energetic & Bold |
| **Green** 🟢 | `#10b981` | Growth & Security |
| **Orange** 🟠 | `#f59e0b` | Creative & Vibrant |
| **Purple** 🟣 | `#8b5cf6` | Elegant & High-Tech |

---

## 🛠️ For Developers: Customizing Themes

### Theme File Structure

Each theme file is located in `src/styles/themes/` and defines variables for both **Dark Mode** (default `:root`) and **Light Mode** (`[data-theme="light"]`).

**Variables:**
- `--color-accent`: The primary color for buttons, icons, and highlights
- `--color-accent1`: A secondary/deeper accent color for gradients and hover states
- `--color-accent-rgb`: The RGB values of the accent color (used for alpha-transparency effects)

### Creating a New Theme

1. Create a new `.css` file in `src/styles/themes/` (e.g., `teal.css`)
2. Copy the structure from `blue.css`
3. Update the color values:

```css
:root {
  --color-accent: #14b8a6;
  --color-accent1: #0d9488;
  --color-accent-rgb: 13, 148, 136;
}

[data-theme="light"] {
  --color-accent: #0f766e;
  --color-accent1: #5eead4;
  --color-accent-rgb: 94, 234, 212;
}
```

4. Copy the file to `public/styles/themes/` for dynamic loading
5. Add the theme to `src/hooks/useColorScheme.ts`:

```typescript
export const COLOR_SCHEMES: ColorSchemeConfig[] = [
  // ... existing themes
  {
    name: 'Teal',
    value: 'teal',
    color: '#14b8a6',
    description: 'Modern and refreshing',
  },
];
```

### Manual Theme Loading (Advanced)

If you prefer to set a default theme without using the switcher, you can import it in `globals.css`:

```css
/* src/app/globals.css */
@import "../styles/themes/blue.css";
```

**Note:** This will be overridden if users select a different theme via the switcher.

---

## 🎯 How the Color Scheme Switcher Works

The color scheme switcher uses:
- **`useColorScheme` hook** - Manages theme state and localStorage
- **Dynamic CSS loading** - Loads theme files on-demand
- **localStorage persistence** - Saves user preference
- **Smooth transitions** - CSS transitions for color changes

### Using the Hook in Your Components

```typescript
import { useColorScheme } from '@/hooks/useColorScheme';

function MyComponent() {
  const { scheme, changeScheme, availableSchemes } = useColorScheme();
  
  return (
    <div>
      <p>Current theme: {scheme}</p>
      <button onClick={() => changeScheme('purple')}>
        Switch to Purple
      </button>
    </div>
  );
}
```

---

## 🌓 Dark/Light Mode

The website uses a separate dark/light mode toggle (ThemeToggle component) that works independently from color schemes:
- **Dark Mode** - Uses `:root` variables
- **Light Mode** - Uses `[data-theme="light"]` variables

Both systems work together seamlessly!

---

For more technical details on implementation, see [ARCHITECTURE.md](ARCHITECTURE.md).
