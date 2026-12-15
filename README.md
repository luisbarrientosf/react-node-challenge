# React + Node challenge

Monorepo with two apps:

| Folder | Stack |
| --- | --- |
| [`frontend/`](frontend) | Vite + React 19 + TypeScript + Redux Toolkit + Tailwind CSS 4 |
| [`backend/`](backend) | NestJS + Prisma 7 + PostgreSQL |

## Requirements

- Node.js 22 or newer and npm
- PostgreSQL 16 (the easiest way is Docker, see below)

## Getting started

### 1. Database

```bash
docker compose up -d
```

This starts PostgreSQL on `localhost:5432` with user `postgres`, password `postgres` and database `react_node_challenge`. If you already have PostgreSQL installed, create that database and adjust `DATABASE_URL` in `backend/.env`.

### 2. Backend (http://localhost:3000/api)

```bash
cd backend
cp .env.example .env     # Windows PowerShell: Copy-Item .env.example .env
npm install              # also runs `prisma generate`
npx prisma migrate dev   # creates the tables (posts)
npm run start:dev
```

Check it at http://localhost:3000/api/health, which answers `{"status":"ok","database":"up"}` when the database is reachable.

#### Posts API

| Method | Route | Returns |
| --- | --- | --- |
| `GET` | `/api/posts` | Every post |
| `POST` | `/api/posts` | The created post. Body: `{ "name": string, "description": string }` |
| `DELETE` | `/api/posts/:id` | The deleted post (404 if it does not exist) |

A post looks like `{ "id": 1, "name": "...", "description": "...", "createdAt": "...", "updatedAt": "..." }`. Bodies are validated: both fields are required, `name` up to 100 characters and `description` up to 500.

### 3. Frontend (http://localhost:5173)

```bash
cd frontend
npm install
npm run dev
```

In development Vite proxies `/api/*` to the backend, so no CORS setup is needed. The home page shows the backend status and the posts view: a name filter (applied locally with Buscar), the posts table with Eliminar, and the form to create a post. The post list is fetched only once per page load.

Styles are Tailwind CSS 4 only (via `@tailwindcss/vite`); the theme tokens and the shared `field` / `btn-*` utilities live in `src/index.css`. The layout is responsive: on phones the posts table becomes a stacked list and the form fields stack.

## Useful scripts

| Where | Command | What it does |
| --- | --- | --- |
| backend | `npm run start:dev` | API with hot reload |
| backend | `npm run prisma:migrate` | Create and apply a migration after editing `prisma/schema.prisma` |
| backend | `npm run prisma:studio` | Browse the database |
| backend | `npm test` / `npm run test:e2e` | Unit tests / e2e tests (e2e needs the database) |
| frontend | `npm run dev` | Dev server |
| frontend | `npm run build` | Production build |
| frontend | `npm test` | Unit tests |

## Project structure

```
backend/
  prisma/schema.prisma      # Prisma models
  prisma.config.ts          # Prisma CLI config (reads DATABASE_URL from .env)
  src/
    main.ts                 # bootstrap: /api prefix, CORS
    app.module.ts
    prisma/                 # PrismaService (global module)
    health/                 # GET /api/health
    posts/                  # GET, POST /api/posts, DELETE /api/posts/:id
frontend/
  src/
    api/client.ts           # fetch wrapper (VITE_API_URL, defaults to /api)
    app/store.ts            # Redux store
    app/hooks.ts            # typed useAppDispatch / useAppSelector
    features/health/        # example slice + component
    features/posts/         # posts slice, filter, list and form
```

New features go in `backend/src/<feature>/` (module, controller, service) and `frontend/src/features/<feature>/` (slice + components).

## Claude Code skill

[`.claude/skills/design-taste-frontend`](.claude/skills/design-taste-frontend) is a copy of [taste-skill](https://github.com/Leonxlnx/taste-skill) 2.5.1 (MIT, upstream commit `952435f`), used as the design reference for the frontend. Claude Code picks it up automatically when working in this repo.
