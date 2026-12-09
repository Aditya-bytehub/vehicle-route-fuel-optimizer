# RouteForge React Frontend

## Start locally (PowerShell / Windows)
1. Extract this ZIP.
2. Open the extracted `RouteForge_React_Redesigned` folder in VS Code.
3. In the terminal, confirm that `package.json` is visible with `dir`.
4. Run:

```powershell
npm install
npm run dev
```

5. Open the local URL printed by Vite (normally http://localhost:5173).

The React/Vite frontend uses the existing Render API base URL:
`https://routeforge-backend2-0.onrender.com/api`

The Express backend remains in `backend/`. It is deployed separately; do not run the backend from the frontend root. See `RENDER_DEPLOY.md` for deployment notes.
