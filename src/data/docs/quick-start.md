---
title: Quick start
description: Run the API, worker and both portals on your machine.
section: Getting started
order: 2
source: README.md
---

## Prerequisites

You need Go 1.26 or later, Node 24 with pnpm 11 (`corepack enable`), and Docker.

## Run it

```bash
git clone https://github.com/skryfon-org/employee-360.git && cd employee-360
cp .env.example .env            # set BOOTSTRAP_SUPER_ADMIN_PASSWORD to a real password
cp clients/admin/.env.example clients/admin/.env
cp clients/employee/.env.example clients/employee/.env

docker compose up -d postgres mailpit
make bootstrap                  # install pnpm + Go dependencies
make migrate                    # create the schema
make bootstrap-admin            # system tenant, roles and your super admin
make dev                        # API, email worker and both portals
```

## Where things run

| URL                                        | What                                                                                          |
| ------------------------------------------ | --------------------------------------------------------------------------------------------- |
| `http://localhost:5173`                    | Admin portal. Log in with `BOOTSTRAP_SUPER_ADMIN_EMAIL` and `BOOTSTRAP_SUPER_ADMIN_PASSWORD`. |
| `http://localhost:5174`                    | Employee portal                                                                               |
| `http://localhost:8080/swagger/index.html` | API docs (development only)                                                                   |
| `http://localhost:8025`                    | Mailpit, which catches invitation, OTP and reset emails                                       |

> **Note:** `make bootstrap-admin` refuses the `<CHANGE_ME>` placeholder password from `.env.example`. Set a real one first.

## Next

Learn how the code is organised in [Project structure](/docs/project-structure), or read the full development workflow in the [contributing guide](/contributing).
