# Swag Labs Login & Product Automation

Playwright + TypeScript end-to-end test suite for [Swag Labs](https://www.saucedemo.com/), built with the Page Object Model. It covers login (valid and invalid), product interaction, product sorting, and the full checkout flow, with a Playwright HTML report and a GitHub Actions CI pipeline.

## Project Description

**Track:** WEB (Playwright on Saucedemo)

**Application under test:** [https://www.saucedemo.com](https://www.saucedemo.com)

The suite demonstrates:
- Locating elements with multiple strategies: `getByTestId()` (mapped to Saucedemo's `data-test` attribute), `getByRole()`, and CSS class selectors.
- Web-first assertions (`expect(locator)...`) with no hardcoded `waitForTimeout` calls.
- A Page Object Model that keeps every selector and page action out of the test files.
- Reusable Playwright fixtures (`fixtures/pages.fixture.ts`) for page objects and an authenticated session.
- HTML reporting with traces, screenshots, and video captured on failure.
- A GitHub Actions workflow that runs the suite on every push/PR and publishes the report as an artifact.

## Project Structure

```
.
├── .github/workflows/playwright.yml   # CI pipeline
├── pages/                             # Page Object Model
│   ├── BasePage.ts                    # Shared header/nav elements (cart, logout, etc.)
│   ├── LoginPage.ts
│   ├── InventoryPage.ts               # Products page + sorting
│   ├── CartPage.ts
│   ├── CheckoutStepOnePage.ts         # Checkout: information
│   ├── CheckoutOverviewPage.ts        # Checkout: overview/totals
│   └── CheckoutCompletePage.ts
├── fixtures/
│   └── pages.fixture.ts               # Custom test fixtures (page objects + auth)
├── test-data/
│   └── users.ts                       # Credentials and checkout fixtures
├── tests/
│   ├── login.spec.ts                  # Valid Login + Invalid Login
│   ├── product-interaction.spec.ts    # Add/remove products, cart state
│   ├── product-sorting.spec.ts        # Name/price sort orders
│   └── checkout.spec.ts               # Happy path + validation errors
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

## Required Scenarios & Where They Live

| Scenario | File |
|---|---|
| Valid Login | `tests/login.spec.ts` |
| Invalid Login (wrong password, unknown user, locked-out user, empty fields) | `tests/login.spec.ts` |
| Product interaction (add/remove, cart badge, cart contents) | `tests/product-interaction.spec.ts` |
| Product sorting (A–Z, Z–A, price low–high, price high–low) | `tests/product-sorting.spec.ts` |
| Checkout (happy path, field validation, cancel flows) | `tests/checkout.spec.ts` |

## Locator Strategies Used

1. **`getByTestId()`** — Saucedemo exposes stable `data-test` attributes on nearly every element. `playwright.config.ts` sets `use.testIdAttribute: 'data-test'` so `page.getByTestId(...)` resolves against them directly (e.g. `page.getByTestId('username')`, `inventoryPage.addToCart(...)`).
2. **`getByRole()`** — used for accessibility-tree based lookups, e.g. the Login button (`getByRole('button', { name: 'Login' })`) and the checkout confirmation heading (`getByRole('heading', { name: 'Thank you for your order!' })`).
3. **CSS class selectors** — used for structural/collection queries, e.g. `page.locator('.inventory_item')` to count and iterate product cards.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (bundled with Node.js)

## Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd <repo-folder>

# 2. Install dependencies
npm install

# 3. Install Playwright browsers (Chromium, Firefox, WebKit)
npx playwright install --with-deps
```

## Running the Tests

```bash
# Run the full suite headlessly across Chromium, Firefox, and WebKit
npm test

# Run in headed mode (watch the browser)
npm run test:headed

# Run with the Playwright UI mode (interactive, time-travel debugging)
npm run test:ui

# Run only against Chromium
npm run test:chromium

# Run a single file
npx playwright test tests/checkout.spec.ts

# Step-through debugging
npm run test:debug
```

## Generating and Viewing the Report

Every run produces a Playwright HTML report (configured in `playwright.config.ts`). Traces, screenshots, and videos are captured automatically for failed tests.

```bash
# After a test run, open the last HTML report
npm run report
```

The report opens at `http://localhost:9323` (or a similar local port) and includes:
- Pass/fail status and duration per test
- Screenshots on failure
- Video recordings on failure
- Full execution traces (viewable step-by-step, including network and console logs)

## Continuous Integration

`.github/workflows/playwright.yml` runs the suite on every push and pull request to `main`:
1. Installs dependencies and Playwright browsers.
2. Runs `npx playwright test`.
3. Uploads the HTML report and `test-results/` (traces, screenshots, videos) as workflow artifacts, even if the run fails.

To view a CI report: open the workflow run in the **Actions** tab → download the `playwright-report` artifact → open `index.html` locally.

## Assumptions

- Tests run against the standard `standard_user` / `secret_sauce` credentials published on the Saucedemo login page.
- Tests are independent and log in fresh per test (via the `loggedInAsStandardUser` fixture) rather than sharing browser state, so any test can run in isolation or in parallel.
- The suite targets `https://www.saucedemo.com` directly (`baseURL` in `playwright.config.ts`); no local environment is required.
