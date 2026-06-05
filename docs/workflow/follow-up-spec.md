# Follow-Up Spec

## Current Status

Initial setup is complete.

Completed:

- Product requirements moved to `docs/product-requirements/index.md`.
- Workflow spec files created.
- Style guideline files requested by the user are missing from `docs/style-guidelines/`.
- Next.js App Router, TypeScript, Tailwind CSS, and ESLint setup.
- Home hero, menu view, local project data, and static project detail pages.
- Lint and production build pass.

## Completed Implementation

- Created the initial app shell.
- Added four placeholder projects in `lib/projects.ts`.
- Implemented `/` and `/work/[slug]` routes.
- Implemented menu overlay and shared project-page header.
- Added basic SEO metadata.
- Verified desktop/mobile screenshots with headless Chrome fallback.

## Unresolved Decisions

- Real project names, screenshots, and content are not available yet.
- External form service URL is not selected yet.
- Final contact email address is not provided yet.
- Requested style guideline files are missing.
- `npm audit` still reports two moderate advisories from nested `postcss` inside `next`; no non-breaking npm audit fix is currently offered.

## Recommended Next Steps

1. Add real project content and screenshots.
2. Provide the final contact email.
3. Select and configure the external form service.
4. Add `docs/style-guidelines/emil-kowalski.md` and `docs/style-guidelines/taste.md` if future UI work should follow them.
5. Re-run visual Browser verification when the in-app Browser is available.

## Guidance For Future Agents

Before implementation changes:

1. Read `docs/product-requirements/index.md`.
2. Read all files in `docs/workflow/`.
3. Read style guideline files if they have been added.
4. Update the relevant workflow spec before major code changes.
5. Append a concise entry to `docs/workflow/log-spec.md` after meaningful changes.

Do not add backend, CMS, database, auth, or custom serverless contact handling unless the PRD is updated first.

## Local Dev Server Caution

Do not run `npm run build` while `npm run dev` is still running. Next.js writes both dev and production output into `.next`, and mixing them can corrupt the active dev server's webpack chunks.

If the browser shows 500 errors such as `__webpack_modules__[moduleId] is not a function`, fix by:

1. Stop the running Next dev server.
2. Delete the generated `.next` directory.
3. Restart `npm run dev -- --port 3001`.
4. Hard refresh the browser.
