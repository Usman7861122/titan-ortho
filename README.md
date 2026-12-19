# Titan Ortho

Astro + React islands + Motion (Framer Motion) + Tailwind CSS v4.

## Commands
- `npm install`
- `npm run dev` → http://localhost:4321
- `npm run build` / `npm run preview`

## Structure
- `src/pages/` routes
- `src/layouts/BaseLayout.astro` shared shell (SEO head, header, footer)
- `src/components/astro/` static components (zero JS)
- `src/components/react/` React islands (animated/interactive only)
- `src/styles/global.css` Tailwind import + `@theme` design tokens
- `src/lib/site.ts` site name, nav

## Island rules
Keep pages static. Add `client:load` (above the fold), `client:visible` (below the fold) or `client:media` only where needed.
