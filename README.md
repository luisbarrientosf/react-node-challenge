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
    components/             # header (health badges), footer, connection error
    features/health/        # health check slice (backend and database status)
    features/posts/         # posts slice, filter, list and form
```

## Deployment (online demo)

| Part | Where |
| --- | --- |
| Frontend | Vercel (root directory `frontend`) |
| Backend | Google Cloud Run, built from [`backend/Dockerfile`](backend/Dockerfile) |
| Database | Supabase PostgreSQL |

### Database URLs (Supabase)

Cloud Run has no IPv6 egress, so use Supabase's **pooler** (Connect > Connection string), not the direct connection:

- **Runtime** (`DATABASE_URL` on Cloud Run): transaction pooler, port `6543`, with `?sslmode=no-verify` (TLS on; node-postgres does not trust Supabase's CA by default).
- **Migrations**: session pooler, port `5432`, with `?sslmode=require`.

### Backend on Cloud Run

Run once from [Cloud Shell](https://shell.cloud.google.com) (gcloud is already signed in there), with billing enabled on the project:

```bash
gcloud config set project <PROJECT_ID>
gcloud services enable run.googleapis.com cloudbuild.googleapis.com \
  artifactregistry.googleapis.com secretmanager.googleapis.com

git clone https://github.com/luisbarrientosf/react-node-challenge
cd react-node-challenge/backend

# 1. Create the tables in Supabase (session pooler URL)
npm ci
DATABASE_URL='<SESSION_POOLER_URL>?sslmode=require' npx prisma migrate deploy

# 2. Store the runtime URL as a secret (transaction pooler URL)
printf '%s' '<TRANSACTION_POOLER_URL>?sslmode=no-verify' | \
  gcloud secrets create database-url --data-file=-
PROJECT_NUMBER=$(gcloud projects describe "$(gcloud config get-value project)" --format='value(projectNumber)')
SA="${PROJECT_NUMBER}-compute@developer.gserviceaccount.com"
gcloud secrets add-iam-policy-binding database-url \
  --member="serviceAccount:$SA" --role=roles/secretmanager.secretAccessor
gcloud projects add-iam-policy-binding "$(gcloud config get-value project)" \
  --member="serviceAccount:$SA" --role=roles/run.builder

# 3. Build and deploy
gcloud run deploy react-node-challenge-api \
  --source . \
  --region southamerica-west1 \
  --allow-unauthenticated \
  --max-instances 2 \
  --set-secrets DATABASE_URL=database-url:latest \
  --set-env-vars FRONTEND_URL=https://react-node-challenge.vercel.app
```

The command prints the service URL; `<SERVICE_URL>/api/health` should answer `{"status":"ok","database":"up"}`. `FRONTEND_URL` accepts several origins separated by commas (in gcloud, write `--set-env-vars "^@^FRONTEND_URL=https://a.app,https://b.app"`).

To redeploy after changes: `git pull` and run step 3 again. When a change adds a Prisma migration, run step 1 first.

### Frontend on Vercel

In the Vercel project, set `VITE_API_URL=<SERVICE_URL>/api` (Settings > Environment Variables) and redeploy: Vite reads it at build time.
