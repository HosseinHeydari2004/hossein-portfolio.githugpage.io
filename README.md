# Hossein Heydari

Hossein Heydari’s AI engineering portfolio, built with React, TypeScript, Vite, React Router and MDX. The interactive neural core uses React Three Fiber and Three.js. All pages are rendered to HTML during the build.

## Run locally

Requires Node.js 24 and npm. No environment variables or API keys are required.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

Open the URL Vite prints with the repository base path, `/hossein-portfolio.githugpage.io/`.

## Deploy to GitHub Pages

Copy the source files in this archive to the existing repository root, including the `.github` directory. In **Settings → Pages**, select **GitHub Actions** as the source. Push to `main` or run **Deploy to GitHub Pages** manually. The workflow builds with Node 24 and publishes `dist/`.

Vite’s `base` and React Router use the repository subpath. Build output includes individual page HTML for direct visits and refreshes, a `404.html` entry, and `sitemap.xml`. For a different deployment address, update the Vite `base`, `pagesSite` in `src/data/site.ts`, and the absolute social metadata URLs in `index.html`.

## Project structure

| Path | Contents |
| --- | --- |
| `src/pages/` | Home, project gallery, case studies, writing, and article routes |
| `src/components/` | Navigation, architecture walkthroughs, skill map, assistant, and UI controls |
| `src/components/three/` | Procedural geometry, particle shaders, and scroll and pointer motion |
| `src/data/` | Profile, experience, projects, writing, and route metadata |
| `src/content/articles/` | The existing Dice & Combo Loss note, rendered with MDX and KaTeX |
| `src/assets/fonts/` | Self-hosted Manrope and Space Grotesk |
| `public/assets/` | Resume PDF, static neural-core image, social preview, and local recordings |
| `scripts/prerender.mjs` | Static HTML and sitemap generation |
| `.github/workflows/deploy.yml` | Existing GitHub Pages build and deployment workflow |

## Interaction and performance

- The hero uses 6,400 procedurally arranged particles on capable desktop devices and 2,400 in the lighter desktop profile. A grooved shell shades cyan and violet under separate lights, with depth-tested particle layers. It uses four draw calls, a capped device pixel ratio, and a lazy chunk. Rendering pauses offscreen or in hidden tabs.
- Scrolling moves the camera toward the core, turns the shell, disperses particles, and draws a signal into Selected work. The core pulse also travels over the shell.
- Viewports narrower than 720 px, reduced-motion mode, and browsers without a usable WebGL 2 context show a WebP capture of the same scene. Main content and links are present in the static HTML.
- The portfolio assistant searches structured site content locally. It supports project names, technologies, experience, education, and contact questions. It sends no requests.
- The TeamDocs walkthrough, skill filters, conceptual detection and segmentation overlays, and timeline details support keyboard controls.
- Safety Monitoring and Rice Classification recordings are silent, locally packaged MP4 transcodes of the GIFs in their linked project repositories. Diagrams elsewhere are labeled illustrations. Existing contact links remain sourced from the portfolio. The resume PDF uses the supplied revision and includes its listed contact details.

## Evidence and limits

The archive’s public URLs, existing publication HTML, and GitHub workflow were checked. Repository README files supported the main case studies and available recordings. The experience title, start date, and education are sourced from the supplied resume. The Diabetes README is blank, and the House Price archive entry has no repository link in the supplied source. The Kidney-Stone experiment links to its portfolio technical note. Brain MRI and PCB projects were absent from the source inventory.

The page shows documented implementation and validation status. Live model-provider integration, model benchmarks, all external profile endpoints, and real-device Core Web Vitals require separate verification. The Three.js renderer is delivered in a separate chunk and may trigger Vite’s size advisory.

## Verification

- Clean `npm ci`, Oxlint, and the production TypeScript/Vite build passed.
- A static HTTP server served the build from the exact GitHub Pages repository subpath. Chromium checked all 13 content routes, direct case-study refresh, the 404 page, sitemap and social image.
- Browser checks exercised the WebGL scene, pulse control, simulated WebGL context loss, navigation, TeamDocs routing, the replayable TeamDocs signal, the segmentation overlay and stacking controls, the skill filter, timeline details, assistant questions and unknown-answer handling, the resume download, and the local safety demo in its monitor frame.
- Responsive checks covered 320, 390, 768, and 1024 px with reduced motion. The mobile menu was checked below 800 px. With JavaScript disabled, the home content, resume link, and rendered technical article were visible.
