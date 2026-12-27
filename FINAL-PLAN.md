# Final architecture and Phase 02 proposal

## Owner decisions

1. MVP approved. Lead management, pipeline, contacts, dashboard, reviewable AI assistant, quotations, invoices and follow-up reminders. Workspace onboarding and membership are supporting capabilities. Advanced reporting, subscription billing, payment collection and outbound email delivery are deferred.
2. Standalone Git repository approved. The project was moved from Paytm/LeadSathi-AI to a sibling LeadSathi-AI directory and initialized on main. No commit or remote has been created.
3. Auth.js with Prisma-backed MySQL database sessions is the preferred direction, subject to a compatibility check during the approved foundation work.
4. Vercel plus managed MySQL is preferred. Mumbai is preferred where supported. No purchase or deployment has been made.
5. INR is the default. Include configurable GST rates, GSTIN fields, numbering, tax breakdowns and PDF invoices. Product behavior requires review by a qualified Indian tax adviser before any compliance claim.

## Architecture

Next.js App Router, strict TypeScript, Tailwind CSS, Zod, Prisma and MySQL form one application. Use Node.js runtime for database-backed operations. Server Actions serve first-party mutations and route handlers serve HTTP integrations. Domain operations live in feature modules. Workspace ownership is part of the data model. Access and isolation requirements require specialist review before production.

Auth.js documents database sessions and a Prisma adapter with MySQL support. Its Next.js documentation covers next-auth 5 beta and later. Prisma's Next.js/Auth.js guide targets Prisma ORM 7 and says its ORM 8 guide is unavailable because the adapter requires Prisma Client. Plan to evaluate a compatible, pinned Prisma 7 / Auth.js / Next.js combination in Phase 02. Exact versions and runtime behavior remain unverified until installation and testing are approved. Choose a sign-in provider with the owner before implementation. Database sessions and any sign-in method must be checked together.

All secrets must be supplied through server-side environment variables. No secrets belong in source, logs or evidence. No credentials have been created or requested. AI drafts are editable and require human review. AI calls and usage tracking remain server-side.

## Hosting comparison

| Option | Mumbai and connectivity | Pricing evidence | Backups and fit |
|---|---|---|---|
| Amazon RDS for MySQL | Mumbai ap-south-1 is an AWS region. Vercel Node functions need a reachable database endpoint. Connectivity and latency are untested. | AWS prices by region, instance, storage and deployment type. A third-party example quotes USD 71.54/month for db.t3.medium Single-AZ in Mumbai, excluding additional charges. Obtain a current calculator quote. | Automated backups and point-in-time recovery within the retention window are documented. Extra costs depend on usage. |
| Google Cloud SQL for MySQL | Mumbai asia-south1 is listed. Cross-cloud connectivity to Vercel and latency require validation. | Region-dependent CPU, memory, storage and network charges. No comparable Mumbai total was verified; obtain a quote for matching capacity and retention. | Automated backups and PITR are documented; availability and defaults vary by configuration. |
| Vercel | Mumbai bom1 has published regional pricing. Confirm the selected function region and database reachability for the chosen plan. | Pro lists USD 20/month; usage, seats, taxes and add-ons can increase cost. Hobby is for personal non-commercial use. | Application hosting, not the MySQL backup service. Use a separate database provider. |

Recommendation is provisional. Compare same-sized quotes, egress, backup retention, restore objectives and measured connection behavior before selecting a database provider. No paid resources are authorized. Do not assume private connectivity across providers is available.

## Invoice decisions

Use INR as the default currency and configurable rates, including zero. Capture supplier and customer GSTIN fields where applicable. Store invoice number, issue date, seller and buyer snapshots, line quantities, unit amounts, tax rates and tax amounts. Use decimal arithmetic and immutable issued-document snapshots. Plan for item-level tax breakdowns and configurable numbering per workspace and period. Decide rounding, tax classification, credit notes and numbering policy with the owner and adviser before issuing real invoices. PDF output is generated from the stored snapshot. PDF library choice is deferred until rendering and deployment requirements are checked. No GST or legal compliance has been established.

## Review findings

- The earlier repository was nested in Paytm. Relocated and initialized a standalone repository.
- Earlier docs left identity and hosting undecided. This plan records the owner's preference and remaining verification.
- Earlier scope described email delivery as optional. Delivery is deferred; in-app due reminders remain in scope.
- Invoice items were added to the data plan. GST fields, tax snapshots and numbering need a detailed schema during foundation work.
- Follow-ups use tasks in the MVP. Automated delivery is deferred.
- The original four-week roadmap is a planning estimate and includes later approval gates.
- The original evidence files describe historical Phase 01 observations. Their paths and pending statuses are historical.

## Phase 02 proposed sequence

1. After approval, choose compatible versions, record the dependency rationale and create the Next.js foundation with strict TypeScript and Tailwind.
2. Establish the Prisma MySQL schema and migration workflow using a local or separately approved test database. Include Auth.js adapter models and workspace membership.
3. Implement onboarding and a minimal authenticated workspace shell with accessible navigation, theme support and empty states.
4. Deliver the first lead capture and listing vertical slice with validation, workspace ownership and activity history.
5. Add Vitest coverage for domain calculations and Playwright coverage for the approved onboarding and lead journey. Record actual results and blockers.
6. Review the foundation and evidence before expanding to pipeline, invoices and AI in later increments.

## Dependencies and approvals

- Phase 02 requires owner approval before package installation or application code.
- Confirm sign-in provider and development/test database availability. Hosted resources require separate approval.
- Confirm hosting budget, database region and connectivity before provider selection.
- Obtain invoice tax and numbering review before production use.
- Obtain OpenAI credentials only when AI integration is approved. Never paste secrets into chat.

## Risks

Compatibility of exact package versions, database connection limits and cross-cloud latency remain untested. Invoice rounding and tax treatment require review. AI costs and accuracy need representative evaluations. Four weeks may be tight; prioritize the lead-to-follow-up journey and defer ancillary work.

## Sources

- https://authjs.dev/concepts/session-strategies
- https://authjs.dev/getting-started/adapters/prisma
- https://authjs.dev/getting-started
- https://www.prisma.io/docs/guides/authentication/authjs/nextjs
- https://vercel.com/pricing
- https://vercel.com/docs/functions/configuring-functions/region
- https://vercel.com/docs/pricing/regional-pricing/bom1
- https://vercel.com/docs/plans/hobby
- https://aws.amazon.com/rds/mysql/pricing/
- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html
- https://cloud.google.com/sql/docs/mysql/locations
- https://cloud.google.com/sql/pricing
- https://docs.cloud.google.com/sql/docs/mysql/backup-recovery/restore
- https://chandnas.com/guides/aws-managed-services-cost-india/
