# Local HTTPS for Development (to remove Chrome “Not secure”)

Your browser shows **Not secure** when the site is served over **HTTP** (for example `http://127.0.0.1:5173`).
To remove the banner locally, run the dev server over **HTTPS**.

This repo does **not** currently have a guaranteed HTTPS dev setup, so this guide provides a repo-local, self-signed approach.

## Important
- This is **only for local development**.
- For hosting/production, HTTPS must be enabled by the hosting provider (Cloudflare Pages/Vercel/Netlify/etc.).

## 1) Generate a local certificate (Windows-friendly)
We’ll create cert files inside `./.certs` so they’re kept with the repo.

### Option A (recommended): Using OpenSSL
1. Install OpenSSL (if you don’t have it): `winget install OpenSSL.OpenSSL`.
2. In PowerShell from the repo root:

```powershell
cd d:\REACT\project
mkdir .certs 2>$null

# Generate key + certificate valid for 365 days
openssl req -x509 -newkey rsa:2048 -nodes -keyout .certs/dev.key -out .certs/dev.crt -days 365 -subj "/C=US/ST=Dev/L=Local/O=Dev/OU=Dev/CN=localhost"

# (Optional) You can regenerate with SANs if needed; most browsers still accept this for localhost.
```

## 2) Trust the certificate in your browser
A self-signed cert is not trusted by default.

### Chrome / Edge trust
You must import `.certs/dev.crt` into Windows trusted root store:
1. Double-click `./.certs/dev.crt`
2. Install Certificate...
3. Place all certificates in the following store: **Trusted Root Certification Authorities**

## 3) Run Vite with HTTPS
Start dev server:

```powershell
npm run dev -- --host 127.0.0.1 --port 5173
```

Then open with HTTPS:
- `https://127.0.0.1:5173`

## Note about this repo
Your current Vite config is SSR-focused via `@lovable.dev/vite-tanstack-config` and may not support `server.https` options safely.
If HTTPS still doesn’t start after cert creation, tell me and I will implement the HTTPS dev setup in a way that matches your Vite/TanStack wrapper (so it won’t break builds).

