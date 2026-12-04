# Employee360 — Component Guidelines

These guidelines define how to build and select components for the Employee360 promotional website. Apply them alongside [`design.md`](./design.md), which is the source of truth for brand identity, visual tokens, themes, typography, spacing, and interaction principles.

## 1. Component Architecture

- Prefer reusable Astro components for page structure, content sections, and presentation. Keep components in the project's established component directories and follow existing naming and import conventions.
- Before creating a component, inspect the project and AstroWind implementation for an existing component that already meets the need. Reuse or adapt it when doing so keeps the interface clear and maintainable.
- Keep each component focused on one responsibility. Compose larger sections from smaller components where that improves reuse or readability; avoid splitting simple markup into components with no meaningful reuse or behavior.
- Pass variable content through typed or clearly documented props and slots. Keep page-specific copy and data close to the page or content source rather than hard-coding it into generic components.
- Keep components modular and maintainable: use descriptive names, predictable props, semantic markup, and styles that are easy to locate. Avoid hidden coupling between unrelated components.
- Avoid unnecessary duplication. Extract genuinely repeated patterns, but do not build a generalized abstraction that makes a simple section harder to understand.
- Keep client-side JavaScript out of static presentation components. Add client behavior only where a real interaction requires it.

## 2. Component Library Strategy

Use libraries as implementation references and targeted sources, not as a reason to add multiple overlapping systems.

| Source        | Intended role                                                                                                  |
| ------------- | -------------------------------------------------------------------------------------------------------------- |
| AstroWind     | Primary foundation; reuse its established layout, navigation, theme, and marketing patterns where appropriate. |
| HyperUI       | Reference for static marketing sections and layouts. Adapt the markup and styles to the project.               |
| Flowbite      | Source for interactive UI patterns when the interaction is needed and fits the existing stack.                 |
| Magic UI      | Selected, restrained animation patterns only. Respect reduced-motion preferences.                              |
| Preline       | Optional source for interactive patterns when there is a clear gap.                                            |
| daisyUI       | Optional source for themed components when it fits the existing Tailwind setup.                                |
| shadcn/ui     | Optional source for complex components when React is justified.                                                |
| Aceternity UI | Optional source for a specific visual effect when it supports the brand without adding visual noise.           |

Implementation rules:

- Prefer native Astro components, HTML, and the project's existing styling approach.
- Use React islands only when a component needs client-side behavior that is impractical to implement with Astro and lightweight browser JavaScript. Keep islands small and isolate hydration to the interactive component.
- Do not add a dependency just to copy a small component. Recreate the needed pattern with existing project tools when that is simpler and appropriate.
- Before installing any dependency, check its compatibility with the installed Astro, Tailwind, and framework versions, along with its maintenance status, bundle impact, and license. Do not install packages as part of following this document without the project's normal implementation approval.
- Avoid loading multiple libraries that provide the same component or behavior. Keep the site's interaction and visual patterns consistent.

## 3. Global Components

Global components should be reusable across pages and should use the shared design tokens and theme behavior from `design.md`.

### Navbar

- Provide the Employee360 identity, primary page links, theme toggle, and GitHub call to action as appropriate to the page.
- Use semantic navigation markup and clear link names. Indicate the current page where applicable.
- On small screens, provide an accessible menu control with an exposed name and expanded state. Support keyboard use, predictable focus behavior, and closing the menu after navigation where appropriate.
- Use sticky positioning only when it improves usability; ensure it does not obscure focused content or anchor targets.

### Footer

- Group links by purpose and use descriptive link text.
- Include relevant project, repository, and copyright information only when accurate.
- Preserve readable contrast and spacing in both themes. Do not use a dense list of redundant links.

### Theme Toggle

- Make the control keyboard-operable and give it an accessible name that communicates its action or current state.
- Follow `design.md`: respect the system preference when no user choice exists, persist an explicit user choice, and avoid a theme flash during initial rendering.
- Ensure the toggle itself remains visible and understandable in both themes.

### Buttons

