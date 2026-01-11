# Base stage
FROM node:22 AS base
WORKDIR /usr/src/app

# Enable Corepack and pin pnpm version
RUN corepack enable \
  && corepack prepare pnpm@10.26.1 --activate

# Copy lockfile first for caching
COPY pnpm-lock.yaml package.json ./
RUN pnpm fetch --prod

# Development stage
FROM base AS development
COPY . .
RUN pnpm install
USER node

# Build stage
FROM base AS build
COPY --from=development /usr/src/app/node_modules ./node_modules
COPY . .
ENV NODE_ENV=production
RUN pnpm build

# Production stage
FROM node:22-alpine AS production
WORKDIR /usr/src/app

# Enable Corepack in runtime image too
RUN corepack enable \
  && corepack prepare pnpm@10.26.1 --activate

COPY --from=build /usr/src/app/node_modules ./node_modules
COPY --from=build /usr/src/app/dist ./dist

EXPOSE 3000
USER node

CMD ["node", "dist/main.js"]

