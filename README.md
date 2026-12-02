# Kushal Kalnad — Graphic & Visual Designer Portfolio (2026)

A minimal, editorial personal portfolio built with React, TypeScript, Vite, Tailwind CSS, Motion, and React Router—featuring an official responsive Behance project embed and ready for free GitHub Pages deployment.

## Quick Customization

All portfolio copy, contact links, experience dates, and project entries live in two editable data files:

1. **`src/data/portfolio.ts`**
   - Update availability status, hero copy, and About Me highlights.
   - Edit `experience.entries` to set your exact employment dates at **GROUP BAYPORT**.
   - Update `contact.links` with your real Email address and LinkedIn URL.

2. **`src/data/projects.ts`**
   - Add your real project images into `public/projects/` (or `src/assets/projects/`) and set `coverImage` and `galleryPlates[].imageUrl` on any project.
   - Until artwork is added, each category displays a clean editorial specimen plate.
   - The featured Behance project preserves the official embed (`https://www.behance.net/embed/project/254347349?ilo0=1`).

## Local Development

```bash
npm install
npm run dev
```

## Static Production Build

```bash
npm run build
npm run preview
```

For repository subdirectory builds (for example `https://username.github.io/portfolio/`):

```bash
VITE_BASE_PATH=/portfolio/ npm run build
```

## Free GitHub Pages Deployment

This repository includes `.github/workflows/deploy.yml` and `public/404.html` for seamless GitHub Pages hosting with direct-route support:

1. Push this project to a GitHub repository on the `main` branch.
2. Open your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow automatically sets `VITE_BASE_PATH` for both user sites (`username.github.io`) and project subdirectory sites (`username.github.io/repo-name/`), builds `dist/`, and deploys your site.
