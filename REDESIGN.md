# Universal Client — NEXUS redesign

## What changed

NEXUS is a complete visual redesign of the existing four-page Universal Client website. It uses a premium graphite interface, configurable accent themes, Manrope typography, restrained ambient lighting, layered surfaces, responsive layouts, and reduced-motion-aware transitions.

### Page-by-page

- `index.html` — redesigned marketing landing page: hero, product preview, feature cards, screenshots, theme selector, pricing, install steps, FAQ, and final CTA.
- `account.html` — redesigned sign-in / registration experience and player profile dashboard, including subscription, HWID, account data, security, and getting-started panels.
- `admin.html` — redesigned admin access gate, user search, user cards, rank/plan controls, and admin actions.
- `forum.html` — redesigned topic feed, filters, pending/rejected moderation areas, topic creation, thread view, replies, status banners, and moderation controls.

## Design tokens

- Background: `#090D12` (Graphite)
- Surface: `#111923` (Slate)
- Primary accent: `#B9F36B` (Volt)
- Secondary accent: `#70E6CF` (Mint)
- Main text: `#F1F5F4` (Cloud)
- Muted text: `#87949D`
- Font: bundled Manrope; monospace for technical metadata
- Spacing base: 8px; section rhythm: 104–128px on wide screens
- Geometry: 12px controls, 20px cards, 28px feature panels
- Motion: 180–280ms control transitions; 500–700ms section reveals; reduced-motion support

The six original theme options remain selectable. Their accents are mapped in `assets/css/premium.css`.

## Implementation notes

The original site is a multi-page HTML/CSS/vanilla-JavaScript app with a serverless API function. To protect existing behavior and data flow, this redesign keeps the original markup hooks, IDs, `data-*` attributes, application scripts, API worker, and SQL schema. The new presentation layer is isolated in:

- `assets/css/premium.css` — shared NEXUS design system and page-specific responsive styling.
- `assets/js/motion.js` — progressive visual enhancement only (scroll header state and reveal animations).

Each HTML page loads the new stylesheet after its original stylesheets and the motion script after its existing scripts. No API routes, authentication logic, billing hooks, forum moderation rules, data contracts, or database schema were changed.

## Local preview

From the project directory:

```bash
node .preview-server.mjs
```

Then open `http://127.0.0.1:8977`.

## Deployment

Deploy using the same hosting/runtime setup already used by the original project. Keep the existing `functions/` folder and `schema.sql` in place. The redesign does not replace or reconfigure the original API backend.

## Validation

- JavaScript syntax checked with `node --check` across all project JavaScript files.
- `premium.css` parsed successfully with zero stylesheet parser errors.
- Local preview server returned the landing page successfully.
- Browser-based screenshot review was blocked by the execution environment's browser policy, so final visual verification should be performed in the target hosting/browser environment.
