# Product requirements

## Discovery

Small teams often track leads in spreadsheets and follow-ups in chat. LeadSathi brings the next action, deal stage and commercial documents into one workspace. The initial audience is Indian freelancers and agencies, with small sales teams as a secondary audience.

Primary journey: capture a lead, assign an owner, move it through a pipeline, schedule a follow-up, review a draft, issue a quotation, record an invoice and track payments.

## MVP

One workspace per initial onboarding flow, with members and roles; lead and contact management; a configurable pipeline; tasks and follow-ups; quotation and invoice records; manual payment tracking; basic dashboard; reviewable AI drafts and next-action suggestions. Email delivery is optional after a provider is selected. Subscription billing, automatic payment collection and advanced reporting are deferred.

## Feature breakdown

| Module | Purpose and user story | Dependencies | Acceptance criteria | Scope |
|---|---|---|---|---|
| Authentication and users | As a user, I can sign in and maintain my profile. | Identity provider decision | A signed-in user can view and update their profile and sign out. | MVP |
| Workspaces | As an owner, I can manage workspace membership. | Users | Members see the selected workspace and owners can manage membership by role. | MVP |
| Dashboard | As an owner, I can see pipeline value and due work. | Leads, tasks, quotations | Totals match workspace records and empty workspaces show an empty state. | MVP |
| Leads | As a seller, I can capture and update leads. | Workspace, contacts | Required fields are validated and a lead can be assigned and searched. | MVP |
| Pipeline | As a seller, I can move a lead between stages. | Leads, stages | A move persists and records a stage-change activity. | MVP |
| Contacts | As a seller, I can link people and customers to leads. | Workspace | A contact can be created, edited and linked to a lead. | MVP |
| AI assistant | As a seller, I can review a next-action suggestion and lead assessment. | Lead context, OpenAI | Output includes a rationale and can be dismissed. | MVP, limited |
| AI follow-ups | As a seller, I can draft a personalized follow-up. | Lead context, AI | Draft is editable and requires review before use. | MVP |
| Quotations | As a seller, I can prepare a priced proposal. | Contacts, quotation items | Line totals and document total agree; a draft can be marked sent. | MVP |
| Invoices and payments | As an owner, I can track amounts received. | Quotations, payments | Invoice totals and recorded payments determine outstanding balance. | MVP |
| Tasks and follow-ups | As a seller, I can see what is due next. | Leads, users | Due items appear in a list and can be completed. | MVP |
| Email notifications | As a seller, I can receive reminders. | Tasks, email provider | Delivery status is recorded and failures are visible. | Later |
| Reports | As an owner, I can review sales performance. | Activities, leads | Date-filtered reports reconcile with underlying records. | Basic counts MVP, advanced later |
| Settings and plans | As an owner, I can set workspace defaults. | Workspace | Currency and timezone preferences persist. | Settings MVP, subscriptions later |

Conversation summaries, quotation descriptions and professional email drafts are planned AI extensions. All generated content remains reviewable. No AI action sends a message or changes a record without user confirmation.

## Interface direction

Use deep navy, emerald accents, restrained borders and clear typography. Provide responsive navigation, readable data tables, accessible labels and keyboard interactions, light and dark themes, and loading, empty, success and error states. Show pipeline stages and actionable due tasks prominently. Charts supplement accessible numeric summaries.

## Product boundaries

Default currency is INR, with configurable currency and timezone. Store timestamps in UTC and display in the workspace timezone. Tax treatment, invoice numbering and legal wording require owner confirmation before production use.

## Owner approval

The MVP scope in FINAL-PLAN.md is approved. Email delivery, automated collections, subscriptions and advanced reports are deferred. Invoice scope includes GSTIN fields, configurable GST rates, numbering, tax breakdowns and PDF output. No compliance claim is made.
