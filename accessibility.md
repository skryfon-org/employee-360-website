# Employee360 — Accessibility Requirements

This document defines accessibility requirements for the Employee360 promotional website. Apply it with [`design.md`](./design.md), [`components.md`](./components.md), [`seo.md`](./seo.md), and [`responsiveness.md`](./responsiveness.md).

**Target standard:** WCAG 2.2 Level AA.

## 1. Accessibility Philosophy

- Consider accessibility during design and development, not as a final cleanup step.
- Prefer native HTML elements and browser behavior because they provide familiar, accessible interaction by default.
- Avoid unnecessary custom interactive components. When custom behavior is required, implement and test its keyboard, focus, and assistive technology behavior.
- Maintain usability for keyboard-only users and people using screen readers, speech input, magnification, or other assistive technologies.
- Preserve Employee360's visual system in both light and dark themes while meeting contrast and interaction requirements. Do not use design or performance goals as a reason to remove accessible functionality.

## 2. Semantic HTML

- Use `<header>`, `<nav>`, `<main>`, `<section>`, and `<footer>` according to their purpose. Use one primary `<main>` landmark per page.
- Provide one clear `<h1>` per page, followed by a logical heading hierarchy. Do not skip heading levels for visual styling; use CSS to change appearance.
- Use `<button>` for actions that change the page or interface, and `<a>` for navigation to another location. Do not use clickable `<div>` or `<span>` elements when a native control is appropriate.
- Use lists for groups of related items and native form elements for input and selection.
- Avoid unnecessary ARIA. Prefer native semantic HTML; add ARIA only when native markup cannot communicate a needed role, name, state, or relationship.
- If ARIA is used, ensure its role, accessible name, and state match the component's visible behavior and update correctly when that behavior changes.

## 3. Keyboard Navigation

- Make every interactive element operable by keyboard without requiring a mouse or touch.
- Maintain a logical tab order that follows the visual and reading order. Do not use positive `tabindex` values to force a custom sequence.
- Avoid keyboard traps. Users must be able to move into and out of menus, dialogs, accordions, and other interactive regions using expected keyboard commands.
- Support native keyboard behavior: buttons activate with Enter and Space; links activate with Enter. Custom controls must implement the expected keyboard behavior for their pattern.
- Ensure dropdowns, mobile menus, and accordions can be reached, operated, and exited with a keyboard. Expose expanded or collapsed state where applicable.
- Do not make hover the only way to reveal or activate content. Provide equivalent keyboard and touch access.

## 4. Focus Management

- Provide clear, visible focus indicators for all interactive controls in both themes. Focus must be distinguishable from hover, active, and disabled states.
- Never remove the browser outline without providing an equally visible replacement with sufficient contrast against adjacent colors.
- Ensure sticky navigation and overlays do not cover the focused element. Use appropriate scroll offset behavior for anchor links and programmatic focus.
- When opening a dialog, move focus into it according to the dialog pattern and keep focus within it while modal. When closing, return focus to the control that opened it.
- For mobile menus, expose the menu's expanded state and keep focus behavior predictable. Do not move focus unexpectedly for a simple disclosure menu; if navigation closes the menu, ensure the destination and subsequent focus order remain sensible.
- For dynamically updated content, manage focus or announce status only when needed so users learn about important changes without excessive announcements.

## 5. Colour Contrast

- Normal text must have a contrast ratio of at least 4.5:1 against its background.
- Large text must have a contrast ratio of at least 3:1. For this purpose, large text is at least 24 CSS px regular or approximately 18.66 CSS px bold.
- Meaningful UI component boundaries, states, and graphical indicators must meet at least 3:1 contrast where required by WCAG 2.2 AA.
- Check foreground and background combinations in both the light and dark themes, including buttons, links, focus rings, borders, disabled states, and text over images.
- Do not rely on color alone to convey status, selection, errors, or meaning. Pair color with text, icons, patterns, or another clear visual cue.
- Follow the palettes in `design.md`; if a specified combination fails contrast for its actual use, adjust the applied color or treatment while preserving the brand intent. Do not use opacity as a substitute for sufficient text contrast.

## 6. Images and Media

- Give informative images concise, descriptive alt text that conveys their relevant purpose or content in context.
- Use `alt=""` for decorative images that add no information, so assistive technology can ignore them.
- Never use a filename, generic phrase, or keyword list as alternative text.
- Product screenshots must have alternatives that explain the relevant visible Employee360 interface or purpose. Do not claim functionality based solely on invented or unverified interface details.
- If a complex image contains information that cannot be conveyed concisely in alt text, provide an adjacent description or an accessible text equivalent.
- Ensure embedded audio or video has appropriate accessible controls, captions, transcripts, or other alternatives when applicable. Do not autoplay media with sound.
- Ensure media controls are keyboard accessible and named. Avoid flashing media and respect reduced-motion preferences.

## 7. Buttons and Links

- Every interactive element must have a clear accessible name. Icon-only buttons need an accessible label that describes their action; decorative icons inside labeled controls should not create duplicate announcements.
- Link text must describe its destination or purpose, including links to the GitHub repository and calls to action. Avoid ambiguous labels such as “Click here” or repeated “Learn more” links without context.
- Use native links and buttons, with correct semantics and activation behavior.
- Provide sufficient target size and spacing for touch and pointer use. Follow WCAG 2.2 target-size requirements or an applicable exception; do not pack controls so closely that users can activate the wrong one.
- Communicate disabled and loading states through appropriate semantics and visible text or indicators. Do not rely only on a color change or animation. Prevent repeated submission where necessary and announce meaningful status changes accessibly.
- Ensure buttons, links, and their focus indicators remain visible against both theme surfaces and surrounding content.

