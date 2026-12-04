---
title: Project structure
description: How the Employee360 repository is laid out.
section: Core concepts
order: 3
source: README.md
---

Employee360 is a monorepo. The Go backend and the two React portals live side by side.

```text
backend/          Go API, worker, migrate and bootstrap commands; migrations/
clients/admin     Admin portal (React)
clients/employee  Employee portal (React)
packages/         Shared api-client (generated from the OpenAPI spec) and ui
infra/            Containerfiles, Podman quadlets, nginx config, host bootstrap
plan/             Architecture docs and per-cycle scope (plan/cycles/)
docs/             Self-hosting, configuration and architecture guides
```

## Backend commands

The backend builds four binaries from `backend/cmd/`:

| Command     | Purpose                                                       |
| ----------- | ------------------------------------------------------------- |
| `api`       | The HTTP API served under `/api/v1`                           |
| `worker`    | Sends transactional email from a River outbox table           |
| `migrate`   | Applies database migrations                                   |
| `bootstrap` | Creates the system tenant, roles and the platform super admin |

## Shared packages

- `packages/api-client` is generated from the API's OpenAPI spec with Orval, so both portals share one typed client.
- `packages/ui` holds the shared UI components.

When the docs and the code disagree, trust the code, then open a pull request to fix the docs.
