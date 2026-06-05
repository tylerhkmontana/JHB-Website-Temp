# System Architecture

## Source Documents

- Product requirements: `docs/product-requirements/index.md`
- Frontend spec: `docs/workflow/frontend-spec.md`
- Backend spec: `docs/workflow/backend-spec.md`

## System Shape

The system is a static Next.js site deployed on Vercel.

High-level flow:

1. Local TypeScript project data defines all project content.
2. Home page reads the project data for hero pills and previews.
3. `/work/[slug]` pages are statically generated from the same project data.
4. Contact actions link to email and an external form.

## Data Model

Use a local `Project` type and `projects` array.

Required fields:

- `title`
- `slug`
- `industry`
- `clientType`
- `problem`
- `solution`
- `workflowImprovement`
- `technologies`
- `result`
- `projectType`
- `stage`
- `deliverables`
- `summary`
- `heroImage`
- `screenshots`
- `externalUrl`

## API Contracts

No internal API contract exists for version 1.

External contact contract:

- Email link: `mailto:`
- External form URL: placeholder until selected.

## Routing

- `/`
- `/work/project-one`
- `/work/project-two`
- `/work/project-three`
- `/work/project-four`

Future real slugs must replace placeholder slugs before launch.

## Assets

Project images should be stored under `public/projects/` or replaced with real hosted/static assets before launch.

During initial setup, use generated CSS gradients or local placeholder visuals rather than external images, because real project screenshots are not yet available.

## Build And Deployment

Expected commands:

- `npm run dev`
- `npm run build`
- `npm run lint`

Deployment target:

- Vercel static Next.js deployment.

## Current Verification

Verified on 2026-06-05:

- `npm run lint` passes.
- `npm run build` passes.
- Home route responds with HTTP 200 in local dev.
- `/work/project-one` responds with HTTP 200 in local dev.

Known audit status:

- `npm audit` reports two moderate advisories from `postcss` nested under `next`.
- The critical Next.js advisory from the initial install was resolved by upgrading Next to `15.5.19`.
- npm does not currently offer a non-breaking audit fix for the remaining nested PostCSS advisory.
