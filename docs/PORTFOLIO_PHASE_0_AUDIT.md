# Portfolio Redesign — Phase 0 Audit

Date: 2026-11-28
Repository: 3laa2511/alaa-portfolio
Audited ref: main @ b7f3f68ee28b80c487e5ec4b4f9105670e784480
Working branch: feat/portfolio-redesign-phase-0-audit

## Scope and evidence

Inspected the repository metadata, current root `index.html`, duplicate `Alaa_Azizy_Portfolio.html`, root `README.md`, and targeted checks for `package.json`, Astro/Vercel config, sitemap, robots, and a deployment workflow. The large `restaurant-pos.html` file was identified but its contents were not returned by the file connector, so its implementation is not yet audited. The PDF resume could not be decoded by the text-file endpoint and needs a PDF-capable inspection step.

## Current state

- Public GitHub repository; default branch is `main`.
- Site is currently a standalone HTML/CSS/JavaScript page at repository root.
- `index.html` and `Alaa_Azizy_Portfolio.html` have identical blob SHA, so they are duplicate copies.
- No root `package.json`, Astro config, Vercel config, sitemap, robots file, or checked `.github/workflows/deploy.yml` was found in targeted path checks.
- Existing homepage already includes hero, service cards, project filters, modal-based case studies, contact cards, WhatsApp CTA, scroll reveal, and basic SEO/Open Graph metadata.
- Existing projects shown include Mashwar, CleanSupply, Bo'sh Store, Law Firm Platform, Restaurant POS OS, plus ApexPrep and Human Insight AI entries.
- Current case studies are brief modal content; project pages, architecture diagrams, detailed role/contribution, and evidence-backed status are absent from the inspected homepage.
- Current skill strip and several project descriptions make broad technical/feature claims that must be validated against the actual repositories before publication.
- Fiverr card currently links to a WhatsApp request rather than a verified Fiverr profile/gig.
- Main navigation links are hidden under the 900px media query; no replacement mobile navigation was found in the inspected markup.
- The homepage uses Google Fonts remotely and inline CSS/JS. Motion uses IntersectionObserver and a ripple effect; no reduced-motion handling was found in the inspected excerpts.
- Existing homepage has no obvious language switcher or Arabic RTL experience in the inspected markup.
- The homepage references local image assets (cover and project images) and links to a local PDF resume; asset integrity and actual PDF content remain to be checked.

## Risks / corrections before redesign

1. Do not publish unverified claims such as "architect", "AI-driven", feature completeness, or technology stacks without evidence.
2. Separate shipped/completed work from prototypes, experiments, and in-progress products.
3. Avoid treating the duplicate HTML page as a second source of truth.
4. Validate all outbound demo links, GitHub repository links, WhatsApp contact details, and resume link.
5. Audit the large Restaurant POS HTML and the resume with appropriate file-capable tooling before migrating content.
6. Preserve the current production site until a complete preview passes QA.

## Recommended implementation direction

Adopt Astro + TypeScript as a static-first site, with reusable layout/components and data-driven project pages. Keep deployment on Vercel. No backend or database is justified for this portfolio at this stage.

Proposed structure:
- `src/layouts/BaseLayout.astro`
- `src/components/{Navigation,Hero,ProjectCard,ProjectFilter,ServiceGrid,TechStack,ContactCTA,Footer}.astro`
- `src/content/projects/` for one evidence-backed record per project
- `src/pages/index.astro`
- `src/pages/projects/[slug].astro`
- `src/pages/en/... ` and `src/pages/ar/... ` or an equivalent explicit bilingual routing strategy
- `public/images/`, `public/files/resume.pdf`, `public/robots.txt`, generated sitemap

## Design direction

Creative, bold, editorial, interactive; dark graphite foundation with controlled electric cyan, acid-lime, and violet accents; expressive typography; asymmetric project layouts; restrained motion; accessible keyboard navigation; reduced-motion support; mobile-first responsive navigation.

## Delivery sequence

- Phase 0: audit and content verification (this report).
- Phase 1: design system, typography, color, layout primitives, and responsive navigation.
- Phase 2: homepage rebuild.
- Phase 3: project case-study pages and evidence-backed content.
- Phase 4: about, experience, skills, resume, and contact.
- Phase 5: SEO, accessibility, performance, automated build checks, and Vercel preview QA.

## Acceptance gates

- Build succeeds from a clean install.
- All internal routes and outbound links verified.
- Arabic RTL and English LTR work across all page types.
- Responsive navigation works at mobile/tablet/desktop breakpoints.
- Images and downloadable resume load correctly.
- Reduced-motion and keyboard-accessibility checks pass.
- Lighthouse and browser QA reviewed before production promotion.
- No unsupported project status, metrics, skills, or completion claims.
