## Future file structure

- `schema/zmodel/` (source of truth)
- `schema/generated/kysely/` (types + query builders)
- `schema/generated/prisma`/ (schema for tools only; migrations disabled)
- `schema/generated/zod/`

- `db/migrations/kysely/` (versioned up/down)

- `src/scripts/` (apply/seed using RedwoodSDK scripts)
- `src/db/ `(Kysely client + small “db-compat” adapter)

### Moves v2

### Moves (updated)

* `migrations/kysely/*` → **REMOVED** (replaced by Prisma Migrate under `packages/db/prisma/migrations/<id>_<name>/`)

* `schema/zmodel/schema.zmodel` → `packages/db/zmodel/schema.zmodel`
* `schema/generated/kysely/*` → `packages/db/src/generated/kysely/*`
* `schema/generated/zod/*` → `packages/db/src/generated/zod/*`

* `types/database.ts` → `packages/db/src/generated/kysely/db.d.ts`

* `src/db-kysely.ts` → **REMOVED** (apps import types from `@acme/db/src/generated/kysely/db.d.ts`; if a client wrapper is needed, create `src/db/kysely.ts` that consumes those types)
* `src/db-compat.ts` → `src/db/compat.ts`
* `src/db.ts` → `src/db/index.ts`

* `src/models/user.ts` → **REMOVED** (use `@acme/db/src/generated/zod/models`)
* `src/models/credential.ts` → **REMOVED** (use `@acme/db/src/generated/zod/models`)
* `src/scripts/seed.ts` → `packages/db/prisma/seed/index.ts` *(idempotent seeds live with Prisma)*

**New (add these):**

* `packages/db/prisma/migrations/<id>_<name>/README.md` *(full normalized ZModel snapshot + diff + checksums)*
* `packages/db/prisma/migrations/<id>_<name>/semver.meta.json`
* `packages/db/src/generated/version.ts` *(exports `SCHEMA_VERSION`, `ZMODEL_SHA256`)*
* `packages/db/db/versionGuard.ts`
* `packages/db/scripts/semver-stamp.ts` *(optional deploy-time stamper)*

> If you’re not in a monorepo, drop the `packages/db/` prefix and keep the same structure at the repo root.


### Moves v1

* `migrations/kysely/0001_init.ts` → `db/migrations/kysely/0001_init.ts`
* `src/db-kysely.ts` → `src/db/kysely.ts`
* `src/db-compat.ts` → `src/db/compat.ts`
* `src/db.ts` → `src/db/index.ts`
* `src/models/user.ts` → `src/db/models/user.ts`
* `src/models/credential.ts` → `src/db/models/credential.ts`
* `types/database.ts` → `src/db/types.ts`  *(or `src/db/types/database.ts` if you prefer a subfolder)*

### Removes

* `scripts/migrate.ts` → **REMOVED** *(the ad-hoc Node runner)*
* `src/scripts/migrate.ts` → **REMOVED** *(the inline schema-creating script; migrations now live under `db/migrations/kysely/`)*

### Notes (implicit, no code)

* Keep `src/scripts/seed.ts` as-is (it will continue to seed via your `db` layer).
* After moving, you’ll need to update import paths in the codebase (e.g., `@/db/kysely`, `@/db/compat`, `@/db/models/...`, `@/db/types`).
* You’ll later add a new `src/scripts/apply-migrations.ts` (or similarly named) that **runs** the Kysely migrations from `db/migrations/kysely/`—separate task, not a move.

## Schema relationships

```mermaid
graph
  %% ===================== NODES =====================
  ZModel["ZModel v3 — source of truth<br/>zmodel/schema.zmodel<br/><code>@@semver(...)</code>"]:::source

  subgraph Tools
    ZGen["zenstack generate (v3)"]
    PMig["prisma migrate (dev/deploy)"]
    PGen["prisma generate"]
    SemVer["SemVer plugin<br/>(stamp INSERT, README snapshot, semver.meta.json)"]
    Codegen["Codegen runner<br/>(tools/codegen/run.ts)"]
  end

  subgraph Outputs
    PrismaSchema["Prisma schema<br/>prisma/schema.prisma"]:::artifact
    Migrations["Prisma migrations<br/>prisma/migrations/<id>_<name>"]:::artifact
    Docs["Per-migration README.md<br/>+ schema.zmodel.snapshot + diff<br/>+ semver.meta.json"]:::doc
    DrizzleSchema["Drizzle schema<br/>src/generated/drizzle/schema.ts"]:::artifact
    ZodSchema["Zod v4 models<br/>src/generated/zod/models.ts"]:::artifact
    PrismaClient["Prisma Client — optional"]:::artifact
  end

  %% ===================== FLOWS =====================
  ZModel -->|ZGen| PrismaSchema
  PrismaSchema -->|PMig| Migrations
  Migrations -->|SemVer| Docs

  %% Optional Prisma client
  PrismaSchema -.->|PGen| PrismaClient

  %% Direct codegen from ZModel
  ZModel -->|Codegen → drizzle target| DrizzleSchema
  ZModel -->|Codegen → zod4 target| ZodSchema

  %% ===================== STYLES =====================
  classDef source fill:#eef7ff,stroke:#5b9bd5,stroke-width:1.2px,color:#0b3d91;
  classDef artifact fill:#f7f7f7,stroke:#888,stroke-width:1px,color:#333;
  classDef doc fill:#fff7e6,stroke:#e0a64b,stroke-width:1px,color:#5c3b00;

  linkStyle default stroke:grey
```