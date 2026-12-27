# Phase 02 test evidence

## Lead management preview

- npm run typecheck — exit 0
- npm run lint — exit 0, one existing warning
- npm test — exit 0, 8 passed, 0 failed
- npm run db:validate — exit 0, schema only
- npx next build --webpack — exit 0
- PLAYWRIGHT_USE_SYSTEM_CHROME=1 with npx playwright test --config playwright.verify.config.ts — exit 0, 2 passed, 0 failed

No database CRUD or authorization tests were run. Browser coverage is limited to the disconnected preview.

## Remediation round

| Command | Exit | Result |
|---|---:|---|
| npm run typecheck | 0 | Passed |
| npm run lint | 0 | 0 errors, 1 warning |
| npm test | 0 | 3 passed, 0 failed |
| npm run db:validate | 0 | Schema valid |
| npx next build --webpack | 1 then 0 | EPERM in sandbox; approved retry passed |
| $env:PLAYWRIGHT_USE_SYSTEM_CHROME='1'; npx playwright test --config playwright.verify.config.ts | 0 | 1 passed, 0 failed; color environment warning |

No database integration, authentication or authorization tests were run. The browser test covers the disconnected preview. See the [verification report](../../docs/PHASE-02-VERIFICATION.md).

## Original build evidence

Vitest unit tests and a Playwright preview test were authored. At that time they had not been executed. TypeScript, ESLint, build, Prisma validation and browser checks had not been run.

The npm install reported four high-severity findings. Work stopped at that point under the owner's stop condition. No passing test or migration is claimed.
