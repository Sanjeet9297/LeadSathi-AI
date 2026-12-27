# Phase 03 plan

## OWNER APPROVED — final product refinements

- When the last-selected workspace is unavailable, show the selector if any other memberships remain. With none, show Create / Join Workspace.
- Invitations are valid for 7 days. Reuse an existing pending invitation for duplicates. Expired or cancelled invitations require a fresh invitation. Existing members cannot receive duplicate invitations for the same workspace.
- Resending does not extend or reset the original expiry. Failed email delivery must offer a retry.
- Multiple OWNERs are allowed. The last OWNER cannot leave or be removed until ownership is transferred or an approved ownership transition is complete.
- OWNER, ADMIN and MEMBER remain approved product labels. MANAGER remains unchanged in the database. No role mapping or migration is authorized.

All earlier approved product requirements remain in effect. Product approval does not approve technical, security or infrastructure implementation.

## Approved product decisions

The owner approved the following requirements for planning only.

1. Users may create and belong to multiple workspaces.
2. The default is the last successfully selected workspace.
3. Product role labels are OWNER, ADMIN and MEMBER.
4. Existing MANAGER database values remain unchanged until a separately reviewed migration is approved.
5. Multiple owners are allowed.
6. The last owner cannot leave until ownership is transferred or an approved ownership transition is completed.
7. Email invitations are in scope.
8. Invitations support acceptance, expiry, cancellation and resending.
9. Currency defaults to INR and is configurable per workspace.
10. Timezone defaults to Asia/Kolkata and is configurable per workspace.

The premium navy and emerald design, responsive layout and light/dark themes remain the presentation direction.

## Unapproved decisions

Authentication provider, session and authorization design, tenant-security review, email delivery infrastructure and migration SQL remain unapproved. Product role labels do not authorize a database enum change. No implementation, package installation, database access, migration or deployment was approved by this planning update.

See [owner review](docs/PHASE-03-OWNER-REVIEW.md) and [workspace experience](docs/PHASE-03-WORKSPACE-EXPERIENCE.md) for the updated product requirements.

## Planning update

The [workspace experience proposal](docs/PHASE-03-WORKSPACE-EXPERIENCE.md) expands onboarding, membership presentation and workspace selection. The [data proposal](docs/PHASE-03-DATA-PROPOSAL.md) describes the role-label decision and migration review gates.

The requested authentication architecture, session lifecycle, tenant enforcement, authorization matrix, threat model, security test cases, password handling and recovery design remain outstanding specialist deliverables. They have not been designed or verified in this report.

### Compatibility evidence

The previous planning round queried npm metadata for next-auth 5.0.0-beta.32 and @auth/prisma-adapter 2.11.3. Their declared peer ranges include the installed Next.js 16.5.3, React 19.3.1 and Prisma Client 7.10.1. This round checked the installed Next, React, Prisma and TypeScript package manifests. No Auth.js integration or runtime compatibility test was performed.

