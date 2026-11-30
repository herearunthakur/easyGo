# EasyGo Technologies — Website

Modern React redesign of [easygo.co.in](https://easygo.co.in). Corporate site for an electronics and IoT manufacturer based in Pune, India.

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS + shadcn/ui components
- React Router v6
- Framer Motion (animations)
- Embla Carousel (hero)

## Live demo (GitHub Pages)

**https://herearunthakur.github.io/easyGo/**

Pushes to `main` auto-deploy via GitHub Actions.

**GitHub Pages setup (required once):**

1. Repo → **Settings** → **Pages**
2. **Build and deployment** → Source: **Deploy from a branch**
3. Branch: **`gh-pages`** → folder **`/ (root)`** → **Save**

The workflow pushes the built `dist` folder to the `gh-pages` branch on every push to `main`.

If you see a **blank page**, Pages is serving the `main` branch source instead of `gh-pages` — fix the setting above.

## Getting Started

```bash
cd /Users/arunthakur/my-projects/easygo
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

Preview production build locally:

```bash
npm run build
npm run preview
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |

## Project Structure

```
src/
├── components/
│   ├── layout/       # Header, Footer, Layout
│   ├── home/         # Homepage sections
│   ├── products/     # Product cards, grid, filters
│   ├── forms/        # Contact, Career, Warranty forms (UI-only)
│   └── ui/           # shadcn primitives
├── data/             # Static content (products, company, news)
├── pages/            # Route pages
└── lib/              # Utilities
```

## Pages

- `/` — Home
- `/about` — About us
- `/products` — Product catalog (filterable)
- `/products/:slug` — Product detail
- `/contact` — Contact form
- `/career` — Job listings + application
- `/warranty` — Warranty info + registration
- `/events` — News & events

## Phase 1 Notes

Forms are **UI-only** — they show validation and success toasts but do not submit to a backend. Phase 2 will add Node/Express API for form handling.

## Content

Edit product copy, company info, and news in `src/data/`.