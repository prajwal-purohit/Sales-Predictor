import { describe, expect, it } from 'vitest';
import { parseSession, DEFAULT_BUDGET, HISTORY_LIMIT } from '../src/lib/session';
import { predictSales } from '../src/lib/model';

describe('Prediction session', () => {
  it('recovers safely from unavailable or malformed session data', () => {
    for (const value of [null, '{wrong', 'null', '[]']) {
      expect(parseSession(value).result.budget).toBe(DEFAULT_BUDGET);
    }
  });
  it('restores the last valid result and recomputes sales', () => {
    const session = parseSession(JSON.stringify({ input: '250', result: { budget: 250, sales: 999 }, history: [{ budget: 100, timestamp: 1 }] }));
    expect(session.input).toBe('250');
    expect(session.result.sales).toBe(predictSales(250));
    expect(session.history[0].sales).toBe(predictSales(100));
  });
  it('rejects invalid budgets and limits history', () => {
    const session = parseSession(JSON.stringify({ result: { budget: -1 }, history: [{ budget: -9 }, ...Array.from({ length: 8 }, () => ({ budget: 150 }))] }));
    expect(session.result.budget).toBe(DEFAULT_BUDGET);
    expect(session.history.length).toBeLessThanOrEqual(HISTORY_LIMIT);
    expect(session.history.every(p => p.budget >= 0)).toBe(true);
  });
});
