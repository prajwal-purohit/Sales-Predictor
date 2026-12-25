# SalesPredictor Web Application

A React and TypeScript single-page application for interactive inference and exploration of the trained sales regression model.

**Production:** [prajwal-sales-predictor.vercel.app](https://prajwal-sales-predictor.vercel.app/)

## Architecture

- `src/pages/` — Prediction, About the Model and Data Insights views.
- `src/components/` — Shared layout, theme controls, metrics and chart components.
- `src/lib/model.ts` — Validates TV budgets and evaluates the fitted regression equation.
- `src/data/model.json` — Full-precision coefficients and held-out evaluation metadata.
- `src/data/dataset.json` — Derived chart points and descriptive statistics from the CSV.
- `src/lib/session.ts` — Validated tab-local forecast history and saved input.
- `src/lib/project.ts` — Repository and production links.
- `tests/` — Regression inference and session restoration tests.

The website has three hash-based routes: `#prediction`, `#model` and `#data`. Chart code and secondary pages are lazy-loaded; the regression chart is memoized. No external API or account is required. Theme preference is saved locally and recent forecasts are retained only in the browser tab's session storage.

## Development

Use Node.js 22.12+ (22.x) or Node.js 24.x.

```bash
npm ci
npm run dev
npm test
npm run build
npm run preview
```

The production build performs TypeScript validation and generates static output in `dist/`.

## Model Integration

The app implements the exact one-feature linear regression equation, rather than loading a pickle in the browser. It was checked against the original training data using the same held-out split. If the model is retrained, update `src/data/model.json`, update the accompanying evaluation and verification fixtures, and rerun the tests before deployment.

Avoid loading any untrusted pickle file. The website does not execute pickle files at runtime.

## Accessibility and Responsive Design

The interface supports keyboard navigation, labeled form controls, visible focus states, reduced-motion preferences, mobile number entry, responsive charts and horizontally scrollable tables on smaller devices. Light and true-black AMOLED themes are available.

## Vercel Configuration

| Setting | Value |
|---|---|
| Root directory (in repository) | `web` |
| Framework | Vite |
| Node.js | 24.x or compatible 22.x |
| Install | `npm ci` |
| Build | `npm run build` |
| Output | `dist` |

The `vercel.json` file configures the build. The original CSV, notebook and pickle are preserved outside this folder and are not required by the deployed site.
