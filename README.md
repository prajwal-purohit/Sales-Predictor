# Sales Predictor — Machine Learning

**Advertising expenditure analysis, exploratory data analysis and sales prediction using linear regression.**

A data science project investigating the relationship between advertising budgets and sales volume. The analysis compares Simple Linear Regression with Multiple Linear Regression to assess how individual and combined advertising channels contribute to sales prediction.

[Dataset](Advertising.csv) · [ML Notebook](Sales-Prediction-Linear-Regression.ipynb) · [Trained Model](sales_predictor.pkl)

## Objective

- Analyse the distribution and statistical relationships of advertising expenditure and sales.
- Identify the most informative individual advertising feature through exploratory data analysis.
- Train and compare single-feature and multiple-feature regression models.
- Evaluate predictive performance on unseen data and interpret regression coefficients and residuals.

## Dataset

The [Advertising dataset](Advertising.csv) contains **200 observations** across three advertising channels and one continuous target.

| Variable | Role | Unit |
| :--- | :--- | :--- |
| TV | Predictor | Thousands of dollars |
| Radio | Predictor | Thousands of dollars |
| Newspaper | Predictor | Thousands of dollars |
| Sales | Target | Thousands of units |

**Data preparation:** Removed the redundant index column, standardised column names, examined data types and checked for missing values. All four numerical columns contain 200 non-null values.

## Exploratory Data Analysis

The notebook uses descriptive statistics, histograms with KDE curves, boxplots, scatter plots with regression lines, a Pearson correlation heatmap and pair plots to examine distributions, potential outliers and relationships.

| Variable | Mean | Standard deviation | Min | Max |
| :--- | ---: | ---: | ---: | ---: |
| TV | 147.04 | 85.85 | 0.70 | 296.40 |
| Radio | 23.26 | 14.85 | 0.00 | 49.60 |
| Newspaper | 30.55 | 21.78 | 0.30 | 114.00 |
| Sales | 14.02 | 5.22 | 1.60 | 27.00 |

### Correlation with sales

| Advertising channel | Pearson correlation | Interpretation |
| :--- | ---: | :--- |
| TV | 0.782 | Strongest positive linear association |
| Radio | 0.576 | Moderate positive association |
| Newspaper | 0.228 | Weak positive association |

TV is the strongest individual linear predictor in this dataset. Radio provides additional predictive information, while newspaper expenditure shows a weaker marginal association with sales. Correlation does not establish causation.

## Machine Learning Methodology

```text
Data acquisition → Data cleaning → Exploratory data analysis
     → Train-test split → Model training → Performance evaluation
     → Residual diagnostics → Coefficient interpretation
```

Both models use scikit-learn's `LinearRegression` (ordinary least squares) and the same reproducible **70:30 train-test split** with `random_state=42`.

| Configuration | Value |
| :--- | :--- |
| Training set | 140 observations |
| Testing set | 60 observations |
| Simple Linear Regression | TV only |
| Multiple Linear Regression | TV, Radio and Newspaper |
| Target variable | Sales |

### Simple Linear Regression

```text
Predicted Sales = 7.2395 + 0.0464 × TV
```

The fitted slope indicates that each additional $1,000 of TV advertising expenditure is associated with approximately 46 additional predicted sales units. The intercept is the estimated sales volume at zero TV spend, not a guaranteed baseline.

### Multiple Linear Regression

```text
Predicted Sales = 2.7089 + 0.0441 × TV + 0.1993 × Radio + 0.0069 × Newspaper
```

Each coefficient describes the estimated change in sales (in thousands of units) per additional thousand dollars of channel expenditure, holding the other included predictors constant. These are predictive associations rather than causal effects.

## Model Evaluation

Metrics are calculated on the same 60 held-out observations.

| Metric | Simple Linear Regression | Multiple Linear Regression |
| :--- | ---: | ---: |
| R² | 0.6714 | **0.8609** |
| Mean Absolute Error (MAE) | 2.2759 | **1.5117** |
| Root Mean Squared Error (RMSE) | 2.9952 | **1.9485** |

The multiple regression model achieves lower prediction errors and explains more variation in test-set sales than the TV-only model. R² measures explained variance, not classification accuracy; MAE and RMSE are in thousands of sales units.

### Residual Analysis

Multiple Linear Regression diagnostics include actual-versus-predicted plots, residuals versus fitted values, a residual histogram and a Q–Q plot. The Shapiro–Wilk test reports a statistic of **0.9257** and a p-value of **0.0013**, providing evidence against residual normality at the 5% significance level. This limits normal-theory inference and motivates further model assessment.

## Key Findings

- TV has the strongest marginal correlation with sales among the three channels.
- Including radio and newspaper together with TV improves held-out predictive performance.
- Newspaper has a comparatively small fitted coefficient in the multivariate model.
- A single train-test split and the observed residual distribution warrant caution. Cross-validation, alternative specifications and additional data are useful next steps.
- Extrapolating beyond the observed advertising expenditure ranges may produce unreliable estimates.

## Tools & Libraries

Python · Jupyter Notebook · pandas · NumPy · Matplotlib · Seaborn · SciPy · scikit-learn · pickle

## ML Resources

| File | Purpose |
| :--- | :--- |
| [Advertising.csv](Advertising.csv) | Original advertising dataset |
| [Sales-Prediction-Linear-Regression.ipynb](Sales-Prediction-Linear-Regression.ipynb) | Data preparation, EDA, model training, evaluation and diagnostics |
| [sales_predictor.pkl](sales_predictor.pkl) | Serialized TV-only regression estimator |

## Reproduce the Analysis

```bash
git clone https://github.com/prajwal-purohit/Sales-Predictor.git
cd Sales-Predictor
python -m pip install jupyterlab pandas numpy matplotlib seaborn scipy scikit-learn
jupyter lab
```

Open the training notebook and run through the analysis and model evaluation cells. To regenerate the TV-only estimator after fitting `slr`, use:

```python
import pickle

with open("sales_predictor.pkl", "wb") as file:
    pickle.dump(slr, file)
```

Only load pickle files from trusted sources. Use the same scikit-learn version as the original model for reliable deserialization.

---

**Prajwal Purohit** · [GitHub](https://github.com/prajwal-purohit)
