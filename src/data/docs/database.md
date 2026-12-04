---
title: Database and migrations
description: The PostgreSQL schema, how migrations are applied, and how to manage them.
section: Reference
order: 6
source: backend/migrations
---

Employee360 stores all tenant data in PostgreSQL 16 or later. The same database also holds the River job queue used by the email worker. The schema is managed with [golang-migrate](https://github.com/golang-migrate/migrate), and the migration files live in `backend/migrations/`.

## What the schema covers

- **Organisation:** tenants, tenant domains, departments, positions, organisation settings
- **Identity:** users, roles, user roles, user invitations, password reset tokens, refresh tokens, audit logs
- **Holidays:** holiday categories, holidays, holiday calendar settings
- **People:** employee profiles, emergency contacts, user assignments
- **Work:** projects, project allocations, status log entries
- **Leave:** leave types, leave requests
- **Jobs:** the River schema for the email outbox

## Running migrations

| Command                | What it does                           |
| ---------------------- | -------------------------------------- |
| `make migrate`         | Apply all pending migrations           |
| `make migrate-status`  | Show migration status                  |
| `make migrate-version` | Show the current version               |
| `make migrate-down`    | Roll back the most recent migration    |
| `make migrate-reset`   | Revert all migrations and reapply them |

In production, run the `migrate` binary from the API image. See [Self-hosting](/docs/self-hosting).

> **Note:** deploys apply migrations forward only. A rollback restores the previous images but does not reverse migrations, so take a backup before upgrading.

## Seeding

`make bootstrap-admin` creates the system tenant, the core roles and the platform super admin. It is idempotent.

## Connection settings

Set `DATABASE_URL`, or the individual `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_USER`, `DATABASE_PASSWORD`, `DATABASE_NAME` and `DATABASE_SSLMODE` variables. See [Configuration](/docs/configuration).
