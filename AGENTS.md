# Employee360 Development Instructions

## 1. Project Context

- This is a promotional website for Employee360.
- It is built using AstroWind, Astro, and Tailwind CSS. Follow the versions and conventions present in the project.
- The target audience includes businesses and developers.
- The primary call to action is **Explore GitHub**.
- The secondary call to action is **Get Started**.

## 2. Mandatory Specification Files

Before implementing or modifying any UI, read all of these files:

- `design.md`
- `components.md`
- `seo.md`
- `responsiveness.md`
- `accessibility.md`

Treat these documents as the project's development requirements. When requirements appear to conflict, preserve accessibility, product accuracy, and the established design system, and explain any necessary resolution.

## 3. Design Consistency

- Follow the Midnight Navy + Teal design direction defined in `design.md`.
- Support both light and dark themes across pages and components.
- Use Inter typography and the documented type scale.
- Maintain a premium SaaS appearance with clear hierarchy, restrained decoration, and readable layouts.
- Prefer consistent, reusable components and established design tokens over one-off styling.

## 4. Component Strategy

- AstroWind is the primary foundation. Inspect and reuse its existing patterns where appropriate.
- Prefer native Astro and Tailwind components for static and mostly static content.
- Use HyperUI for static marketing patterns and Flowbite for interactive patterns where they fit the existing stack and design system.
- Use Magic UI selectively for restrained motion or effects.
- Introduce React islands only when necessary for client-side behavior that is impractical to implement with Astro and lightweight browser JavaScript.
- Do not install unnecessary component libraries or overlapping dependencies. Check framework and Tailwind compatibility, bundle impact, and licensing before proposing dependencies.
- Adapt any external component to Employee360's visual system, responsive behavior, and accessibility requirements.

## 5. Quality Standards

- Target WCAG 2.2 Level AA and follow `accessibility.md`.
- Use mobile-first responsive layouts and follow `responsiveness.md`.
- Follow `seo.md` for metadata, canonical URLs, social previews, crawlability, structured data, and image SEO.
- Optimize images and performance while preserving the legibility of authentic product visuals.
- Use semantic HTML and accessible names, focus states, and keyboard behavior.
- Avoid unnecessary JavaScript, hydration, and animation. Respect reduced-motion preferences.

## 6. Development Workflow

- Inspect the existing code and project conventions before modifying files.
- Reuse existing components and functionality where possible.
- Present a plan before substantial changes. Keep small, straightforward edits focused and reviewable.
- Work in small, reviewable stages and explain material implementation choices.
- Do not overwrite existing functionality without a clear reason.
- Run relevant checks after implementation when requested or appropriate to the task, and report which checks were run and their results. Do not claim checks passed unless they were actually run.
- Report modified files and verification results in the completion summary.

## 7. Product Accuracy

- Do not invent Employee360 features or represent unverified functionality as real.
- Use actual Employee360 product screenshots when available; do not present fabricated UI as a real screenshot.
- Do not create fake testimonials, statistics, ratings, reviews, awards, pricing, or customer claims.
- Use accurate project, repository, organization, and contact information. If a detail cannot be verified, omit it or clearly identify it as needing confirmation.

## 8. Code Quality

- Follow existing project conventions and keep components maintainable.
- Avoid unnecessary dependencies and duplicated code.
- Keep abstractions proportionate to actual reuse and complexity.
- Do not suppress errors or accessibility findings merely to make checks pass. Fix the underlying issue or clearly explain a justified exception.

## 9. Development Server

When starting the Astro development server, use background mode:

```sh
astro dev --background
```

Manage the background server with:

```sh
astro dev status
astro dev logs
astro dev stop
```

## 10. Astro Documentation

Full documentation: <https://docs.astro.build>

Consult the relevant guide before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
