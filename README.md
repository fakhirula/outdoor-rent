# Outdoor Rent Frontend

A Bun + React + Tailwind frontend for Outdoor Rent, styled as an e-commerce + booking experience and fully UUID-aware.

## Folder Structure (Best Practice)

- `src/`
	- `app/` (optional shared app-level utilities)
	- `components/` reusable UI building blocks
		- `Header.tsx`, `Catalog.tsx`, `BookingPanel.tsx`, ...
	- `pages/` route-level views
		- `Home.tsx` (catalog + booking + payment)
		- `Auth/Login.tsx` (login/logout)
		- `Rentals/List.tsx` (my rentals)
		- `Rentals/Detail.tsx` (rental detail + payment)
	- `lib/` framework-agnostic helpers
		- `auth.tsx` (AuthProvider, `useAuth()`)
		- `env.ts` (reads `BUN_PUBLIC_API_BASE_URL`)
	- `types/` (domain types if needed)
	- `api.ts` (API client + interfaces)
	- `APITester.tsx` (debug UI at `/debug`)
	- `frontend.tsx` (React entry)
	- `index.html`, `index.css` (shell + global styles)
	- `tailwind.css` → built to `src/tw.css`

This structure separates route pages from reusable components and centralizes environment/auth logic.

## Environment

The frontend reads the backend base URL from an environment variable, not from local storage:

- `BUN_PUBLIC_API_BASE_URL` (required)

Examples:

```bash
# Development
BUN_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1 bun run dev

# Tailwind (watch)
bun run tw:watch

# Build
BUN_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1 bun run build
```

`bunfig.toml` and the build command include `BUN_PUBLIC_*` variables for the browser bundle.

## Scripts

- `bun run dev` — start dev server (with HMR)
- `bun run tw:watch` — build Tailwind in watch mode (outputs `src/tw.css`)
- `bun run build` — build Tailwind + bundle to `dist/`

## Routing

Uses `react-router-dom` to provide routes:

- `/` — Home (Catalog + booking + payment quick flow)
- `/login` — Login page
- `/rentals` — My rentals list
- `/rentals/:uuid` — Rental detail + payment
- `/debug` — API Tester

## Notes

- Auth tokens are stored in localStorage; the shared `ApiClient` attaches `Authorization` headers when present.
- UUID endpoints are used for item/rental/payment detail and creation.
- Tailwind components (`btn-primary`, `card`, `input`, `label`) provide consistent styling.
