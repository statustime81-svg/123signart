# 123SIGNART Global Typography, Buttons & Routes Update

## Typography
- The project now uses Bodoni Moda globally for headings, navigation, body copy, buttons, forms and admin UI.
- Bodoni Moda is a high-contrast editorial serif chosen as the closest freely embeddable match to the supplied hero typography reference.
- The exact Orange Avenue font file was not included in the supplied project ZIP. To use Orange Avenue exactly, add its licensed `.woff2` file and replace the Google Fonts family in `index.html` / `src/styles/index.css`.

## Shared button system
- Added shared `.sa-button` variants for gold primary, dark, outline and on-dark buttons.
- Applied the shared system to primary CTAs across the public site and admin actions.
- Kept icon-only controls and filter/accordion controls as controls rather than turning them into large CTA buttons.

## Section reveal
- `SiteLayout.tsx` now reveals public page sections and the footer from below as they enter the viewport.
- Honors `prefers-reduced-motion`.
- Navigating to a new page scrolls to the top; hash links scroll to their target.

## Route and asset checks
- Corrected the featured Home service slugs to existing service-detail routes.
- Updated Home Work preview and Footer portfolio links to `/portfolio`.
- Changed the Portfolio hero's Contact CTA to React Router navigation.
- Corrected unavailable service image paths to existing matching supplied signage assets.
- Checked static route links, service-detail slugs, hash anchors, image paths and video paths. No broken references were found.

## Build notes
- TypeScript project check (`tsc -b`) passed.
- ESLint passed for the changed public-site components and pages.
- The full Vite build could not run in the Linux verification container because the uploaded `node_modules` contained a Windows Rolldown native binding and no Linux binding. Keep the local Windows `node_modules` when applying these source updates.

## Files intentionally not packaged
- `.env` is excluded so local Supabase credentials are not overwritten or redistributed. Keep your existing `.env` file.
- `node_modules` is excluded. Keep your existing local dependencies; if needed, run `npm install` from the project root.
