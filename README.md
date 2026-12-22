# ACDO West Kenya website

Rebuild of www.acdo-ke.org (Adventist Community Development Organization - West Kenya).

Stack: Vite + React + TypeScript + Tailwind CSS v4.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/ (set BASE_PATH=/acdo/ for a sub-path)
```

All page text lives in `src/data.ts`; images are in `public/images`.

## Still to do
- Replace the focus-area images in `public/images/focus` (still captured from the live site; the originals are Unsplash links in `original-site/src/components/FocusAreas/FocusAreas.jsx`).
- Connect the newsletter form (`src/components/Newsletter.tsx`) to a mailing service.
- Set ACDO's real Facebook, Twitter and Instagram links in `src/data.ts`.

## Original site
The previous site's recovered source, photos and compiled files are in `original-site/`.

## Preview
Every push to `main` deploys a preview to GitHub Pages via `.github/workflows/pages.yml`.
