# Employee360 — SEO Implementation Guide

This document defines practical SEO requirements for the Employee360 promotional website. Apply it alongside [`design.md`](./design.md) and [`components.md`](./components.md). SEO content must describe the real product accurately; do not invent features, company details, customer results, pricing, ratings, awards, or reviews.

## 1. SEO Objectives

- Improve search engine discoverability for relevant queries about Employee360 and its verified purpose.
- Provide accurate, useful information about Employee360 on every public page.
- Create clear, attractive social sharing previews that match visible page content.
- Follow technical SEO practices so public pages can be crawled, indexed, and shared reliably.
- Keep SEO implementation compatible with the site's Astro architecture, performance goals, accessibility requirements, and Midnight Navy + Teal design system.

## 2. Page Metadata

Every public page intended for indexing must have its own metadata, rendered in the document `<head>`.

- Provide one unique, descriptive `<title>` for each indexable page. Identify the page's subject and include the Employee360 brand where it reads naturally.
- Provide one unique meta description per indexable page. Summarize the page accurately and give users a useful reason to visit; do not use a generic description on every route.
- Keep titles and descriptions concise and informative. Treat common guidance such as roughly 50–60 title characters and 150–160 description characters as editorial targets, not rigid truncation guarantees. Put the most useful information first and do not pad text to hit a count.
- Include `<meta charset="UTF-8">` and a responsive viewport declaration (`width=device-width, initial-scale=1`) in the shared document head/layout.
- Ensure each page has exactly one effective title and description. Avoid duplicate tags from nested layouts, page components, or SEO helpers.
- Do not add meta keywords. Keep metadata consistent with the page's visible title, copy, and purpose.
- Set an appropriate robots directive only when a page needs a specific indexing policy. Do not accidentally apply `noindex` to public marketing pages.
- Give non-indexable pages an intentional policy and ensure they are not advertised in the sitemap. Do not rely on `robots.txt` alone to remove an already indexed URL.

## 3. Canonical URLs

- Every indexable public page must declare one absolute canonical URL using the production domain and its preferred final path.
- Use a single canonical tag per page. Never generate conflicting canonical tags in a shared layout and page-level component.
- Configure the production site origin centrally from the actual deployment domain. Do not guess or use localhost, preview, or staging origins in production metadata.
- Choose and apply one trailing-slash policy consistently across internal links, canonical URLs, redirects, and sitemap entries. Configure Astro routing/build behavior to match the chosen policy.
- Redirect alternate URL forms to the preferred URL where the hosting platform supports redirects. Canonicals are signals; they do not replace correct internal links or redirects.
- Canonicalize equivalent query-string or duplicate route variants to the clean preferred URL where appropriate. Preserve query parameters only when they identify distinct indexable content.

## 4. Open Graph and Twitter/X Metadata

Provide page-appropriate Open Graph metadata for public pages that may be shared:

