# Testing strategy

## Planned checks

Use Vitest for domain calculations and business rules. Use a disposable MySQL test database for persistence and transaction behavior. Use Playwright for browser journeys after the application exists.

| Level | Planned coverage |
|---|---|
| Unit | Stage transitions, required lead fields, quotation arithmetic, payment balances, timezone display and AI response formatting |
| Integration | Lead and contact linking, pipeline changes with activity history, document numbering, invoice creation and payment recording |
| Browser | Workspace onboarding, lead capture, board movement, task completion, quotation review and payment entry |
| Accessibility | Keyboard navigation, form labels, focus behavior and readable light/dark states |
| AI quality | Representative draft reviews, factual consistency, tone and clear user approval before use |

Use deterministic fixtures for calculations and substitute predictable AI responses in automated tests. Track failures and reruns in the evidence pack. Provider integrations and deployment checks require later approval and setup.

## Current results

No application tests have been run. Phase 01 contains planning documents only.
