# WalletWave: Frontend

React app for WalletWave, a digital wallet where users top up a balance, send money to each other, and see their history and spending.

- **Backend:** [walletwave-backend](https://github.com/sudhan-murugan/walletwave-backend). Its README explains [how transfers stay safe](https://github.com/sudhan-murugan/walletwave-backend#how-transfers-stay-safe).
- **Live demo:** https://walletwave-2twq.onrender.com
- **Live API docs:** https://walletwave-api.onrender.com/api/docs

The free hosting sleeps when idle, so the first request can take up to a minute.

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 19, plain responsive CSS |
| Build | Vite |
| Routing | React Router |
| Data | Axios, React Context |
| Charts | Recharts |
| Tests | Vitest, React Testing Library |
| Deployment | Render static site |

## Features

- **Register and log in.** The session survives a page reload, and an expired token logs the user out.
- **Dashboard:** balance, a chart of money sent in the last 30 days (with a table view), and recent transactions.
- **Send money:** enter the recipient's email, amount and note, confirm the recipient's name, then send.
- **Top up**, with the new balance shown straight away.
- **Transaction history** with type and date filters and pagination. The filters live in the URL, so reload, bookmarks and the Back button keep them.
- **Profile:** change your name.
- Loading, empty and error states on every page, and a layout that works from 360px wide.

## Architecture

```mermaid
flowchart LR
    Pages --> Hooks[useApi / useForm]
    Pages --> Ctx[AuthContext]
    Hooks --> Services
    Ctx --> Services
    Services --> Axios[api.js: axios + JWT interceptor] -->|HTTPS| API[(WalletWave API)]
```

- **Auth state** lives in [AuthContext](src/context/AuthContext.jsx), shared through React Context. On load it checks a saved token with `GET /api/auth/me`. If the server is unreachable it keeps the token and offers a retry, instead of logging the user out.
- **One axios instance** ([api.js](src/services/api.js)) adds the JWT to every request. When the server rejects the current token, it ends the session.
- **Route guards:** [ProtectedRoute](src/routes/ProtectedRoute.jsx) sends guests to login and back to the page they wanted afterwards. [RoleRoute](src/routes/RoleRoute.jsx) limits a route to one role. These guards only shape the user experience; the API enforces the real security.
- **Hooks:** [useApi](src/hooks/useApi.js) loads data and tracks loading and error states, ignoring replies that arrive too late. [useForm](src/hooks/useForm.js) handles form state, submission and field errors.

### Handling money in the browser

- **Amounts stay strings** from the API to the screen and are formatted with `Intl.NumberFormat`. JavaScript numbers are used only for chart bar heights.
- **A payment cannot be sent twice by fast clicking.** React disables the button only at the next render, so `useForm` also uses a `useRef` guard that blocks a second submit immediately. A test checks this.
- **A lost reply is not reported as a failure.** If the server doesn't answer, the money may still have moved, so the page says to check the balance before trying again.
- **Send Money has a confirmation step** that shows the recipient's name, so money doesn't go to a mistyped email.

## Running locally

Requires Node.js 22.22+ (22.x) or 24.11+, and the [backend](https://github.com/sudhan-murugan/walletwave-backend) running.

```bash
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm test` | Run the tests |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Check code with oxlint |

## Environment variables

| Name | Purpose |
| --- | --- |
| `VITE_API_URL` | Backend address, without a trailing slash, e.g. `http://localhost:5000` |

Vite builds this value into the JavaScript files, so it must never be a secret. The production build stops if it is missing.

## Tests

```bash
npm test
```

16 tests with Vitest and React Testing Library render the whole app with the network mocked. They cover:

- **Auth:** login and redirect, errors, session restore, logout, and the server being unreachable.
- **Send Money:** the confirmation step, the double-submit guard, validation, insufficient balance, and a lost reply.
- **History:** Singapore time, filters returning to page 1, and the empty state.

## Deployment (Render)

[render.yaml](render.yaml) describes a free static site. Deploy the [backend](https://github.com/sudhan-murugan/walletwave-backend) first, because the build needs its URL.

1. In the Render dashboard: **New > Blueprint**, pick this repository, and apply it.
2. When asked for `VITE_API_URL`, enter the API's URL without a trailing slash.
3. Set the backend's `CLIENT_URL` to this site's URL, or the browser will block its requests (CORS).

`VITE_API_URL` is built into the files, so changing it needs a new deploy.

## Project structure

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
