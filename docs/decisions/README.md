# Decision records

## ADR 001 — Application foundation

Proposed. Use Next.js App Router, strict TypeScript, Tailwind CSS, Prisma, MySQL and Zod. This keeps the first release within one application and the requested stack.

## ADR 002 — Identity provider

Pending owner decision. Compare managed identity providers with Auth.js using current integration, cost and organization requirements. Record the selected provider and review outcome before implementation.

## ADR 003 — Commercial workflow

Proposed. Start with manually recorded payments and reviewable quotation drafts. Defer automated collection and subscription billing.

## ADR 004 — Hosting

Pending owner decision. Select a hosted MySQL provider compatible with Vercel and Prisma after reviewing region, cost and operational requirements.

## Owner decisions after Phase 01

Auth.js database sessions with Prisma and MySQL are preferred, subject to version verification. Vercel and Mumbai-region managed MySQL are preferred. Provider selection remains open. See FINAL-PLAN.md for evidence and tradeoffs.
