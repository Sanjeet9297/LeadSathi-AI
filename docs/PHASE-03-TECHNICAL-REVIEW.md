# Phase 03 technical review

## OWNER APPROVED — final product refinements

The following product refinements supersede the earlier open questions about fallback and invitation behavior. They do not authorize schema or implementation changes.

### Workspace fallback

If the last-selected workspace is unavailable, show the selector when other memberships exist. If none remain, show Create / Join Workspace. The last successfully selected workspace remains the default when available.

### Invitation lifecycle

- Default validity is 7 days.
- A duplicate pending invitation reuses the existing invitation.
- Expired and cancelled invitations require a fresh invitation.
- Existing members cannot receive duplicate invitations to the same workspace.
- Resending does not extend or reset the original expiry.
- Failed email delivery must offer retry. Retry limits, presentation details and delivery provider behavior remain technical decisions.

### Ownership and roles

Multiple OWNERs are approved. Both leaving and removal of the last OWNER are prohibited until transfer or an approved ownership transition is complete. OWNER, ADMIN and MEMBER remain product labels. Existing MANAGER database values stay unchanged. No role mapping or migration is authorized.

These product decisions do not establish security behavior or select an email provider.

## Scope and conclusion

The approved product requirements are consistent across the plan, owner review and workspace experience documents. The data proposal still describes the MANAGER-to-ADMIN mapping as an open owner decision. The owner has approved ADMIN as a product label and explicitly deferred changing stored MANAGER values. The mapping and migration remain unapproved.

This review used repository files only. No database connection, migration, package change, application change or deployment occurred. The Phase 02 database verification is historical evidence, not a fresh inspection.

## Approved product requirements

- People may create and belong to multiple workspaces.
- The last successfully selected workspace is the default.
- Product role labels are OWNER, ADMIN and MEMBER.
- Existing MANAGER values remain unchanged pending a separately reviewed migration.
- Multiple owners are permitted. The last owner cannot leave before a transfer or approved ownership transition.
- Email invitations include acceptance, expiry, cancellation and resending.
- Currency defaults to INR and timezone to Asia/Kolkata, both configurable per workspace.
- Preserve the premium navy and emerald design, responsive layout and light/dark themes.

## Current architecture

The application uses Next.js App Router, React, TypeScript, Tailwind and Zod. The dashboard and lead directory are disconnected previews. Prisma 7.10.1 defines the MySQL schema. The initial migration was previously verified locally with InnoDB tables. No authentication integration, workspace onboarding or invitation workflow is implemented.

## Existing database model assessment

| Model | Present in schema | Gap or decision |
|---|---|---|
| User | Unique email, name, timestamps and memberships | No stored last-selected workspace preference or identity-related models. |
| Organization | Unique slug, name, currency, timezone, timestamps | Defaults already match approved values. The schema supports multiple memberships. |
| OrganizationMember | User and organization references, unique pair, role and timestamps | Enum contains MANAGER instead of ADMIN. Ownership-transition behavior is not represented as a product workflow. |
| Lead | Organization reference, lead fields and indexes | No changes proposed for this phase. |

No invitation model is present. The existing schema supports multiple owners as rows with the OWNER role. The last-owner rule and last-selected preference are not established by the current schema alone.

## Workspace lifecycle

The proposed experience begins with workspace creation after the account journey. The form offers editable INR and Asia/Kolkata defaults. A successful creation leads to the dashboard. People can create further workspaces and select among their memberships.

The last successful selection becomes the default on a later visit. The approved fallback is a selector when any other memberships remain and Create / Join Workspace when none remain.

## Invitation lifecycle

Presentation states are pending, accepted, expired and cancelled. The approved validity is 7 days. Duplicate pending invitations reuse the existing invitation, expired or cancelled invitations require a fresh invitation, and existing members cannot receive duplicates. Resending preserves the original expiry, and failed delivery must offer retry.

Email delivery provider, templates, cost and operational ownership are unselected. No invitation delivery or persistence exists in the current application.

## Ownership and membership

The membership directory displays names, role labels and join dates. Multiple members may hold OWNER. Leaving as the last owner is unavailable until an ownership transition is completed. The exact transition experience and role capabilities require further decisions and specialist review.

## Technical recommendations

1. Preserve the applied initial migration. Treat future schema changes as separate proposals.
2. Evaluate where to store the last-selected workspace preference. A user-level preference and a separate preference record have different implications for multiple devices and account history.
3. Propose an invitation model only after lifecycle requirements are settled. Candidate business information includes workspace, intended recipient, proposed role, state and lifecycle timestamps. Detailed identity-related fields require specialist review.
4. Resolve the MANAGER/ADMIN representation before preparing executable migration SQL. Existing values must remain intact until approval.
5. Rehearse approved changes on a separately authorized test database and review generated SQL and compatibility with existing records. Account for the local MySQL default engine when proposing new tables.

These are recommendations, not approved schema changes.

## Open technical and infrastructure decisions

- Preference persistence across devices. Workspace fallback behavior is approved.
- Email provider, retry limits and delivery failure implementation details. The product requirement to offer retry is approved.
- Exact meaning of ADMIN relative to existing MANAGER values and migration sequencing.
- Account provider, account lifecycle and runtime integration compatibility.
- Email provider, delivery costs, environment configuration and operational ownership.
- Whether ownership transitions need a separate history record.

## Security review requirements

Qualified review of authentication, session management, tenant isolation, authorization, invitation handling and security testing remains outstanding. The owner must approve the resulting design before live workflows are implemented. This document does not provide a security design or certification.

## Recommended milestones

1. Confirm unresolved product edge cases and provider choices.
2. Obtain specialist design and review of security requirements.
3. Review proposed data changes and migration rehearsal plan.
4. Obtain separate approval for dependencies, migrations and implementation.
5. Implement workspace presentation and approved workflows in increments.
6. Review functional and specialist test evidence before approving live use.

## Risks and dependencies

| Risk | Dependency |
|---|---|
| Product label differs from stored enum | Approved representation and migration plan |
| Last workspace becomes unavailable | Implement the approved fallback after separate technical approval |
| Invitation lifecycle changes | Review technical design against approved expiry, resend and duplicate behavior |
| Email delivery is unavailable | Provider selection and operational setup |
| Multiple owners leave concurrently | Specialist review and an approved ownership-transition design |
| Auth.js compatibility is untested at runtime | Approved integration verification |
| MySQL defaults to MyISAM locally | Explicit engine review for proposed tables |

## Approval boundary

Product requirements are approved for planning. Security design, provider selection, infrastructure, migration SQL and execution, package installation and implementation remain unapproved.
