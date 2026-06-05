# JHB Portfolio Website Product Requirements

## 1. Overview

JHB is a New York-based small development studio that builds websites, apps, and workflow automation for small businesses, local service businesses, and early-stage startups.

The website will be a static portfolio and lead-generation site built with Next.js, deployed on Vercel, and written in English. Its primary purpose is to show how JHB improves manual business workflows through practical digital solutions.

## 2. Primary Goal

Convert qualified visitors into project inquiries or free consultation requests.

Primary CTA:

- Ask visitors to start a project or request a free consultation.
- Route inquiries through a simple external form and email contact.

## 3. Target Audience

Primary audience:

- Small business owners
- Local business operators in New York
- Early-stage startup founders
- Operations managers
- Businesses that still handle bookings, orders, customer management, follow-ups, or internal operations manually

The site should also make it clear that JHB can work remotely, not only with New York-based clients.

## 4. Positioning

Primary positioning statement:

> We improve workflows with websites, apps, and automation.

Supporting copy:

> JHB is a New York-based small development studio helping small businesses reduce manual work and improve customer experience.

The site should emphasize workflow improvement, not generic software development. The tone should be clean, professional, operational, trust-focused, and confident.

## 5. Brand And Visual Direction

Reference site:

- https://www.metalab.com/

Use Metalab as a layout and interaction reference only. Do not reuse Metalab's images, copy, brand assets, project names, icons, or exact visual identity.

Allowed reference patterns:

- Minimal top navigation
- Full-viewport hero
- Left-side pill navigation
- Large confident headline
- Right-side supporting copy
- Menu view with left navigation, center media preview, and right-side cards
- Generous whitespace
- Large project visuals
- Smooth hover/focus transitions
- Pill-shaped links and controls

JHB-specific differences:

- Use a white-background default hero, not a dark abstract hero.
- Use JHB's own project images and copy.
- Prioritize clear workflow-improvement messaging over agency-style art direction.
- Keep the design polished but practical for small business and local business customers.

## 6. Technical Requirements

Stack:

- Next.js App Router
- TypeScript
- Tailwind CSS
- Static site generation
- Vercel deployment

Data approach:

- Store project content in a local TypeScript structured data file.
- Do not require a CMS for the first version.
- Do not require a database for the first version.

Suggested project data fields:

```ts
type Project = {
  title: string;
  slug: string;
  industry: string;
  clientType: string;
  problem: string;
  solution: string;
  workflowImprovement: string;
  technologies: string[];
  result: string;
  projectType: string;
  stage: string;
  deliverables: string[];
  summary: string;
  heroImage: string;
  screenshots: string[];
  externalUrl?: string;
};
```

Initial placeholder projects:

- Project One
- Project Two
- Project Three
- Project Four

Before implementation or launch, each placeholder must be replaced with a real project title, slug, industry, summary, image, and project detail content.

## 7. Information Architecture

The website should include:

- Home page: `/`
- Static project detail pages: `/work/[slug]`

The home page should not be treated as a traditional stacked landing page at first. The first viewport should be a self-contained hero experience. Portfolio and company introduction content can follow the previously defined content order where needed:

1. Hero
2. Selected Work
3. Services
4. Workflow Improvement Approach
5. About
6. Contact

The project detail pages should carry the deeper portfolio explanation.

## 8. Home Hero Requirements

Default hero state:

- Full viewport height.
- White background.
- Minimal top navigation.
- No visible section above or below in the first viewport.
- Large headline: `We improve workflows with websites, apps, and automation.`
- Supporting copy positioned similarly to the reference screenshot, as a smaller text block on the right side.
- Left-side pill list showing project names.

Top navigation:

- Left: `Menu` pill
- Center: `JHB`
- Right: email/contact icon or compact contact control

Hero project pills:

- Show the four project names.
- Include `All Work` if useful.
- Desktop behavior:
  - Hover/focus changes the full hero preview image and text.
  - Click navigates to the selected `/work/[slug]` project detail page.
- Mobile behavior:
  - No hover preview.
  - Tapping a project pill navigates directly to the selected `/work/[slug]` project detail page.

Hero preview behavior:

- The default hero shows the JHB brand message.
- On desktop hover/focus, the hero changes image and copy for the selected project.
- Keep the top navigation and left pill list fixed while preview content changes.
- Use smooth crossfade transitions.

## 9. Menu View Requirements

Clicking `Menu` opens a dedicated menu view based on the provided Metalab reference.

Desktop menu layout:

- White background.
- Top left: `Close x` pill.
- Top center: `JHB`.
- Top right: compact contact/email icon.
- Left column:
  - Primary links: `Work`, `Services`, `Approach`, `About`, `Contact`
  - Case study/project pill list with four project names and optional `All Work`
- Center:
  - Large media preview using JHB project or brand visual.
- Right column:
  - Replace news cards with JHB-specific CTA and workflow highlights.

Right-side menu card content:

- Primary card: `Start a project`
- Message direction: ask whether the visitor has a workflow still running on spreadsheets, calls, manual follow-ups, or disconnected tools.
- CTA: email-based contact or external form link.
- Supporting cards:
  - Booking systems
  - Order workflows
  - Customer dashboards
  - Internal tools
  - Integrations

Mobile menu layout:

