# Hossein Heydari · AI Engineering Portfolio

An English-language portfolio built with React, TypeScript, Vite, and React Router. Project and contact data live in `src/data/`. The Dice & Combo Loss note lives in `src/content/articles/` and uses MDX with build-time KaTeX rendering.

## Run locally

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

Open the URL Vite prints with the repository base path, `/hossein-portfolio.githugpage.io/`.

## GitHub Pages

In the repository’s **Settings → Pages**, select **GitHub Actions** as the source. The existing workflow builds and publishes `dist/` on pushes to `main` or manual runs. The production build writes an HTML entry with its own metadata for every portfolio route and a `404.html` entry for unmatched URLs. This supports opening or refreshing nested pages on static hosting.

When changing the deployment location, update the Vite `base` in `vite.config.ts` and the public URL in `src/data/site.ts`. React Router takes its base path directly from Vite.

## Interface

The TeamDocs routing walkthrough is an interactive explanation of the architecture. Its controls highlight the paths for documentation, GitHub, or both. The diagrams and motion are rendered locally with SVG and CSS, and the diagrams remain readable with reduced motion enabled.

The writing index is at `/writing/` and the existing article remains at `/notes/dice-loss/`. The case studies use the project records in `src/data/projects.ts`.

Space Grotesk and Manrope are self-hosted Latin variable fonts. Their Open Font License files are under `public/licenses/`.
