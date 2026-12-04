---
title: API reference
description: The /api/v1 REST endpoints, grouped by resource.
section: Reference
order: 7
source: backend/docs/swagger.yaml
---

Employee360 exposes a versioned REST API under `/api/v1`. The full OpenAPI spec is `backend/docs/swagger.yaml` in the repository, and a running development server serves interactive Swagger UI at `http://localhost:8080/swagger/index.html` (development only).

## Conventions

- **Base path:** `/api/v1`. The health endpoints `/health` and `/healthz` are also available.
- **Authentication:** protected endpoints need an `Authorization: Bearer <access token>` header. See [Authentication and roles](/docs/authentication).
- **Tenancy:** the tenant comes from the access token. Never send a tenant ID in a request body.
- **Rate limits:** requests are limited per client IP, and sign-in endpoints have a stricter limit. See [Configuration](/docs/configuration).

The tables below are generated from the spec. Where a summary and the spec disagree, trust the spec.

## Allocations

| Method   | Path                       | Summary           | Auth |
| -------- | -------------------------- | ----------------- | ---- |
| `PATCH`  | `/api/v1/allocations/{id}` | Update allocation | Yes  |
| `DELETE` | `/api/v1/allocations/{id}` | Delete allocation | Yes  |

## Audit logs

| Method | Path                      | Summary             | Auth |
| ------ | ------------------------- | ------------------- | ---- |
| `GET`  | `/api/v1/audit-logs`      | List audit logs     | Yes  |
| `GET`  | `/api/v1/audit-logs/{id}` | Get audit log by ID | Yes  |

## Auth

| Method | Path                           | Summary                | Auth |
| ------ | ------------------------------ | ---------------------- | ---- |
| `POST` | `/api/v1/auth/forgot-password` | Request password reset | No   |
| `POST` | `/api/v1/auth/login`           | Authenticate user      | No   |
| `POST` | `/api/v1/auth/logout`          | Log out user           | Yes  |
| `POST` | `/api/v1/auth/refresh`         | Refresh tokens         | No   |
| `POST` | `/api/v1/auth/reset-password`  | Reset password         | No   |

## Dashboard

| Method | Path                            | Summary                | Auth |
| ------ | ------------------------------- | ---------------------- | ---- |
| `GET`  | `/api/v1/dashboard/admin`       | Tenant admin dashboard | Yes  |
| `GET`  | `/api/v1/dashboard/employee`    | Employee dashboard     | Yes  |
| `GET`  | `/api/v1/dashboard/super-admin` | Super admin dashboard  | Yes  |

## Departments

| Method   | Path                       | Summary              | Auth |
| -------- | -------------------------- | -------------------- | ---- |
| `GET`    | `/api/v1/departments`      | List departments     | Yes  |
| `POST`   | `/api/v1/departments`      | Create department    | Yes  |
| `GET`    | `/api/v1/departments/{id}` | Get department by ID | Yes  |
| `PUT`    | `/api/v1/departments/{id}` | Update department    | Yes  |
| `DELETE` | `/api/v1/departments/{id}` | Delete department    | Yes  |

## Employees

| Method   | Path                                                    | Summary                           | Auth |
| -------- | ------------------------------------------------------- | --------------------------------- | ---- |
| `GET`    | `/api/v1/employees`                                     | List employees                    | Yes  |
| `GET`    | `/api/v1/employees/{id}`                                | Get employee                      | Yes  |
| `PUT`    | `/api/v1/employees/{id}`                                | Update employee                   | Yes  |
| `PATCH`  | `/api/v1/employees/{id}`                                | Update employee                   | Yes  |
| `POST`   | `/api/v1/employees/{id}/activate`                       | Activate employee                 | Yes  |
| `GET`    | `/api/v1/employees/{id}/allocations`                    | List employee allocations         | Yes  |
| `GET`    | `/api/v1/employees/{id}/assignments`                    | List employee assignment history  | Yes  |
| `POST`   | `/api/v1/employees/{id}/deactivate`                     | Deactivate employee               | Yes  |
| `GET`    | `/api/v1/employees/{id}/emergency-contacts`             | List employee emergency contacts  | Yes  |
| `POST`   | `/api/v1/employees/{id}/emergency-contacts`             | Add employee emergency contact    | Yes  |
| `PUT`    | `/api/v1/employees/{id}/emergency-contacts/{contactId}` | Update employee emergency contact | Yes  |
| `DELETE` | `/api/v1/employees/{id}/emergency-contacts/{contactId}` | Delete employee emergency contact | Yes  |
| `PUT`    | `/api/v1/employees/{id}/role`                           | Change employee role              | Yes  |
| `GET`    | `/api/v1/employees/{id}/status-logs`                    | List employee status logs         | Yes  |

