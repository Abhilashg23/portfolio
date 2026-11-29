# Portfolio 2.0 release notes

## Production readiness audit

**Status: technically validated local candidate. Public release on hold.** This audit starts from `b4ed9e7` on `codex/portfolio-2.0-redesign`. The approved design, content, portrait, illustrations and résumé remain intact. The custom 404 now has a descriptive document title while retaining `noindex`. The tracked Finder `.DS_Store` was excluded from the candidate tree.

### Export and privacy

The repository produces a static Next.js export for `/portfolio/`. The 149 checked-in artifact files match the audited export. Filename, file-format and targeted credential-pattern checks found no environment files, logs, source maps, key files, raw portrait, application database or private application records. The sole PDF in the export is the supplied one-page résumé. It renders and remains byte-identical to the local source and previous candidate. SHA-256 is `c54b2fe1a83b3d13f14bf59a18601ce382fac787491aca2ee58e1806ba6d7644`.

**Both public distribution of that exact PDF and production release require explicit approval before any push.** The résumé contains contact information. This branch tracks the PDF both in the source tree and at the Pages path, so even pushing to a branch on the public repository can disclose it. The current build is an approved-design local review artifact, not an approved public distribution package.

### Links and production configuration

All five linked project repositories are public and responded. GitHub, the Zenodo record, both DOI destinations and the linked course records responded. The System Weakness publication and featured article were independently navigable through the web index. Direct checks for LinkedIn, the Medium profile and LeetCode were limited by their platforms or network. The mail link was checked locally without sending a message. CareerOS remains In development, education shows 8.20/10 and 7.32/10, and the AWS Professional credential stays outside the verified course list.

GitHub's Pages API reports branch publishing from `main:/` with enforced HTTPS. The built revision and remote main head both resolved to `dadf9e418f5a477226fc47e0815ebaba1936949e` at audit time. Pages uses its managed branch-publishing workflow. The nested template workflow is outside the repository-root Actions directory and does not deploy this site. The committed root contains `.nojekyll` and the exported routes and assets. [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

### Final validation

Lint, TypeScript checking, the production build and all 27 static export tests passed. Chrome 158 checked 19 canonical pages and the custom 404 at eight widths in both themes. The all-page audit verified titles, descriptions, canonical and Open Graph metadata, the favicon, sharing image, robots file, and sitemap. Geometry checks covered all 12 listing and 12 case-study diagrams. Navigation, Back to Home, route history, scroll restoration, motion, reduced motion, theme persistence, PDF preview and download, and DOI/citation controls passed. Axe reported zero violations across 80 page/theme/viewport checks and four expanded mobile menu checks.

Lighthouse performance was 98 mobile and 96 desktop. Accessibility, Best Practices and SEO scored 100 in both presets. LCP was 2.0 seconds on mobile and 1.4 seconds on desktop, with zero measured CLS. Both npm audit scopes reported zero known vulnerabilities.

### Deployment and rollback

1. Obtain explicit approval to publish the exact résumé PDF above and to release this candidate. If the approved PDF changes, update it through the normal review flow and rerun the PDF and export checks before publishing.
2. Reconfirm the production build revision in Pages and record it as the immediate rollback point. Run `./deploy.sh`, confirm the checked-in root matches the export, and retain the `.nojekyll` file.
3. After both approvals, use the normal GitHub review flow to publish the audited candidate to `main`. Keep the existing Pages source and HTTPS settings. Wait for the managed Pages deployment to finish and verify the deployed revision.
4. Smoke-test the production homepage, a case-study deep link and refresh, themes, favicon, sitemap, custom 404, public résumé view/download and DOI link. If a material regression appears, revert the release PR through a rollback PR. For a single or squash commit, use `git revert <release-commit>`. For a release merge commit, use `git revert -m 1 <release-merge-sha>`. Preserve intervening unrelated changes. After the rollback deployment completes, verify that the restored static content matches the recorded pre-release baseline and repeat smoke checks.

