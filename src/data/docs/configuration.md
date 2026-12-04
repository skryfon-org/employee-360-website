---
title: Configuration
description: Every environment variable the API, worker and portals read.
section: Operating
order: 8
source: docs/configuration.md
---

The backend (`api`, `worker`, `migrate`, `bootstrap`) reads configuration in this order, and later sources win: built-in defaults, then `.env` (current directory or a parent), then `config.yaml`, then environment variables. Copy `.env.example` to `.env` for local development.

## App

| Variable           | Default                 | Notes                                                                                                                                                                          |
| ------------------ | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `APP_ENV`          | unset                   | **Required.** `development` and `test` relax secret checks. Anything else, including unset, is treated as production: the default `JWT_SECRET` is rejected and Swagger is off. |
| `LOG_LEVEL`        | `debug`                 | zerolog level                                                                                                                                                                  |
| `APP_FRONTEND_URL` | `http://localhost:5173` | Base URL for email links. Must be set explicitly in production and staging.                                                                                                    |
| `APP_ADMIN_URL`    | `APP_FRONTEND_URL`      | Invitation links for admin roles                                                                                                                                               |
| `APP_EMPLOYEE_URL` | `APP_FRONTEND_URL`      | Invitation links for employees                                                                                                                                                 |

## Server

| Variable                                                                 | Default            | Notes                                                                                               |
| ------------------------------------------------------------------------ | ------------------ | --------------------------------------------------------------------------------------------------- |
| `SERVER_HOST` / `SERVER_PORT`                                            | `0.0.0.0` / `8080` |                                                                                                     |
| `SERVER_READ_TIMEOUT`, `SERVER_WRITE_TIMEOUT`, `SERVER_SHUTDOWN_TIMEOUT` | `10s` each         |                                                                                                     |
| `SERVER_TRUSTED_PROXIES`                                                 | empty              | Comma-separated IPs or CIDRs of your reverse proxy. Needed behind nginx so per-IP rate limits work. |
| `CORS_ALLOWED_ORIGINS`                                                   | `*`                | Comma-separated. Set it to your admin and employee origins in production.                           |

## Database

| Variable                                              | Default                 | Notes                                                                               |
| ----------------------------------------------------- | ----------------------- | ----------------------------------------------------------------------------------- |
| `DATABASE_URL`                                        | empty                   | `postgres://` URL. When set it overrides the fields below. URL-encode the password. |
| `DATABASE_HOST` / `DATABASE_PORT`                     | `localhost` / `5432`    |                                                                                     |
| `DATABASE_USER` / `DATABASE_PASSWORD`                 | `postgres` / `postgres` |                                                                                     |
| `DATABASE_NAME`                                       | `employee360`           | Integration tests use `<DATABASE_NAME>_test`.                                       |
| `DATABASE_SSLMODE`                                    | `disable`               |                                                                                     |
| `DATABASE_MAX_OPEN_CONNS`, `DATABASE_MAX_IDLE_CONNS`  | `25`, `5`               |                                                                                     |
| `DATABASE_CONN_MAX_LIFETIME`, `DATABASE_CONN_TIMEOUT` | `15m`, `5s`             |                                                                                     |

## Auth

| Variable                                   | Default         | Notes                                                                                             |
| ------------------------------------------ | --------------- | ------------------------------------------------------------------------------------------------- |
| `JWT_SECRET`                               | dev placeholder | Use `openssl rand -hex 32`. At least 32 characters, and must be set outside development and test. |
| `JWT_ACCESS_EXPIRY` / `JWT_REFRESH_EXPIRY` | `15m` / `168h`  |                                                                                                   |

## Rate limiting

| Variable                                                        | Default    | Notes                                                                                   |
| --------------------------------------------------------------- | ---------- | --------------------------------------------------------------------------------------- |
| `RATE_LIMIT_ENABLED`                                            | `true`     | Global, per client IP. Health probes are exempt.                                        |
| `RATE_LIMIT_REQUESTS_PER_SECOND`, `RATE_LIMIT_BURST`            | `10`, `20` |                                                                                         |
| `AUTH_RATE_LIMIT_ENABLED`                                       | `true`     | Strict throttle on login, forgot and reset password, and invitation accept and validate |
| `AUTH_RATE_LIMIT_PER_ACCOUNT_MAX`, `AUTH_RATE_LIMIT_PER_IP_MAX` | `5`, `30`  | Attempts per window                                                                     |
| `AUTH_RATE_LIMIT_WINDOW`                                        | `1m`       | Uses Redis counters when Redis is enabled, otherwise memory (per instance)              |

## Email (SMTP)

Email is sent asynchronously by the `worker`, so the API never blocks on SMTP.

| Variable                          | Default                      | Notes                                            |
| --------------------------------- | ---------------------------- | ------------------------------------------------ |
| `SMTP_HOST` / `SMTP_PORT`         | `localhost` / `1025`         | Defaults point at the development Mailpit        |
| `SMTP_USERNAME` / `SMTP_PASSWORD` | empty                        |                                                  |
| `SMTP_FROM`                       | `no-reply@employee360.local` | For example `Employee360 <no-reply@example.com>` |
| `SMTP_USE_TLS`                    | `false`                      | `true` for implicit TLS (port 465)               |

## Bootstrap

Used by `make bootstrap-admin`.

| Variable                         | Default  | Notes                                                                  |
| -------------------------------- | -------- | ---------------------------------------------------------------------- |
| `BOOTSTRAP_SYSTEM_TENANT_NAME`   | `System` |                                                                        |
| `BOOTSTRAP_SUPER_ADMIN_EMAIL`    | none     | Required                                                               |
| `BOOTSTRAP_SUPER_ADMIN_PASSWORD` | none     | Required, at most 72 bytes. The `<CHANGE_ME>` placeholder is rejected. |

## Redis (optional)

| Variable                    | Default              | Notes                                                      |
| --------------------------- | -------------------- | ---------------------------------------------------------- |
| `REDIS_ENABLED`             | `false`              | Master switch                                              |
| `REDIS_HOST` / `REDIS_PORT` | `localhost` / `6379` | Ignored when `REDIS_URL` is set                            |
| `REDIS_PASSWORD`            | none                 | Required in production and staging when enabled            |
| `REDIS_URL`                 | empty                | `redis://` or `rediss://` URL. Overrides the fields above. |

If Redis is disabled, a no-op cache is used. If it is enabled but unreachable at startup, the API exits. If it goes down at runtime, rate limiting falls back to the in-memory limiter.

## Frontend

The portals are configured at **build time**, because Vite inlines `VITE_*` variables.

| Variable                | App      | Notes                              |
| ----------------------- | -------- | ---------------------------------- |
| `VITE_API_BASE_URL`     | both     | API origin, including `http(s)://` |
| `VITE_EMPLOYEE_APP_URL` | admin    | Employee portal origin             |
| `VITE_ADMIN_APP_URL`    | employee | Admin portal origin                |
