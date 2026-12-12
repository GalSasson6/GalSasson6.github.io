# GAL.LAB — Interactive Cyber Hardware Portfolio Template

A dark, sleek, cyber-hardware workbench portfolio template engineered to be **100% data-driven** and **GitHub Pages ready** (`base: './'`).

## Quick Start

```bash
npm install
npm run dev      # Local dev server
npm run build    # Type-check + production build to ./dist
npm run preview  # Preview the static dist/ bundle locally
```

## Plugging In Collected Project Data

See [PROJECT_DATA_SCHEMA.md](./PROJECT_DATA_SCHEMA.md) for the exact JSON contract to hand to another agent:

- Edit `public/data/projects.json` with your finalized project metadata.
- Drop real screenshots into `public/media/` and reference them as `./media/<file>.png`.
- Drop static interactive web builds (e.g. Vite / Three.js `dist/` folders) into `public/demos/<slug>/` and point `interactive.url` to `./demos/<slug>/index.html`.

## Deploying to GitHub Pages Later

A ready-to-use GitHub Actions workflow is included at `.github/workflows/deploy.yml`. When you are ready:
1. Push this repository to GitHub (e.g. `GalSasson6/GalSasson6.github.io` or any repo).
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Every push to `main` will automatically build and deploy `./dist`.
