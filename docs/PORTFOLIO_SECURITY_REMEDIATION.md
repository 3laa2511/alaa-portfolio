# Portfolio Security Remediation

Date: 2026-11-28
Repository: 3laa2511/alaa-portfolio
Working branch: feat/portfolio-redesign-phase-0-audit

## Dependency audit

A clean dependency installation on the portfolio branch initially reported 5 known vulnerabilities:
- 1 critical
- 3 high
- 1 low

The vulnerable dependency graph included the Astro toolchain and transitive packages.

Remediation:
- Upgrade Astro to 7.4.13.
- Upgrade @astrojs/sitemap to 3.7.6.
- Pin @astrojs/check to 0.9.12.
- Pin TypeScript to 5.9.3.
- Require Node.js >=22.23.4.
- Add `npm run security:check` and run it automatically before every production/preview build through the `prebuild` lifecycle script.

Verification on a clean sandbox install:
- `npm audit --audit-level=low`: 0 vulnerabilities.
- `npm run check`: 0 errors, 0 warnings, 0 hints.
- `npm run build`: successful; 5 static pages generated.

## HTTP response hardening

Added baseline response headers in `vercel.json`:
- Strict-Transport-Security
- X-Content-Type-Options
- X-Frame-Options
- Referrer-Policy
- Permissions-Policy
- X-Permitted-Cross-Domain-Policies

Verified on the latest Vercel preview:
- Homepage: HTTP 200.
- /work/bosh/: HTTP 200.
- /work/cleansupply/: HTTP 200.
- /work/mashwar/: HTTP 200.
- /work/restaurant-pos/: HTTP 200.
- All configured response headers were present on the homepage response.

## Scope and remaining checks

This is a static portfolio with no application API, authentication flow, database, or user-submitted data processing. The remediation covers the current dependency audit and baseline response hardening; it is not a substitute for future periodic dependency audits, browser-based accessibility checks, or a full penetration test.

No production deployment or merge to `main` was performed.
