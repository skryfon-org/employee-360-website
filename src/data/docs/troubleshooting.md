---
title: Troubleshooting
description: Fixes for the most common setup and deployment problems.
section: Operating
order: 11
source: docs/self-hosting.md
---

## The API exits at startup in production

With `APP_ENV` unset or set to anything other than `development` or `test`, the API runs in production mode. It refuses to start if `JWT_SECRET` is the default placeholder or shorter than 32 characters. Generate one with `openssl rand -hex 32`. It also exits if `REDIS_ENABLED=true` and no `REDIS_PASSWORD` is set.

## `make bootstrap-admin` rejects my password

The command refuses the `<CHANGE_ME>` placeholder from `.env.example`, and passwords longer than 72 bytes. Set `BOOTSTRAP_SUPER_ADMIN_PASSWORD` in `.env` to a real password and run it again. Remove it from `.env` after the first run.

## Everyone gets rate-limited (HTTP 429) behind nginx

The API honours `X-Real-IP` only when the direct TCP peer is listed in `SERVER_TRUSTED_PROXIES`. If it is unset or wrong, every user shares the proxy's address and one client can lock out everyone.

1. Run `podman network inspect employee360` to find the subnet and gateway.
2. Set `SERVER_TRUSTED_PROXIES` to the network CIDR in `api.env`, for example `10.89.0.0/24`, then restart `employee360-api`.
3. Check that requests from two different hosts log different `client_ip` values in `podman logs employee360-api`.

List only your own reverse proxy, because any address you list can set the client IP.

## Emails never arrive

Email is sent by the `worker`, not the API. Make sure it is running (`make worker`, or `employee360-worker` in production). In development, open Mailpit at `http://localhost:8025` to see captured invitation, OTP and reset emails.

## A portal calls the wrong API address

`VITE_*` variables are baked in at build time. Rebuild the portal images with the correct `VITE_API_BASE_URL` for your domain. See [Self-hosting](/docs/self-hosting).

## Browser blocks requests (CORS)

`CORS_ALLOWED_ORIGINS` defaults to `*`. In production set it to your admin and employee origins, with no trailing slash.

## Still stuck?

Open an issue on [GitHub](https://github.com/skryfon-org/employee-360/issues). Report vulnerabilities privately as described in the security policy.
