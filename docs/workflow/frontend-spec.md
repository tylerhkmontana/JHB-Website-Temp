# Frontend Spec

## Source Documents

- Product requirements: `docs/product-requirements/index.md`
- Style guidelines requested but currently missing:
  - `docs/style-guidelines/emil-kowalski.md`
  - `docs/style-guidelines/taste.md`

When the missing style files are added, review them before visual revisions. Until then, use the PRD's visual requirements as the source of truth.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Static generation for all routes
- Local TypeScript data for project content

## Routes

- `/`: Home hero and portfolio entry point.
- `/work/[slug]`: Static project detail pages generated from local project data.

## Home Page

The home page is a self-contained full-viewport hero experience.

Required elements:

- Minimal top navigation:
  - Left: `Menu` pill
  - Center: `JHB`
  - Right: email/contact icon
- Default hero headline:
  - Use a 3-word slogan in the default state.
  - Constrain the headline block to roughly `600px` width on desktop.
  - Position the headline horizontally centered and near the lower quarter of the viewport.
- Supporting copy:
  - `JHB is a New York-based small development studio helping small businesses reduce manual work and improve customer experience.`
  - Place the supporting copy near the upper quarter of the viewport on desktop.
  - Use a 16-column desktop grid and place the supporting copy around column 12.
- Left-side project pill list with four placeholder projects and optional `All Work`.
- On desktop, align the left-side project pill list to the vertical center of the viewport.
- Desktop hover/focus preview:
  - Project pill hover/focus changes hero image and copy.
  - Use a smoother text and image transition than an abrupt state swap.
  - Project pill click navigates to `/work/[slug]`.
- Mobile:
  - No hover preview.
  - Project pill tap navigates directly to `/work/[slug]`.

## Menu View

The menu opens as a dedicated white menu view, not a small dropdown.

Desktop layout:

- Top bar with `Close x`, centered `JHB`, and contact icon.
- Left column:
  - Main links: `Work`, `Services`, `Approach`, `About`, `Contact`
  - Project pills and optional `All Work`
- Center:
  - Large image/media preview.
- Right column:
  - `Start a project` CTA card.
  - Workflow highlight cards.

Mobile layout:

- Top row with `Close x`, centered `JHB`, and compact icons.
- Large preview image.
- Large vertical menu links.
- Bottom horizontal card scroller.

## Project Detail Pages

Each project detail page is generated from local project data.

Required sections:

- Minimal top navigation.
- Large project title.
- Two-column metadata row:
  - Project Type
  - Deliverables
- Large representative image.
- Browser-style project visuals scale on hover and show a bare compact globe/cursor icon in the bottom-right corner.
- If `externalUrl` is non-empty, the browser-style visual becomes the live-site link. If `externalUrl` is empty, the visual remains non-clickable.
- Narrative sections:
  - Customer or industry
  - Problem
  - Provided solution
  - Improved workflow
  - Result or impact
  - Screenshots or link

## Client State

Use minimal client state:

- Home hero active preview slug on desktop hover/focus.
- Menu open/closed state.
- Menu preview image can default to the first project.

Avoid global state libraries.

## Components

Initial component plan:

- `SiteHeader`
- `HomeHero`
- `ProjectPills`
- `MenuOverlay`
- `ContactIcon`
- `ProjectVisual`
- `ProjectDetailPage` composition inside route file

Keep components small and local unless reuse is clear.

## Current Implementation

Implemented source files:

- `app/page.tsx`
- `app/work/[slug]/page.tsx`
- `components/home-hero.tsx`
- `components/menu-overlay.tsx`
- `components/site-header.tsx`
- `components/project-pills.tsx`
- `components/project-visual.tsx`
- `components/contact-icon.tsx`
- `components/contact-modal.tsx`
- `lib/projects.ts`

The home hero and project detail pages currently use placeholder project content and CSS-generated placeholder visuals.

## Interactions

Include:

- Hover/focus project preview crossfade on desktop.
- Menu open/close fade or slide.
- Button and pill hover states.
- Keyboard focus states.

Exclude:

- WebGL
- 3D canvas
- Custom cursor
- Heavy video backgrounds
- Complex scroll-driven sequences

## Accessibility

- All buttons and links must be keyboard accessible.
- Project preview must respond to focus on desktop.
- Menu close must support `Escape`.
- Images need useful `alt` text.
- Tap targets must be comfortable on mobile.
