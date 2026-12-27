# MySQL data design

## Conventions

Use opaque string primary keys for business entities. Store timestamps in UTC with millisecond precision and display them in the workspace timezone. Use DECIMAL(18,2) for monetary amounts and ISO currency codes. Use integer or decimal quantities according to the quotation requirements. Validate monetary totals using decimal arithmetic. Define explicit lifecycle states and required fields in the application schema.

## Proposed entities

| Entity | Keys and relationships | Constraints and indexes |
|---|---|---|
| User | PK id | Unique normalized email |
| Organization | PK id | Unique slug, currency and timezone defaults |
| OrganizationMember | PK id, FK organizationId and userId | Unique organizationId + userId, role |
| Role / Permission | Deferred custom tables | MVP uses fixed owner, manager and member roles |
| Contact | PK id, FK organizationId | Index organizationId + name |
| Pipeline | PK id, FK organizationId | Unique organizationId + name |
| PipelineStage | PK id, FK organizationId and pipelineId | Unique pipelineId + position |
| Lead | PK id, FK organizationId, stageId, optional contactId and ownerId | Index organizationId + stageId, organizationId + ownerId |
| Activity | PK id, FK organizationId, leadId, optional actorId | Index organizationId + leadId + createdAt |
| Task | PK id, FK organizationId, optional leadId and assigneeId | Index organizationId + dueAt + status |
| FollowUp | MVP uses a task type and optional draft | Dedicated entity deferred until distinct lifecycle is needed |
| Quotation | PK id, FK organizationId and contactId, optional leadId | Unique organizationId + number |
| QuotationItem | PK id, FK organizationId and quotationId | Unique quotationId + position |
| Invoice | PK id, FK organizationId and contactId, optional quotationId | Unique organizationId + number |
| InvoiceItem | PK id, FK organizationId and invoiceId | Unique invoiceId + position; document amount snapshot |
| Payment | PK id, FK organizationId and invoiceId | Index organizationId + paidAt |
| Notification | PK id, FK organizationId and userId | Index organizationId + userId + readAt; delivery integration deferred |
| AIUsageLog | PK id, FK organizationId and userId | Index organizationId + createdAt; store usage metadata |

## Integrity and lifecycle

Workspace-owned references must resolve within the same organization. Model composite unique keys and foreign keys where needed to represent that relationship. An assigned owner must be a member of the organization. A lead stage must belong to its selected pipeline. Keep quotation and invoice item amounts as document snapshots. MVP invoices originate from accepted quotations or manual entry.

Validate nonnegative quantities and amounts, currency consistency and valid dates. Payment totals determine outstanding balances. Decide how to handle overpayments, refunds and tax rounding before implementation. Use transactions for document numbering and related document writes.

Retain commercial records according to an owner-approved policy. Prefer archival for leads and contacts with history. Record creation and update timestamps and actor information for material changes. Activities should capture stage changes and document status changes. Review deletion and retention requirements before defining cascading behavior.

## MVP rationale

Fixed roles reduce configuration complexity. Tasks cover follow-ups without a separate scheduling subsystem. Manual payments avoid payment-provider integration in the first release. Notifications and subscription billing can be extended after core workflows are validated.

## Review update

Invoice planning must include GSTIN snapshots, tax rates and amounts, invoice numbering and PDF rendering from issued data. Detailed tax classification and rounding require owner and adviser review. Auth.js adapter models are planned alongside the business model.

## Phase 02 draft

The draft Lead model also includes optional phone and notes fields, a source enum and a priority enum. These changes have not been migrated or verified against MySQL.

The initial schema is in prisma/schema.prisma. It includes users, organizations, memberships and leads with fixed roles and lead statuses. No database migration has been run. The planned authentication models and later pipeline relations remain outstanding.
