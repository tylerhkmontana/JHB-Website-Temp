# Log Spec

## 2026-06-20

- Replaced the dedicated contact page with a shared contact form modal using a blurred backdrop on desktop and mobile, and added `Other` to the Project type dropdown.
- Trimmed the contact modal to show only the form section.
- Replaced the four Grace Rest Skin Studio highlight placeholders with real static images for the custom website, local search setup, CMS booking workflow, and customer retention foundation.
- Replaced the four iAesthetic highlight placeholders with real static images for the custom website, booking flow, SEO foundation, and promotion tools.
- Replaced the five Happy Tuna highlight placeholders with real static images in the requested 3, 4, 5, 1, 2 order.
- Removed Grace Rest Skin Studio-specific green styling from project detail text, cards, borders, bullets, and placeholder media so it uses the same neutral detail-page colors as other projects.
- Added custom iAesthetic highlights covering the custom aesthetic website, Stripe service purchases with booking, SEO traffic foundation, and built-in promotion tools.
- Added custom Grace Rest Skin Studio highlights covering the custom aesthetic website, SEO and Google profile setup, CMS and native-app-style booking workflow, and retained customer information for marketing.

## 2026-06-19

- Restored the home preview side/status panels while keeping only the center browser's lower technology row and icon removed; compact center browser sizing now matches the detail browser treatment.
- Simplified compact project preview mockups on the home page by removing only the center browser's lower technology tiles and live-link icon.
- Simplified shared browser visuals to use one solid white browser card surface without an inner content-card background.
- Removed the top-left text mockup bars from shared browser visuals and changed the browser icon to a bare bottom-right icon across all project browser components.
- Replaced the first goyohisgoyoh highlight image with the updated desktop and mobile portfolio mockup.
- Replaced the four goyohisgoyoh highlight placeholders with real static images for the brand system, portfolio structure, CMS publishing flow, and SEO foundation sections.
- Replaced browser mockup live-link text with a compact custom globe/cursor icon. Browser mockups now scale on hover across all projects, while click navigation and the icon only appear when `externalUrl` is non-empty.
- Changed project detail metadata to two equal columns for Project Type and Deliverables only, removing the Stage field from the rendered page requirements.
- Changed the project visual visit behavior so the browser-style mockup itself links to the live site, with subtle in-browser text guidance and a hover scale effect.
- Revised the project detail requirements so `/work/[slug]` pages no longer render a standalone technologies section.
- Updated goyohisgoyoh direction to emphasize subtle uniqueness, zen-style emptiness, Contentful publishing, and SEO optimization instead of a slate-led brand.
- Moved project visit guidance from the metadata container into the browser-style project visual and changed goyohisgoyoh visuals from slate to a space gray palette.

## 2026-06-17

- Standardized the home hero responsive breakpoint so all widths below `772px` use the mobile layout, removing the previous gap between `566px` and `771px`.
- Kept the desktop hero behavior at `772px` and above for hover preview, centered project pills, and desktop headline/copy layout.
- Updated project detail hero visuals to use a neutral `#E4E4E7` background and initially hide the mockup's primary button tiles on mobile.
- Reverted the project detail hero background back to the project palette gradient and moved the detail hero caption wrapper farther from the mockup by increasing its bottom offset.
- Switched the shared mockup internals to a height-aware layout so side panels, button tiles, and body detail lines now hide progressively as the measured mockup wrapper gets shorter.
- Reduced the shared mockup's default non-compact height from `72%` to `60%`.
- Expanded the height-aware mockup hiding rules so tablet and desktop layouts also drop internal panels and button rows when the measured mockup wrapper becomes too short.

## 2026-06-05

- Created workflow documentation for frontend, backend, system architecture, UI/UX, follow-up status, and update logging.
- Moved the product requirements source of truth to `docs/product-requirements/index.md`.
- Noted that requested style guideline files are currently missing from `docs/style-guidelines/`.
- Implemented the initial Next.js App Router project with TypeScript, Tailwind CSS, local project data, home hero, menu view, and static `/work/[slug]` pages.
- Upgraded Next.js to `15.5.19` after npm reported a critical advisory on the initially pinned version.
- Verified `npm run lint` and `npm run build` pass.
- Verified local HTTP 200 responses for `/` and `/work/project-one`.
- Captured headless Chrome screenshots for desktop/mobile home and project detail pages; adjusted mobile hero headline line breaks to prevent overflow.
- Recorded remaining placeholders: real project content, final email address, external form URL, missing style guideline files, and residual moderate npm audit advisories.
- Added `.gitignore` for generated Next.js, dependency, build, env, and local system files.
- Updated desktop home hero project pill navigation to align vertically at the viewport center.
- Investigated broken styles from 404 `_next/static` dev assets on port 3001. Root cause was stale/concurrent Next dev servers sharing `.next` after a production build. Stopped stale servers and restarted a clean dev server on port 3001; current referenced CSS and JS assets return 200.
- Suppressed root body hydration warnings caused by browser extensions injecting attributes such as `cz-shortcut-listen` before React hydration.
- Fixed recurring dev 500 `__webpack_modules__[moduleId] is not a function` by stopping the corrupted port 3001 dev server, deleting generated `.next`, and restarting a clean dev server on port 3001. Added a workflow caution not to run production build while dev server is active.
- Updated the desktop home hero to use a 3-word default slogan, constrained the headline to roughly 600px and repositioned it near the lower quarter of the viewport, moved supporting copy to the upper quarter near the 12th column of a 16-column grid, and added smoother preview fade-in motion for hover-driven text and image changes.
