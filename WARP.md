# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Repo status (important)
This repository is currently a scaffold/skeleton for a TDD kata. As of the latest commit in this repo, `backend/` and `frontend/` contain only planning READMEs (no app code yet). If a task involves implementing features, you will likely need to scaffold the apps first (commands below).

## Top-level layout
- `backend/`: planned REST API service (NestJS + TypeScript + Prisma).
- `frontend/`: planned SPA (React + TypeScript via Vite).
- `docker-compose.yml`: local PostgreSQL for development.
- `scripts/dev-prereqs.ps1`: optional Windows helper to install Git + Node.js LTS via winget.
- `docs/`: reserved for design notes/ADRs/screenshots (currently empty).

## Common commands (current repo)
### Database (PostgreSQL via Docker)
From repo root:
- Start DB: `docker compose up -d`
- Stop DB: `docker compose down`

DB connection values from `docker-compose.yml`:
- host: `localhost`
- port: `5432`
- db: `sweetshop`
- user: `sweetshop`
- password: `sweetshop`

### Install dev prerequisites (Windows)
From repo root (PowerShell):
- `./scripts/dev-prereqs.ps1`

## Scaffolding commands (once Node.js is available)
These commands are documented in the per-package READMEs.

## Build / lint / test commands
This repo does not yet include `backend/package.json` or `frontend/package.json` (the apps are not scaffolded yet), so there are no authoritative build/lint/test commands to run right now.
Once the apps are scaffolded, prefer reading the npm scripts from:
- `backend/package.json`
- `frontend/package.json`

If you add or standardize scripts (build, lint, unit tests, e2e tests, running a single test), update this section to reflect the actual scripts in the repo.

### Backend scaffold (NestJS + Prisma)
From repo root:
1. Create NestJS app in `backend/`:
   - `npx --yes @nestjs/cli new backend --skip-git --package-manager npm`
2. Add Prisma:
   - `cd backend`
   - `npm i -D prisma`
   - `npm i @prisma/client`
   - `npx prisma init`
3. Configure Prisma to use the local Postgres from `docker-compose.yml`:
   - set `DATABASE_URL=postgresql://sweetshop:sweetshop@localhost:5432/sweetshop?schema=public`
4. Run the first migration:
   - `npx prisma migrate dev -n init`

### Frontend scaffold (Vite + React + TypeScript)
From repo root:
1. Create Vite app in `frontend/`:
   - `npm create vite@latest frontend -- --template react-ts`
2. Install deps and run dev server:
   - `cd frontend`
   - `npm install`
   - `npm run dev`

## High-level architecture (intended)
### System overview
The goal is a full-stack system with:
- Authentication: registration/login using JWT.
- Protected CRUD endpoints for “sweets”.
- Inventory operations (purchase/restock) with admin-only actions.
- Search/filtering (name/category/price range).

### API surface (target)
Auth:
- `POST /api/auth/register`
- `POST /api/auth/login`

Sweets (protected):
- `POST /api/sweets`
- `GET /api/sweets`
- `GET /api/sweets/search`
- `PUT /api/sweets/:id`
- `DELETE /api/sweets/:id` (admin only)

Inventory (protected):
- `POST /api/sweets/:id/purchase`
- `POST /api/sweets/:id/restock` (admin only)

### Backend (planned)
- Framework: NestJS (TypeScript), REST controllers.
- Data layer: Prisma ORM against PostgreSQL.
- Auth: JWT auth with role-based authorization (admin-only endpoints).
- Testing approach (conceptual): unit tests for service/domain logic, integration tests for controllers + DB.

### Frontend (planned)
- Framework: React + TypeScript (Vite).
- UI features (target): register/login, sweets dashboard with search/filter, purchase disabled when quantity is 0, admin UI for add/update/delete.

## Repo conventions
- `.editorconfig` enforces LF line endings and trims trailing whitespace (except Markdown).