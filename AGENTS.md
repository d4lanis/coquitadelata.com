# AGENTS.md

> **Coding agent guidelines for the Coquita de Lata landing page project.**
> This file defines architecture decisions, best practices, and conventions that all agents and contributors must follow.

---

## 📌 Project Overview

Landing page for **Coquita de Lata** — Marketing Agency.

Primary goals:

- Modern visual identity
- High performance
- Clean component architecture
- Smooth animations
- Scalable structure
- Excellent UX

---

## 🚀 Tech Stack

| Technology | Purpose |
|---|---|
| **Vite** | Build tool & dev server |
| **React 18** | UI component framework |
| **TypeScript** | Type safety & DX |
| **Tailwind CSS** | Utility-first styling |
| **shadcn/ui** | Accessible component primitives |
| **Framer Motion** | Animations & transitions |

---

## 🧱 Project Structure

```
/src
  /assets        → Images, illustrations, icons
  /components    → Reusable components (business logic)
  /sections      → Page sections (Hero, Services, CTA, etc.)
  /ui            → shadcn/ui components (do not modify directly)
  /lib           → Utilities / helpers
  /hooks         → Custom React hooks
  /styles        → Global styles / Tailwind config
  /types         → Shared TypeScript types & interfaces
  App.tsx
  main.tsx
```

**Sections example:**

```
/sections
  Hero.tsx
  Services.tsx
  Process.tsx
  CTA.tsx
  ContactForm.tsx
  Footer.tsx
```

### Rules

- Each section is a **self-contained** file — no cross-section imports.
- `/ui` is reserved for **shadcn/ui** primitives only.
- `/components` holds **composed** or **business-aware** components.
- `/hooks` holds all custom hooks (e.g., `useScrollAnimation.ts`).
- `/types` holds shared interfaces and type aliases.

---

## ⚡ Vite Best Practices

### ✅ Do

- Use `.env` files for environment variables — prefix with `VITE_`.
- Keep `vite.config.ts` minimal; add plugins only when necessary.
- Use path aliases (`@/`) for clean imports — configure in both `vite.config.ts` and `tsconfig.json`.
- Leverage Vite's native ESM for fast HMR.
- Use `import.meta.env` to access environment variables at runtime.

### ❌ Avoid

- Do not commit `.env` files — use `.env.example` instead.
- Avoid runtime-heavy dependencies that bloat the bundle.
- Do not use CommonJS (`require`) — always use ESM `import`.
- Avoid unnecessary Vite plugins that slow down the build.

### Configuration example

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
```

### tsconfig path alias

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

---

## ⚛️ React Best Practices

### ✅ Do

- Use **functional components** exclusively — no class components.
- Use **hooks** for all logic (state, effects, data fetching).
- Prefer **composition** over inheritance.
- Keep components **small and focused** — one responsibility per component.
- Co-locate component logic, styles, and tests when possible.
- Use `React.memo` only when profiling confirms a performance issue.
- Prefer **named exports** for components (easier refactoring).

### ❌ Avoid

- Do not use large monolithic components.
- Avoid **prop drilling** beyond 2 levels — use composition or context.
- Do not use `useEffect` for derived state — compute it inline.
- Avoid anonymous default exports — they break fast refresh.
- Do not mutate state directly.

### Component structure

```tsx
// ✅ Good — focused, named export
interface HeroProps {
  headline: string;
  subheadline?: string;
}