## Project visuals, About and motion refinement

This local candidate continues from `dca2e79` on `codex/portfolio-2.0-redesign`. About uses the supplied three-paragraph biography, an icon-led professional facts panel, and a 60/40 portrait composition. The original green-shirt image stays byte-identical. A radial backdrop and a short fade at the crop boundary integrate it with both themes. Homepage identity, education, experience, résumé and research content remain intact.

The supplied project screenshots showed the root cause of the overlaps. Fixed-width center boxes and hardcoded arrow endpoints left too little space for longer labels. All 12 projects now have individually composed local SVGs on listings and case studies. Flow nodes size to their widest line with padding, stack longer labels, and stop connectors and arrowheads outside the destination box. The CareerOS and TalentIQ product previews are explicitly conceptual. IoT Smart Home uses a high-level network visual because the project record does not identify a device or sensor model. No screenshots, deployment claims, production services, project metrics or external image dependencies were added.

Motion uses IntersectionObserver for one-time reveals of below-the-fold cards and entries, CSS for hover, scrolling and native cross-document view transitions where supported, and a short Web Animations API transition on committed client routes. Content renders immediately, keyboard navigation restores focus on route changes, and reduced-motion mode removes decorative animation and smooth scrolling. The mobile menu opens immediately for keyboard access and transitions briefly on close where supported.

Lint, type checking, the production build and all 27 static checks passed. The 149 checked-in files match the validated export. Chrome 158 checked all 12 listing and all 12 case-study diagrams at 375, 390, 480, 768, 1024, 1280, 1440 and 1920 pixels in both themes. Chrome also verified theme persistence, keyboard navigation, browser history, scroll restoration, one-time reveals, reduced motion, the résumé and DOI/citation actions. Axe reported zero violations in 20 desktop page/theme and expanded mobile menu checks. Both npm audits reported zero known vulnerabilities.

Lighthouse 13.6 recorded performance 98 on an isolated mobile run and 96 on desktop, with accessibility, best practices and SEO at 100 in both. LCP was 2.0 seconds mobile and 1.4 seconds desktop, with zero measured CLS. A concurrent mobile run scored 87 with an unattributed long task. The isolated rerun reported 0 ms total blocking time.

The original résumé PDF and static GitHub Pages configuration are preserved. Public résumé distribution, AWS Professional credential verification, and production release approval remain pending. No supplied screenshots or browser chrome are included in the public export.

## Reference-matched visual refinement

This candidate continues from `d04f603`. The supplied dark reference was compared directly with the final render at its original 1188 by 1324 viewport. A compact 60/40 hero, quieter typography, subtle dappled wall lighting, and low-contrast surfaces bring the rendered composition closer to the reference. The background texture is a 24 KB WebP used as an isolated lighting mask, so the texture avoids becoming the LCP element. Light mode uses a softer cool-toned treatment. The About grid places a larger portrait beside the introduction with a more restrained backdrop.

The portrait was re-exported from the same green-shirt photo with a more conservative alpha fringe. Original face, hair, expression, skin tone and shirt pixels remain the source. The waist crop and borderless alignment are preserved. The reference uses a different photo and three metrics. This candidate keeps the current green-shirt crop, four verified metrics, expanded navigation, project technologies and case-study actions. The other two screenshots mentioned in the brief were unavailable, so before-and-after comparisons use the prior local homepage and About captures.

Lint, TypeScript, production build and all 26 static export tests passed. The 149 checked-in static files matched the locally tested export byte for byte. Chrome 158 validated all eight responsive test widths, tours of internal pages, keyboard and reduced-motion behavior, theme persistence, timelines and chips, résumé actions, research copy actions, removed routes, and the custom 404 under `/portfolio/`. Axe found zero violations across 20 desktop page/theme and expanded mobile menu checks. Final Lighthouse performance was 99 mobile and 96 desktop, with accessibility, best practices and SEO at 100 in both presets. LCP measured 1.7 seconds mobile and 1.3 seconds desktop, with zero CLS in both. Both npm audit scopes found zero known vulnerabilities.

