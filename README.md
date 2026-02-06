# Turborepo Fullstack POC

A monorepo setup using Turborepo with:
- **Next.js** frontend
- **Fastify** backend (Lambda-deployable)
- **Shared TypeScript types** between FE/BE

## Structure

```
turborepo-fullstack/
├── apps/
│   ├── web/          # Next.js frontend
│   └── api/          # Fastify backend
├── packages/
│   ├── shared-types/ # Shared TypeScript types
│   └── tsconfig/     # Shared TypeScript configs
├── turbo.json        # Turborepo config
└── pnpm-workspace.yaml
```

## Quick Start

```bash
# Install dependencies
pnpm install

# Run both FE and BE in dev mode
pnpm dev

# Build everything
pnpm build

# Type check
pnpm type-check
```

## Apps

### Web (Next.js Frontend)
- Port: 3000
- Uses shared types from `@repo/shared-types`
- API client with full type safety

### API (Fastify Backend)
- Port: 3001
- REST API with typed routes
- Lambda-ready via `serverless.yml`

## Shared Types

The `@repo/shared-types` package contains:
- Entity types (User, Item)
- API response types
- Input/output DTOs
- Type guards

```typescript
// Used in both FE and BE
import type { User, ApiResponse, CreateUserInput } from '@repo/shared-types';
```

## Lambda Deployment

```bash
cd apps/api
pnpm lambda:build
pnpm lambda:deploy
```

## Pros

- **Single repo** - All code in one place
- **Atomic changes** - Update types + FE + BE in one commit
- **Build caching** - Turborepo caches builds
- **Easy local dev** - One command starts everything

## Cons

- **Learning curve** - Turborepo/monorepo patterns
- **Deploy complexity** - Need to handle partial deploys
- **Scale** - Large teams may want more isolation
