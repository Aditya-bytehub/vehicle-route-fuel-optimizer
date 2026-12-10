# RouteForge React Frontend

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Production build

```bash
npm run build
```

Deploy the `dist` folder to Netlify. The existing Node/Express backend remains in `backend/` and is not redeployed by the frontend build.

## Frontend structure

- `src/App.jsx` — small route resolver and page composition.
- `src/pageRegistry.jsx` — maps URL page names to React page components.
- `src/pages/` — one React component per application page.
- `src/components/PageContent.jsx` — shared page-content boundary.
- `src/hooks/` — page lifecycle hooks for legacy scripts and metadata.
- `src/utils/legacyScripts.js` — compatibility loader for existing interactions.
- `src/pages.json` — existing page markup metadata and legacy script lists.

The application is split into page-level React components rather than one large `App.jsx`. Existing CSS, JavaScript interaction modules, API calls, and the Express backend are preserved. No backend files or API behavior were changed.

## Backend safety

Keep MongoDB URI, JWT secret, and all backend secrets in Render environment variables or a private local `backend/.env`; never put them in the frontend.