The supplied résumé PDF and existing GitHub Pages configuration are preserved. Public résumé access, AWS Professional credential verification, and explicit production release approval remain pending.

## International refinement

This local update continues from `016bf7c` on `codex/portfolio-2.0-redesign`. The homepage uses the new international availability language, calls out DevSecOps, and displays 10+ projects based on 12 distinct entries. Planetary Defense Early Warning System has a case study based on the existing Hrutha Technologies internship record. Seven projects appear in the featured grid. CareerOS still says In development. The shared education record now displays the confirmed **7.32/10 BCA CGPA** on About and Resume, alongside the **8.20/10 MCA CGPA**.

The home hero and About use two responsive transparent WebPs from `Abhi_Profile_Pic.png`. On-device segmentation removed the garden. Only the mask, crop and export size were adjusted. The face, smile, hair, beard and original light green shirt come from the supplied photo. The cropped subject ends above the trousers. The full-resolution PNG stays outside the repository, and the previous capped WebPs are absent from the export.

Every internal page and the custom 404 now has a direct Back to Home link generated with the framework’s base path. The homepage has an active Home navigation item and no internal return link. Skills are grouped into six professional categories with separate familiarity labels where appropriate. Resume offers an expandable PDF preview and direct mobile-friendly view and download links. The original PDF is byte-identical to the prior release. Research and writing retain their published links and copy actions, and the homepage and case studies include updated metadata and structured data.

GitHub, DataCite and the Zenodo DOI resolved during verification. The featured System Weakness article was available through the browser index. LinkedIn, the Medium profile and LeetCode could not be independently verified because of network or platform access limits. Exact individual URLs for the other two Medium titles remain unverified, so the titles are shown without guessed links.

- [x] Verify the local Pages export and internal routing under `/portfolio/`, including Back to Home, resume and image paths, custom 404 and sitemap.
- [x] Keep the original résumé PDF and the existing GitHub Pages configuration.
- [ ] Obtain separate approval for public access to the PDF containing contact information and for production deployment.
- [ ] Verify the AWS Professional credential before publishing it as a verified certification.

Final validation passed for lint, TypeScript, production build, all 26 export tests and internal links. The 148 checked-in export files matched the tested build byte-for-byte. Chrome 158 covered all eight target widths, both themes, return navigation, the cutout, PDF actions, timeline markers and reduced motion. Axe reported zero violations in 16 desktop page/theme checks and four expanded mobile menu/theme checks. Lighthouse 13.6 measured 99 for performance and 100 for accessibility, best practices and SEO in both presets. LCP measured 1.7 s mobile and 1.0 s desktop, with zero CLS in both. Full and production npm audits reported zero known vulnerabilities.

## Visual polish candidate

This local update continues from `79687e8` on `codex/portfolio-2.0-redesign`. It widens the shared content area to 1416px, gives the sticky header independent full-width alignment, and adds Experience to the primary navigation. The homepage keeps its existing content and authentic portrait. The four stat cards show 8.20 MCA CGPA, 2 internships, 5+ projects and 2026 graduation. Eleven project entries remain, with AWS LMS Deployment and CareerOS featured first. CareerOS is still marked In development.

The timeline defect came from the descendant selector `.timeline li::before`, which placed markers on nested technology list items. Markers now belong only to `.timeline > .timeline-entry`. Dates, locations and technologies use compact icon-led treatments. Project illustrations are labeled conceptual SVGs and use known project details. The four previously listing-only projects now have brief case-study pages using their existing records. Technology names without an accurate brand icon remain text labels.

The hero, navigation, cards, and diagram connections use short CSS transitions or animations. Scroll reveals use CSS view timelines where supported. Content remains visible without JavaScript, and reduced-motion mode disables these effects. The primary font is preloaded and the diagram font uses optional rendering to limit font-swap shifts. No dependency or workflow change was required.

