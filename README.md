# Abhilash G · Engineering portfolio

A statically exported Next.js portfolio for GitHub Pages at `/portfolio/`. The source lives in `space-portfolio-src`. The repository root contains the generated Pages files because the existing GitHub Pages source is `main` at `/`.

## Develop and verify

Use Node.js 20.9 or later and npm.

```sh
cd space-portfolio-src
npm ci
npm run dev
```

Open `http://localhost:3000/portfolio/`. For a release build and local static preview, run these commands from the repository root.

```sh
./deploy.sh
cd space-portfolio-src
npm run lint
npm run typecheck
npm audit
npm run preview
```

Open `http://127.0.0.1:4188/portfolio/`. The script builds and verifies `space-portfolio-src/out/` and adds `.nojekyll`. The checked-in root export is part of the release candidate. For a future candidate, refresh the generated root files from `out/` and remove superseded generated files while preserving the source and repository configuration.

## Source layout

- `app/` defines the statically exported routes, layouts, route metadata, 404, sitemap and robots file.
- `components/` contains site components, navigation and the SVG diagrams.
- `content/` contains typed profile, project, publication and SEO data.
- `public/` contains the approved résumé, responsive portraits, theme script, font licences and sharing assets.
- `tests/export.test.mjs` validates routes, local assets and links, canonical URLs, the PDF and export metadata.

See [release notes](RELEASE.md) for audit findings, checks and owner review items.
