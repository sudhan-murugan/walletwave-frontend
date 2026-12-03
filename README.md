# WalletWave: Frontend

React app for WalletWave, a digital wallet where users top up a balance and send money to each other.

Backend: [walletwave-backend](https://github.com/sudhan-murugan/walletwave-backend)

> Work in progress. Scaffold, auth, wallet pages, history, analytics, tests and deployment setup are done.

## Tech stack

React 19, Vite, React Router, Axios, Recharts, Vitest, React Testing Library

## Setup

Requires Node.js 22.22+ (22.x) or 24.11+.

```bash
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run the tests |
| `npm run lint` | Check code with oxlint |

## Environment variables

| Name | Purpose |
| --- | --- |
| `VITE_API_URL` | Backend address, without a trailing slash |

## Deployment (Render)

[render.yaml](render.yaml) describes a free static site. Deploy the [backend](https://github.com/sudhan-murugan/walletwave-backend) first, because the build needs its URL.

1. In the Render dashboard: **New > Blueprint**, pick this repository, and apply it.
2. When asked for `VITE_API_URL`, enter the API's URL without a trailing slash.
3. Set the backend's `CLIENT_URL` to this site's URL, or the browser will block its requests (CORS).

`VITE_API_URL` is built into the files, so changing it needs a new deploy. The build stops if it is missing.

## Structure

```
src/pages        one component per page
src/components   reusable UI pieces
src/context      shared state (AuthProvider)
src/services     API calls (axios)
src/routes       route guards
src/hooks        custom hooks
src/utils        money and date formatting
src/test         automated tests
```
