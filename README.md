# LeadSathi AI

A workspace-based sales platform for Indian freelancers and small teams.

## Phase 02 status

Partial foundation only. The dashboard and lead directory are disconnected previews. Authentication, live lead operations and database migrations are incomplete. Do not use the preview for real workspace records.

Implementation paused after npm reported four high-severity findings during installation. See [build evidence](evidence/04-build/README.md) and [test evidence](evidence/06-test/README.md).

## Local preview

Use Node.js 24 and npm. After dependencies are installed, `npm run dev` starts the preview on localhost. The preview does not connect to MySQL.

## Planning

- [PRD](PRD.md)
- [Architecture](ARCHITECTURE.md)
- [Database](DATABASE.md)
- [Roadmap](ROADMAP.md)
- [Testing](TESTING.md)
- [Decisions](docs/decisions/README.md)
- [Approved plan](FINAL-PLAN.md)

## Database

MySQL and Docker were not found on the local command path. The schema is a draft and has not been migrated. The example environment file contains placeholders only. A development MySQL instance is needed before database operations can be verified.