- Use a shared button style or component for consistent height, typography, radius, padding, and focus treatment.
- Distinguish primary, secondary, and other variants by more than color alone where needed; retain clear labels and affordances.
- Use a link for navigation and an actual button for an action. Do not use clickable generic elements in place of native controls.
- Preserve visible keyboard focus and adequate touch targets. Follow the primary and secondary button colors in `design.md` for each theme.

### Container

- Use a centered responsive container with a maximum content width of 1200px and consistent horizontal padding, following `design.md`.
- Allow intentional full-width backgrounds while keeping text and primary content within the container. Avoid overly wide text measures.

### Section Heading

- Provide a consistent pattern for section title, optional supporting copy, and optional eyebrow label.
- Maintain the document's logical heading hierarchy. Do not choose heading levels for their visual size; use styles for appearance.
- Keep copy concise and readable, with line length and alignment suited to the section.

## 4. Marketing Components

Build marketing sections from reusable patterns where that improves consistency. Keep content factual, concise, and grounded in the real Employee360 product.

### Hero Section

- Include a clear headline, concise product description, primary “Explore GitHub” CTA, secondary “Get Started” CTA, and an authentic Employee360 screenshot or mockup as described in `design.md`.
- Establish a clear visual hierarchy and keep the heading width readable. Keep the CTAs immediately visible and adapt the composition for narrow screens.
- Use decorative accents sparingly; do not let effects compete with the product or message.

### Feature Cards

- Use short, descriptive headings and concise supporting text.
- Use Lucide icons consistently to support meaning. Icons are supplementary and must not replace readable labels.
- Keep card borders, radii, internal spacing, and surface colors consistent. Use minimal shadows and optional restrained hover feedback.

### Feature Showcase

- Pair a focused explanation of a real capability with relevant authentic product imagery when available.
- Keep heading and body hierarchy clear. Ensure the section remains understandable when viewed without its image.
- Do not claim functionality that has not been verified in the product.

### Product Screenshot Gallery

- Use real Employee360 screenshots or an authentic mockup based on the actual product. Never present invented UI or functionality as a real screenshot.
- Preserve each image's aspect ratio and avoid stretching or cropping important interface details. Use responsive image sizing and appropriate loading behavior.
- Give each image meaningful alternative text describing the visible product context; use empty alt text only when an image is purely decorative and adds no information.

### Benefits Section

- Explain user-facing benefits clearly and specifically. Avoid unsupported performance, compliance, or business outcome claims.
- Use a readable layout with consistent spacing and a clear relationship between each benefit and its explanation.

### Open-Source Showcase

- Make repository and contribution links descriptive and accurate. Use the actual repository URL and current project details.
- Explain the open-source invitation plainly. Do not imply licenses, contribution processes, or project status that have not been confirmed.

### FAQ Accordion

- Use native disclosure elements where they meet the design needs, or implement an interactive accordion with semantic controls and exposed expanded state.
- Ensure questions and answers are keyboard accessible, controls have clear names, and focus is visible. Keep content available to assistive technology and avoid unnecessary animation.

### Call-to-Action Section

- State one clear next step and use a meaningful link or button label.
- Use a surface and accent treatment consistent with both themes. Avoid competing with the primary hero CTA through excessive decoration.

## 5. Component Styling

- Follow `design.md` strictly. It defines the authoritative Employee360 visual system and takes precedence over copied library defaults.
- Maintain the Midnight Navy + Teal identity. Use the specified dark and light theme palettes, applying teal selectively to important actions and highlights.
- Support both light and dark themes for every component. Do not assume that a component will only appear on one background.
- Use Inter throughout and follow the typography scale, heading weights, line-height guidance, and readable text widths in `design.md`.
- Use the 4px-based spacing scale and the specified responsive section spacing. Maintain consistent container widths, card padding, borders, and corner radii.
- Use subtle borders and minimal shadows for surfaces. Avoid bright full-section gradients, decorative overload, and unrelated visual styles.
- Prefer shared tokens, utilities, or component variants over repeated one-off values. Do not introduce a competing color, type, or radius system without updating the design system first.
- Adapt imported components to Employee360 tokens and semantics; do not leave library branding or default styles that clash with the site.

## 6. Interaction Guidelines

