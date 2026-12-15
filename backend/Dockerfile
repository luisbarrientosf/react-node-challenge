# Production image for the NestJS API (used by Cloud Run).

# ---- build ----
FROM node:22-slim AS build
WORKDIR /app

COPY package.json package-lock.json prisma.config.ts ./
COPY prisma ./prisma
# npm ci runs `prisma generate` (postinstall), which only needs the schema.
RUN npm ci

COPY tsconfig.json tsconfig.build.json nest-cli.json ./
COPY src ./src
RUN npm run build && npm prune --omit=dev --ignore-scripts

# ---- runtime ----
FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production

COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist

USER node
# Cloud Run sets PORT (8080 by default); main.ts reads it.
EXPOSE 8080
CMD ["node", "dist/main.js"]
