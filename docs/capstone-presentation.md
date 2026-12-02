# Playwright Capstone — Architecture Walkthrough

## Slide 1 — Objective

- Build a maintainable automation framework for Automation Exercise.
- Validate customer journeys, not just isolated controls.
- Make failures explainable through reports, screenshots, and traces.

## Slide 2 — Framework structure

- `pages/`: page objects encapsulate selectors and user actions.
- `fixtures/`: typed composition of page objects and per-test data.
- `tests/`: business-oriented scenarios, independent of execution order.
- `testdata/`, `config/`, and `utils/`: separate inputs, environment settings, and reusable helpers.
- `reports/`: generated execution output; ignored by Git.

## Slide 3 — Test design

- Registration/login/logout and account cleanup.
- Product search and cart add/remove.
- Checkout through successful order placement.
- Contact form submission.
- Advanced coverage: request interception, axe-core, and screenshot comparison.
- Each test owns its browser context and uses unique registration data.

## Slide 4 — Reliability and diagnostics

- Role-based and stable `data-qa` locators; selectors stay inside page objects.
- Playwright auto-waiting and web-first assertions instead of arbitrary sleeps.
- Cross-browser projects: Chromium, Firefox, and WebKit.
- Failure artifacts: trace, screenshot, video, and HTML report.

## Slide 5 — Quality practices

- Deterministic API response through `page.route`.
- Accessibility scan reports full axe violations and gates critical findings.
- Visual baseline is reviewed and committed per browser/OS environment.
- Environment variables configure the URL, worker count, and timeout without hard-coded secrets.

## Slide 6 — Running and extending

- Install dependencies and browsers, then run `npm test`.
- Use `npm run test:chromium` for a fast local check and `npm run report` to inspect results.
- Add a page object for each new business area; expose it through the fixture and keep test assertions in the scenario.
- CI enables retries, prevents focused tests, and reduces parallel workers.

## Presenter notes

The framework intentionally keeps workflow logic in tests and page interactions in page objects. Unique data and isolated browser contexts reduce order dependence. For a real client system, account creation should use an approved test-data lifecycle, API setup/teardown where available, and a non-production environment.
