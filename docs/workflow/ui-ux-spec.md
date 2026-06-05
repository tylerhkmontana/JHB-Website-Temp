# UI/UX Spec

## Source Documents

- Product requirements: `docs/product-requirements/index.md`
- Missing requested style references:
  - `docs/style-guidelines/emil-kowalski.md`
  - `docs/style-guidelines/taste.md`

Until those style files exist, follow the PRD and the user's Metalab layout references.

## Visual Direction

The site should feel:

- Clean
- Professional
- Operational
- Trust-focused
- Confident
- Spacious

Use Metalab as a layout and interaction reference only. Do not copy its assets, copy, project names, brand identity, or exact colors.

## Home Hero

Default desktop hero:

- Full viewport height.
- White background.
- Minimal top nav.
- Large editorial 3-word headline with width constrained to about `600px`.
- Headline horizontally centered and positioned near the lower quarter of the viewport.
- Supporting copy positioned near the upper quarter of the viewport.
- Supporting copy aligned to approximately the 12th column in a 16-column desktop grid.
- Left-side project pills vertically centered in the viewport on desktop.

Desktop project preview:

- On project pill hover/focus, transition to that project's image and copy.
- Keep nav and pills stable.
- Use a smooth crossfade with eased text motion.

Mobile hero:

- Compact top nav.
- Large visual area.
- Large headline.
- Project pills remain easy to tap.
- Tapping project pill navigates to the detail page.

## Menu View

Desktop:

- White page-like overlay.
- Large whitespace.
- Left navigation and project pills.
- Center media preview.
- Right CTA/highlight cards.

Mobile:

- Top `Close x / JHB / icon` row.
- Large preview image.
- Large vertical text links.
- Bottom horizontal cards.

## Typography

Use a simple font pairing:

- Sans-serif for interface, metadata, cards, and body copy.
- Serif for large expressive headings where helpful.

Keep text readable and avoid negative letter spacing.

## Color Usage

Base:

- White background
- Near-black text
- Soft gray pills/cards

Accent:

- Use restrained accent colors inside project visuals and focus states.
- Avoid a one-note palette dominated by purple, beige, dark slate, or brown.

## Components

Pills:

- Rounded, compact, stable dimensions.
- Clear hover and focus states.

Cards:

- Use cards only for CTA/highlight items and project content blocks.
- Avoid nested cards.

Buttons:

- Use concise labels.
- Use icon buttons for compact contact controls.

## Responsive Rules

- Text must not overlap navigation, images, pills, or cards.
- Fixed-format elements need stable dimensions.
- Use mobile-specific layouts instead of shrinking desktop columns.
- Mobile tap targets must be comfortable.

## Animation

Allowed:

- Crossfade
- Fade
- Small slide
- Hover/focus state transitions

Avoid:

- WebGL
- Custom cursor
- Heavy parallax
- Long scroll-choreographed sequences

## Current Visual QA

Checked with headless Chrome screenshots:

- Desktop home hero at `1440x1000`.
- Mobile home hero at `430x932`.
- Desktop project detail at `1440x1000`.
- Mobile project detail at `430x932`.

The mobile home headline was adjusted to use explicit visual line breaks to prevent horizontal overflow.

The in-app Browser plugin was unavailable in this session, so menu click behavior was verified by source review and build checks rather than interactive Browser automation.
