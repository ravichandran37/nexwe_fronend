# Rule 10: System Architecture & Component Boundary Standards

## Purpose

Defines the architectural foundation of the frontend application: React 18 + Vite conventions, clean component boundaries, decoupled state management, centralized API configuration, and modular hook constraints.

## When It Applies

Applies to all application structuring, page scaffolding, component creation, hook authoring, state management, and file organization across the frontend codebase.

## Non-Negotiable Rules

1. **Modular Page & Component Boundaries**:
   - Keep route pages (`src/pages/*`) focused on layout composition and SEO metadata (`<SEO ... />`).
   - Isolate interactive logic, modal state, and reusable UI primitives into focused components under `src/components/`.
   - Keep components under **500 lines**; split oversized sections into smaller sub-components.

2. **Environment & Secret Boundaries**:
   - Never expose backend secrets or private keys in `src/` or `VITE_*` variables.
   - Client environment variables must only hold public configuration such as `VITE_API_URL`.

3. **Zero Global Runtime Monkey-Patching**:
   - Overwriting browser primitives (e.g. `window.fetch = ...`, `window.XMLHttpRequest = ...`, `window.history.pushState = ...`) is **strictly prohibited**.
   - All backend API URLs and request helpers must route through `src/config/api.js` (`API_BASE_URL`).

4. **Backend API Integration Discipline**:
   - Centralize Django REST Framework endpoints in `src/config/api.js` rather than hardcoding backend hostnames inside components.
   - Validate form payloads before submission and handle loading/error states explicitly.

5. **Standardized URL Construction**:
   - Never concatenate API URLs via fragile string concatenation. Resolve URLs using `new URL(path, baseUrl)` or a validated URL helper.

6. **Clear State Management Partitioning**:
   - **Server State**: Managed via React async state (or **TanStack Query v5** if introducing cached data fetching) for explicit loading, error, and retry handling.
   - **Client UI State**: Managed via **React Context / local state** (`src/context/CursorContext.jsx`, `src/context/ScheduleModalContext.jsx`) or **Zustand** if cross-route stores grow. Keep stores small and modular.
   - **Form State**: Managed via controlled React form state (or **React Hook Form with Zod** for complex multi-field validation). Never sync sensitive form state to `localStorage` on every keystroke.
   - **Zero Credentials in State**: Auth tokens or sensitive PII must never be persisted in `localStorage` or `sessionStorage`.

7. **Modular React Hooks (< 200 Lines)**:
   - No custom hook (`src/hooks/`) may exceed **200 lines of code**.
   - Conflated responsibilities (e.g. network requests, scroll tracking, UI modal state) must be broken into separate, single-purpose hooks.
