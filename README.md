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
| `src/components/` | Navigation, scroll motion, project visualizations, skill map, assistant, and UI controls |
| `src/components/three/` | Procedural geometry, particle shaders, and scroll and pointer motion |
| `src/data/` | Profile, experience, projects, writing, and route metadata |
| `src/content/articles/` | The existing Dice & Combo Loss note, rendered with MDX and KaTeX |
| `src/assets/fonts/` | Self-hosted Manrope and Space Grotesk |
| `src/motion.css`, `src/research.css` | Scroll transitions, home section refinements, and project detail styling |
| `public/assets/` | Resume PDF, static neural-core image, social preview, research imagery, and local recordings |
| `scripts/prerender.mjs` | Static HTML and sitemap generation |
| `.github/workflows/deploy.yml` | Existing GitHub Pages build and deployment workflow |

## Interaction and performance

- The hero uses 6,400 procedurally arranged particles on capable desktop devices and 2,400 in the lighter desktop profile. A grooved shell shades cyan and violet under separate lights, with depth-tested particle layers. It uses four draw calls, a capped device pixel ratio, and a lazy chunk. Rendering pauses offscreen or in hidden tabs.
- Scrolling moves the camera toward the core, turns the shell, disperses particles, and draws a signal into Selected work. The core pulse also travels over the shell.
- Viewports narrower than 720 px, reduced-motion mode, and browsers without a usable WebGL 2 context show a WebP capture of the same scene. Main content and links are present in the static HTML.
- The portfolio assistant searches structured site content locally. It supports project names, technologies, experience, education, and contact questions. It sends no requests.
- The TeamDocs walkthrough, skill filters, conceptual detection and segmentation overlays, and timeline details support keyboard controls.
- Headings rise from behind a mask once they enter the viewport. The intersection observer also starts staggered copy and card reveals and draws section dividers. Visual motion uses CSS and cleans up on navigation. Static HTML retains the visible content and case-study workflows. Reduced motion turns off the animation, parallax, and pointer tilt.
- The home page presents Brain MRI Tumor Analysis, RAG Tutorial, and DocuMind alongside the existing TeamDocs AI, ChemLib AI, and Safety Monitoring case studies. Kidney-Stone Segmentation, Rice Grain Classification, and SmartDocs-RAG remain reachable in the project archive and at their original URLs.
- The three new case studies use native disclosure controls for the research workflow, learning roadmap, or architecture. Brain MRI and the two RAG projects use distinct illustrations.
- Brain MRI, Safety Monitoring, and Rice Grain Classification use locally packaged, silent MP4 transcodes of their repository demos. The Brain MRI thumbnail comes from the repository’s BRISC classification report. Its cyan mask is marked as an illustration. The two RAG visuals depict workflows or concepts.
- Existing profile, contact information, and resume are retained.

## Project sources

- The [Brain MRI repository](https://github.com/HosseinHeydari2004/Brain-MRI-Tumor-Analysis) provides the Streamlit and FastAPI implementations, a recording, and a classification report. The reported accuracy and macro F1 apply to the 1,000-image BRISC classification test split. The portfolio presents this as a research prototype for non-clinical use.
- The [RAG Tutorial repository](https://github.com/HosseinHeydari2004/RAG-Tutorial-From-Zero-to-Advanced) distinguishes published notebooks, the in-progress hybrid-search lesson, and advanced lessons on the roadmap.
- [DocuMind](https://github.com/HosseinHeydari2004/DocuMind) is the latest RAG project. The portfolio describes the planned configurable lab, dedicated interface and experiment panel, search comparisons, evaluation, and deployment. The public source shows the document ingestion and cleaning foundation.

## Implementation files

| Change | Files |
| --- | --- |
| Updated | `src/App.tsx`, `src/main.tsx`, `src/os.css`, `src/pages/Home.tsx`, `src/pages/Projects.tsx`, `src/pages/ProjectDetail.tsx` |
| Updated | `src/data/projects.ts`, `src/data/site.ts`, `src/components/ProjectCard.tsx`, `src/components/ProjectVisual.tsx`, `src/components/Expertise.tsx`, `src/components/PortfolioAssistant.tsx`, `README.md` |
| Added | `src/components/ScrollMotion.tsx`, `src/components/ResearchVisual.tsx`, `src/motion.css`, `src/research.css` |
| Added | `public/assets/brain-mri-sample.webp`, `public/assets/brain-mri-demo.mp4`, `public/assets/brain-mri-demo-poster.webp`, `public/licenses/brain-mri-tumor-analysis-MIT.txt` |

## Verification

- A clean install, Oxlint, TypeScript, Vite, and static prerendering completed. All 17 generated HTML pages and their internal links, fragments, asset paths, and sitemap entries were checked under the GitHub Pages base path.
- Chromium checks covered scroll-triggered titles and one-time playback, direct visits and reloads for the new projects, the MRI recording and illustration toggle, keyboard-operated workflow disclosures, the assistant, the mobile menu, reduced motion, and core static content with JavaScript disabled. Responsive checks used widths from 320 to 1440 px.
- Device-specific frame rates, mobile Safari, real-device Core Web Vitals, and the live GitHub Pages deployment were outside the local verification. Vite reports a size advisory for the lazy-loaded Three.js scene.
