# SalesPredictor — Model Reference

The project analyses advertising expenditure and sales volume using exploratory data analysis and linear regression. For the complete scientific methodology, model comparison, statistical findings and reproduction instructions, see the [main project README](../README.md).

## Machine Learning Resources

- [Advertising dataset](../Advertising.csv): 200 observations covering TV, radio, newspaper and sales.
- [Training notebook](../Sales-Prediction-Linear-Regression.ipynb): data preparation, distributions, correlations, regression models and diagnostics.
- [Saved estimator](../sales_predictor.pkl): TV-only Simple Linear Regression.
- [Model parameters](src/data/model.json): full-precision fitted coefficients and evaluation metrics.
- [Dataset statistics](src/data/dataset.json): derived data points and descriptive statistics.

## Model Specification

The TV-only model estimates sales (thousands of units) from TV advertising expenditure (thousands of dollars):

```text
Predicted Sales = 7.239459830751138 + 0.046407802128152764 × TV
```

The model was trained on 140 observations and evaluated on 60 held-out observations using a fixed random state of 42.

| Evaluation metric | Value |
| :--- | ---: |
| R² | 0.6714 |
| MAE | 2.2759 |
| RMSE | 2.9952 |

MAE and RMSE are in thousands of sales units. R² represents explained variance rather than prediction accuracy. The notebook also compares this baseline against Multiple Linear Regression using all three advertising channels.

When retraining, recalculate fitted parameters, held-out metrics and derived dataset statistics together. Avoid loading untrusted pickle files.
