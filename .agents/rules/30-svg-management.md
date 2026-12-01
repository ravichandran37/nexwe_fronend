# Rule 30: SVG & Vector Asset Management

## Purpose

Enforces strict standards for managing SVG assets, ensuring they are scalable, accessible, optimized, and consistently implemented across the UI.

## When It Applies

Applies to all SVG icons, illustrations, logos, background watermarks, and vector decorations within the project.

## Non-Negotiable Rules

1. **SVG-as-Component Standard (No Loose Inline SVGs)**:
   - Standard UI icons should come from `lucide-react`; every custom reusable SVG — illustrations, decorations, watermarks, brand marks — must be authored as a named React component in `src/components/ui/icons/`, never inlined as a raw `<svg>` block directly inside a page or feature component's JSX.
   - Organize custom SVG modules by category (e.g., `brand-logos.jsx`, `decorations.jsx`, `illustrations/`).

2. **`IconProps` Contract**:
   - Every custom SVG component should forward standard SVG attributes (`className`, `style`, `aria-hidden`, `aria-label`, `...props`) uniformly to the `<svg>` element.

3. **Barrel Export Pattern**:
   - All custom SVG components should be re-exported via `src/components/ui/icons/index.js` so consumers import from `@/components/ui/icons` — never from deep file paths.

4. **Accessibility on SVG Components**:
   - **Decorative SVGs** (ambient blobs, dividers, background flourishes): Must carry `aria-hidden="true"` on the `<svg>` element. No `role`, no `aria-label`.
   - **Meaningful/Semantic SVGs** (icons that convey meaning without adjacent text): Must carry `role="img"` and `aria-label="..."` describing the icon purpose. No `aria-hidden`.

5. **Inline SVGs Used as Animation Canvases**:
   - SVGs may remain co-located **only** when the SVG is a complex stateful animation (`<animate>`, `<animateMotion>`, Framer Motion path drawing, Recharts, etc.) that cannot be meaningfully extracted. In that case, the parent component file name should end in `-graphic.jsx` or `-chart.jsx` (or `-graphic.tsx` / `-chart.tsx`) to signal the exception.

6. **ESLint Enforcement**:
   - A custom ESLint rule (e.g., `no-raw-inline-svg`) should warn whenever a raw `<svg>` element appears outside the designated icon directory.
   - An additional rule (e.g., `svg-aria-required`) should error when an `<svg>` element lacks both `aria-hidden` and `role="img"` simultaneously.

7. **Vector Purity**:
   - Zero embedded base64 raster data in `.svg` files. Pure SVGO-optimized vectors only.
