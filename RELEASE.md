# Portfolio 2.0 release notes

The local candidate is on `codex/portfolio-2.0-redesign`, based on `dadf9e4` from the existing GitHub repository. The branch and generated artifact are for review. Production remains on GitHub Pages with HTTPS enforcement and the existing `main` branch root as the source.

## Repository audit

The application used the Next.js 16 App Router and TypeScript, with static output copied into the repository root. Its single-page layout bundled animated Three.js scenes, videos, Framer Motion, Tailwind styling, and separately maintained constants. Source and generated output both carried obsolete artwork and old résumé PDFs. The deployment helper committed broadly and pushed directly to `main`. The old lockfile also reported a critical Next.js vulnerability and several high-severity advisories.

The existing theme, components, project evidence, résumé files, generated asset layout, nested template workflows and license were reviewed. The nested template GitHub workflow requests write access for README updates. Because GitHub Actions discovers workflows only at the repository root, it is inactive here. The existing nested workflow and Dependabot configuration were preserved after automatic approval review rejected a command that would have removed them along with generated assets. The local build helper has no Git operations.

## Implementation and design

The redesign keeps Next.js, React and TypeScript. Static route files share a header, footer, cards, native theme selector, responsive portrait and original SVG diagrams. The written brief supplied the dark navy palette, soft blue accents, restrained borders, three statistic cards and the two-column project layout. Both Inter and Geist Mono are served locally with their font licenses. The reference screenshot mentioned in the brief was absent from the supplied attachments, so visual fidelity to that screenshot remains unverified.

The homepage features AWS LMS Deployment and CareerOS. The export also includes About, Experience, Projects, seven project case studies, Publications, Resume and Contact. Skills, education, credentials and community achievements are on About. The public diagrams contain conceptual infrastructure and sample application columns. The approved résumé is byte-for-byte identical to the attached PDF.

The portrait uses `IMG_E5862 1.HEIC`. The generated preview was discarded after it changed facial detail. The shipped portrait composites the original subject with a slate background using an on-device segmentation mask. The central facial region was pixel-identical to the decoded original before resizing and encoding. The source HEIC stays outside the repository. The export includes two lossless WebP sizes and a JPEG fallback.

### File and dependency changes

- Created route files in `space-portfolio-src/app/`, typed content in `space-portfolio-src/content/`, shared components, the static preview script and export tests.
- Created production portrait variants, a social sharing card and favicon, the approved résumé, font assets and notices, and the pre-paint theme script.
- Updated the root build helper, app configuration, package manifest, lockfile, metadata, global styles, documentation and checked-in Pages export.
- Removed the original space components, videos, artwork, old résumé copies, obsolete frontend configuration and stale files from the previous export. Existing Git history and the original MIT notice remain available.
- Removed direct dependencies on Three.js, React Three Fiber, React Three Drei, Framer Motion, React Intersection Observer, Heroicons, clsx, tailwind-merge, Tailwind CSS, Autoprefixer and PostCSS. Next.js still uses PostCSS transitively. Updated Next.js to 16.4.6 and aligned the lint configuration with compatible ESLint and TypeScript versions.

Use `git diff --name-status dadf9e4 HEAD` for the complete file inventory.

## Validation

- ESLint, TypeScript, the Next.js production build and 15 static export tests passed. Export checks covered all 14 public HTML routes, canonical URLs, internal links and asset paths, the sitemap, robots metadata, résumé and the custom 404.
- Playwright with headless Chrome 158 on macOS exercised eight pages at widths of 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 pixels. No horizontal overflow or browser errors were observed. The skip link, mobile keyboard navigation and Escape focus return, persisted theme, system theme, PDF download, and direct 404 handling passed.
- Axe found zero violations in 16 desktop page-and-theme runs against WCAG A and AA checks through WCAG 2.2. This is an automated result. Keyboard checks accompanied it, while screen-reader QA and a formal conformance audit were outside the local test.
- Lighthouse 13.6.0 against the loopback static export measured mobile performance 100 and desktop performance 99. Accessibility, Best Practices and SEO scored 100 in both presets. Mobile LCP was 1.20 s, CLS 0 and total blocking time about 3 ms. Desktop LCP was 0.94 s, CLS below 0.001 and total blocking time 0 ms. These are lab runs. Field INP is unavailable.
- npm audit reported zero vulnerabilities across the full and production dependency trees. A source scan found no AWS access keys, GitHub tokens or private-key markers. The site uses local assets and contains no analytics, server runtime, external form service or private CareerOS records.
- The existing Pages HTTPS setting was verified. The candidate depends on GitHub Pages for response headers and adds no custom HTTP header guarantees. Deployment and post-deployment smoke checks remain pending approval.

## Content verification and owner review

- DataCite confirmed the research title, authors and date. The version-specific DOI resolved to the Zenodo record. The System Weakness article's author and publication date were confirmed from its published page. The two additional articles use brief-supplied metadata and have no individual links because exact URLs could not be confirmed.
- GitHub confirmed the linked project repositories are public. The Red Team Leaders credential page returned HTTP 200. LinkedIn, Medium profile and LeetCode automated checks were blocked by the platform or network, so those profile URLs are carried from the brief pending manual confirmation.
- The résumé lists BCA CGPA 7.32 and the brief lists 7.44. The website omits the BCA CGPA and preserves the original PDF, including its phone number. Confirm the intended CGPA before adding it to the site.
- The résumé lists AWS DevOps Engineer Professional and describes RDS, Route 53, Docker-based CI/CD and monitoring at Atom. The portfolio keeps the substantiated deployment details while those claims, ALB and the AWS certification require owner evidence.
- Cyber Security Architecture v1, the additional contest rankings, IoT placement, Open Source India, Bengaluru Tech Summit, GitHub event participation, Women Techmakers volunteering and additional experience entries require confirmation. The internship count comes from the two displayed internships.
- Serverless Traffic Tracker still needs its ingestion architecture, access model, individual contribution and test results. Arecanut metrics, the firewall error reduction and the internship training-time reduction are omitted pending reproducible evidence. CareerOS remains labelled in development and uses conceptual artwork.

## Release checklist and rollback

- [x] Keep the original Git history and template MIT notice.
- [x] Build the static candidate with the `/portfolio/` base path and compare the root artifact against the validated output.
- [x] Verify résumé bytes, local links, keyboard behavior, responsive layout, automated accessibility and dependency audit.
- [ ] Compare against the missing screenshot and confirm outstanding public claims before signing off.
- [ ] Obtain explicit production approval before any merge into the GitHub Pages source branch.
- [ ] After an approved release, smoke-test the public homepage, case-study deep links, résumé, asset paths and 404.

For a production rollback after an approved release, revert the release commit on the Pages source branch through the normal Git review flow. For a merge commit, revert it with the first parent as mainline. The prior root export is available at `dadf9e4`. Confirm the Pages deployment has returned to the prior revision and test the public URL again.
