<<<<<<< HEAD
# IST PDF Studio — Frontend

A React + Vite frontend recreation for IST PDF Studio. This project contains UI only; PDF processing and server-side operations are intentionally not implemented.

## Run locally
1. Install Node.js (LTS).
2. In this folder run `npm install`.
3. Run `npm run dev`.
4. Open the local URL printed by Vite.

## Build
`npm run build`

## Asset placeholders
Place supplied brand assets in `public/assets/`:
- `logo/logo.svg`
- `images/`
- `icons/`
- `illustrations/`

The logo currently uses a typographic placeholder and will automatically show the supplied SVG when added.

## Backend integration
API integration points are isolated in `src/services/api.js`. Replace the placeholder functions with the backend team's endpoint contract. Do not treat the demo upload UI as actual PDF processing.

## Included
- Responsive luxury-inspired homepage
- Searchable 27-tool directory
- Individual reusable tool workspace pages
- File selection/drop zone UI
- FAQ accordion, mobile navigation, category filters
- Privacy, about and conversion engine status pages
=======
# IST PDF Studio frontend
Run: `npm install`, then `npm run dev`. Build: `npm run build` (the host must serve index.html for /tools and /tool/*).
Logo: add `public/assets/logo/ist-logo.png`. images/, icons/ and illustrations/ are empty for your artwork.
Integration: implement `submitTool` in `src/api.js`; verify option names and accepted file types in `src/data.js`.
>>>>>>> b1bfe61 (Initial commit)
