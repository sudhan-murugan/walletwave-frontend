# WalletWave: Frontend

React app for WalletWave, a digital wallet where users top up a balance and send money to each other.

Backend: [walletwave-backend](https://github.com/sudhan-murugan/walletwave-backend)

> Work in progress. Scaffold, auth, wallet pages, history, analytics and tests are done.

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
