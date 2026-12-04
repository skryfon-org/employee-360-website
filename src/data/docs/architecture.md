---
title: Architecture
description: How the API, worker, portals and data stores fit together.
section: Core concepts
order: 4
source: docs/architecture.md
---

Employee360 is a headless Go API (`/api/v1`, JWT auth) plus two React single-page apps, the admin portal and the employee portal. The portals consume the API through a typed client generated from its OpenAPI spec.

```text
clients/admin ─┐                         ┌─ PostgreSQL (all tenant data, River job queue)
clients/employee ─┼─ packages/api-client ─► backend/cmd/api ─┤
               │   (Axios + TanStack Query) │                   └─ Redis (optional: counters/cache)
packages/ui ───┘                         backend/cmd/worker ── SMTP (transactional email outbox)
```

## Tech stack

| Layer    | Technology                                                                                                                            |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Backend  | Go, Gin, GORM with PostgreSQL, golang-migrate, River (job queue), JWT, Viper, Zerolog, optional Redis, Clean Architecture             |
| Frontend | React, TypeScript, Vite, Tailwind CSS, TanStack Query, Zustand, React Hook Form with Zod, Orval-generated API client, pnpm workspaces |

## Key properties

- **Tenant isolation.** Every row is scoped by `tenant_id`. The server derives the tenant and never trusts client input for it.
- **Checked on every request.** The tenant and user must be active, and roles are reloaded each time.
- **Asynchronous email.** The API writes to an outbox table and the `worker` sends mail, so the API never blocks on SMTP.
- **Optional Redis.** It backs auth throttle counters today. Nothing else requires it.

## Read more

The repository's [`plan/architecture`](https://github.com/skryfon-org/employee-360/tree/main/plan/architecture) folder has Mermaid diagrams of the system context and request lifecycle, the backend layers, and the frontend structure.
