# Automation Exercise Playwright Capstone

A TypeScript end-to-end automation framework for [Automation Exercise](https://automationexercise.com/), built around Playwright Test and Page Object Model.

## Prerequisites

- Node.js 20 or newer
- npm

## Quick start

```powershell
npm install
npx playwright install
Copy-Item .env.example .env
npm run typecheck
npm test
```

By default the suite runs in Chromium, Firefox, and WebKit. Install only one browser and use `npm run test:chromium` for a faster local smoke run.

## Framework map

```text
config/                 Environment-backed runtime configuration
fixtures/               Typed Playwright fixtures and page-object lifecycle
pages/                  Page objects for each business area
testdata/               Static, non-sensitive scenario data
tests/                  Eight functional/advanced test cases
utils/                  Unique test data and shared utilities
reports/                Generated HTML report, traces, and test artifacts
docs/                   Architecture presentation
```

## Test coverage

| Test | Coverage |
| --- | --- |
| `auth.spec.ts` | Registration, logout, login, account deletion |
| `shopping.spec.ts` | Product search, cart add/remove |
| `checkout.spec.ts` | Checkout, payment form, order confirmation |
| `contact.spec.ts` | Contact form validation and success confirmation |
| `advanced.spec.ts` | Network route mocking, axe-core scan, visual baseline |

The checkout workflow creates and removes its own account; tests do not depend on execution order or shared accounts. Generated email addresses are unique per test. Payment values are dummy values for the test site's demonstration form only.
Product search/cart coverage is data-driven from `testdata/product-search-data.json`.

## Running and debugging

```powershell
npm test
npm run test:chromium
npm run test:headed
npm run test:ui
npm run report
npx playwright show-trace reports/test-results/<test-folder>/trace.zip
```

Playwright retains traces, videos, and screenshots on failure. The HTML report is written to `reports/html`. CI mode can be enabled with `CI=true`; it enables retries, rejects `.only`, and uses fewer workers.

Set `BASE_URL`, `WORKERS`, and `TEST_TIMEOUT_MS` in `.env` to override defaults. Do not put credentials or production customer data in test data.

## Visual snapshots

Visual baselines are browser- and operating-system-sensitive and are maintained for Chromium only. Until the initial baseline is generated, the visual test is explicitly reported as skipped; create/update it in the target CI or developer environment with:

```powershell
npm run test:visual:update
```

Review and commit the resulting `tests/advanced.spec.ts-snapshots/` baseline file. Subsequent normal runs compare against it and fail when the header differs beyond the configured threshold.

## Engineering decisions

- **Locators:** prefer accessible roles and the application's stable `data-qa` selectors; CSS selectors are isolated inside page objects where the application does not expose a suitable semantic selector.
- **Synchronization:** rely on Playwright auto-waiting and web-first assertions; avoid fixed sleeps.
- **POM and fixtures:** page objects hold UI interactions, while the typed fixture composes the objects and creates unique test data for each test.
- **Test isolation:** each test creates its own browser context; account workflows clean up after successful creation.
- **Network mocking:** `page.route` returns deterministic data for an API contract without depending on the live backend response.
- **Accessibility:** axe-core checks WCAG 2.0/2.1 A/AA tags and fails on critical findings; the complete violation list is attached to the report for triage.
- **AI assistance:** use Copilot/MCP to draft repetitive test structure, then verify selectors against the application, replace sleeps with auto-waiting, enforce strict types, and review assertions and data isolation. Never send secrets or customer data to an AI tool.

## Known environment considerations

The target is a public demonstration site, so availability, third-party content, and cross-browser behavior are outside this framework's control. Registration-based tests create temporary accounts and should not be pointed at a real production service. Visual baselines must be intentionally generated and reviewed; they are not silently accepted on first run.
