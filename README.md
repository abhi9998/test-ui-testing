# Todo Notes

A minimal React app with a signup screen, a login screen and a notes list, used to try
out UI testing with [Playwright](https://playwright.dev) and run it in GitHub Actions.

Auth and notes are stored in `localStorage`, so there is no backend to run.

## Stack

- [Vite](https://vite.dev) + React 19 + TypeScript
- [Playwright](https://playwright.dev) for end-to-end UI tests
- GitHub Actions for CI (`.github/workflows/ci.yml`)

## Run locally

```sh
npm install
npm run dev
```

Then open http://localhost:5173.

## Run the UI tests

First time only, download the browser Playwright drives:

```sh
npx playwright install chromium
```

Then:

```sh
npm run test:e2e          # headless, same as CI
npm run test:e2e:ui       # interactive Playwright UI mode
npm run test:e2e:headed   # watch the browser while the test runs
npx playwright show-report   # open the HTML report of the last run
```

Playwright starts the Vite dev server itself, so you do not need `npm run dev` running
first. If it is already running, Playwright reuses it.

## CI

Every pull request and every push to `main` runs the `CI` workflow, which installs
dependencies, lints, type-checks, builds, and runs the Playwright tests on Chromium.
The HTML report is uploaded as a workflow artifact named `playwright-report`.
