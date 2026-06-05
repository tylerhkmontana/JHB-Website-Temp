# Backend Spec

## Source Documents

- Product requirements: `docs/product-requirements/index.md`

## Backend Scope

Version 1 is a static site. There is no custom backend.

Explicitly out of scope:

- Database
- Authentication
- CMS
- Custom backend contact form
- Serverless email handling
- API routes for business logic

## Contact Handling

Contact is handled through:

- Email link
- Simple external form service link

The form must collect only:

- Name
- Email
- Business type
- Message

No private storage or custom validation is implemented in the app for version 1.

## Server Logic

Allowed server-side behavior:

- Next.js static generation.
- `generateStaticParams` for `/work/[slug]`.
- Metadata generation from local project data.

Do not add API handlers unless the product requirements are updated first.

## Current Implementation

Implemented:

- Static route generation for `/work/[slug]`.
- Per-project metadata from local TypeScript data.
- No API routes.
- No database, auth, CMS, or serverless contact handling.

## Validation And Business Rules

Project content is validated informally through the local data shape and build.

Required project content before launch:

- Real title
- Slug
- Industry
- Summary
- Hero image
- Problem
- Solution
- Workflow improvement
- Technologies
- Result or impact

Placeholder content is acceptable during initial setup only.
