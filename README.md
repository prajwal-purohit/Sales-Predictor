# SalesPredictor

**An end-to-end machine learning project for forecasting sales from television advertising expenditure.**

[Live Demo](https://prajwal-sales-predictor.vercel.app/) · [Model Overview](https://prajwal-sales-predictor.vercel.app/#model) · [Data Insights](https://prajwal-sales-predictor.vercel.app/#data) · [Training Notebook](Sales-Prediction-Linear-Regression.ipynb)

Developed by **Prajwal Purohit**.

## Project Overview

SalesPredictor connects exploratory data analysis, statistical modeling and frontend engineering in one reproducible project. A trained Simple Linear Regression model estimates sales volume from TV advertising expenditure. A responsive React application exposes the model through an interactive forecasting interface, explains its performance and visualizes the underlying dataset.

The goal is to demonstrate a complete ML workflow: preparing data, training and evaluating a model, interpreting the result, and deploying a usable web application.

## Key Features

- **Sales forecasting:** Enter a TV advertising budget, adjust it with a slider, compare forecasts and review recent predictions.
- **Model transparency:** Inspect the fitted regression equation, training pipeline, held-out evaluation and limitations.
- **Exploratory data analysis:** Interactive scatter plot, Pearson correlations and descriptive statistics for the Advertising dataset.
- **Responsive experience:** Phone, tablet and desktop layouts with light mode and true-black AMOLED mode.
- **Efficient inference:** Full-precision model parameters run directly in the browser, with no API costs or Python runtime dependencies.
- **Input validation:** Invalid or negative values are rejected and extrapolation is clearly identified.

## Machine Learning Workflow

```text
Advertising dataset → Data cleaning and EDA
                    → Train/test split (70/30)
                    → Simple Linear Regression
                    → Held-out evaluation
                    → Export fitted parameters
                    → Browser inference → Vercel
```

| Dataset detail | Value |
|---|---:|
| Observations | 200 |
| Input advertising channels explored | TV, radio, newspaper |
| Feature used in deployed model | TV |
| Training observations | 140 |
| Test observations | 60 |
| Random state | 42 |

The saved [model](sales_predictor.pkl) is a TV-only scikit-learn estimator. The notebook also studies multiple linear regression, but that is not the estimator deployed here.

### Model performance

| Held-out metric | Value |
|---|---:|
| R² | 0.6714 |
| Mean Absolute Error | 2.2759 |
| Root Mean Squared Error | 2.9952 |

R² represents explained variance, not prediction accuracy. MAE and RMSE are measured in thousands of sales units.

The deployed application uses the exact fitted equation:

```text
Predicted Sales = 7.239459830751138 + 0.046407802128152764 × TV
```

TV expenditure is expressed in thousands of dollars and sales in thousands of units. For example, **$150,000** spent on TV advertising produces an estimate of **14.20 thousand units**. The original pickle is preserved for reproducibility; it is not deserialized at runtime.

## Technology Stack

| Area | Technologies |
|---|---|
| Data analysis | Python, pandas, NumPy, Matplotlib, Seaborn |
| Machine learning | scikit-learn, Linear Regression |
| Frontend | React, TypeScript, Vite |
| Visualization | Recharts, Lucide React |
| Quality | Vitest, TypeScript checking, responsive browser testing |
| Deployment | Vercel, GitHub |

## Repository Structure

```text
Sales-Predictor/
├── Advertising.csv
├── Sales-Prediction-Linear-Regression.ipynb
├── 11.14_Linear_Regression_Dataset.ipynb
├── sales_predictor.pkl
├── README.md
└── web/
    ├── public/
    ├── src/
    │   ├── components/       # Navigation, charts and shared UI
    │   ├── data/             # Exported model and visualization data
    │   ├── lib/              # Prediction, validation and session logic
    │   ├── pages/            # Prediction, Model, Data Insights
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── styles.css
    ├── tests/               # Inference and session unit tests
    ├── README.md
    ├── package.json
    ├── package-lock.json
    └── vercel.json
```

The original notebooks, CSV and pickle remain at the repository root, outside the website application.

## Getting Started

Requires Node.js 22.12+ (22.x) or Node.js 24.x.

```bash
git clone https://github.com/prajwal-purohit/Sales-Predictor.git
cd Sales-Predictor/web
npm ci
npm run dev
```

Open the local address printed by Vite. To run tests and build for production:

```bash
npm test
npm run build
npm run preview
```

See [web/README.md](web/README.md) for frontend architecture, model integration, and deployment settings.

## Deployment

The application is deployed on [Vercel](https://prajwal-sales-predictor.vercel.app/). To deploy your own copy, import this repository and select the following settings:

| Setting | Value |
|---|---|
| Framework | Vite |
| Root directory | `web` |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variables | None |

## Limitations

- The model estimates sales using only TV advertising expenditure; it does not establish causation.
- Predictions beyond the observed TV budget range ($0.7k–$296.4k) are extrapolations and may be unreliable.
- The evaluation reflects a single held-out split and is not a guarantee of future results.

## Author

**Prajwal Purohit** — Machine Learning & Data Science

[GitHub Profile](https://github.com/prajwal-purohit) · [Live Application](https://prajwal-sales-predictor.vercel.app/)

@Prajwal 2026
