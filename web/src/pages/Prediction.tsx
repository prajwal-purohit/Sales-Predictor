import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, CircleAlert, DollarSign, RotateCcw, Sparkles, Tv, TrendingUp } from 'lucide-react';
import { MAX_BUDGET, makePrediction, formatNumber, isOutsideDataset, model } from '../lib/model';
import { DEFAULT_BUDGET, HISTORY_LIMIT, loadSession, saveSession } from '../lib/session';
const TrendChart = lazy(() => import('../components/TrendChart'));
import Metrics from '../components/Metrics';

export default function PredictionPage() {
  const [session] = useState(loadSession);
  const [input, setInput] = useState(session.input);
  const [result, setResult] = useState(session.result);
  const [error, setError] = useState('');
  const [history, setHistory] = useState(session.history);
  useEffect(() => { saveSession({ input, result, history }); }, [input, result, history]);
  const parsed = input.trim() === '' ? NaN : Number(input);
  const valid = Number.isFinite(parsed) && parsed >= 0 && parsed <= MAX_BUDGET;
  const changed = !valid || parsed !== result.budget;
  const sliderValue = valid ? Math.min(300, parsed) : 0;
  function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      if (!valid) throw new Error('Enter a number between 0 and 10,000.');
      const next = makePrediction(parsed);
      setResult(next); setError('');
      setHistory(prev => [next, ...prev].slice(0, HISTORY_LIMIT));
    } catch (e) { setError(e instanceof Error ? e.message : 'Invalid budget'); }
  }
  function reset() { setInput(String(DEFAULT_BUDGET)); setResult(makePrediction(DEFAULT_BUDGET)); setError(''); setHistory([]); }
  return <>
    <section className="page-intro">
      <div><p className="eyebrow"><span className="status-dot"/> Machine learning · Sales forecasting</p><h1>Predict your sales.</h1><p className="subtitle">Explore how your TV advertising budget translates into an estimated sales volume.</p></div>
      <a className="outline-button" href="#model">Explore the model <ArrowUpRight size={16}/></a>
    </section>
    <div className="prediction-grid">
      <section className="panel input-panel">
        <div className="panel-heading"><div className="icon-box"><Tv size={21}/></div><div><h2>Advertising budget</h2><p>Enter your planned TV ad spend.</p></div></div>
        <form onSubmit={submit} noValidate>
          <label className="input-label" htmlFor="tv-budget">TV advertising budget</label>
          <div className={'number-field' + (error ? ' error' : '')}><DollarSign size={20}/><input id="tv-budget" type="number" inputMode="decimal" min="0" max={MAX_BUDGET} step="any" value={input} onChange={e => { setInput(e.target.value); setError(''); }} aria-describedby={error ? "unit-help budget-error" : "unit-help"} aria-invalid={Boolean(error)}/><span>thousand</span></div>
          <p id="unit-help" className="help">Example: 150 represents $150,000.</p>
          <input aria-label="Adjust TV advertising budget" className="range" type="range" min="0" max="300" step="1" value={sliderValue} style={{ '--range-progress': (sliderValue / 300 * 100) + '%' } as React.CSSProperties} onChange={e => {setInput(e.target.value);setError('');}} />
          <div className="range-labels"><span>$0</span><span>$150k</span><span>$300k</span></div>
          <div className="preset-row"><span>Quick set</span>{[50,150,250].map(v=><button type="button" key={v} onClick={()=>{setInput(String(v));setError('');}} aria-pressed={parsed===v} className={parsed===v?'preset active':'preset'}>${v}k</button>)}</div>
          {error && <p className="notice error-text" role="alert" id="budget-error"><CircleAlert size={16}/>{error}</p>}
          {valid && isOutsideDataset(parsed) && <p className="notice warning"><CircleAlert size={16}/>Outside the observed TV budget range ($0.7k–$296.4k). Forecasts may be unreliable.</p>}
          <div className="action-row"><button type="submit" className="primary-button"><Sparkles size={18}/> Predict sales <ArrowRight size={18} className="end-arrow"/></button><button type="button" onClick={reset} className="reset-button" title="Reset budget and result" aria-label="Reset budget and result"><RotateCcw size={19}/></button></div>
        </form>
      </section>
      <section className="panel result-panel" aria-live="polite">
        <div className="panel-heading"><div className="icon-box result-icon"><TrendingUp size={23}/></div><div><h2>Sales forecast</h2><p>Calculated by the trained regression model</p></div></div>
        <div className="forecast-label">Estimated sales volume</div>
        <div className="forecast-value">{formatNumber(result.sales)}<span>k units</span></div>
        <div className="forecast-units">Approximately {Math.round(result.sales*1000).toLocaleString('en-US')} units</div>
        <div className="result-details"><div><span>TV budget</span><strong>${formatNumber(result.budget, 1)}k</strong></div><div><span>Baseline sales</span><strong>{formatNumber(model.intercept)}k units</strong></div><div><span>Additional predicted sales</span><strong>+{formatNumber(result.sales-model.intercept)}k units</strong></div></div>
        <div className={changed ? 'result-status pending' : isOutsideDataset(result.budget) ? 'result-status pending' : 'result-status'}>{changed ? <><CircleAlert size={16}/> Budget changed. Predict again to update.</> : isOutsideDataset(result.budget) ? <><CircleAlert size={16}/> Extrapolated forecast</> : <><Check size={16}/> Forecast ready</>}</div>
      </section>
    </div>
    <section className="panel trend-panel"><div className="section-heading"><div><h2>Sales response curve</h2><p>Predicted sales as TV advertising spend increases.</p></div><span className="chart-note">Slope: {formatNumber(model.coefficient,4)}</span></div><Suspense fallback={<div className="chart-loading" role="status">Loading chart…</div>}><TrendChart budget={result.budget}/></Suspense></section>
    <section className="metrics-section"><div className="section-heading"><div><h2>Model performance</h2><p>Evaluation on the notebook’s independent test split.</p></div><a className="text-link" href="#model">View details <ArrowRight size={15}/></a></div><Metrics/></section>
    {history.length > 0 && <section className="panel history-panel"><div className="section-heading"><div><h2>Recent predictions</h2><p>Your latest five forecasts in this browser tab.</p></div><button className="text-link" onClick={()=>setHistory([])}>Clear</button></div><div className="table-scroll" tabIndex={0} role="region" aria-label="Recent predictions table"><table><thead><tr><th>TV budget</th><th>Predicted sales</th><th>Estimated units</th></tr></thead><tbody>{history.map((entry,i)=><tr key={entry.timestamp+'-'+i}><td>${formatNumber(entry.budget,1)}k</td><td>{formatNumber(entry.sales)}k</td><td>{Math.round(entry.sales*1000).toLocaleString('en-US')}</td></tr>)}</tbody></table></div></section>}
  </>;
}
