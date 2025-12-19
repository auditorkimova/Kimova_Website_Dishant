# Theming Guide - Kimova AI

Kimova AI uses a modular theme system based on CSS variables and Tailwind CSS 4. You can easily switch the primary accent color of the entire website or customize existing palettes.

## 🎨 How to Swap Themes

The default theme is **Blue**. To change the theme, you only need to update the `@import` in your global CSS file.

1.  Open [src/app/globals.css](file:///d:/KIMOVA%20AI%20MAIN%20WEBSITE/main-website/src/app/globals.css).
2.  Locate the `SWAP THEMES HERE` section.
3.  Comment out the current theme and un-comment your desired theme.

```css
/* Example: Switching from Blue to Red */
/* @import "../styles/themes/blue.css"; */
@import "../styles/themes/red.css";
```

## 🌈 Available Themes

| Theme | File Path | Color Tone |
| :--- | :--- | :--- |
| **Blue** | `src/styles/themes/blue.css` | Professional & Trustworthy |
| **Red** | `src/styles/themes/red.css` | Energetic & Bold |
| **Green** | `src/styles/themes/green.css` | Growth & Security |
| **Orange** | `src/styles/themes/orange.css` | Creative & Vibrant |
| **Purple** | `src/styles/themes/purple.css` | Elegant & High-Tech |

## 🛠️ Customizing or Adding Themes

Each theme file defines variables for both **Dark Mode** (default `:root`) and **Light Mode** (`[data-theme="light"]`).

### Variables Structure:
- `--color-accent`: The primary color for buttons, icons, and highlights.
- `--color-accent1`: A secondary/deeper accent color for gradients and hover states.
- `--color-accent-rgb`: The RGB values of the accent color (used for alpha-transparency effects).

To create a new theme:
1. Create a new `.css` file in `src/styles/themes/`.
2. Copy the structure from `blue.css`.
3. Update it in `globals.css` to see the changes.

---

For more technical details on implementation, see [ARCHITECTURE.md](ARCHITECTURE.md).
