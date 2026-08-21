# Kirthana P — Portfolio

A modern, responsive personal portfolio built with React, Tailwind CSS, and Framer Motion. All content is sourced directly from the provided resume — nothing has been invented.

## Stack
- **React 19** + **Vite** (fast dev server & optimized builds)
- **Tailwind CSS** (utility-first styling, dark mode via `class` strategy)
- **Framer Motion** (scroll reveals, hero animations, scroll progress bar)
- **lucide-react** (icon set)

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview   # serve the production build locally
```

The build output goes to `dist/` and is ready to deploy to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages, etc.).

## Project structure

```
src/
  components/     Reusable UI pieces (Navbar, Hero, sections, Timeline, etc.)
  context/        ThemeContext for dark/light mode with localStorage persistence
  data/           resumeData.js — single source of truth for all resume content
  index.css       Tailwind layers + global styles
  App.jsx         Assembles all sections, lazy-loads below-the-fold sections
public/
  profile.jpg / profile.webp   Enhanced profile photo (brightness/contrast/sharpness)
  Kirthana-P-Resume.pdf        Original resume, wired to the "Download Resume" button
  favicon.svg                  KP monogram favicon
```

## Editing content

Everything shown on the site is driven by **`src/data/resumeData.js`**. Update your name, summary, skills, experience, projects, education, or certifications there — the components will reflect the change automatically. Add GitHub/live-demo links to a project by filling in its `github` / `demo` fields (they render as disabled buttons until a URL is provided).

## Notes on the profile photo

I enhanced brightness, contrast, color, and sharpness on your uploaded photo (`public/profile.jpg`). I was **not able to perform true background removal / replacement** — that requires a dedicated segmentation model I don't have access to in this environment. Instead, the design uses a circular crop with a soft gradient glow behind it, which blends the existing white background into the page cleanly. If you'd like a fully background-removed version, tools like remove.bg, Photoroom, or Photoshop's subject-select feature will do it in seconds — just drop the result back into `public/profile.jpg`.

## Notes on the contact form

The contact form has no backend wired up (this is a static site). Submitting it opens the visitor's email client pre-filled with their message, addressed to your resume email. To collect submissions directly, wire it to a service like Formspree, Resend, or a simple serverless function — the form's `handleSubmit` in `src/components/Contact.jsx` is the only place that needs to change.

## Accessibility & performance
- Skip-to-content link, visible focus rings, `prefers-reduced-motion` respected
- Semantic headings and labelled form fields
- Below-the-fold sections are code-split via `React.lazy`
- Images use explicit width/height to avoid layout shift
