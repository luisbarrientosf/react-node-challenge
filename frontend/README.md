# Frontend

Vite + React + TypeScript + Redux Toolkit. See the [root README](../README.md) for setup.

- Store: `src/app/store.ts`. Use the typed hooks from `src/app/hooks.ts`.
- One folder per feature under `src/features/`.
- API calls go through `src/api/client.ts`. Base URL comes from `VITE_API_URL` (default `/api`, proxied to the backend by Vite in dev).
