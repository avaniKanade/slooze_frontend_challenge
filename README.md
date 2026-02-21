# Commodities Management (Slooze)

React + TypeScript frontend for the Commodities Management System with role-based access, light/dark mode, and Apollo Client ready for GraphQL.

---

## 📤 Submission

### Run locally

```bash
npm install && npm run dev
```

Then open **http://localhost:3000**.

### Share your code

- **GitHub:** Push this repo to GitHub. Ensure `.gitignore` is in place so `node_modules` and `dist` are not committed.
- **CodeSandbox:** Import the GitHub repo at [codesandbox.io](https://codesandbox.io) (File → Import from GitHub), or create a new project and paste the `src` and config files.
- **StackBlitz:** Import from GitHub at [stackblitz.com](https://stackblitz.com) (Click “Import project” → GitHub).

### Deploy (optional)

- **Vercel:** Connect your GitHub repo at [vercel.com](https://vercel.com). Build command: `npm run build`, output: `dist`. `vercel.json` is included for SPA routing.
- **Netlify:** Connect the repo at [netlify.com](https://netlify.com). Build command and publish directory are set in `netlify.toml`.

---

## Tech stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, React Router, Apollo Client
- **Backend (to be added):** NestJS, GraphQL, Prisma

## Features

- **Login** – Email/password auth with session storage; demo users when backend is unavailable
- **Role-based access** – Manager vs Store Keeper; Dashboard is Manager-only
- **Dashboard** – Manager-only stats view (wire for your API)
- **View products** – List products (mock data until GraphQL)
- **Add/Edit products** – Forms for create/update (wire to API)
- **Light/Dark mode** – Toggle with `localStorage` persistence
- **Role-based UI** – Nav menu and actions show/hide by role; router guards block unauthorized routes

### Demo login (mock auth)

When the backend is not running, use:

| Email             | Password  | Role        |
|------------------|-----------|-------------|
| manager@test.com | manager1  | Manager     |
| store@test.com   | store1    | Store Keeper|

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` – Start dev server (port 3000)
- `npm run build` – Production build
- `npm run preview` – Preview production build

## Backend integration

1. **Auth:** Implement `POST /api/auth/login` (or point proxy to NestJS) returning `{ user, token, expiresAt? }`. Until then, mock login is used for the demo users above.
2. **GraphQL:** Run NestJS on port 4000; Vite proxies `/graphql` and `/api` to it.
3. **Products:** Add GraphQL queries/mutations or REST `GET/POST/PUT /api/products` and replace mock data in `ProductList` and `ProductForm`.

## Role rules

| Feature           | Manager | Store Keeper |
|-------------------|--------|--------------|
| Login             | ✅     | ✅           |
| Dashboard         | ✅     | ❌           |
| View Products     | ✅     | ✅           |
| Add/Edit Products | ✅     | ✅           |
| Role-based UI     | ✅     | ✅           |
