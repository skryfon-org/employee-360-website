---
title: Authentication and roles
description: How sign-in, tokens, tenants and roles work.
section: Reference
order: 5
source: shared-context.md
---

## Sign-in methods

| Who       | How                                                            |
| --------- | -------------------------------------------------------------- |
| Admins    | Email and password login                                       |
| Employees | One-time password (OTP) sent by email                          |
| Everyone  | Forgot and reset password, and invitation links for onboarding |

Sign-in, forgot and reset password, and invitation accept and validate endpoints are throttled per account and per IP. See the rate limiting variables in [Configuration](/docs/configuration).

## Tokens

Authentication is stateless JWT with short-lived access tokens and longer-lived refresh tokens. The defaults are 15 minutes for access (`JWT_ACCESS_EXPIRY`) and 168 hours for refresh (`JWT_REFRESH_EXPIRY`). Send the access token as a bearer token:

```http
Authorization: Bearer <access token>
```

Use `POST /api/v1/auth/refresh` to get new tokens and `POST /api/v1/auth/logout` to sign out.

## Every request is verified

A validly signed token is not enough. On each authenticated request the API also checks the database:

- The tenant exists and is active.
- The user exists in that tenant and is active.
- The user's current roles are loaded from the database and replace the roles in the token.

Failures return a uniform `401`. If the lookup itself fails, the request is rejected with `503` rather than let through.

## Tenant isolation

Every table that holds tenant data carries a `tenant_id` column. The tenant is resolved only by the authentication middleware. Handlers and repositories never trust a tenant ID from a request body, and every query is scoped by the tenant ID taken from the authenticated context.

## Roles

| Role          | Purpose                                                                                                                     |
| ------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `super_admin` | Platform operators only. Tenant provisioning, platform health and global configuration. Created by the `bootstrap` command. |
| `admin`       | Manages the organisation's holidays, departments, positions, users and roles.                                               |
| `employee`    | Uses the employee portal: profile, leave, work status and projects.                                                         |

> **Warning:** never grant `super_admin` to customers or tenant staff. It can register tenant domains without ownership verification.
