import model from '../data/model.json';

export { model };
export const MAX_BUDGET = 10000;

export function predictSales(tv: number): number {
  if (!Number.isFinite(tv) || tv < 0 || tv > MAX_BUDGET) {
    throw new RangeError('Enter a valid TV budget between 0 and 10,000 ($ thousands).');
  }
  return model.intercept + model.coefficient * tv;
}

export const formatNumber = (n: number, decimals = 2) =>
  new Intl.NumberFormat('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(n);

export const isOutsideDataset = (tv: number) =>
  tv < model.observedBudgetMin || tv > model.observedBudgetMax;

export type Prediction = { budget: number; sales: number; timestamp: number };

export function makePrediction(budget: number): Prediction {
  return { budget, sales: predictSales(budget), timestamp: Date.now() };
}