Official references for the integration review include [Auth.js](https://authjs.dev/getting-started), [the Prisma adapter](https://authjs.dev/getting-started/adapters/prisma), [Prisma's Next.js guide](https://www.prisma.io/docs/guides/authentication/authjs/nextjs) and [Prisma 7 MySQL documentation](https://www.prisma.io/docs/orm/v7/core-concepts/supported-databases/mysql).

### Remaining approvals

- [x] Confirm workspace fallback, invitation lifecycle and last-owner removal restriction for product planning.
- [x] Confirm resend preserves original expiry and failed delivery offers retry.
- [ ] Select the account provider and account lifecycle requirements.
- [ ] Obtain qualified review of authentication, authorization, tenant isolation, threat model and security testing.
- [ ] Select email delivery infrastructure for the approved invitation experience.
- [ ] Review any future data changes and migration rehearsal plan separately.
- [ ] Separately authorize package installation and implementation when the design is approved.

No package installation, database access, migration execution, deployment or application changes occurred in this update. Stop for owner review.

## Status

Planning only. No packages installed, database modified, migrations executed, application changes made or deployment started.

This document covers product experience, current data relationships, package metadata and proposed delivery milestones. Authentication and tenant-security architecture, threat modeling, authorization matrices and security testing require a qualified security specialist and remain outstanding.

## Current repository

- Next.js App Router with a responsive workspace shell, overview and disconnected lead directory preview.
- Light and dark themes, reusable cards, a lead draft dialog and local input validation.
- Prisma schema and applied initial migration for User, Organization, OrganizationMember and Lead.
- WorkspaceRole currently contains OWNER, MANAGER and MEMBER. Phase 03 requests ADMIN in place of MANAGER.
- No sign-in routes, authentication integration, workspace onboarding or persistent lead operations are present.
- Vitest covers lead validation and directory selection. Playwright covers preview navigation, theme and draft validation.
- The latest local database verification is recorded in docs/MYSQL-CONNECTION-VERIFICATION.md. This planning round did not query the database.

## Product experience

Preserve the navy and emerald palette, existing typography, responsive sidebar and theme toggle.

1. Design signup and login screens with consistent labels, loading states and clear user-facing errors. Include a sign-out control in the workspace menu.
2. Design first-time organization setup with a workspace name and defaults for INR and Asia/Kolkata. Show a completion state and a path to the dashboard.
3. Design a workspace selector for people with multiple memberships and a membership directory showing name, role and join date.
4. Design membership management screens with confirmation for changes and last-owner behavior as approved above. Include email invitations with acceptance, expiry, cancellation and resending. Delivery infrastructure remains unapproved.
5. Provide responsive layouts, keyboard-operable controls, empty states and readable light and dark themes.

## Data model and ER diagram

Current relationships are shown below. ADMIN is the approved product label. The database still uses MANAGER pending a separately approved migration.

~~~mermaid
erDiagram
  User ||--o{ OrganizationMember : has
  Organization ||--o{ OrganizationMember : contains
  Organization ||--o{ Lead : contains
  User {
    string id PK
    string email UK
    string name
  }
  Organization {
    string id PK
    string slug UK
    string name
    string currency
    string timezone
  }
  OrganizationMember {
    string id PK
    string userId FK
    string organizationId FK
    string role
  }
  Lead {
    string id PK
    string organizationId FK
    string name
    string status
  }
~~~

User and OrganizationMember have a unique organization/user pair. Lead belongs to an organization. The existing models also contain timestamps and the lead directory fields.

## Database migration proposal

1. Preserve the applied initial migration and its checksum.
2. Preserve existing MANAGER memberships. ADMIN is the approved product label; the database representation awaits a separately reviewed migration.
3. Prepare a separate migration proposal for the role-label change. Review the generated SQL and preservation of existing membership values before application.
4. Additional identity-related models and migrations remain subject to specialist design and separate approval.

No migration was generated or executed in this round.

## Dependency compatibility report

Installed versions are Next.js 16.5.3, React and React DOM 19.3.1, Prisma and Prisma Client 7.10.1, and TypeScript 5.9.3. The installed Next.js peer ranges accept React 19. The Prisma packages require TypeScript >=5.4 and accept Node 24.

Public npm metadata queried in this round reports

| Package | Metadata | Finding |
|---|---|---|
| next-auth 5.0.0-beta.32 | Next ^14.0.0-0, ^15 or ^16; React ^18.2 or ^19 | Declared ranges include installed Next and React. Beta release. |
| @auth/prisma-adapter 2.11.3 | Prisma Client >=2.26.0 or >=3, >=4, >=5, >=6 | Declared range includes Prisma Client 7. Runtime compatibility was not tested. |
| next-auth dist-tags | latest 4.24.15, beta 5.0.0-beta.32 | No Auth.js package is installed. |

Commands used

~~~powershell
npm view next-auth@5.0.0-beta.32 version peerDependencies --json
npm view @auth/prisma-adapter@2.11.3 version peerDependencies --json
npm view next-auth dist-tags --json
~~~

All returned exit 0. Package metadata alone does not establish a working integration. Prisma's MySQL runtime driver adapter and the sign-in provider remain undecided or uninstalled.

## Delivery milestones

1. Owner reviews product flows, role terminology and provider choice.
2. Qualified specialist supplies and reviews the authentication and tenant-security design, authorization matrix, threat model and security test plan.
3. Owner approves the design and proposed migrations before implementation.
4. Implement approved screens and organization workflows, then verify them in an isolated development environment.
5. Review test evidence and obtain owner approval before any deployment.

## Functional testing strategy

- Unit tests for organization form validation, display formatting and role-label rendering.
- Component tests for onboarding, membership list states, responsive navigation and theme behavior.
- Browser tests for the approved onboarding journey, workspace selector and membership screens.
- Migration rehearsal on a separately approved disposable database, including existing role values and schema comparison.

Authentication, authorization and cross-tenant testing remain required specialist deliverables before live workspace data is enabled.

## Outstanding security and infrastructure decisions

- Sign-in provider and account lifecycle.
- Database representation and migration approval for the MANAGER to ADMIN transition.
- Email delivery provider and infrastructure for the approved invitation scope.
- Specialist design for ownership transitions and account lifecycle.
- Specialist review of authentication architecture, threat model, protected-action matrix and security test plan.

Stop here for owner review. No implementation is authorized by this plan.
