# Employee360 — Responsive Design Requirements

This document defines how the Employee360 promotional website should adapt across screen sizes. Apply it with [`design.md`](./design.md), [`components.md`](./components.md), and [`seo.md`](./seo.md). Preserve the Midnight Navy + Teal visual system, accessible interactions, authentic product imagery, and factual content at every viewport.

## 1. Responsive Design Philosophy

- Use a mobile-first approach: begin with a clear, usable narrow-screen layout, then enhance it for larger screens.
- Design intentionally for mobile, tablet, and desktop. Do not merely shrink a desktop layout or assume that every section should keep the same arrangement.
- Maintain visual hierarchy, reading order, and clear calls to action across screen sizes.
- Keep Employee360's premium SaaS presentation calm and readable. Avoid overcrowded sections, unnecessary decoration, and layout changes that obscure content.
- Prefer flexible layouts and content-driven sizing over fixed widths and heights. Let text wrap naturally and allow sections to grow as content requires.
- Responsive behavior must work in both light and dark themes and must not compromise accessibility or product screenshot legibility.

## 2. Breakpoints

Use these reference viewport ranges when designing and reviewing layouts:

| Range         |            Width |
| ------------- | ---------------: |
| Small mobile  |      320px–479px |
| Large mobile  |      480px–767px |
| Tablet        |     768px–1023px |
| Desktop       |    1024px–1279px |
| Large desktop | 1280px and above |

- Adapt these ranges to AstroWind's existing Tailwind configuration and project conventions where appropriate. Inspect the installed configuration before adding custom breakpoints.
- Treat breakpoints as points where the content needs a layout change, not as a requirement to add a media query for every range.
- Check behavior immediately below and above each breakpoint to catch abrupt wrapping, spacing, or navigation changes.
- Ensure the minimum supported width is 320px. Do not rely on a single fixed device width.

## 3. Responsive Containers

- Center content consistently and use a maximum content width of approximately 1200px, in line with `design.md`.
- Maintain suitable horizontal padding at every viewport. Reduce padding on narrow screens while keeping text and controls clear of the viewport edge.
- Use fluid widths up to the maximum container width; avoid fixed widths that cause overflow on phones or leave content awkwardly narrow on tablets.
- Keep paragraphs and headings to comfortable line lengths. A wide viewport should not create excessively wide text blocks.
- Allow full-width section backgrounds where appropriate while constraining the content within the shared container.
- Prevent horizontal overflow from long words, URLs, navigation, button groups, grids, and images. If a specific data region genuinely needs horizontal scrolling, make that behavior intentional and usable.

## 4. Navigation

- **Desktop:** Show the full horizontal navigation with the Employee360 identity, primary links, theme toggle, and GitHub CTA as specified in `design.md`.
- **Mobile:** Use a compact header with an accessible menu toggle and a clear, uncluttered menu layout. Avoid squeezing all desktop links into the header.
- Keep navigation content within the viewport. Long link labels and CTA text must wrap or reflow appropriately rather than force horizontal scrolling.
- Ensure the menu toggle exposes an accessible name and expanded/collapsed state. Support keyboard operation, visible focus, logical focus order, and predictable open/close behavior.
- Keep the theme toggle and GitHub CTA accessible at mobile widths, either within the header or in an obvious location in the open menu. Do not hide these essential controls without an accessible alternative.
- Ensure open menus fit short screens, do not cover content in a way that prevents use, and remain usable with touch, keyboard, and assistive technology.
- If navigation is sticky, ensure it does not obscure focused controls or anchor destinations at any viewport size.

## 5. Hero Section

- **Desktop:** Use a balanced composition between the text and product visual, with clear hierarchy and the primary CTA immediately visible.
- **Tablet:** Adapt columns and spacing to available width. Stack or rebalance the content before the text, buttons, or screenshot become cramped.
- **Mobile:** Stack content vertically in a deliberate reading order. Keep the headline, concise description, and primary CTA prominent; place the product visual where it supports the narrative without pushing the action too far down.
- Use appropriately sized authentic Employee360 product screenshots. Keep interface details legible where they carry meaning, and preserve the image's proportions.
- Scale the hero heading fluidly within the typography guidance in `design.md`. Prevent oversized text, awkward line breaks, and overflow; use sensible maximum widths and wrapping.
- Keep CTA controls large enough to use and allow them to wrap or stack when necessary. Avoid compressing button labels or forcing buttons off-screen.
- Avoid fixed hero heights that clip content when text wraps, browser chrome changes, or zoom is enabled.

## 6. Responsive Grids

- Adapt feature cards and other grids to the available width. Use as many columns as the content can support without cramped text or controls.
- Use single-column layouts on narrow screens when appropriate; do not preserve multi-column desktop layouts if the cards become too narrow.
- Maintain consistent gaps and card padding as the grid changes. Follow the spacing system in `design.md`.
- Allow cards to grow to fit their content. Avoid fixed card heights that clip text or leave excessive empty space.
- Keep card content hierarchy and action placement consistent across layouts. Ensure each card remains understandable in the correct reading order when stacked.
- Check that icons, headings, and descriptions do not collide at intermediate widths, including tablet and narrow desktop sizes.

