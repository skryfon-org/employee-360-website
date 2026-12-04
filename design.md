# Employee360 — Design System

**Version:** 1.0  
**Design Direction:** Midnight  
**Design Style:** Premium SaaS  
**Primary Palette:** Midnight Navy + Teal

---

## 1. Brand Identity

### Brand Name

Employee360

### Brand Positioning

A modern workforce management platform designed to simplify employee management, project coordination and organisational operations.

### Brand Personality

- Professional
- Modern
- Reliable
- Intelligent
- Minimal
- Developer-friendly

### Design Philosophy

Employee360 should feel like a premium, established SaaS product.

The website must communicate trust, clarity and technological sophistication.

Avoid generic template-like layouts, excessive gradients, unnecessary animations and overcrowded sections.

The design should balance visual appeal with readability and usability.

---

## 2. Colour System

### Primary Brand Colours

| Token     | Hex     | Usage                |
| --------- | ------- | -------------------- |
| Midnight  | #020617 | Dark backgrounds     |
| Navy      | #0F172A | Cards and surfaces   |
| Teal      | #14B8A6 | Primary brand accent |
| Off-white | #F8FAFC | Light backgrounds    |

### Extended Dark Theme Palette

| Token            | Hex     | Usage                    |
| ---------------- | ------- | ------------------------ |
| Background       | #020617 | Main background          |
| Surface          | #0F172A | Cards and sections       |
| Elevated Surface | #1E293B | Elevated components      |
| Primary Text     | #F8FAFC | Headings and body text   |
| Secondary Text   | #94A3B8 | Supporting text          |
| Border           | #334155 | Card and section borders |
| Primary Accent   | #14B8A6 | Buttons and highlights   |
| Accent Hover     | #0D9488 | Hover states             |

### Extended Light Theme Palette

| Token            | Hex     | Usage                    |
| ---------------- | ------- | ------------------------ |
| Background       | #F8FAFC | Main background          |
| Surface          | #FFFFFF | Cards and sections       |
| Elevated Surface | #F1F5F9 | Elevated components      |
| Primary Text     | #0F172A | Headings and body text   |
| Secondary Text   | #475569 | Supporting text          |
| Border           | #E2E8F0 | Card and section borders |
| Primary Accent   | #0F766E | Buttons and highlights   |
| Accent Hover     | #115E59 | Hover states             |

### Colour Usage Rules

- Teal is the primary brand accent.
- Use teal selectively for important actions and highlights.
- Maintain sufficient contrast between text and backgrounds.
- Avoid using bright gradients across entire sections.
- Light and dark themes must both receive deliberate styling.
- Do not use opacity as a substitute for accessible text contrast.

---

## 3. Typography

### Primary Font

Inter

Use Inter throughout the website.

### Typography Scale

| Element      | Desktop Size | Mobile Size |
| ------------ | -----------: | ----------: |
| Hero Heading |         56px |        36px |
| H1           |         48px |        36px |
| H2           |         36px |        28px |
| H3           |         24px |        22px |
| H4           |         20px |        18px |
| Body Large   |         18px |        17px |
| Body         |         16px |        16px |
| Small        |         14px |        14px |

### Typography Rules

- Use bold or semibold weights for headings.
- Body text should remain comfortable to read.
- Maintain consistent line heights.
- Limit hero heading width to improve readability.
- Avoid excessive font-size variations.

---

## 4. Layout and Spacing

### Container

- Maximum content width: 1200px.
- Use a centered responsive container.
- Maintain consistent horizontal padding.
- Avoid excessively wide text blocks.

### Spacing Scale

Use a consistent spacing system based on 4px increments.

| Token | Value |
| ----- | ----: |
| XS    |   4px |
| SM    |   8px |
| MD    |  16px |
| LG    |  24px |
| XL    |  32px |
| 2XL   |  48px |
| 3XL   |  64px |
| 4XL   |  96px |
| 5XL   | 128px |

### Section Spacing

- Desktop: 80–120px vertical padding.
- Tablet: 64–88px vertical padding.
- Mobile: 48–64px vertical padding.

---

## 5. Buttons

### Primary Button

- Teal background.
- Dark, high-contrast text.
- Medium rounded corners.
- Semibold typography.
- Clear hover and focus states.

### Secondary Button

- Transparent or surface background.
- Visible border.
- Primary text colour.
- Subtle hover background.

### Button Rules

- Maintain consistent heights.
- Provide adequate clickable areas.
- Include visible keyboard focus indicators.
- Never communicate button functionality through colour alone.
- All buttons must have meaningful accessible names.

---

## 6. Cards and Surfaces

### Standard Cards

- Subtle borders.
- Consistent corner radius.
- Balanced internal spacing.
- Clear heading and description hierarchy.
- Minimal shadows.

