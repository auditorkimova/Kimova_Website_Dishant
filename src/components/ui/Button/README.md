# Button Component - `ui/Button`

A highly flexible and interactive button component designed for the Kimova AI aesthetic.

## 📖 Features

- **Multi-variant Support**: Primary, secondary, outline, and ghost variants.
- **Glassmorphism**: Subtle background blur and border effects.
- **Animations**: Built-in hover and tap effects using Framer Motion.
- **Accessible**: Follows ARIA standards for button interactions.

## 🛠️ Usage

```tsx
import { Button } from '@/components/ui/Button';

// Primary Button
<Button variant="primary">Get Started</Button>

// Outline Button
<Button variant="outline">Learn More</Button>
```

## ⚙️ Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost'` | `'primary'` | The visual style of the button. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The size of the button. |
| `className` | `string` | `""` | Additional CSS classes for custom styling. |
| `onClick` | `() => void` | `undefined` | Callback function for click events. |

---

Back to [Component library](../../../docs/COMPONENTS.md)