Serverless Traffic Tracker, Arecanut Detection System and Stock Data Analysis were removed from project data, exported routes and the sitemap. The paths `/portfolio/projects/serverless-traffic-tracker/`, `/portfolio/projects/arecanut-detection/` and `/portfolio/projects/stock-data-analysis/` return the local custom 404. The source and exported résumé PDFs are byte-identical to the prior candidate. Résumé links, research links, DOI and citation copying, and publications are preserved.

The brief was available as text. The screenshots mentioned in it were unavailable, so visual review used fresh renders. The existing authentic cutout remains in use with updated CSS placement. That earlier capped portrait was subsequently replaced with the supplied green-shirt photograph. Public access to the résumé and deployment still require explicit approval. AWS Professional credential verification remains pending.

Final validation passed for lint, TypeScript, production build, all 21 export tests and internal links. All 142 checked-in export files matched the tested build. Chrome 158 verified layouts at all eight requested widths, timeline marker scoping and chip sizes in both themes, reduced motion, content without JavaScript, keyboard navigation, the résumé and removed routes. Axe found zero violations across 16 desktop page/theme checks and four expanded mobile menu/theme checks. Lighthouse 13.6 measured performance 100 on mobile and 99 on desktop, and 100 for accessibility, best practices and SEO in both. LCP was 1.4 s mobile and 1.0 s desktop, with zero measured CLS in both presets. Full and production npm audits found zero known vulnerabilities.

## Final local release candidate

This candidate follows `e86a6d3` on `codex/portfolio-2.0-redesign`. The experience timeline, metadata and LMS case study use **Atom**, matching the supplied résumé. The site presents Abhilash as an MCA Cybersecurity graduate with an 8.20 CGPA. The BCA grade was later confirmed and added in the international refinement. Existing projects, publications, achievements and profile links are preserved. Course completion records are presented as such. The AWS Certified DevOps Engineer – Professional claim is pending an official credential and remains outside the website’s course and credential list.

The supplied résumé and the local source and exported PDFs have identical text and bytes. SHA-256 is `c54b2fe1a83b3d13f14bf59a18601ce382fac787491aca2ee58e1806ba6d7644`. PDFium rendered the single page, and Chrome verified the direct PDF response and download actions from Home, About, Contact and Resume. The file remains an intact **local review asset** at `/portfolio/resume/Abhilash_G_Resume_2026.pdf`. It contains a phone number and email address. Public access to this exact PDF requires explicit owner approval.

The larger, borderless shirt-only portrait and dark navy layout remain as in the prior refinement. Dark and light captures were reviewed on desktop and mobile. The reattached reference was unavailable in the session, so direct comparison remains pending. The only visual behavior change was removing the primary button’s background transition during theme changes after testing detected a brief drop in contrast.

## Final validation and release checklist

- [x] Run lint, TypeScript checking, the production build and all 18 static export tests. The 130 checked-in export files match the locally validated build byte-for-byte.
- [x] Check the /portfolio/ base path, direct routes, custom 404, PDF view and download, persisted themes, keyboard navigation, clipboard actions and layout at 320, 375, 390, 768, 1024, 1280, 1440 and 1920 pixels.
- [x] Run accessibility, performance and dependency checks. Lighthouse 13.6 measured performance 100 on mobile and 99 on desktop, and 100 for accessibility, best practices and SEO in both presets. LCP was 1.2 seconds on mobile and 0.9 seconds on desktop. Axe recorded zero violations in 16 desktop page/theme runs and four open mobile menu/theme checks. Both npm audit scopes reported zero known vulnerabilities.
- [x] Confirm GitHub Pages still serves the root of `main` with HTTPS. Existing workflow configuration is preserved. GitHub and the research DOI destinations responded, and the featured System Weakness article was reachable through the browser index. Live LinkedIn, Medium profile and LeetCode checks were limited by the platforms or network. The authored links match the supplied destinations.
- [ ] Obtain explicit public-access consent for the unmodified résumé and separate approval to publish this release. Hold all pushes and merges until both approvals are recorded.
- [ ] Compare against the desired screenshot when it can be accessed. Verify the official AWS credential before adding that claim to the website.
- [ ] After an approved deployment, smoke-test the production URL, a case-study deep link, the portrait in both themes, the 404, and the approved résumé response.

