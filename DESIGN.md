# Design

## Overview

Zafer Avci's portfolio should feel like a premium engineering dossier: dark, calm, direct, and evidence-led. The design language combines editorial spacing with developer credibility, but avoids fake terminal windows, decorative dashboards, repeated badges, and generic AI-gradient styling.

## Visual Direction

- Register: personal developer brand site.
- Theme: dark graphite with a single green-cyan accent.
- Density: medium. Enough detail to prove capability, enough space to feel considered.
- Motion: restrained CSS motion for hierarchy and feedback only.
- Imagery: use the real profile image. Do not add stock imagery or invented product screenshots.

## Color Palette

Use semantic OKLCH tokens in CSS.

- Background: near-black graphite.
- Surface: slightly lifted graphite.
- Surface soft: muted blue-gray graphite.
- Text: warm off-white.
- Muted text: high-contrast gray-blue.
- Line: subtle blue-gray hairline.
- Accent: green-cyan for primary CTAs, links, and selected data accents.
- Accent soft: transparent accent tint for chips and panels.

The page uses one accent color across all sections. No purple-blue gradient hero, no multicolor badge system, and no section theme flips.

## Typography

Use at most two Google font families with `font-display: swap`:

- `Manrope` for headings, navigation, body, and controls.
- `JetBrains Mono` for small technical metadata only.

Typography rules:

- H1 must fit above the fold and stay readable on mobile.
- Body copy should stay within 65-75 characters where possible.
- Avoid all-caps section labels as a repeated pattern.
- Do not use monospace as decoration. Use it only for compact metadata or code-like labels.

## Layout

Recommended page structure:

1. Sticky navigation with single-line desktop links.
2. Hero with positioning statement, two CTAs, and profile/evidence panel.
3. Evidence strip using verified project signals.
4. Featured projects with varied card hierarchy.
5. Technical focus section grouped by actual project evidence.
6. About section grounded in repository review.
7. GitHub/project credibility section with honest public/private context.
8. Contact section and footer.

Layout rules:

- Use a consistent max-width container.
- Avoid nested cards.
- Project cards should vary in size or content rhythm so the page does not become a generic grid.
- Mobile layouts collapse to one column with no horizontal overflow.

## Components

### Navigation

Compact sticky top bar with clear anchor links. It should not exceed 80px on desktop.

### Buttons

Primary CTA uses the accent color with dark text for contrast. Secondary CTA uses a border and surface fill. Labels should stay short and never wrap on desktop.

### Project Cards

Each project card must show:

- Project name.
- What it does.
- Concrete build details from README or code.
- Why it matters.
- Verified link, live demo, or honest private-source status.

### Tags

Tags should be sparse, high-confidence, and pulled from README/package evidence. Avoid long badge rows.

### Contact Links

Use direct links for email, phone, LinkedIn, and GitHub with visible labels and accessible focus states.

## Motion

Use CSS transitions and small entrance animations only where they communicate hierarchy. Hover states may use border/color/translate changes. Respect `prefers-reduced-motion` by disabling animations and smooth scrolling.

## SEO & Metadata

Use `zaferavci.me` as the canonical URL. Metadata should describe the real portfolio and not imply unsupported awards, employment, or production scale. Include Open Graph and Twitter card fields with truthful copy.

## Accessibility

- Semantic landmarks and heading order.
- Visible focus states.
- Text contrast at WCAG AA or better.
- Link text that makes sense out of context.
- No content hidden behind animation.
- Mobile-first touch targets.
- Reduced-motion support.

## Content Guardrails

Use concise Turkish copy with technical English terms where natural, matching the current site language. Copy must be grounded in inspected sources. Avoid "cutting-edge", "seamless", "robust", "innovative", fake precision, and unsupported seniority claims.