## Health

| Method | Path             | Summary                                | Auth |
| ------ | ---------------- | -------------------------------------- | ---- |
| `GET`  | `/api/v1/health` | Report application and database health | No   |
| `GET`  | `/health`        | Report application and database health | No   |
| `GET`  | `/healthz`       | Report application and database health | No   |

## Holiday calendar settings

| Method | Path                                | Summary                          | Auth |
| ------ | ----------------------------------- | -------------------------------- | ---- |
| `GET`  | `/api/v1/holiday-calendar/settings` | Get holiday calendar settings    | Yes  |
| `PUT`  | `/api/v1/holiday-calendar/settings` | Update holiday calendar settings | Yes  |

## Holiday categories

| Method   | Path                              | Summary                    | Auth |
| -------- | --------------------------------- | -------------------------- | ---- |
| `GET`    | `/api/v1/holiday-categories`      | List holiday categories    | Yes  |
| `POST`   | `/api/v1/holiday-categories`      | Create holiday category    | Yes  |
| `GET`    | `/api/v1/holiday-categories/{id}` | Get holiday category by ID | Yes  |
| `PUT`    | `/api/v1/holiday-categories/{id}` | Update holiday category    | Yes  |
| `DELETE` | `/api/v1/holiday-categories/{id}` | Delete holiday category    | Yes  |

## Holidays

| Method   | Path                    | Summary               | Auth |
| -------- | ----------------------- | --------------------- | ---- |
| `GET`    | `/api/v1/holidays`      | List holidays by year | Yes  |
| `POST`   | `/api/v1/holidays`      | Create holiday        | Yes  |
| `GET`    | `/api/v1/holidays/{id}` | Get holiday by ID     | Yes  |
| `PUT`    | `/api/v1/holidays/{id}` | Update holiday        | Yes  |
| `DELETE` | `/api/v1/holidays/{id}` | Delete holiday        | Yes  |

## Invitations

| Method   | Path                                    | Summary                   | Auth |
| -------- | --------------------------------------- | ------------------------- | ---- |
| `POST`   | `/api/v1/invitations/accept`            | Accept invitation         | No   |
| `GET`    | `/api/v1/invitations/validate`          | Validate invitation token | No   |
| `GET`    | `/api/v1/users/invitations`             | List invitations          | Yes  |
| `POST`   | `/api/v1/users/invitations`             | Invite user               | Yes  |
| `DELETE` | `/api/v1/users/invitations/{id}`        | Revoke invitation         | Yes  |
| `POST`   | `/api/v1/users/invitations/{id}/resend` | Resend invitation         | Yes  |

## Leave

| Method  | Path                                  | Summary                                         | Auth |
| ------- | ------------------------------------- | ----------------------------------------------- | ---- |
| `GET`   | `/api/v1/leave-requests`              | List all leave requests                         | Yes  |
| `GET`   | `/api/v1/leave-requests/team`         | List leave requests awaiting my decision (team) | Yes  |
| `POST`  | `/api/v1/leave-requests/{id}/approve` | Approve leave request                           | Yes  |
| `POST`  | `/api/v1/leave-requests/{id}/reject`  | Reject leave request                            | Yes  |
| `GET`   | `/api/v1/leave-types`                 | List leave types                                | Yes  |
| `POST`  | `/api/v1/leave-types`                 | Create leave type                               | Yes  |
| `PATCH` | `/api/v1/leave-types/{id}`            | Update or deactivate leave type                 | Yes  |

## Me