- Follow the provided mobile reference.
- Top row: `Close x`, centered `JHB`, right-side compact icons.
- Large image preview near the top.
- Large serif-style vertical navigation links.
- Bottom horizontal scrolling cards for CTA and workflow highlights.

## 10. Project Detail Page Requirements

Each project should have an independent static detail page at `/work/[slug]`.

Mobile project view should follow the provided reference:

- Minimal top navigation
- Large project title
- Three-column metadata row
- Large representative image
- Continued project narrative below

Project detail content structure:

- Customer or industry
- Problem
- Provided solution
- Improved workflow
- Technologies used
- Result or impact
- Screenshots or link

Required metadata:

- Project Type
- Stage
- Deliverables

Result/impact rules:

- Use quantitative results when available.
- If numbers are not available, use specific qualitative outcomes.
- Acceptable qualitative examples:
  - reduced manual follow-ups
  - simplified order tracking
  - centralized customer information
  - faster staff handoff
  - clearer booking or intake flow
- Do not invent percentages or unverifiable performance claims.

## 11. Services Scope

The site should present these core service areas:

- Business website development
- Booking and reservation flows
- Order workflow systems
- Customer management and admin dashboards
- Internal workflow automation
- Existing tool integrations

Service framing:

- JHB provides strategy, design, and development.
- JHB helps diagnose workflows, design a practical solution, and build the website, app, internal tool, or automation needed to improve operations.

## 12. Contact Requirements

Primary contact methods:

- Email
- Simple external form service

Do not include phone number, LinkedIn, or Calendly in the first version.

External form fields:

- Name
- Email
- Business type
- Message

The form should stay simple. Do not ask for detailed technical requirements in the first version.

## 13. Responsive Behavior

Desktop:

- Full-viewport hero.
- Left-side project pills.
- Right-side supporting copy.
- Desktop hover/focus preview.
- Menu view uses left, center, and right layout.

Mobile:

- Keep top navigation compact.
- Use full-screen vertical composition.
- No hover interactions.
- Project pills navigate directly to project detail pages.
- Menu view uses stacked mobile layout with image, large links, and bottom horizontal cards.
- Ensure text does not overlap images, pills, or navigation controls.

## 14. Animation And Interaction Scope

Include in v1:

- Smooth hover/focus transitions
- Menu open/close fade or slide
- Hero project preview crossfade
- Anchor scroll where relevant
- Button and pill hover states

Exclude from v1:

- WebGL
- 3D canvas
- Custom cursor
- Complex scroll-driven animation sequences
- Heavy video backgrounds

## 15. Accessibility Requirements

- All interactive controls must be keyboard accessible.
- Hero project previews must respond to focus, not only hover.
- Menu open/close must be usable by keyboard.
- Provide visible focus states.
- Images must include meaningful alt text.
- Text contrast must meet WCAG AA where practical.
- Mobile tap targets should be large enough for comfortable use.

## 16. SEO Requirements

Minimum metadata:

- Site title including `JHB`
- Description focused on New York-based web, app, and workflow automation services
- Open Graph title and description
- Open Graph image
- Project detail page metadata per project

Suggested homepage meta description:

> JHB is a New York-based small development studio building websites, apps, and workflow automation for small businesses that want to reduce manual work and improve customer experience.

## 17. Out Of Scope For Version 1

- CMS
- Database
- Authentication
- Blog or latest news section
- Phone number contact
- Calendly integration
- LinkedIn integration
- Custom backend contact form
- Serverless email handling
- WebGL or custom 3D scenes
- Fake project scenarios
- Project pages without real screenshots or images

## 18. Acceptance Criteria

The first version is complete when:

- The site builds successfully as a static Next.js site.
- The home page has a full-viewport white hero.
- The hero includes minimal top navigation, JHB branding, headline, supporting copy, and project pills.
- Desktop project pill hover/focus changes hero image and copy.
- Desktop project pill click navigates to the correct `/work/[slug]` page.
- Mobile project pill click navigates directly to the correct `/work/[slug]` page.
- The menu view matches the approved layout direction: left navigation, center media, right CTA/highlight cards on desktop; stacked image/link/card layout on mobile.
- Four placeholder projects exist in the data model and can be replaced with real project content.
- Each project detail page includes metadata, hero image, problem, solution, workflow improvement, technologies, and result/impact.
- Contact uses email and a simple external form with name, email, business type, and message fields.
- The site avoids using Metalab's actual assets, copy, project names, or brand details.
- The site is responsive on mobile and desktop with no overlapping text or controls.
- Animations are limited to the approved v1 scope.

## 19. Implementation Status

Initial implementation completed on 2026-06-05.

Implemented:

- Next.js App Router, TypeScript, and Tailwind CSS setup.
- Static home page with full-viewport white hero.
- Minimal navigation with menu control, centered `JHB`, and email contact control.
- Desktop hero project preview on hover/focus.
- Mobile project pills that navigate directly to project detail pages.
- Menu view with desktop and mobile responsive layout.
- Four placeholder projects in local TypeScript data.
- Static `/work/[slug]` project detail pages.
- Contact links using placeholder email `hello@jhb.studio`.
- External form URL currently falls back to a mailto project inquiry link.

Still required before launch:

- Replace all placeholder project names, copy, slugs, and visuals with real project content.
- Provide the final contact email address.
- Select the external form service URL.
- Add the requested style guideline files if they should control future visual refinements.
