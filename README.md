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
- Replace the images in `public/images` with the original full-resolution photos (these were captured from the live site).
- Add photos for the John Omondi and Mary Atieno testimonials (initials show for now).
- Connect the newsletter form (`src/components/Newsletter.tsx`) to a mailing service.
- Set ACDO's real Facebook, Twitter and Instagram links in `src/data.ts`.

## Preview
Every push to `main` deploys a preview to GitHub Pages via `.github/workflows/pages.yml`.