| Method   | Path                                        | Summary                     | Auth |
| -------- | ------------------------------------------- | --------------------------- | ---- |
| `GET`    | `/api/v1/me`                                | Current user                | Yes  |
| `GET`    | `/api/v1/me/emergency-contacts`             | List my emergency contacts  | Yes  |
| `POST`   | `/api/v1/me/emergency-contacts`             | Add my emergency contact    | Yes  |
| `PUT`    | `/api/v1/me/emergency-contacts/{contactId}` | Update my emergency contact | Yes  |
| `DELETE` | `/api/v1/me/emergency-contacts/{contactId}` | Delete my emergency contact | Yes  |
| `GET`    | `/api/v1/me/leave-approvers`                | List my leave approvers     | Yes  |
| `GET`    | `/api/v1/me/leave-requests`                 | List my leave requests      | Yes  |
| `POST`   | `/api/v1/me/leave-requests`                 | Apply for leave             | Yes  |
| `POST`   | `/api/v1/me/leave-requests/{id}/cancel`     | Cancel my leave request     | Yes  |
| `GET`    | `/api/v1/me/profile`                        | Get my profile              | Yes  |
| `PATCH`  | `/api/v1/me/profile`                        | Update my profile           | Yes  |
| `GET`    | `/api/v1/me/projects`                       | List my projects            | Yes  |
| `GET`    | `/api/v1/me/status-logs`                    | List my status logs         | Yes  |
| `POST`   | `/api/v1/me/status-logs`                    | Create status log entry     | Yes  |
| `GET`    | `/api/v1/me/status-logs/day-statuses`       | List my day statuses        | Yes  |
| `PATCH`  | `/api/v1/me/status-logs/{id}`               | Update status log entry     | Yes  |
| `DELETE` | `/api/v1/me/status-logs/{id}`               | Delete status log entry     | Yes  |

## Organization settings

| Method | Path                                   | Summary                      | Auth |
| ------ | -------------------------------------- | ---------------------------- | ---- |
| `GET`  | `/api/v1/organization/settings`        | Get organization settings    | Yes  |
| `PUT`  | `/api/v1/organization/settings`        | Update organization settings | Yes  |
| `GET`  | `/api/v1/organization/weekly-off-days` | Get weekly off days          | Yes  |

## Positions

| Method   | Path                     | Summary            | Auth |
| -------- | ------------------------ | ------------------ | ---- |
| `GET`    | `/api/v1/positions`      | List positions     | Yes  |
| `POST`   | `/api/v1/positions`      | Create position    | Yes  |
| `GET`    | `/api/v1/positions/{id}` | Get position by ID | Yes  |
| `PUT`    | `/api/v1/positions/{id}` | Update position    | Yes  |
| `DELETE` | `/api/v1/positions/{id}` | Delete position    | Yes  |

## Projects

| Method  | Path                                | Summary                   | Auth |
| ------- | ----------------------------------- | ------------------------- | ---- |
| `GET`   | `/api/v1/projects`                  | List projects             | Yes  |
| `POST`  | `/api/v1/projects`                  | Create project            | Yes  |
| `GET`   | `/api/v1/projects/code-suggestion`  | Suggest project code      | Yes  |
| `GET`   | `/api/v1/projects/{id}`             | Get project               | Yes  |
| `PATCH` | `/api/v1/projects/{id}`             | Update project            | Yes  |
| `GET`   | `/api/v1/projects/{id}/allocations` | List project allocations  | Yes  |
| `POST`  | `/api/v1/projects/{id}/allocations` | Create project allocation | Yes  |

## Roles

| Method | Path            | Summary               | Auth |
| ------ | --------------- | --------------------- | ---- |
| `GET`  | `/api/v1/roles` | List assignable roles | Yes  |

## Status logs

| Method | Path                          | Summary                        | Auth |
| ------ | ----------------------------- | ------------------------------ | ---- |
| `GET`  | `/api/v1/status-logs/daily`   | Get daily status logs summary  | Yes  |
| `GET`  | `/api/v1/status-logs/monthly` | Get monthly status logs report | Yes  |

## Tenant

| Method   | Path                                | Summary                      | Auth |
| -------- | ----------------------------------- | ---------------------------- | ---- |
| `GET`    | `/api/v1/tenant`                    | Get current tenant           | Yes  |
| `PATCH`  | `/api/v1/tenant`                    | Rename current tenant        | Yes  |
| `GET`    | `/api/v1/tenant/domains`            | List current tenant domains  | Yes  |
| `POST`   | `/api/v1/tenant/domains`            | Add current tenant domain    | Yes  |
| `PATCH`  | `/api/v1/tenant/domains/{domainId}` | Update current tenant domain | Yes  |
| `DELETE` | `/api/v1/tenant/domains/{domainId}` | Remove current tenant domain | Yes  |
