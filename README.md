# Sweet Shop Management System (TDD Kata)
Full-stack Sweet Shop Management System: NestJS REST API + React SPA.

## Stack
- Backend: NestJS + TypeScript + Prisma
- Database: PostgreSQL (via `docker-compose.yml`)
- Backend tests: Jest (unit) + Supertest (e2e)
- Frontend: React + TypeScript (Vite)
- Frontend tests: Vitest + React Testing Library

## Project structure
- `backend/` NestJS API (`/api/*`)
- `frontend/` React SPA
- `docs/` notes (including `docs/ai-usage.md`)

## Prereqs
- Node.js + npm
- Docker Desktop (for PostgreSQL)

Note for PowerShell: if `npm` is blocked by execution policy, use `npm.cmd` / `npx.cmd`.

## Setup (local)
1) Start PostgreSQL
```pwsh
docker compose up -d
```
If that fails, make sure Docker Desktop is running.

2) Backend env
- Copy `backend/.env.example` to `backend/.env` and adjust values.

3) Run migrations + seed admin
```pwsh
npm.cmd --prefix backend run prisma:migrate
npm.cmd --prefix backend run prisma:seed
```

4) Start backend API
```pwsh
npm.cmd --prefix backend run start:dev
```
API base: `http://localhost:3000/api`

5) Frontend env
- Copy `frontend/.env.example` to `frontend/.env.local` (optional) and set `VITE_API_URL`.

6) Start frontend
```pwsh
npm.cmd --prefix frontend run dev
```

## API endpoints
Auth:
- `POST /api/auth/register`
- `POST /api/auth/login`

Sweets (JWT required):
- `POST /api/sweets`
- `GET /api/sweets`
- `GET /api/sweets/search`
- `PUT /api/sweets/:id`
- `DELETE /api/sweets/:id` (admin only)

Inventory (JWT required):
- `POST /api/sweets/:id/purchase`
- `POST /api/sweets/:id/restock` (admin only)

## Tests
Backend unit tests:
```pwsh
npm.cmd --prefix backend test
```
Backend e2e tests (requires Postgres running + migrations):
```pwsh
npm.cmd --prefix backend run test:e2e
```
Frontend tests:
```pwsh
npm.cmd --prefix frontend test
```

## AI usage / co-authorship
See `docs/ai-usage.md`. For any commit where AI was used, add a `Co-authored-by:` trailer.
