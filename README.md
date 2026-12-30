# IST PDF Studio — Frontend

A React + Vite frontend recreation for IST PDF Studio. This project contains the frontend UI only; PDF processing and server-side operations are not implemented.

## Run Locally

1. Install Node.js (LTS).
2. Open the project folder in your terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite.

## Production Build

Run:

```bash
npm run build
```

The production-ready files will be generated in the `dist` folder.

## Asset Placeholders

Place the supplied brand assets inside `public/assets/`:

- `logo/logo.svg`
- `images/`
- `icons/`
- `illustrations/`

The logo currently uses a typographic placeholder and can display the supplied SVG when added.

## Backend Integration

The project contains frontend UI only. Backend integration points are intended to connect with the backend team's API contract.

The demo upload interface does not perform actual PDF processing. PDF operations require backend API integration.

## Included Features

- Responsive luxury-inspired homepage.
- Searchable directory containing 27 PDF tools.
- Individual reusable tool workspace pages.
- File selection and drag-and-drop interface.
- FAQ accordion.
- Mobile navigation.
- Category filters.
- Privacy and About pages.
- Conversion engine status page.

## Technologies Used

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- React Router DOM

## Deployment

The website is configured for GitHub Pages deployment using GitHub Actions.
