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

## Render API

The frontend API client uses:

`https://routeforge-backend2-0.onrender.com/api`

Signup is sent to `POST /auth/signup` (full URL: `https://routeforge-backend2-0.onrender.com/api/auth/signup`). Other API calls use the same base URL.

## Important

- MongoDB and the backend remain the source of truth.
- No demo users, demo routes, or demo vehicles are seeded into browser storage by the React app.
- JWT session token remains in browser local storage as required by the existing API client.
- Keep MongoDB URI, JWT secret, and all other backend secrets in Render environment variables or a private local `backend/.env`. Never put them in the frontend.
- Existing HTML page bodies have been migrated into React's route page registry (`src/pages.json`); shared interactions continue through the existing frontend logic while pages are hosted by the React/Vite entry point.
