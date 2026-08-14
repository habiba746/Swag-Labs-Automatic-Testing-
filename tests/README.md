# Swag Labs Automatic Testing

End-to-end test automation suite for [saucedemo.com](https://www.saucedemo.com), built with **Playwright** and **TypeScript**.

## Tech Stack
- [Playwright](https://playwright.dev/) — test runner + browser automation
- TypeScript
- Runs across Chromium, Firefox, and WebKit

## What's Covered
- **Login** — successful login, locked-out user error handling
- **Cart** — adding and removing items, cart badge count verification
- **Checkout** — full end-to-end purchase flow (cart → checkout form → order confirmation)
- **Sorting** — verifies product price sorting (low to high) returns correctly ordered results

## Getting Started

### Install dependencies
```bash
npm install
npx playwright install
```

### Run all tests
```bash
npx playwright test
```

### Run tests for a single browser (faster feedback loop)
```bash
npx playwright test --project=chromium
```

### View the HTML report
```bash
npx playwright show-report
```

## Project Structure


## Notes
This project uses the public test credentials provided by saucedemo.com (e.g. `standard_user` / `secret_sauce`), which are designed specifically for test automation practice.
