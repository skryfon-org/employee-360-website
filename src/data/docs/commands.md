---
title: Available commands
description: The make targets for development, migrations, testing and images.
section: Operating
order: 9
source: Makefile
---

Run `make help` for the full list. These are the targets you will use most.

## Development

| Command                                | What it does                                             |
| -------------------------------------- | -------------------------------------------------------- |
| `make bootstrap`                       | Install frontend and backend dependencies                |
| `make dev`                             | Run the API, worker, admin and employee portals together |
| `make dev-api`                         | Run the Go API (hot reload with `air` if installed)      |
| `make worker`                          | Run the River background worker (email outbox)           |
| `make dev-admin` / `make dev-employee` | Run one portal                                           |

## Database

| Command                | What it does                                           |
| ---------------------- | ------------------------------------------------------ |
| `make migrate`         | Apply all pending migrations                           |
| `make migrate-down`    | Roll back the most recent migration                    |
| `make migrate-status`  | Show migration status                                  |
| `make migrate-version` | Show the current migration version                     |
| `make migrate-reset`   | Revert all migrations and reapply them                 |
| `make bootstrap-admin` | Seed core roles, the system tenant and the super admin |

## Quality checks

| Command                         | What it does                                     |
| ------------------------------- | ------------------------------------------------ |
| `make test`                     | Run backend and frontend tests                   |
| `make test-backend-integration` | Run Go integration tests (needs live PostgreSQL) |
| `make lint`                     | Run all linters                                  |
| `make typecheck`                | Run TypeScript type checking                     |
| `make fmt`                      | Format backend Go files                          |
| `make check`                    | Run the full verification suite                  |

## Build

| Command         | What it does                           |
| --------------- | -------------------------------------- |
| `make build`    | Build backend and clients              |
| `make swagger`  | Regenerate the OpenAPI spec            |
| `make generate` | Regenerate the API client              |
| `make images`   | Build the container images with Podman |
