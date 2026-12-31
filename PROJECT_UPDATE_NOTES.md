# 123SIGNART Website Update

## Included changes
- Added an English / Hindi language selector in the main navigation, before the call and WhatsApp icons. The chosen language is remembered in local storage.
- Added Hindi translations for the main navigation, common actions, core page content, service names/descriptions, contact form labels, and common accessibility labels.
- Corrected the home service links so they lead to the matching `/services/:slug` detail routes.
- Connected service cards and service detail pages to the service data images. All 15 service image paths were checked against files in `public/`.
- Added Bhagalpur, Bihar service-area references in the contact section, contact hero, footer, page title and SEO description.
- Added a compact Bhagalpur city map to the Contact page. It opens a Google Maps search for Bhagalpur; it is a city-level location, not a claimed street address or verified office pin.
- Added a common CTA button style with consistent shape, spacing and readable hover text states. Kept existing project fonts and made the font utilities consistent.
- Updated the Home hero to keep the headline on the left and place the description and CTA buttons below it on the right, without the eyebrow/tag lines.

## Setup
1. Install the project dependencies with `npm install`.
2. Copy `.env.example` to `.env`.
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` using your own Supabase project values.
4. Run `npm run dev`.
5. Run `npm run build` to run the TypeScript and Vite production build.

The delivery ZIP intentionally excludes `node_modules`, generated build output, `.git` history, and private `.env` files.
