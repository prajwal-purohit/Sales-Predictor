import { makePrediction, MAX_BUDGET, type Prediction } from './model';

export const DEFAULT_BUDGET = 150;
export const SESSION_KEY = 'sales-predictor-session-v1';
export const HISTORY_LIMIT = 5;

export interface PredictionSession {
  input: string;
  result: Prediction;
  history: Prediction[];
}

export function defaultSession(): PredictionSession {
  return { input: String(DEFAULT_BUDGET), result: makePrediction(DEFAULT_BUDGET), history: [] };
}

function restorePrediction(value: unknown): Prediction | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const { budget, timestamp } = value as Partial<Prediction>;
  if (typeof budget !== 'number' || !Number.isFinite(budget) || budget < 0 || budget > MAX_BUDGET) return undefined;
  const prediction = makePrediction(budget);
  return { ...prediction, timestamp: typeof timestamp === 'number' && Number.isFinite(timestamp) ? timestamp : prediction.timestamp };
}

/** Validate restored browser data and recompute sales from the trusted model. */
export function parseSession(raw: string | null): PredictionSession {
  const fallback = defaultSession();
  if (!raw) return fallback;
  try {
    const value = JSON.parse(raw);
    if (!value || typeof value !== 'object') return fallback;
    return {
      input: typeof value.input === 'string' && value.input.length <= 32 ? value.input : fallback.input,
      result: restorePrediction(value.result) ?? fallback.result,
      history: Array.isArray(value.history)
        ? value.history.slice(0, HISTORY_LIMIT).map(restorePrediction).filter((item: Prediction | undefined): item is Prediction => item !== undefined)
        : [],
    };
  } catch { return fallback; }
}

export function loadSession(): PredictionSession {
  try { return parseSession(sessionStorage.getItem(SESSION_KEY)); }
  catch { return defaultSession(); }
}

export function saveSession(value: PredictionSession): void {
  try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(value)); }
  catch { /* Works without browser storage, including private browsing. */ }
}
