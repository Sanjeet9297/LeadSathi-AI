# Phase 03 owner decision review

## OWNER APPROVED — final product refinements

| Topic | Approved decision |
|---|---|
| Unavailable workspace | Show the selector when other memberships exist, even if only one remains. Otherwise show Create / Join Workspace. |
| Invitation validity | Default to 7 days. |
| Duplicate pending invitation | Reuse the existing pending invitation. |
| Expired or cancelled invitation | Require a fresh invitation. |
| Existing member | Do not issue another invitation for the same workspace. |
| Resend | Do not extend or reset the original expiry. |
| Delivery failure | Failed email delivery must offer retry. Retry limits and provider behavior remain technical decisions. |
| Ownership | Multiple OWNERs are allowed. The last OWNER cannot leave or be removed until transfer or an approved transition is complete. |
| Roles | OWNER, ADMIN and MEMBER remain approved product labels. Preserve stored MANAGER values without mapping or migration. |

These refinements are approved for product planning. The earlier product approvals below remain in force. No security or infrastructure decisions are approved by this product decision.

## Approved product requirements

| Topic | Owner decision |
|---|---|
| Workspaces | Users can create and belong to multiple workspaces. |
| Default workspace | Last successfully selected workspace. |
| Role labels | OWNER, ADMIN and MEMBER. |
| Existing role values | Preserve MANAGER until a separately reviewed migration is approved. |
| Ownership | Multiple owners are allowed. The last owner cannot leave until ownership is transferred or an approved ownership transition is completed. |
| Invitations | Email invitations are in scope, including acceptance, expiry, cancellation and resending. |
| Currency | INR by default, configurable per workspace. |
| Timezone | Asia/Kolkata by default, configurable per workspace. |
| Presentation | Premium navy and emerald design, responsive layouts and light/dark themes. |

## Product journey

After the account journey, a new user can create a workspace using the default currency and timezone or edit those values. The workspace menu supports switching among memberships. The last successful selection becomes the default. The approved fallback and invitation refinements are recorded above. Membership screens show names, role labels and join dates. Invitation screens show pending, accepted, expired and cancelled states.

## Schema implications

The current schema has User, Organization, OrganizationMember and Lead. OrganizationMember has a unique organizationId/userId pair and the enum OWNER, MANAGER, MEMBER. The approved ADMIN product label does not change that enum or authorize a migration. Identity and invitation data requirements remain to be reviewed. Preserve the applied initial migration.

## Unapproved security and infrastructure decisions

- Account provider, session design and account lifecycle implementation.
- Tenant isolation, authorization rules, security review and security testing.
- Email delivery provider, cost and operational setup.
- Database representation of ADMIN, migration SQL and migration execution.
- Package installation, implementation and deployment.

Product approval does not authorize any of these changes.

## Next milestones

1. Obtain qualified review of outstanding security and infrastructure decisions.
2. Review proposed schema changes and migration rehearsal evidence separately.
3. Obtain implementation approval, then deliver the approved workspace experience in increments.
4. Review functional and specialist test evidence before approving live use.

No application code, packages, database objects or migrations were changed in this update.