- Use semantic links for navigation and buttons for actions. Give all interactive controls visible, meaningful labels or accessible names.
- Support keyboard navigation for every interactive component. Preserve a logical focus order, visible focus indicators, and predictable focus behavior for menus, dialogs, and accordions.
- Provide appropriate hover, focus, active, and disabled states. Hover must not be the only way to discover or operate a control.
- Respect `prefers-reduced-motion`. Keep transitions subtle and brief; disable or simplify nonessential movement when reduced motion is requested.
- Avoid unnecessary JavaScript. Prefer native HTML behavior for simple disclosures and forms, and add client-side code only for interactions that require it.
- Avoid interactions that cause layout shifts, trap focus, or make content difficult to read. Ensure any expanded or collapsed state is exposed to assistive technology.

## 7. Product Screenshot Guidelines

- Use authentic Employee360 application screenshots or accurate mockups derived from the actual product.
- Never fabricate product functionality or present imaginary interface elements as real product screenshots.
- Preserve image proportions. Do not stretch screenshots; crop only when the crop does not hide important context and is intentional.
- Provide meaningful alternative text that explains the screenshot's relevant content. Avoid filenames or generic phrases such as “image” as alt text.
- Treat purely decorative imagery as decorative and keep it out of the accessibility name where appropriate.
- Optimize image dimensions and formats for responsive delivery without reducing text or interface details to an unreadable size.

## 8. Responsive Behaviour

- Build mobile-first, then enhance layouts for larger screens. Support the breakpoints and minimum widths in `design.md`: mobile from 320px, tablet from 768px, desktop from 1024px, and large desktop from 1280px.
- Provide responsive navigation with a compact, keyboard-accessible mobile pattern.
- Adapt grids and cards to available width without squeezing text or creating inconsistent card heights that impair reading.
- Scale images proportionally and keep important screenshot content visible on small screens.
- Use appropriate spacing at each viewport size, following the design system's mobile, tablet, and desktop section spacing.
- Prevent horizontal overflow. Check long headings, URLs, button groups, tables, and screenshots at narrow widths; allow content to wrap or scroll intentionally when necessary.
- Keep controls touch-friendly and text readable at all supported viewport sizes.

## 9. Accessibility

Target WCAG 2.2 AA as specified in `design.md`.

- Use semantic HTML landmarks and maintain a logical heading hierarchy.
- Give links and controls accessible names that explain their purpose. Ensure icon-only controls have an accessible label.
- Keep all functionality available from a keyboard, with visible focus indicators and no keyboard traps.
- Use accessible interactive patterns for navigation, theme switching, and accordions, including appropriate state and focus behavior.
- Maintain sufficient text and control contrast in both themes. Do not rely on opacity to make text contrast work, or on color alone to communicate meaning.
- Provide meaningful alternative text for informative images and appropriate empty alternatives for decorative images.
- Respect reduced-motion preferences and avoid flashing or motion that interferes with reading.
- Associate form controls with labels and make validation errors understandable and programmatically available if forms are added.

## 10. Component Selection Rules

Apply these rules whenever building or sourcing a component:

1. **Reuse before creating.** Inspect existing project and AstroWind components, then reuse or adapt a suitable implementation.
2. **Prefer simplicity.** Choose the smallest implementation that meets the design and interaction requirements; avoid unnecessary dependencies and framework code.
3. **Use native Astro first.** Use Astro and semantic HTML for static or mostly static sections. Introduce React islands only when client-side behavior warrants them.
4. **Adapt external components.** Align markup, colors, typography, spacing, themes, responsive behavior, and accessibility with the Employee360 design system before adopting a source component.
5. **Check compatibility.** Verify framework and Tailwind version compatibility, maintenance status, dependency impact, and license before proposing or installing a package.
6. **Avoid overlap.** Do not combine libraries that duplicate a component's functionality or create inconsistent interaction conventions.
7. **Keep the product truthful.** Use authentic product imagery and verified feature descriptions; do not invent screenshots or claims.
8. **Keep quality consistent.** Every component must support both themes, keyboard access, responsive layouts, and the accessibility requirements in this document and `design.md`.
