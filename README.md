# Sales Predictor

**A machine learning web application that forecasts sales from a television advertising budget.**

Developed by **Prajwal Purohit** · 2026

This project brings an end-to-end advertising analysis and Simple Linear Regression model to a responsive, deployable web application. It combines exploratory data analysis, model evaluation and an interactive prediction interface.

## Features

- **Prediction:** Enter TV advertising spend in thousands of dollars, use presets or the interactive slider, and obtain predicted sales in thousands of units.
- **Model overview:** View the fitted equation, training pipeline, evaluation metrics and model limitations.
- **Data insights:** Explore a scatter plot, correlations and descriptive statistics from the original dataset.
- **Modern interface:** Responsive light mode and pure-black AMOLED dark mode, with preference persistence, accessible navigation and interactive charts.
- **Client-side inference:** Predictions use the exact coefficients from the trained model; no backend, paid API, Python server, or environment variables are needed for deployment.

## Technology stack

| Layer | Technology |
|---|---|
| Research and training | Python, pandas, NumPy, scikit-learn, Matplotlib, Seaborn |
| Web application | React, TypeScript, Vite |
| Data visualization | Recharts |
| Icons | Lucide React |
| Testing | Vitest |
| Hosting | Vercel |

## ML model

The uploaded `sales_predictor.pkl` contains a **TV-only Simple Linear Regression** estimator. The notebook also experiments with multiple regression, but that model is not the saved estimator.

```text
Sales = 7.239459830751138 + 0.046407802128152764 × TV
```

TV budget is measured in thousands of dollars; sales are measured in thousands of units.

| Metric | Held-out test set |
|---|---:|
| R² | 0.6714 |
| MAE | 2.2759 |
| RMSE | 2.9952 |
| Training observations | 140 |
| Test observations | 60 |

The test split uses `test_size=0.3` and `random_state=42`. The predictions and metrics were independently checked against the supplied CSV; the fitted scores agree with the notebook's Simple Linear Regression results. R² measures explained variance, not prediction accuracy.

The browser implements the model's exact linear equation using the exported full-precision coefficients. The original pickle is retained separately for ML research and is **not executed or loaded at website runtime**. Changing the pickle requires updating the web model parameters and verifying the results again.

## Repository structure

```text
Sales-Predictor/
├── Advertising.csv
├── Sales-Prediction-Linear-Regression.ipynb
├── sales_predictor.pkl
├── README.md
├── .gitignore
└── web/
    ├── public/
    │   └── favicon.svg
    ├── src/
    │   ├── components/      # Shared UI, navigation, charts and metrics
    │   ├── data/            # Exported model parameters and chart data
    │   ├── lib/             # Inference and validation utilities
    │   ├── pages/           # Prediction, model overview and data insights
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── styles.css
    ├── tests/
    │   └── model.test.ts
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── tsconfig.json
    ├── vite.config.ts
    └── vercel.json
```

The original pickle, notebook and CSV are stored in the repository root **outside** the website folder. The app uses only its generated JSON assets, so Vercel does not need the original research files at runtime.

## Run locally

Install Node.js 22.12+ (22.x) or Node.js 24.x. From the extracted repository root:

```bash
cd web
npm ci
npm run dev
```

Open the local address printed in the terminal (usually http://localhost:5173).

### Production build and tests

```bash
npm test
npm run build
npm run preview
```

The production files are built into `web/dist/`.

## Deploy on Vercel

1. Extract the ZIP. Open the extracted `Sales-Predictor` folder.
2. Upload the **contents** of that folder to your GitHub repository, preserving the folder structure.
3. In Vercel, choose **Add New → Project**, then import your GitHub repository.
4. Configure the following settings before deploying:

| Setting | Value |
|---|---|
| Framework preset | Vite |
| Root directory | `web` |
| Node.js version | 24.x (or compatible 22.x) |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variables | None |

5. Click **Deploy**. When complete, Vercel will supply a public URL.
6. Use the deployed site to test a TV budget of 150; the forecast should be approximately **14.20 thousand units**.

The `web/vercel.json` file includes the Vite build configuration. The most important setting is the **Root Directory: `web`**.

Reference: [Vercel build configuration](https://vercel.com/docs/builds/configure-a-build).

## Limitations

- The prediction is an estimate from a single-feature observational model, not a causal claim.
- Radio and newspaper advertising are analyzed but are not inputs to the saved model.
- Inputs outside the observed TV budget range ($0.7k–$296.4k) are flagged as extrapolation.
- The reported metrics reflect one held-out test split; they are not a guarantee of future performance.

---

@Prajwal 2026