export const Hero = ({ headline, subheadline }: HeroProps) => {
  return (
    <section className="...">
      <h1>{headline}</h1>
      {subheadline && <p>{subheadline}</p>}
    </section>
  );
};
```

### Custom hooks

Extract reusable logic into `/hooks`:

```ts
// hooks/useScrollAnimation.ts
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export const useScrollAnimation = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  return { ref, isInView };
};
```

---

## 🧠 TypeScript Best Practices

### ✅ Do

- Enable **strict mode** in `tsconfig.json` (`"strict": true`).
- Define **explicit interfaces** for all component props.
- Use **union types** for constrained string values.
- Export shared types from `/types/index.ts`.
- Use `type` for aliases and `interface` for object shapes (be consistent).
- Use `satisfies` operator for config objects to get type checking without widening.

### ❌ Avoid

- Never use `any` — use `unknown` and narrow it.
- Avoid `as` type assertions unless absolutely necessary.
- Do not use `enum` — prefer `const` objects with `as const`.
- Avoid implicit `any` from untyped third-party libraries — add `@types/*` or declare modules.

### Props interface

```ts
// ✅ Good
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  onClick?: () => void;
  disabled?: boolean;
}
```

### Const enums (preferred over `enum`)

```ts
// ✅ Preferred
const VARIANTS = {
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
} as const;

type Variant = typeof VARIANTS[keyof typeof VARIANTS];
```

### Shared types

```ts
// types/index.ts
export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceCard {
  title: string;
  description: string;
  icon: React.ReactNode;
}
```

---

## 🎨 Tailwind CSS Best Practices

### ✅ Do

- Use **utility-first** classes directly in JSX.
- Use `cn()` (from `@/lib/utils`) to merge conditional classes cleanly.
- Keep design tokens consistent — use the Tailwind config to define brand colors, fonts, and spacing.
- Use `container`, `max-w-*`, and `mx-auto` for layout containment.
- Use responsive prefixes (`sm:`, `md:`, `lg:`) for adaptive layouts.
- Group related classes logically (layout → spacing → typography → color → effects).

### ❌ Avoid

- ❌ Inline `style` props — use Tailwind instead.
- ❌ Excessive custom CSS — only add it when Tailwind cannot express it.
- ❌ Hardcoded pixel values — use the spacing scale.
- ❌ Mixing Tailwind with CSS modules in the same component.

### Class merging utility

```ts
// lib/utils.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

### Usage

```tsx
<div className={cn(
  'flex items-center gap-4 rounded-xl p-6',
  isActive && 'bg-brand-500 text-white',
  className
)} />
```

### Tailwind config (brand tokens)

```ts
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0fdf4',
          500: '#22c55e',
          900: '#14532d',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
      },
    },
  },
};
```

---

## 🧩 shadcn/ui Best Practices

### ✅ Do

- Treat shadcn/ui components as **design system primitives**.
- Customize via **Tailwind classes** passed through `className`.
- Use the `cn()` utility when extending component styles.
- Keep shadcn components in `/ui` — do not add business logic there.
- Prefer shadcn's accessible primitives (Dialog, Tooltip, etc.) over custom implementations.
- Use `asChild` prop when you need to change the rendered element.

### ❌ Avoid

- ❌ Modifying shadcn source files directly (they are owned by the project, but treat them as stable).
- ❌ Overriding styles with `!important`.
- ❌ Duplicating shadcn functionality in custom components.
- ❌ Adding state or data-fetching logic inside `/ui` components.

### Extending a shadcn component

```tsx
// components/PrimaryButton.tsx
import { Button } from '@/ui/button';
import { cn } from '@/lib/utils';

interface PrimaryButtonProps extends React.ComponentProps<typeof Button> {
  fullWidth?: boolean;
}

export const PrimaryButton = ({ fullWidth, className, ...props }: PrimaryButtonProps) => (
  <Button
    className={cn(
      'bg-brand-500 hover:bg-brand-400 text-white font-semibold rounded-full px-8',
      fullWidth && 'w-full',
      className
    )}
    {...props}
  />
);
```

### Theming

Configure shadcn's CSS variables in `globals.css` to match the brand palette:

```css
:root {
  --primary: 142 71% 45%;
  --primary-foreground: 0 0% 100%;
  --radius: 0.75rem;
}
```

---

## ✨ Framer Motion Best Practices

### ✅ Do

- Use `motion.*` components for **declarative** animations.
- Use `useInView` or `whileInView` for **scroll-triggered** reveals.
- Use `variants` to keep animation logic **out of JSX**.
- Use `AnimatePresence` for **mount/unmount** transitions.
- Keep durations short: **0.3–0.6s** for most transitions.
- Use `ease: [0.25, 0.1, 0.25, 1]` (ease-in-out) for natural motion.
- Respect `prefers-reduced-motion` — conditionally disable animations.

### ❌ Avoid

- ❌ Animating `width` or `height` directly — use `scaleX`/`scaleY` or `layout` instead.
- ❌ Long animation chains that distract from content.
- ❌ Animating too many elements simultaneously.
- ❌ Durations over 0.8s for UI transitions.

### Variants pattern

```tsx
// ✅ Clean — variants defined outside JSX
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export const Hero = () => (
  <motion.section
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-80px' }}
  >
    ...
  </motion.section>
);
```

### Staggered children

```tsx
const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export const ServiceGrid = ({ services }: { services: Service[] }) => (
  <motion.ul variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }}>
    {services.map((s) => (
      <motion.li key={s.id} variants={item}>
        <ServiceCard {...s} />
      </motion.li>
    ))}
  </motion.ul>
);
```

### Reduced motion

```tsx
import { useReducedMotion } from 'framer-motion';

export const AnimatedSection = ({ children }: { children: React.ReactNode }) => {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduce ? 0 : 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduce ? 0 : 0.6 }}
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  );
};
```

---

## 🧱 Component Philosophy

Components should be:

- ✅ **Reusable** — no hardcoded content
- ✅ **Predictable** — same props → same output
- ✅ **Stateless when possible** — lift state up
- ✅ **Accessible** — keyboard navigable, ARIA-labelled

### Layer rules

| Layer | Location | Responsibility |
|---|---|---|
| Primitives | `/ui` | shadcn/ui base components |
| UI Components | `/components` | Composed, styled, reusable |
| Page Sections | `/sections` | Full page sections with content |
| Hooks | `/hooks` | Reusable stateful logic |

---

## 🎨 Styling Guidelines

### Visual identity principles

- Dark modern backgrounds
- Strong typography hierarchy
- Rounded corners (`rounded-xl`, `rounded-2xl`)
- Soft shadows (`shadow-md`, `shadow-xl`)
- Clean, generous spacing

### Typography

```tsx
// Use display font for headings, sans for body
<h1 className="font-display text-5xl font-bold tracking-tight">...</h1>
<p className="font-sans text-lg text-muted-foreground leading-relaxed">...</p>
```

### Spacing

- Use Tailwind spacing scale consistently.
- Maintain vertical rhythm with consistent `gap-*` and `py-*` values.
- Section padding: `py-24` or `py-32` for breathing room.

### Color usage

- Use brand colors for CTAs and highlights.
- Use `text-muted-foreground` for secondary text.
- Ensure **WCAG AA** contrast ratios (4.5:1 for body text).

---

## ⚡ Performance Guidelines

### ✅ Do

- Optimize images — use WebP format, specify `width` and `height`.
- Lazy load below-the-fold images with `loading="lazy"`.
- Use `React.lazy` + `Suspense` for route-level code splitting if the app grows.
- Memoize expensive computations with `useMemo`.
- Avoid unnecessary re-renders — profile with React DevTools before optimizing.

### ❌ Avoid

- ❌ Heavy animation chains that block the main thread.
- ❌ Importing entire icon libraries — import only what you use.
- ❌ Unoptimized fonts — use `font-display: swap`.
- ❌ Synchronous operations in render.

### Font loading (index.html)

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Syne:wght@700;800&display=swap" rel="stylesheet" />
```

---

## ♿ Accessibility Guidelines

### ✅ Do

- Use semantic HTML (`<section>`, `<nav>`, `<main>`, `<footer>`, `<article>`).
- Every interactive element must be keyboard accessible.
- Use `aria-label` for icon-only buttons.
- Maintain proper heading hierarchy (`h1` → `h2` → `h3`).
- Ensure focus rings are visible — do not remove `outline` without a replacement.
- Use `<button>` for actions, `<a>` for navigation.

### ❌ Avoid

- ❌ `div` or `span` as interactive elements without ARIA roles.
- ❌ Missing `alt` text on images.
- ❌ Color as the only means of conveying information.
- ❌ Auto-playing media.

---

## 🧾 Forms Best Practices

### ✅ Do

- Mark required fields clearly.
- Show visible, inline error states.
- Use `<label>` elements associated with inputs via `htmlFor`.
- Provide success feedback after submission.
- Use controlled components for form state.

### Example

```tsx
<div className="flex flex-col gap-1">
  <label htmlFor="email" className="text-sm font-medium">
    Email <span className="text-red-500">*</span>
  </label>
  <input
    id="email"
    type="email"
    required
    className={cn(
      'rounded-lg border px-4 py-2 text-sm',
      error && 'border-red-500 focus:ring-red-500'
    )}
  />
  {error && <p className="text-xs text-red-500">{error}</p>}
</div>
```

---

## 🧠 UX Principles

Landing page priorities:

1. **Clarity** — the message is immediately understood
2. **Visual hierarchy** — the eye knows where to go
3. **Readability** — comfortable line lengths, contrast, spacing
4. **Smooth interactions** — transitions feel natural, not jarring
5. **Conversion-focused CTAs** — clear, compelling calls to action

---

## 🧹 Code Style & Conventions

### Naming

| Item | Convention | Example |
|---|---|---|
| Components | PascalCase | `HeroSection.tsx` |
| Files | PascalCase | `ContactForm.tsx` |
| Hooks | camelCase + `use` prefix | `useScrollAnimation.ts` |
| Types/Interfaces | PascalCase | `ServiceCard`, `NavItem` |
| Constants | UPPER_SNAKE_CASE | `MAX_ITEMS` |
| CSS variables | kebab-case | `--brand-primary` |

### Import order

```ts
// 1. React
import { useState, useEffect } from 'react';

// 2. Third-party
import { motion } from 'framer-motion';

// 3. Internal — absolute (@/)
import { Button } from '@/ui/button';
import { cn } from '@/lib/utils';

// 4. Internal — relative
import { HeroContent } from './HeroContent';
```

### File structure per component

```
HeroSection.tsx       ← component
HeroSection.types.ts  ← types (if complex)
useHeroAnimation.ts   ← hook (if needed)
```

---

## 🔁 Git & Workflow

### ✅ Do

- Write **atomic commits** — one logical change per commit.
- Use **conventional commit** messages.
- Keep PRs small and focused.

### Commit message format

```
feat: add hero scroll animation
fix: correct button spacing on mobile
style: update gradient colors in CTA section
refactor: extract useScrollAnimation hook
chore: update dependencies
```

---

## 🎯 Guiding Principle

This is a **branding-first landing page**.

### Priorities

- ✔ Visual impact — wow factor on first load
- ✔ Performance — fast, lightweight, optimized
- ✔ Clean architecture — easy to extend and maintain
- ✔ Maintainability — readable, predictable code

### Not priorities

- ❌ Overengineering
- ❌ Heavy abstractions
- ❌ Unnecessary complexity
- ❌ Features not requested

---

> **When in doubt:** keep it simple, keep it fast, keep it beautiful.
