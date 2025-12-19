# Development Guide - Kimova AI

This guide covers everything you need to know to get started with development on the Kimova AI main website.

## 🛠️ Prerequisites

- **Node.js**: Version 20 or higher (LTS recommended)
- **NPM**: Standard with Node.js
- **Git**: For version control

## 📥 Installation

1.  **Clone the repository**:
    ```bash
    git clone [repository-url]
    cd main-website
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

## 🚀 Available Scripts

| Script | Command | Description |
| :--- | :--- | :--- |
| `dev` | `npm run dev` | Runs the development server at `http://localhost:3000` |
| `build` | `npm run build` | Builds the production application |
| `start` | `npm run start` | Starts the production server after building |
| `lint` | `npm run lint` | Runs ESLint to check for code quality issues |

## 📐 Development Workflow

- **Branching**: Create a new branch for every feature or fix (`feature/new-button` or `fix/nav-link`).
- **Commits**: Use descriptive commit messages (e.g., `feat: add services dropdown animation`).
- **Styling**: Use Tailwind CSS classes. Avoid adding custom CSS unless absolutely necessary (use `globals.css` if so).
- **Animations**: Use Framer Motion for most UI animations to maintain consistency.

## 🎨 Customization

The project supports multiple color themes. See the [Theming Guide](THEMING.md) for instructions on how to swap or add new themes.

## 🧹 Code Quality

- **Linting**: We use ESLint with the Next.js recommended rules. Ensure your code passes `npm run lint` before committing.
- **TypeScript**: Always use proper types. Avoid using `any` whenever possible.

## 📦 Building for Production

To create a production-ready build:
```bash
npm run build
```
The output will be in the `.next` folder.

---

Next step: [Component Library Guide](COMPONENTS.md)
