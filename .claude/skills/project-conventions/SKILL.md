---
name: project-conventions
description: Next.js, TypeScript, and Tailwind CSS project conventions for the portfolio site
user-invocable: false
---

# Portfolio Project Conventions

## Project Structure
- Pages go in `app/` directory using Next.js App Router
- Reusable UI components go in `components/`
- Static data goes in `data/`
- Global styles in `app/globals.css` using Tailwind CSS v4

## TypeScript Guidelines
- Use strict mode (already configured in `tsconfig.json`)
- Prefer `import type` for type-only imports
- Use `.tsx` for components, `.ts` for utilities

## Tailwind CSS v4 Guidelines
- Use `@tailwindcss/postcss` for build tool integration
- Follow utility-first principles
- Use `dark:` variants for dark mode support

## Component Guidelines
- Use functional components with TypeScript interfaces
- Prefer server components by default, use `'use client'` only when needed
- Extract reusable UI patterns into separate components