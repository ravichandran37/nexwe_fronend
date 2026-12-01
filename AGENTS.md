# Nexwe Solutions Portfolio — Autonomous Agents Governance & Engineering Manual

> **Document Status**: ACTIVE & ENFORCED  
> **Role**: Master Governance Blueprint for AI Agents, Pair Programmers, and Human Engineers  
> **Target Stack**: React 18, Vite 5, React Router v6, Tailwind CSS v4, Framer Motion, shadcn/ui (Base UI), JavaScript (JSX), Django REST Framework API (`../backend/`)

---

## 1. Project Purpose & Scope

**Nexwe Solutions Portfolio** is the official agency website and portfolio platform for Nexwe Solutions (`https://nexwe.in`), a software development agency in Tamil Nadu (Chennai, Coimbatore, Dindigul) building scalable web apps, mobile apps, and Python/React systems. 
The project serves the following core missions:

1. **Agency Discovery & Technical SEO Showcase**:
   - High-performance landing, service capability (`/services/*`), development process, and project case study pages targeting organic search across Tamil Nadu and India.
2. **Lead Capture & Consultation Workflows**:
   - Contact inquiry submission (`/contact`) and strategy call scheduling modal integrated with the Django REST Framework backend (`/api/contact/`).

---

## 2. Core Governance Principles

### 2.1 The Greenfield Rule

This is an uncompromising, fresh-slate engineering effort. **Zero legacy technical debt will be tolerated.** Every architectural pattern, component contract, hook, and route handler must be engineered according to modern best practices from inception. No legacy build hacks or temporary shortcuts.

### 2.2 Requirement to Inspect Docs Before Changing Architecture

Before creating or modifying any architecture, data contract, or core logic:
- Agents **MUST inspect** relevant documentation in `../README.md` and `.agents/rules/`.
- No architectural assumptions or fabricated schemas are permitted.

### 2.3 Explicit Commit Authorization & Branch Safety Protocol

- **Never Commit Without Explicit Permission**: Agents and pair programmers must **NEVER execute `git commit` without explicit permission from the user**. All code additions and modifications must remain available in the working directory for user review until the user explicitly directs a commit.
- **WARNING: Direct Commits to `main` Are Guarded**: Direct commits to the `main` branch are strictly prohibited without prior authorization. A prominent warning must be displayed whenever any commit is attempted on `main`. Features, pages, and architectural changes should be isolated in dedicated feature branches or staged for review.

### 2.4 SEO Point of View (SEO POV) & Search Architecture Gate

SEO is foundational product and system architecture, never an afterthought. Every indexable page must have one authoritative canonical URL (`https://nexwe.in/...`), define unique metadata in `src/config/seoConfig.js` applied via `src/components/SEO/SEO.jsx` (plus `index.html` fallback), use direct crawlable internal links, keep `public/sitemap.xml` and `public/robots.txt` accurate, and adhere to strict Schema.org / JSON-LD governance.

---

## 3. The Generalized Engineering Rules

