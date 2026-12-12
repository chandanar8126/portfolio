# Chandana R — Portfolio

Full-stack + AI/ML portfolio for **Chandana R** (Bengaluru). React (Vite + Tailwind) frontend and a small Express backend for the contact form (SMTP via Nodemailer).

## Monorepo layout

```text
portfolio/
├── frontend/            # React + Vite + Tailwind site
│   ├── public/          # Static files served as-is (favicon, Hero_Image.png, Chandana_R.pdf)
│   └── src/
│       ├── assets/      # Bundled images/video imported by components
│       ├── components/  # Page sections (Hero, About, Projects, Contact, …)
│       └── data/
│           └── portfolioData.js  # ← edit copy/links here, not in components
├── backend/             # Express API (`POST /api/contact`, `GET /api/projects`)
│   └── src/index.js
├── vercel.json          # Vercel Services config (frontend + backend, one project)
├── package.json         # npm workspaces + orchestration scripts
└── .env.example         # Required environment variables (copy to .env)
```

> Content convention: all names, links, bios, project copy, and resume URLs live in
> `frontend/src/data/portfolioData.js`. Components must read from it instead of
> hardcoding duplicate strings.

## Prerequisites

- Node.js 20+ (`cat .nvmrc`), npm 10+
- No secrets are committed. Copy `.env.example` to `.env` and fill in SMTP / EmailJS values.

## Quick start

```bash
# install (workspaces — single lockfile at repo root)
npm install

# run both apps
npm run dev
# frontend only: npm run dev:frontend   # http://localhost:5173
# backend only:  npm run dev:backend    # http://localhost:4000

# production build + serve via backend static hosting
npm run build
npm start
```

## Environment

| Var | Where | Purpose |
| --- | ----- | ------- |
| `PORT` | backend | API listen port (default `4000`) |
| `CORS_ORIGIN` | backend | Allowed origins, comma-separated (e.g. `http://localhost:5173`) |
| `SMTP_HOST/PORT/USER/PASS/FROM` | backend | Nodemailer transport |
| `CONTACT_TO` | backend | Inbox for contact-form mail |
| `VITE_EMAILJS_*` | frontend | Optional direct EmailJS send; when unset the form falls back to `mailto:` |
| `VITE_API_URL` | frontend | Backend base URL when the API is hosted separately |

## Scripts

| Command | Description |
| ------- | ----------- |
| `npm run dev` | Frontend + backend concurrently |
| `npm run build` | `vite build` → `frontend/dist/` (gitignored, served by backend in prod) |
| `npm start` | Start Express (serves `frontend/dist` when present) |
| `npm run lint` | ESLint over the frontend |

## Deploy to Vercel

The repo deploys as **one** Vercel project using
[Vercel Services](https://vercel.com/docs/services):

- `frontend` service → Vite static build from `frontend/`.
- `backend` service → Express app from `backend/`, running as a Vercel Function.
- `vercel.json` routes `/api/*` and `/health` to the backend and everything else
  to the frontend. Both share one domain, so no CORS setup or separate API URL.

```bash
npx vercel login        # one-time, opens browser OAuth
npx vercel              # preview deployment
npx vercel --prod       # production deployment
```

Then add the backend env vars in **Project → Settings → Environment Variables**
(or `npx vercel env add SMTP_HOST` …):

| Var | Purpose |
| --- | ------- |
| `SMTP_HOST/PORT/USER/PASS/FROM` | Nodemailer transport for the contact form |
| `CONTACT_TO` | Inbox that receives contact-form mail |
| `CORS_ORIGIN` | Optional; leave unset when the API is on the same domain |
| `VITE_EMAILJS_*` | Optional client-side EmailJS send; unset → form falls back to `mailto:` |

Redeploy after changing variables (`npx vercel --prod`) so the function picks
them up. Vercel serves the static build from its CDN; `express.static()` is
ignored there, which is expected.

> Windows note: if the CLI fails with `EPERM: operation not permitted, symlink`,
> enable Developer Mode (Settings → For developers) or run the deploy from an
> elevated terminal — the CLI symlinks its local build-tools cache.

## Notes for maintainers

- `frontend/dist/` and `node_modules/` are build artifacts — never commit them.
- Resume canonical path is `/Chandana_R.pdf` (`frontend/public/Chandana_R.pdf`). Do not add per-person duplicates under `src/assets/`.
- Images: imports in `src/assets/` get hashed by Vite; files in `public/` are served verbatim. Don't keep the same file in both.
- Backend serves the built frontend only if `frontend/dist/index.html` exists; otherwise it runs API-only (dev) and returns JSON 404s for unknown `/api/*` routes.
