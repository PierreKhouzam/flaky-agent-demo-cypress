# flaky-agent-demo-cypress

Demo repository for [FLAKY-AGENT](https://github.com/PierreKhouzam/FLAKY-AGENT) showcasing **selector instability and animation timing** flakiness patterns with Cypress.

Uses a local mock server — no external network dependencies.

## Test suite

| Test | Type | Pattern |
|------|------|---------|
| broken: confirm button is visible after page load | Broken | `.confirm-button` selector never exists |
| flaky: animated content appears within 250ms | Flaky | Element appears after 80–400ms vs 250ms timeout |
| flaky: API data loads successfully | Flaky | API returns 503 ~40% of runs |
| stable: page title is visible | Stable | Element always present |
| stable: submit button exists and is enabled | Stable | Element always present |

## Run

```bash
npm install
npm test
# Produces reports/test-results.json
# Requires Electron or Chrome for Cypress headless
```
