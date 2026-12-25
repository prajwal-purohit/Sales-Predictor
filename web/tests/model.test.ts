import { describe, expect, it } from 'vitest';
import { model, predictSales, isOutsideDataset } from '../src/lib/model';
describe('Exact trained simple linear regression', () => {
  it('preserves the pickle intercept and coefficient', () => {
    expect(model.intercept).toBe(7.239459830751138);
    expect(model.coefficient).toBe(0.046407802128152764);
  });
  it.each([[0,7.239459830751138],[50,9.559849937158777],[100,11.880240043566413],[150,14.200630149974053],[250,18.84141036278933],[296.4,20.994732381535616]])('matches reference at $%sk', (budget, expected) => {
    expect(predictSales(budget)).toBeCloseTo(expected, 12);
  });
  it('rejects invalid inputs', () => {
    for (const v of [-1, Infinity, NaN, 10001]) expect(() => predictSales(v)).toThrow();
  });
  it('marks extrapolation', () => {
    expect(isOutsideDataset(0)).toBe(true);
    expect(isOutsideDataset(150)).toBe(false);
    expect(isOutsideDataset(300)).toBe(true);
  });
});
