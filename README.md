# Playwright POM Automation Framework

Enterprise-grade Playwright automation framework using TypeScript and Page Object Model (POM) architecture.

## Features

- **Page Object Model** - Clean abstraction with reusable page classes
- **Multi-Environment** - DEV, QA, STAGING, PROD with dynamic switching
- **Centralized URL Management** - Environment-specific URLs via UrlManager
- **Static Test Data** - JSON-based data management
- **Comprehensive Reporting** - HTML reports, screenshots, video, trace viewer
- **Parallel Execution** - Optimized for CI/CD pipelines
- **Cross-Browser** - Chromium, Firefox, WebKit
- **Utilities** - Logging, retry helpers, API helpers, data generators, common assertions
- **CI/CD Ready** - GitHub Actions pipeline included

## Prerequisites

- Node.js 18+ (recommended: 22)
- npm

## Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Install Playwright system dependencies (Linux)
npx playwright install-deps
```

## Configuration

Set environment in `.env`:

```env
ENV=QA
HEADLESS=true
BROWSER=chromium
```

Available environments: DEV, QA, STAGING, PROD

## Running Tests

```bash
# Run all tests
npm test

# Run with headed browser
npm run test:headed

# Run specific browser
npm run test:chrome
npm run test:firefox
npm run test:webkit

# Debug mode
npm run test:debug

# UI mode
npm run test:ui
```

## Reports

```bash
# Open HTML report
npm run report:html

# Open Extent report
npm run report:extent
```

## Project Structure

```
├── config/                 # Configuration files
│   ├── envConfig.ts        # Environment config (singleton)
│   ├── environmentManager.ts  # Environment management
│   ├── urlManager.ts       # URL routing per environment
│   ├── globalSetup.ts      # Global test setup
│   └── globalTeardown.ts   # Global test teardown
├── environments/           # Environment JSON configs
│   ├── dev.json
│   ├── qa.json
│   ├── staging.json
│   └── prod.json
├── fixtures/               # Custom Playwright fixtures
│   └── customFixtures.ts
├── pages/                  # Page Object classes
│   ├── BasePage.ts         # Abstract base page
│   ├── LoginPage.ts
│   ├── DashboardPage.ts
│   └── HomePage.ts
├── tests/                  # Test specifications
│   ├── login.spec.ts
│   └── dashboard.spec.ts
├── test-data/              # Static test data (JSON)
│   ├── loginData.json
│   ├── userData.json
│   └── productData.json
├── utils/                  # Utility classes
│   ├── logger.ts
│   ├── browserUtils.ts
│   ├── waitHelpers.ts
│   ├── screenshotHelper.ts
│   ├── retryHelper.ts
│   ├── apiHelpers.ts
│   ├── dataGenerator.ts
│   └── commonAssertions.ts
├── .github/workflows/      # CI/CD pipelines
├── playwright.config.ts    # Playwright configuration
├── package.json
├── tsconfig.json
└── .env
```

## Environment Selection

The framework dynamically selects the environment based on the `ENV` variable in `.env`:

```env
ENV=QA  # Options: DEV, QA, STAGING, PROD
```

## Adding New Tests

1. Add test data to `test-data/` JSON files
2. Create page objects in `pages/` extending `BasePage`
3. Write test specs in `tests/` using custom fixtures

## CI/CD

The framework includes a GitHub Actions pipeline in `.github/workflows/playwright.yml` that:
- Runs tests on Chromium, Firefox, and WebKit in parallel
- Generates HTML reports
- Uploads screenshots and videos on failure

## Best Practices

- Keep locators in page classes, not in tests
- Use `test.step()` for structured reporting
- Leverage fixtures for clean dependency injection
- Store all test data in JSON files
- Use environment managers for URL/credential management
- Follow DRY principles with utility classes
