# Impeccable Design & Quality System — CT E Perform

This repository adheres to the **Impeccable Quality & UI/UX Standard**. Every component, visual asset, typography hierarchy, responsive layout, and interaction must pass the Impeccable audit checklist.

---

## 🎨 1. Brand & Design Aesthetics
- **Institutional Green Identity:** Primary brand emerald (`#059669`), accent electric green (`#10b981`, `#00df89`), dark forest background accents (`#064e3b`).
- **Dark Void Canvas:** `#080c14` background for high-end athletic performance feel.
- **Glassmorphism & Depth:** Soft borders (`rgba(255, 255, 255, 0.08)`), blur overlays (`backdrop-blur-md`), and radial ambient glows.
- **No Generic Templates:** 100% custom UI tailored specifically to CT E Perform in Campinas.

---

## 📐 2. Responsive Breakpoint Matrix

| Breakpoint | Target Device | Layout Rule | Status |
|---|---|---|---|
| `360px` | Small Mobile (Android) | Single column, minimum 48px touch targets, quick WhatsApp bar active | ✅ Passed |
| `390px` | Mobile (iPhone 12/13/14) | Optimized typography scale, no horizontal scroll | ✅ Passed |
| `768px` | Tablet Vertical | 2-column grid, compact navigation | ✅ Passed |
| `1024px` | Laptop / Desktop | 3 to 4 column grid, sticky header visible | ✅ Passed |
| `1440px` | Ultra-wide Desktop | Max-width container (`1280px`), generous vertical padding | ✅ Passed |

---

## 🚀 3. Core Web Vitals & Performance Audit
- **LCP (Largest Contentful Paint):** Hero image uses explicit `fetchPriority="high"` and inline width/height attributes.
- **CLS (Cumulative Layout Shift):** All images specify explicit aspect ratios and placeholders to prevent layout jump.
- **INP (Interaction to Next Paint):** Lightweight CSS transitions (`transition-all duration-300`) without heavy JS re-renders.

---

## ♿ 4. Accessibility (WCAG 2.1 AA/AAA)
- **Contrast Ratios:** White/Emerald text over dark canvas meets WCAG AAA guidelines.
- **Screen Reader Support:** Semantic HTML5 (`header`, `nav`, `main`, `section`, `footer`) with proper `aria-expanded` and `aria-label` tags.
- **Keyboard Navigation:** Focus rings (`ring-2 ring-brand-emerald`) on all interactive buttons, links, and accordion items.

---

## 🔍 5. Verification Checklist
- [x] Strict TypeScript validation (`npm run typecheck`)
- [x] Production build bundle (`npm run build`)
- [x] Zero broken links or unhandled buttons
- [x] Authentic client data for CT E Perform in Campinas - SP