### Feature Cards

- Lucide icons.
- Short, descriptive headings.
- Concise supporting text.
- Optional subtle hover interaction.

### Product Showcase Cards

- Prioritize actual Employee360 application screenshots.
- Avoid unrelated stock dashboard images.
- Preserve screenshot proportions.
- Provide meaningful alternative text.

---

## 7. Navigation

### Desktop Navigation

- Clean horizontal navbar.
- Employee360 logo on the left.
- Main navigation links.
- Theme toggle.
- GitHub CTA.
- Sticky behaviour only when it improves usability.

### Mobile Navigation

- Compact header.
- Accessible menu toggle.
- Clear navigation hierarchy.
- Keyboard-accessible interactions.
- Proper focus management.

---

## 8. Hero Section

The hero section is the most important visual area.

### Required Elements

- Strong headline.
- Concise product description.
- Primary CTA: Explore GitHub.
- Secondary CTA: Get Started.
- Actual Employee360 product screenshot or authentic product mockup.
- Subtle visual accents.

### Design Rules

- Strong typography hierarchy.
- Spacious composition.
- Clear visual focus.
- Avoid excessive decorative elements.
- Ensure CTAs are immediately visible.
- Adapt the layout carefully for mobile screens.

---

## 9. Themes

The website must support both light and dark themes.

### Dark Theme

- Midnight backgrounds.
- Navy surfaces.
- Light typography.
- Teal accents.
- Subtle borders.

### Light Theme

- Off-white backgrounds.
- White surfaces.
- Navy typography.
- Darker teal accents.
- Soft neutral borders.

### Theme Behaviour

- Provide a visible theme toggle.
- Persist user preference.
- Respect system theme preferences when no explicit preference exists.
- Avoid flashing between themes during page load.
- Ensure every component supports both themes.

---

## 10. Icons and Illustrations

### Icon Library

Lucide Icons.

### Rules

- Maintain consistent icon sizing.
- Use icons to support meaning.
- Avoid decorative icon overload.
- Do not use emoji as substitutes for interface icons.
- Use consistent stroke weights.

### Product Images

Actual Employee360 screenshots are preferred.

Do not fabricate product features or show imaginary interface elements as real product screenshots.

---

## 11. Animation and Motion

Animations should enhance the experience without distracting users.

Permitted effects:

- Subtle fade-in transitions.
- Gentle hover interactions.
- Small movement effects.
- Carefully controlled hero animations.
- Lightweight background effects.

Avoid:

- Excessive parallax.
- Constantly moving backgrounds.
- Unnecessary looping animations.
- Large layout shifts.
- Animations that interfere with reading.

Respect prefers-reduced-motion.

---

## 12. UI Component Library Strategy

### Primary Foundation

AstroWind.

### Preferred External Sources

| Library       | Intended Use                            |
| ------------- | --------------------------------------- |
| HyperUI       | Static marketing layouts and sections   |
| Flowbite      | Interactive UI components               |
| Magic UI      | Selected animated components            |
| Preline       | Optional interactive components         |
| shadcn/ui     | Complex React components when justified |
| Aceternity UI | Selected visual effects                 |
| daisyUI       | Optional themed components              |

### Implementation Rules

1. Prefer native Astro and Tailwind components.
2. Reuse AstroWind components where appropriate.
3. Do not install every component library.
4. Avoid duplicate functionality.
5. Introduce React only when necessary.
6. Verify compatibility with the installed Tailwind version.
7. Review dependencies and licenses.
8. Adapt external components to Employee360's design system.
9. Keep the website visually consistent.

---

## 13. Accessibility

Target: WCAG 2.2 AA.

Requirements:

- Semantic HTML.
- Proper heading hierarchy.
- Keyboard navigation.
- Visible focus indicators.
- Accessible interactive names.
- Sufficient colour contrast.
- Meaningful image alternatives.
- Accessible forms and error messages.
- Reduced-motion support.
- No keyboard traps.

---

## 14. Responsive Design

Use a mobile-first approach.

Support:

- Mobile: 320px and above.
- Tablet: 768px and above.
- Desktop: 1024px and above.
- Large desktop: 1280px and above.

Requirements:

- No horizontal overflow.
- Readable typography.
- Responsive images.
- Adaptable navigation.
- Appropriate spacing.
- Touch-friendly controls.

---

## 15. Final Design Principles

Every new component and section must follow these principles:

1. Consistency over decoration.
2. Readability over visual complexity.
3. Performance over unnecessary animation.
4. Accessibility from the beginning.
5. Mobile-first implementation.
6. Reusability over duplicated code.
7. Authentic product visuals over generic illustrations.
8. A unified Midnight Navy + Teal identity.

The final website should look like a carefully designed premium SaaS product, not a collection of unrelated UI templates.
