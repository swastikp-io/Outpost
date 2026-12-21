# Outpost Render → Vercel 301 Redirect

Minimal orphan branch so `https://outpost-waitlist.onrender.com/` permanently redirects (HTTP `301`) to `https://outpost-lemon-nu.vercel.app/` while preserving paths and query parameters (such as Twitter/UTM params).

## Render settings

1. Open your existing `outpost-waitlist` service on Render.
2. Under **Settings → Build & Deploy**:
   - **Branch:** `render-redirect`
   - **Build Command:** `echo ok` (or leave empty)
   - **Start Command:** `node server.mjs`
3. Trigger a manual deploy (or push to `render-redirect`).