1. **Deployment Build Size Budget**: Keep the production Vite `dist/` output and `public/` assets lean and compressed (prefer WebP over large PNG/JPG files).
2. **Centralized API Configuration**: Route all backend API calls through `src/config/api.js` (`API_BASE_URL` via `VITE_API_URL`) rather than scattering hardcoded URLs across components.
3. **Zero Global Runtime Monkey-Patching**: Never mutate or overwrite browser primitives (`window.fetch`, `window.history`, etc.). Use a scoped API helper.
4. **Zero Authentication Tokens in Web Storage**: Never store JWT access tokens or sensitive customer PII in `localStorage` or `sessionStorage`.
5. **Strict Secret Partitioning**: Never prefix private API keys or backend secrets with `VITE_`. Only public non-secret configuration (such as `VITE_API_URL`) may use `VITE_` prefixes.
6. **Zero Hardcoded Test Credentials in Production**: Dummy credentials or mock tokens must never exist in production code or form `defaultValues`.
7. **Strict Terminology Standard**: Ensure compliance with accurate Nexwe Solutions branding and verified service/case-study copy.
8. **Mandatory Modal Background Scroll Lock & Explicit Dismissal**: Every modal, sheet, or popup must lock background scroll (`document.body.style.overflow = "hidden"`) upon opening and restore on unmount.
9. **Strict Accessibility (WCAG 2.1 AA)**: Semantic HTML only. No `<div>` or `<span>` for click actions. Touch targets minimum **44x44 CSS pixels**. Visual focus rings mandatory.
10. **Standardized URL Construction**: Never concatenate API URLs via string interpolation. Always resolve URLs using the standard `new URL(path, baseUrl)` constructor or a validated URL helper.
11. **Modular React Hooks (< 200 Lines)**: No custom hook (`src/hooks/`) may exceed 200 lines of code. Conflated concerns must be separated into dedicated sub-hooks.
12. **SVG-as-Component Standard**: Standard UI icons use `lucide-react`; any custom reusable SVG must be authored as a named React component in `src/components/ui/icons/`, never inlined as raw `<svg>` JSX in page code (except `-graphic.jsx` / `-chart.jsx` animation canvases). Decorative SVGs require `aria-hidden="true"`; semantic SVGs require `role="img"` and `aria-label`.
13. **Strict 500-Line File & Component Ceiling**: Files and components must not exceed 500 lines unless strictly unavoidable or proven necessary for performance. Split oversized components into modular sub-components.
14. **Zero Commits Without Permission**: Main branch protection and explicit commit authorization are strictly enforced.
15. **Mandatory Reuse of UI Components**: Always check and reuse existing primitives from `src/components/ui/` (`button.jsx`, `MagneticButton.jsx`, `TiltCard.jsx`). Zero bespoke duplicate primitives.
16. **Centralized Design Token Standard**: All brand tokens, card surfaces, canvas backgrounds, and fluid typography scales are centralized in `src/index.css` (`@import "tailwindcss"` and `:root` CSS variables).
17. **Typography Hierarchy Standard**: Adhere strictly to the defined font hierarchy (`Bebas Neue` display headings, `Inter` body, `JetBrains Mono` / `Space Grotesk` accents). Maintain screen reader heading parity.
18. **Page Landmark Semantics**: Every page and major block must use proper structural landmarks (`<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`).
19. **Signature UI Primitives Standard**: Enforce standard interactive states, Framer Motion spring physics, and component composition rules.
20. **ASD-STE100 Technical Documentation Standard**: Apply Simplified Technical English rules to internal documentation. Do NOT apply to public customer-facing marketing copy.
21. **Anti-AI Design & Cliché Defense**: Avoid generic "AI-generated" designs. Prioritize trust, clarity, purpose, and responsive alignment within the `.container` layout.
22. **Ponytail Principles & YAGNI**: Build the simplest solution that actually works. Do not invent speculative abstractions.
23. **Token Optimization & Terse Output Protocol**: Eliminate conversational filler. Provide direct answers, file links, and surgical diffs.
24. **Privacy-by-Design Analytics**: Never log PII in analytics or URL parameters.
25. **Client SPA & Backend Separation Standard**:
    - **Frontend SPA (Vercel)**: React + Vite client app with React Router routes in `src/App.jsx`, SPA rewrites in `vercel.json`, and centralized route SEO metadata in `src/config/seoConfig.js` + `src/components/SEO/SEO.jsx`.
    - **Backend API (`../backend/`)**: Django REST Framework service handling lead submissions (`/api/contact/`) and server-side validation.
26. **Authoritative Canonical Domain Mandate**:
    - Under all conditions, every canonical URL (`<link rel="canonical">`), sitemap entry (`<loc>`), metadata URL (`og:url`, `twitter:url`), and internal link must strictly use `https://nexwe.in`.
    - Enforce build-time ESLint guardrail (`tame-agent/canonical-domain`) to catch `www.` or non-canonical domain variants.