## 8. Forms

- Associate every input with a visible label. Placeholder text is not a substitute for a label.
- Provide clear instructions before input where needed, including expected format and whether a field is required.
- Identify errors in text and visually; do not use color alone. Explain how to correct the problem where possible.
- Associate error messages with the relevant input programmatically (for example, with `aria-describedby`) and mark invalid fields appropriately when validation fails.
- Make validation messages available to assistive technology without moving focus unexpectedly. For submission-level errors, provide a clear summary and a way to reach affected fields.
- Preserve entered values after validation errors when possible. Make success, loading, and failure states clear to keyboard and screen reader users.

## 9. Navigation and Landmarks

- Provide a visible-on-focus “Skip to main content” link near the start of each page. It must become clearly visible when focused and move focus or navigate to the main content.
- Use navigation landmarks for navigation groups. If a page has multiple navigation regions, give each a meaningful accessible name, such as “Primary” and “Footer”.
- Use meaningful names for repeated landmark regions and avoid unnecessary duplicate landmarks.
- Ensure desktop and mobile navigation remain usable with keyboard and screen readers, including a clearly named menu control and accurate expanded state.
- Keep navigation order logical and consistent. Indicate the current page where applicable without relying on color alone.
- If the navigation is sticky, ensure it does not obscure skip-link destinations or focused content.

## 10. Animation and Motion

- Respect the `prefers-reduced-motion` media preference. Remove or simplify nonessential transitions, movement, parallax, and looping effects when reduced motion is requested.
- Avoid flashing content that could trigger seizures. Do not add rapid flashes or high-contrast strobing effects.
- Avoid motion that interferes with reading, focus, navigation, or understanding interface state.
- Do not make important information, state changes, or controls dependent on animation. Provide a static or reduced-motion equivalent.
- Keep auto-updating or moving content controllable when it persists or distracts users.

## 11. Responsive Accessibility

- Maintain usability at 200% zoom and support reflow at narrow viewport widths without loss of content or functionality.
- Avoid horizontal scrolling for ordinary page content. Horizontal scrolling may be appropriate only for content whose two-dimensional layout is essential, such as certain data tables, and must remain operable and understandable.
- Ensure touch targets are appropriately sized and separated, especially in mobile navigation and button groups.
- Maintain readable typography, line lengths, and contrast as layouts change. Do not hide important content on small screens or when users zoom.
- Keep reading and focus order logical when responsive layouts stack or rearrange content. Avoid CSS ordering that conflicts with the DOM sequence.
- Ensure menus, dialogs, focus indicators, and sticky elements remain usable at small widths and high zoom.
- Test both light and dark themes and honor reduced-motion settings across responsive layouts.

## 12. Testing Tools

Use automated tools to identify issues and manual checks to verify real user flows:

- **axe-core:** Run automated accessibility rules against rendered pages and important interface states.
- **@axe-core/playwright:** If the project has an existing or planned Playwright end-to-end setup, add checks for representative public pages and interactive states. Reuse the existing test infrastructure and avoid introducing a separate test stack solely for this guidance.
- **Browser accessibility inspection tools:** Inspect the accessibility tree, accessible names, roles, states, and relationships in supported browsers.
- **Keyboard-only manual testing:** Navigate the entire page and operate every interactive component without a pointer.
- **Lighthouse accessibility audits:** Use as one signal during page review, not as the sole conformance measure.

Automated accessibility checks must fail CI for serious and critical violations when they are integrated into the project's CI pipeline. Configure and review rules deliberately, document any justified exception, and fix the underlying issue rather than broadly suppressing findings. Automated tests and scans do not replace manual testing with keyboard and assistive technology.

## 13. Manual Testing Checklist

Before release and after changes to shared layouts or interactive components, verify:

- [ ] All content and controls can be reached and operated using only a keyboard.
- [ ] Tab order is logical; there are no keyboard traps; Enter and Space work as expected.
- [ ] Focus indicators are visible in both themes and are not hidden by sticky navigation or overlays.
- [ ] Skip-to-content links appear on focus and take users to the main content.
- [ ] Screen reader labels, names, roles, states, and descriptions are clear and accurate.
- [ ] Landmark structure and heading hierarchy are logical, with one clear H1 per page.
- [ ] Informative images have meaningful alternatives; decorative images are ignored appropriately.
- [ ] Every form field has a label; errors are identified, associated, and announced accessibly.
- [ ] Text, controls, focus indicators, and meaningful graphics meet contrast requirements in both light and dark themes.
- [ ] Status and meaning are not conveyed by color alone.
- [ ] Menus, dropdowns, accordions, dialogs, theme toggle, and other interactive elements work with keyboard and assistive technology.
- [ ] Reduced-motion settings are respected and important content does not depend on animation.
- [ ] The site remains usable at 200% zoom and narrow widths without loss of content or functionality.
- [ ] Touch targets have sufficient size and spacing on mobile.
- [ ] Automated axe/Lighthouse findings are reviewed, and serious or critical issues are resolved before release.
