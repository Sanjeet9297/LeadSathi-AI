# System architecture

## Proposed deployment

Browser → Next.js App Router on Vercel → application services → Prisma → hosted MySQL.

Server-side services also coordinate OpenAI requests and, in a later phase, an email provider. No external service is configured in Phase 01. Prefer server-rendered pages for initial reads and client components for interactive boards and editors. Use Server Actions for first-party form mutations and route handlers for external HTTP integrations.

## Boundaries

- `app` owns routes, layouts and HTTP entry points.
- `features` owns domain operations and use cases.
- `components` owns reusable presentation and accessible interaction patterns.
- `lib` owns shared infrastructure and validation helpers.
- `prisma` owns the data model and migration history.

Mutations return structured validation and business errors. Workspace membership and role are product-level prerequisites for workspace operations. Workspace-owned records carry an organization ID. The data model must preserve same-workspace relationships.

## Identity decision

Evaluate a managed identity service such as Clerk or Auth0 against cost, regional needs, organization support and integration effort. Evaluate Auth.js with a supported provider if reducing recurring identity costs is important. Select a supported integration after review of current provider documentation and requirements. No provider or credentials have been selected.

## AI workflow

The user selects a lead and requests a draft. The server gathers the minimum relevant context, calls the OpenAI API and returns an editable result. Record usage and outcome for cost reporting. Treat generated assessments as suggestions with explanations. The user decides whether to save or use a draft.

## Security and privacy requirements

Workspace data must remain isolated. Users must only access functions permitted by their workspace role. Private credentials must remain server-side. Minimize personal data sent to AI services and define retention and deletion policies before production. A qualified security review is required before implementation and deployment. Detailed security mechanisms are outside this discovery document.

## Operational decisions

Use a hosted MySQL provider compatible with Vercel and Prisma. Compare connection limits, backups, restore options, region and cost before selection. Keep background delivery and payment collection outside the initial deployment until their operational requirements are defined.

## Proposed repository

```text
LeadSathi-AI/
  src/
    app/
      (public)/
      (workspace)/
      api/
    components/
      ui/
      charts/
    features/
      organizations/ leads/ contacts/ pipeline/
      tasks/ quotations/ invoices/ ai/
    lib/
      db/ validation/ utilities/
  prisma/
    schema.prisma
    migrations/
  tests/
    unit/
    integration/
    e2e/
  docs/
    decisions/
  evidence/
    01-understand/ 02-specify/ 03-design/ 04-build/
    05-integrate/ 06-test/ 07-deploy/ 08-automate/
  README.md AGENTS.md PRD.md ARCHITECTURE.md DATABASE.md
  ROADMAP.md CHANGELOG.md
```

This is a proposed application structure. Phase 01 creates documentation and evidence folders only.

## Review update

The owner prefers Auth.js database sessions with Prisma and MySQL. See FINAL-PLAN.md for compatibility findings, hosting comparison and unresolved decisions.

## Phase 02 partial implementation

The current App Router pages are disconnected presentation previews. The draft Prisma schema defines users, organizations, memberships and leads. Authentication and live data access remain unimplemented. See ADR 005 and build evidence for the pause.
