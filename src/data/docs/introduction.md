---
title: Introduction
description: What Employee360 is and why it exists.
section: Getting started
order: 1
source: README.md
---

**Employee360** is an open-source, self-hostable, multi-tenant employee platform. Holidays, leave, work status, projects, employee profiles and onboarding are in one place, and policies, benefits, career growth, compensation and appraisals are on the roadmap.

## What you get

- **Self-hostable.** Your data stays on your infrastructure. Run it with Docker Compose or rootless Podman, with no cloud lock-in.
- **Multi-tenant.** One deployment serves many organisations. Every row is scoped by `tenant_id` on the server, and the tenant is never taken from client input.
- **Headless.** A versioned `/api/v1` REST API with an OpenAPI spec and JWT authentication. The admin and employee portals are two clients of that API.

> **Note:** Employee360 is early software (v0.x). It is usable, but the APIs and the schema may still change between minor versions. See the [changelog](/changelog).

## Feature status

| Module                                                                        | Status      | What's there                                                                                                         |
| ----------------------------------------------------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------- |
| Auth and onboarding                                                           | Shipped     | Admin email and password login, employee OTP login, forgot and reset password, admin invitations, async email outbox |
| Organisation                                                                  | Shipped     | Tenants and domains, departments, positions, roles, organisation settings                                            |
| Holiday calendar                                                              | Shipped     | Holiday categories, year-wise calendars, calendar and list views                                                     |
| Employee profiles                                                             | In progress | Admin-created employees, self-completed profiles, emergency contacts                                                 |
| Leave management                                                              | In progress | Leave types, requests, approver routing, email notifications                                                         |
| Work status                                                                   | In progress | Daily status logs with leave, holidays and weekly offs                                                               |
| Projects                                                                      | In progress | Projects, assignments and allocations                                                                                |
| Dashboards and audit log                                                      | In progress | Employee home dashboard, admin audit log                                                                             |
| Courses, benefits, career growth, salary and tax, appraisal, company policies | Planned     |                                                                                                                      |

## Next steps

Read [Quick start](/docs/quick-start) to run Employee360 on your machine, or jump to [Self-hosting](/docs/self-hosting) to deploy it.
