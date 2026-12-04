---
title: Self-hosting
description: Run Employee360 on your own infrastructure with Docker Compose or rootless Podman.
section: Operating
order: 10
source: docs/self-hosting.md
---

Employee360 runs as four containers: `api`, `worker` (the River email outbox), the `admin` SPA and the `employee` SPA. They need PostgreSQL 16 or later and, optionally, Redis. All configuration is environment variables. See [Configuration](/docs/configuration).

## Images

Release images are published to GHCR for each `v*` tag:

```text
ghcr.io/skryfon-org/employee360-api:<version>
ghcr.io/skryfon-org/employee360-admin:<version>
ghcr.io/skryfon-org/employee360-employee:<version>
```

The portal images have `VITE_API_BASE_URL` baked in at build time, so the published ones only work with the URLs they were built for. Build your own for your domain:

```bash
make images IMAGE_TAG=v0.1.0 \
  VITE_API_BASE_URL=https://api.example.com \
  VITE_EMPLOYEE_APP_URL=https://app.example.com
```

## Option A: Docker Compose (evaluation)

The root `docker-compose.yml` starts Postgres, Redis, Mailpit and the worker for local development. Follow the [Quick start](/docs/quick-start).

> **Warning:** Do not use it as is in production. It ships development credentials and exposes Mailpit on all interfaces.

## Option B: Podman Quadlets behind nginx (production)

```text
Internet ─► nginx (host, :80/:443)
              ├─ api.example.com    → 127.0.0.1:8080  employee360-api
              ├─ admin.example.com  → 127.0.0.1:3003  employee360-admin
              └─ app.example.com    → 127.0.0.1:3004  employee360-employee
```

All containers publish on loopback only, so nginx is the single entry point. Postgres runs as a container with the named volume `employee360-postgres-data`. To use a managed database, set `DATABASE_URL` in `api.env`.

### One-time host setup

1. Use a Linux host with at least 2 vCPU and 4 GB RAM. Open only ports 22 (your IP), 80 and 443.
2. Run `sudo bash infra/server/bootstrap.sh`. It creates the `deploy` user, enables linger and installs Podman (4.4 or later) and nginx.
3. Install `infra/server/nginx/employee360.conf` as `/etc/nginx/conf.d/employee360.conf` with your hostnames, then run `nginx -t && systemctl reload nginx`.
4. Set up TLS, for example `certbot --nginx -d api.example.com -d admin.example.com -d app.example.com`.
5. Write the env files to `/home/deploy/.config/employee360/` with mode `0600`: `api.env`, `postgres.env` and, if Redis is on, `redis.env`.

### Production `api.env`

```text
APP_ENV=production
SERVER_PORT=8080
DATABASE_HOST=employee360-postgres
DATABASE_USER=<same as POSTGRES_USER>
DATABASE_PASSWORD=<same as POSTGRES_PASSWORD>
DATABASE_NAME=<same as POSTGRES_DB>
JWT_SECRET=<openssl rand -hex 32>
APP_ADMIN_URL=https://admin.example.com
APP_EMPLOYEE_URL=https://app.example.com
CORS_ALLOWED_ORIGINS=https://admin.example.com,https://app.example.com
SMTP_HOST=<your SMTP host>
SMTP_PORT=465
SMTP_USE_TLS=true
REDIS_ENABLED=false
SERVER_TRUSTED_PROXIES=<CIDR of the employee360 podman network>
```

With `APP_ENV=production` the API refuses to start with the default JWT secret, or with Redis enabled and no password.

## Deploy and upgrade

As `deploy` on the host, for a release tag `TAG`:

```bash
IMG=ghcr.io/skryfon-org/employee360
for n in api admin employee; do
  podman pull "$IMG-$n:$TAG"
  podman image exists localhost/employee360-$n:current && \
    podman tag localhost/employee360-$n:current localhost/employee360-$n:previous
  podman tag "$IMG-$n:$TAG" localhost/employee360-$n:current
done
systemctl --user daemon-reload
systemctl --user start employee360-network employee360-postgres

podman run --rm --network employee360 --entrypoint /usr/local/bin/migrate \
  --env-file ~/.config/employee360/api.env localhost/employee360-api:current -dir /migrations up

systemctl --user restart employee360-api employee360-worker employee360-admin employee360-employee
curl -fsS http://127.0.0.1:8080/health
```

To roll back, re-tag `:previous` as `:current` and restart the units. Migrations are not reversed.

## Bootstrap the super admin

On the first deploy, create the system tenant, roles and the platform super admin. Pass the credentials through a `0600` env file so the password never shows in the process list:

```bash
umask 077
printf 'BOOTSTRAP_SUPER_ADMIN_EMAIL=%s\nBOOTSTRAP_SUPER_ADMIN_PASSWORD=%s\n' you@example.com '<strong password>' > /tmp/boot.env
podman run --rm --network employee360 \
  --env-file ~/.config/employee360/api.env --env-file /tmp/boot.env \
  --entrypoint /usr/local/bin/bootstrap localhost/employee360-api:current
rm /tmp/boot.env
```

The command is idempotent.

## Backups

The Postgres volume lives only on this host. Run a cron job as `deploy` and copy the dumps off the host:

```bash
podman exec employee360-postgres pg_dump -U <user> <db> | gzip > ~/backups/e360-$(date +%F).sql.gz
```

## Operations

```bash
systemctl --user status employee360-api
journalctl --user -u employee360-worker -f
podman logs --tail 100 employee360-api
```

> **Warning:** `super_admin` is for platform operators only. Never grant it to customers or tenant staff.