- `og:title`
- `og:description`
- `og:type` (normally `website` for marketing pages; use a more specific value only when it accurately applies)
- `og:url` (the page's absolute canonical URL)
- `og:image` (an absolute URL to a stable, share-ready image)
- `og:site_name` (`Employee360`)

Also provide appropriate Twitter/X card metadata, including `twitter:card` (usually `summary_large_image` when a suitable image exists), and page title, description, and image values consistent with the Open Graph data. Add an account attribution only if an official account is confirmed.

- Keep social titles and descriptions accurate and aligned with visible page content. They may be shortened for presentation but must not imply unsupported functionality or claims.
- Use an image designed to render well when cropped in common social previews. Verify its dimensions, contrast, and legibility at small display sizes.
- Use absolute production URLs for social images and metadata. Ensure the image is publicly fetchable without authentication.
- Avoid duplicate or contradictory Open Graph and Twitter/X tags. Shared layout defaults may be overridden with page-specific values in a controlled way.

## 5. Sitemap

- Generate and publish a `sitemap.xml` at the production site's standard sitemap location. Use the Astro sitemap integration if it is already installed and appropriate; otherwise use the project's existing build/deployment capabilities. Do not install packages solely because this guide mentions an integration.
- Include only canonical, indexable public pages that return successfully. Sitemap URLs must use the production domain and the same path/trailing-slash policy as canonical URLs.
- Exclude private, preview, staging, duplicate, redirected, error, and irrelevant URLs. Do not include URLs that are blocked from indexing or marked `noindex`.
- Keep the sitemap current when public routes change. Submit its production URL to Search Console after the site is deployed and verified.
- Do not use sitemap inclusion as a substitute for internal links or a guarantee of indexing.

## 6. Robots.txt

- Publish a valid `robots.txt` at the production site's root.
- Allow crawling of public marketing pages and assets needed to render them.
- Block private or unnecessary paths only when such paths exist, and avoid blocking assets that search engines need to understand the page.
- Include an absolute `Sitemap:` directive pointing to the production sitemap URL.
- Do not use `robots.txt` to protect sensitive content; access control must be handled by the application or hosting layer.
- Confirm robots rules do not unintentionally block public pages. Remember that a crawl block does not reliably remove a URL from search results.

## 7. Structured Data

Use JSON-LD only when the structured data accurately describes information visible on the site and verifiable for Employee360. Keep JSON valid, escape generated values correctly, and avoid duplicate entities or conflicting properties.

- **Organization:** Use only when the site's actual publisher/organization identity and required properties can be verified. Include only known values such as the correct name, official URL, and verified logo or contact details. Do not invent a legal entity, address, social profile, or contact information.
- **SoftwareApplication:** Consider only if Employee360 is accurately described as software and the required properties can be truthfully supplied. Do not invent operating systems, application category details, offers, pricing, ratings, reviews, or capabilities. Omit unsupported properties and omit the type if a useful, accurate representation is not possible.
- **BreadcrumbList:** Add to pages with a visible, meaningful breadcrumb trail. Structured breadcrumb items and URLs must match the rendered navigation and canonical URLs.
- **FAQPage:** Add only when the page contains visible questions and answers that qualify under current search engine eligibility rules. The JSON-LD must match the visible content exactly in substance. Markup does not guarantee a search enhancement.
- Validate generated JSON-LD with a syntax check and the appropriate search engine structured data testing tools. Correct errors and assess warnings; do not add misleading fields just to eliminate warnings.

Never invent ratings, reviews, pricing, awards, customer counts, or product capabilities. Avoid structured data types that do not describe the page's real content.

## 8. Image SEO

- Use descriptive, concise filenames that explain the image (for example, `employee360-project-overview.webp`) instead of generic names such as `image1.png`.
- Write meaningful alt text for informative images. Describe relevant content and context, not a list of keywords. Use empty alt text for decorative images that convey no information.
- Provide intrinsic width and height, or an equivalent aspect-ratio reservation, to reduce layout shifts. Use responsive image sizing appropriate to the rendered dimensions.
- Prefer optimized formats supported by the site's image pipeline and target browsers. Compress images while preserving product UI legibility; do not make screenshots unreadable to save bytes.
- Lazy-load below-the-fold images where appropriate. Do not lazy-load the primary hero image if doing so would delay its discovery or harm loading performance; use suitable priority/fetch behavior for the actual page and browser support.
- Avoid using stock images as if they depict Employee360. Follow the authentic product image requirements in `design.md` and `components.md`.

## 9. Heading Structure

- Provide one clear, descriptive primary `<h1>` on each page. It should state the page's main subject and be consistent with the page title and visible content.
- Use headings in logical order (`h1`, then `h2`, then `h3`) to structure sections. Do not select heading levels only to obtain a visual size; style semantic headings as needed.
- Make headings useful to readers and specific to the section. Avoid vague repeated headings and keyword stuffing.
- Keep page copy natural and factual. SEO terms must not reduce readability or misrepresent Employee360.

## 10. Performance

- Optimize images and fonts. Load only needed font files and weights for Inter, and prefer efficient delivery that fits the project's setup.
- Minimize unnecessary JavaScript and client hydration, consistent with the Astro component strategy in `components.md`.
- Reserve space for images, embeds, and other late-loading content to avoid layout shifts. Avoid injecting content above existing content after render.
- Use appropriate production caching and compression for HTML, static assets, and images through the deployment platform. Set long-lived caching only for versioned or fingerprinted assets.
- Preserve Core Web Vitals through responsive image sizing, efficient CSS, sensible font loading, and restrained motion. Recheck real pages on mobile and desktop after significant layout or asset changes.
- Avoid performance changes that reduce accessibility, product screenshot clarity, or the design quality established in `design.md`.

## 11. Accessibility and SEO

- Use semantic HTML landmarks, headings, lists, and navigation so people and crawlers can understand page structure.
- Use descriptive link text that communicates destination or action, especially for repository, navigation, and calls to action. Avoid relying on context-free text such as “click here.”
- Provide meaningful image alternatives and empty alternatives for decorative images as described above.
- Keep navigation accessible by keyboard, with visible focus, clear names, and predictable mobile menu behavior.
- Ensure visible text and controls remain readable in both themes and maintain sufficient contrast. SEO metadata does not replace accessible, useful page content.
- Maintain accessible interactive components and reduced-motion behavior as required by `components.md` and `design.md`.

## 12. Validation Checklist

Before release and after changes to routes, shared layouts, or metadata, verify the following:

- [ ] Every public indexable page has a unique, descriptive title and meta description.
- [ ] Character encoding and responsive viewport metadata are present and correct.
- [ ] No page emits duplicate or conflicting title, description, canonical, or social metadata.
- [ ] Each indexable page has one absolute canonical URL on the production domain and follows the trailing-slash policy.
- [ ] Open Graph tags are present and page-appropriate; `og:url` agrees with the canonical URL.
- [ ] Twitter/X card metadata is present and consistent with the page's Open Graph title, description, and image.
- [ ] Social preview image URLs resolve publicly, use the production domain, and display correctly when shared.
- [ ] JSON-LD parses and matches visible content; validate supported types with the relevant structured data testing tools.
- [ ] `sitemap.xml` is publicly accessible, uses production canonical URLs, and contains only indexable public pages.
- [ ] `robots.txt` is publicly accessible, permits intended public crawling, and points to the production sitemap.
- [ ] Internal links resolve correctly; check for broken links, redirect chains, and links to preview or staging domains.
- [ ] Each page has one clear H1 and a logical heading hierarchy.
- [ ] Images have appropriate filenames, dimensions, formats, loading behavior, and alt text.
- [ ] Pages render and remain usable on mobile, with no horizontal overflow or obscured content.
- [ ] Search Console readiness is confirmed: production property ownership is verified, the live site is crawlable, and the sitemap can be submitted after deployment.
- [ ] Claims and structured data properties are verified against the actual Employee360 product and visible website content.