For local review, run `./deploy.sh` from the repository root, then run `npm run preview` in `space-portfolio-src`. Open `http://127.0.0.1:4188/portfolio/`. After explicit release and PDF approval, use the repository’s review process to merge the candidate and its checked-in static export into `main`. Verify the Pages build before running the public smoke checks. If needed, revert the approved release through the same review process and confirm that Pages serves the previous export.

## Visual refinement and résumé integration

The follow-up release builds on `a99205c` on `codex/portfolio-2.0-redesign`. The homepage has a tighter 62/38 hero, lighter typography, green availability text, a compact theme control and a borderless portrait aligned to the statistics separator. The screenshot attachments were unavailable. The written specification guided the changes, and the rendered dark, light and mobile layouts were reviewed directly.

The updated shirt-only portrait was cropped from the original photo and its existing on-device subject mask. It preserves the original pose and facial detail, and excludes the jeans. The exports are transparent 400px and 720px WebP variants, about 25 KB and 52 KB.

The supplied Desktop résumé is byte-identical to the prior attachment and is now served as `/portfolio/resume/Abhilash_G_Resume_2026.pdf`. PDFium rendered the page successfully. The local site links to viewing and downloading from the dedicated Resume page. Its original phone number and email are in the PDF. Confirm public access before any deployment. The supplied 7.32 BCA CGPA was subsequently confirmed.

The About page now uses the résumé positioning, exact education dates, language proficiency, coursework and competency lists. The internship display uses aTom Trains, the employer’s public branding, and Project Intern at Hrutha Technologies. RDS, Route 53, Docker-based CI/CD and monitoring claims remain outside the experience copy pending project evidence. The course records retain their issuing organisations. AWS Certified DevOps Engineer – Professional remains pending an official verification URL or exam credential. [aTom Trains public company profile](https://in.linkedin.com/company/atommtrains)

The Projects page includes a defensive summary and conceptual network diagram for the drone research, a separate Leaf Disease Detection case study, and brief records for Stock Data Analysis and IoT Smart Home. Technical details for the two brief records still need source evidence. The leaf project records 91.34% training and 89.21% validation accuracy for InceptionV3, with evaluation protocol details still needed. The research page now supports copying the DOI and citation, and provides direct Paper and Zenodo links. Medium content was retained. [Leaf project accuracy record](https://github.com/Abhilashg23/leaf-disease-detection/blob/HEAD/Accuracy.txt)

Final checks passed for lint, TypeScript, production export and 17 static tests. Chrome 158 validated eight responsive widths across eight pages, keyboard and theme controls, PDF links, and both copy actions. Axe reported zero violations across 16 page-and-theme runs. Lighthouse 13.6 recorded mobile performance 100 and desktop performance 99, with accessibility, best practices and SEO at 100 in both. LCP measured 1.2 s on mobile and 0.9 s on desktop. Both npm dependency audit scopes reported zero known vulnerabilities. The social URLs match the supplied destinations. Live checks of LinkedIn, Medium and LeetCode remain limited by access restrictions.

GitHub Pages remains configured to serve `main` from the repository root. The follow-up artifact is local and the existing workflow files are preserved. The local candidate awaits public résumé consent and explicit deployment approval.

## Initial redesign baseline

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
- The résumé and the confirmed BCA CGPA both show 7.32. The original PDF preserves its contact information and remains subject to public-access approval.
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
