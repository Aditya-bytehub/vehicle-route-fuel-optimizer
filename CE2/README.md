# RouteForge CE2 — Netlify deployment package

This ZIP contains the CE2 frontend with `index.html` at the archive root.

## Netlify settings

For this ZIP / manual drag-and-drop deploy:
- Build command: leave blank
- Publish directory: `.`

If deploying the original GitHub repository instead:
- Base directory: `CE2/frontend`
- Build command: leave blank
- Publish directory: `.`

This frontend is static HTML/CSS/JavaScript. It is not a Vite build, so do not use `npm run build` or `dist`.

## Backend

The frontend API client uses:
`https://routeforge-backend2-0.onrender.com/api`

After Netlify creates your site URL, add that exact origin to the Render backend's `CLIENT_ORIGIN` environment variable, then redeploy the backend. Keep database credentials and JWT secrets only in Render environment settings.

## Deploy

Extract the ZIP and confirm `index.html` is at the top level. Upload the extracted folder contents to Netlify's manual deploy area.
