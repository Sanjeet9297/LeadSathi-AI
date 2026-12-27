# Phase 03 workspace experience

## OWNER APPROVED — product behavior

| Situation | Approved experience |
|---|---|
| Last workspace unavailable, other memberships remain | Show the workspace selector. |
| No available workspace | Show Create / Join Workspace. |
| New invitation | Show a default validity of 7 days. |
| Duplicate pending invitation | Reuse the pending invitation and show its current state. |
| Expired or cancelled invitation | Offer a fresh invitation. |
| Recipient already a member | Show that the member already belongs to the workspace; do not invite again. |
| Resend | Keep the original expiry unchanged. |
| Delivery failure | Show a delivery-failed message and offer retry. Provider and retry mechanics remain unapproved. |
| Last OWNER removal | Block removal as well as leaving until transfer or an approved ownership transition is complete. |

Multiple owners and the last-owner restriction are approved. OWNER, ADMIN and MEMBER remain product labels. Stored MANAGER values stay unchanged without a mapping or migration.

## Approved product scope

Users can create and belong to multiple workspaces. The default workspace is the last successfully selected one. Product role labels are OWNER, ADMIN and MEMBER. Existing MANAGER database values remain unchanged pending a separately approved migration.

Multiple owners are allowed. The last owner cannot leave until ownership is transferred or an approved ownership transition is completed.

Email invitations are in scope, including acceptance, expiry, cancellation and resending. Workspace currency defaults to INR and timezone defaults to Asia/Kolkata. Both are configurable per workspace.

## Planned journeys

| Journey | Experience |
|---|---|
| First visit | Branded signup and login entry points with clear loading and error states. |
| Workspace creation | Collect workspace name, currency and timezone. Show editable defaults and a completion state. |
| Workspace switching | Display the current workspace and a selector for multiple memberships. Use the last successful selection as the default. |
| Membership directory | Show member name, role label and join date. Support multiple owners and explain last-owner restrictions. |
| Invitations | Present invitation creation, acceptance, expiry, cancellation and resend states. |
| Sign out | Place the control in the workspace account menu. |

Preserve the navy and emerald palette, typography, responsive sidebar and light/dark themes. Keep labels visible and dialogs usable on narrow screens.

## Outstanding approvals

The account provider, email delivery infrastructure, security design and migration details remain unapproved. Ownership transition implementation requires specialist review. No live workflows are implemented by this planning document.

## Presentation acceptance

- Workspace setup has clear loading, validation and completion states.
- Membership, invitation and workspace selection screens work on mobile and desktop.
- Light and dark themes remain readable and keyboard-operable.
- Screen copy and state transitions are reviewed before implementation.
