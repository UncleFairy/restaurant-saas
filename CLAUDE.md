# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Monorepo Structure

This is a monorepo for a restaurant SaaS platform:

- **Root** — shared tooling only (ESLint, Prettier, TypeScript base config). No application code lives here.
- **`services/`** — backend Node.js services (currently `restaurant-service`)
- **`apps/`** _(planned)_ — frontend React apps; ESLint is pre-configured for `apps/**/*.{ts,tsx}`

Each service has its own `package.json`, `tsconfig.json`, and `node_modules`. Run commands from inside the service directory, not from the root.

## Commands

### Root (formatting & linting across all packages)
```bash
npm run format        # Prettier write
npm run format:check  # Prettier check
npm run lint          # ESLint
npm run lint:fix      # ESLint with auto-fix
```

### `services/restaurant-service`
Prisma commands require `DATABASE_URL` in a `.env` file at the service root.

```bash
# From services/restaurant-service/
npx prisma migrate dev          # Apply migrations (dev)
npx prisma migrate deploy       # Apply migrations (prod)
npx prisma generate             # Regenerate Prisma client
npx prisma studio               # Open Prisma Studio
```

## Key Conventions

- **TypeScript**: ES2022 target, `strict: true`, `moduleResolution: NodeNext`. Services use `"type": "module"` (ESM). Root config files (`.cjs`, `.js`) are CommonJS.
- **Prettier**: single quotes, semi, 100-char print width, trailing commas everywhere.
- **Prisma config**: `prisma.config.ts` (not `schema.prisma`) is the entry point for migrations. The generated client outputs to `generated/prisma/` (not the default location).
- **Database**: PostgreSQL. Schema is at `services/restaurant-service/prisma/schema.prisma`.