27. **Strict Schema.org & JSON-LD Governance**:
    - AI agents and engineers must **NEVER add, inject, or invent any kind of schema** (JSON-LD structured data such as `Article`, `FAQPage`, `Product`, microdata) on their own, **unless and until explicitly instructed by the user in the prompt**.
    - Never add speculative schemas. Never invent fake ratings, reviews, dummy addresses, or placeholder services.
28. **Technical SEO Development & Deployment SOP Compliance**:
    - Every route modification, new page, and migration must comply with Rule 25.
    - Keep `src/App.jsx`, `src/config/seoConfig.js`, and `public/sitemap.xml` synchronized.
    - Render a dedicated `NotFoundPage` for unknown routes (`path="*"`) without redirecting missing pages to `/`.
    - XML sitemaps must exclusively contain canonical, indexable URLs on `https://nexwe.in`.
    - Run `npm run lint` and `npm run build` prior to deployment.

---

## 4. Page Development & Verification Lifecycle

Every page in this project must follow a strict lifecycle with mandatory verification gates:

```mermaid
flowchart LR
    A["1. Audit & Specs"] --> B["2. Design & Arch"]
    B --> C["3. Design Approval"]
    C --> D["4. Implementation"]
    D --> E["5. SEO & a11y Gate"]
    E --> F["6. Automated Verification"]
    F --> G["7. Review & Checkoff"]
```

1. **Audit & Specs**: Verify business requirements and routes (`src/App.jsx` and `src/config/seoConfig.js`).
2. **Design & Architecture**: Check existing primitives (`src/components/ui/`) and design tokens (`src/index.css`).
3. **Design Approval**: Review layout with user before heavy coding.
4. **Implementation**: Modular JSX components, hooks (< 200 lines), sub-500 line components.
5. **SEO & a11y Gate**: Invoke `@seo-specialist` and `@accessibility-auditor` to verify canonical URLs (`https://nexwe.in`), metadata completeness, schema governance, heading hierarchy, and keyboard accessibility.
6. **Automated Verification**: Run `npm run lint` and `npm run build` (plus unit/E2E suites when configured).
7. **Review & Checkoff**: Ensure working tree is clean for user review. Never commit without user authorization.

---

## 5. Specialist Agent Roles & Superpowers

The project provides specialized agent personas in `templates/agents/` (or `.agents/agents/`):

- **SEO Specialist (`seo-specialist.md`)**: Audits routes from the SEO POV — verifies canonical URLs, HTTP status codes, SSR rendering, metadata factory usage, XML sitemaps, robots.txt, and schema governance.
- **Code Reviewer (`code-reviewer.md`)**: Enforces file size ceilings, hook modularity, BFF architecture, token efficiency, and security boundaries.
- **Accessibility Auditor (`accessibility-auditor.md`)**: Audits WCAG 2.1 AA compliance, touch targets, keyboard navigation, modal focus traps, and SVG accessibility tags.

---

## 6. Summary of Rule Files

All agents must adhere to the focused rule files located in `.agents/rules/`:
- `00-project-governance.md` — Project mission, greenfield guardrails, and commit authorization.
- `10-architecture.md` — Server Components, BFF patterns, state partitioning, and file ceilings.
- `15-token-optimization.md` — Terse mode, minimal diff edits, and subagent delegation.
- `20-ui-design-system.md` — Design system tokens, responsive edge paddings, and card surfaces.
- `25-technical-seo.md` — Technical SEO Development & Deployment SOP, canonical defense, and status codes.
- `30-svg-management.md` — SVG-as-Component standard and vector accessibility.
- `40-accessibility.md` — WCAG 2.1 AA standards, touch targets, and keyboard navigation.
- `50-security.md` — Auth, HttpOnly cookies, secret partitioning, and XSS/CSRF prevention.
- `60-performance.md` — Build size budget, dynamic imports, and Web Vitals.
- `70-testing.md` — Unit tests, component tests, and E2E verification.
- `80-documentation-standards.md` — ASD-STE100 technical writing rules.
- `90-content-governance.md` — Content verification workflows and anti-thin-content rules.
- `100-analytics-privacy.md` — Privacy-by-design and zero PII logging.
- `110-dependency-management.md` — Third-party package vetting.
