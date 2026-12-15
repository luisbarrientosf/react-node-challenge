# Backend

NestJS + Prisma 7 + PostgreSQL. See the [root README](../README.md) for setup.

- All routes are served under `/api`.
- `PrismaService` is global: inject it in any service.
- The Prisma client is generated into `src/generated/prisma` (git-ignored) on `npm install` or `npm run prisma:generate`.
