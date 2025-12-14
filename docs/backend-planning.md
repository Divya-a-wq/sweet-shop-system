# Backend (planned): NestJS + TypeScript + Prisma + PostgreSQL

This folder is intentionally not scaffolded yet because Git/Node were not available in the current environment session.

## Scaffold (once Node.js is installed)
From the repo root:

1. Create NestJS app:
   - `npx --yes @nestjs/cli new backend --skip-git --package-manager npm`
2. Add Prisma:
   - `cd backend`
   - `npm i -D prisma`
   - `npm i @prisma/client`
   - `npx prisma init`
3. Point Prisma to PostgreSQL (from root `docker-compose.yml`):
   - Set `DATABASE_URL=postgresql://sweetshop:sweetshop@localhost:5432/sweetshop?schema=public`
4. Run first migration:
   - `npx prisma migrate dev -n init`

## Testing
- Unit tests: service/domain logic
- Integration tests: controllers + db (using a test database)

## Auth
- JWT auth with role-based authorization for admin-only endpoints.