## 7. Typography

- Scale headings fluidly where appropriate while respecting the typography sizes in `design.md`. Use CSS fluid sizing only with sensible minimum and maximum limits.
- Maintain comfortable line lengths and line heights. Body copy should remain readable and should not be reduced merely to fit a layout.
- Prevent heading overflow and awkward wrapping, especially for long words, product names, and multi-line hero titles.
- Preserve a clear distinction between headings, body text, supporting text, and labels at all viewport sizes.
- Keep body text at a comfortable size. Support browser zoom and user text resizing without clipping or overlapping content.
- Use Inter consistently and load only the font weights required by the design. Avoid device-specific typography adjustments that make the same hierarchy inconsistent.

## 8. Product Screenshots and Media

- Preserve image aspect ratios and provide responsive dimensions so screenshots scale with their container without distortion.
- Prevent images, video, and embedded media from exceeding their container width. Reserve image space to reduce layout shifts.
- Use responsive image sources or sizes when available so mobile devices do not unnecessarily download large desktop assets. Select image resolutions appropriate to rendered size and pixel density.
- Keep dashboard screenshots large enough to understand. If details cannot remain legible on a phone, use a carefully chosen crop or provide a way to view the full image; do not stretch or shrink the screenshot into unreadability.
- Prefer real Employee360 screenshots or accurate mockups based on the actual product. Never fabricate functionality or present invented interface elements as product evidence.
- Follow `seo.md` for descriptive filenames, meaningful alt text, optimized formats, and loading behavior. Lazy-load below-the-fold media when suitable, but do not delay the primary hero image when that harms loading performance.
- Ensure media remains usable in both themes and does not cause horizontal scrolling.

## 9. Spacing

Use `design.md` as the spacing source of truth, including the 4px-based spacing scale and responsive section spacing:

- Desktop section spacing: approximately 80–120px vertically.
- Tablet section spacing: approximately 64–88px vertically.
- Mobile section spacing: approximately 48–64px vertically.

Reduce excessive padding on smaller screens while preserving enough space to distinguish sections. Apply spacing consistently across section headings, grids, buttons, and cards. Avoid introducing viewport-specific values that conflict with the shared spacing system without a clear layout need.

## 10. Touch Interactions

- Provide adequately sized interactive targets with sufficient separation. Follow accessibility requirements and avoid tightly packed controls on mobile.
- Keep buttons and links easy to tap without making unrelated neighboring controls activate accidentally.
- Do not use hover-only interactions to reveal content, actions, or instructions. Provide equivalent behavior for touch and keyboard users.
- Make mobile navigation usable by touch, with a clearly visible menu control and reliable open/close behavior.
- Avoid interactions that depend on precise gestures or require horizontal swipes unless the behavior is evident and an accessible alternative is available.
- Provide visible pressed, focus, and other relevant states without relying solely on color.

## 11. Responsive Accessibility

- Preserve logical reading and focus order when layouts change. CSS visual reordering must not create a confusing sequence for keyboard or screen reader users.
- Maintain visible focus indicators and ensure focused controls are not hidden behind sticky headers, menus, or overlays.
- Ensure text remains readable and content usable when zoomed or resized. Support reflow without requiring horizontal scrolling for normal page content at narrow viewport widths.
- Do not hide important information, navigation, or calls to action solely because the screen is small. If content is collapsed, make the control accessible and expose its state.
- Use semantic HTML and accessible names for responsive controls. Check color contrast in both themes and do not rely on color alone to convey state.
- Respect `prefers-reduced-motion` at all viewport sizes. Responsive transitions must not introduce disorienting movement or interfere with reading.
- Follow the WCAG 2.2 AA target and the accessibility guidance in `design.md` and `components.md`.

## 12. Testing Requirements

Test representative viewport widths at:

- 320px
- 375px
- 390px
- 430px
- 768px
- 1024px
- 1280px
- 1440px

At these widths, verify:

- [ ] No unintended horizontal scrolling or clipped content.
- [ ] No clipped text, awkward heading breaks, or unreadable button labels.
- [ ] No overlapping elements, including sticky navigation, menus, cards, and CTAs.
- [ ] Desktop and mobile navigation work by keyboard and touch; the theme toggle and GitHub CTA remain accessible.
- [ ] Buttons and links are usable and have visible focus states.
- [ ] Images preserve proportions, scale correctly, remain legible, and do not overflow.
- [ ] Feature grids and cards adapt without cramped content or inconsistent gaps.
- [ ] Light and dark themes render correctly across all key components.
- [ ] Layout remains usable at 200% zoom, including readable text, keyboard access, and reflow without loss of important content.
- [ ] Reduced-motion settings are respected.
- [ ] Responsive behavior matches the design system's typography, container, and section spacing guidance.

Use browser developer tools and, where available, test on real mobile devices. Include intermediate widths when a layout changes near a breakpoint; the listed widths are checkpoints, not the only valid sizes. Fix issues in the component or shared layout responsible for them rather than adding page-specific overrides that create inconsistent behavior.
