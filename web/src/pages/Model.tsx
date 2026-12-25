import { lazy, Suspense } from 'react';
import { ArrowRight, Braces, CheckCircle2, Code2, Database, FlaskConical, GitBranch, Info, GitFork, ArrowUpRight, Globe, NotebookPen } from 'lucide-react';
import { model, formatNumber } from '../lib/model';
import Metrics from '../components/Metrics';
import { project } from '../lib/project';
const TrendChart = lazy(() => import('../components/TrendChart'));

export default function ModelPage() {
  return <>
    <section className="page-intro"><div><p className="eyebrow"><span className="status-dot"/> Model documentation</p><h1>About the model.</h1><p className="subtitle">A transparent, single-feature regression model trained on historical advertising and sales data.</p></div><a className="outline-button" href="#prediction">Make a prediction <ArrowRight size={16}/></a></section>
    <section className="model-grid">
      <article className="panel model-overview"><div className="panel-heading"><div className="icon-box"><Braces size={22}/></div><div><h2>Simple Linear Regression</h2><p>Scikit-learn · Ordinary least squares</p></div></div><p className="body-copy">The deployed estimator learns a linear relationship between TV advertising expenditure and the number of product units sold. It uses the exact coefficients exported from the supplied trained model.</p><div className="equation"><span>Prediction equation</span><code>Sales = {formatNumber(model.intercept,6)} + {formatNumber(model.coefficient,8)} × TV</code></div><div className="spec-list"><div><span>Input feature</span><strong>TV advertising ($ thousands)</strong></div><div><span>Target</span><strong>Sales (thousands of units)</strong></div><div><span>Training / test split</span><strong>140 / 60 (70 / 30)</strong></div><div><span>Random state</span><strong>{model.randomState}</strong></div><div><span>Inference</span><strong>Local, deterministic</strong></div></div></article>
      <article className="panel model-overview"><div className="panel-heading"><div className="icon-box"><GitBranch size={22}/></div><div><h2>Training pipeline</h2><p>Reproducible research workflow</p></div></div><ol className="pipeline"><li><div className="pipeline-icon"><Database size={18}/></div><div><strong>Prepare dataset</strong><p>200 observations; remove index column, normalize column names.</p></div></li><li><div className="pipeline-icon"><FlaskConical size={18}/></div><div><strong>Split and train</strong><p>70% training / 30% testing; fit on TV and sales.</p></div></li><li><div className="pipeline-icon"><CheckCircle2 size={18}/></div><div><strong>Evaluate performance</strong><p>Use held-out R², MAE and RMSE metrics.</p></div></li><li><div className="pipeline-icon"><Code2 size={18}/></div><div><strong>Deploy inference</strong><p>Export the fitted intercept and coefficient for browser inference.</p></div></li></ol></article>
    </section>
    <section className="metrics-section"><div className="section-heading"><div><h2>Test-set evaluation</h2><p>Metrics verified using the original CSV and fitted coefficients.</p></div></div><Metrics/></section>
    <section className="panel trend-panel"><div className="section-heading"><div><h2>Interpreting the coefficient</h2><p>For every additional $1,000 spent on TV advertising, estimated sales increase by about 46 units.</p></div></div><Suspense fallback={<div className="chart-loading" role="status">Loading chart…</div>}><TrendChart budget={150}/></Suspense></section>
    <section className="panel note-panel"><Info size={23}/><div><h2>Scope and limitations</h2><p>This is an observational, single-feature model, not evidence of causality. Radio and newspaper were explored in the notebook but are not part of the saved pickle. Forecasts beyond the observed data range may be unreliable. The R² score measures explained variance, not percentage prediction accuracy.</p></div></section>
    <section className="panel resources-panel">
      <div className="section-heading"><div><h2>Project resources</h2><p>Explore the implementation, training notebook and deployed application.</p></div></div>
      <div className="resource-grid">
        <a href={project.repository} target="_blank" rel="noopener noreferrer" className="resource-link"><div className="resource-icon"><GitFork size={21}/></div><div><strong>GitHub repository</strong><span>Source code and research files</span></div><ArrowUpRight size={17} className="resource-arrow"/></a>
        <a href={project.website} target="_blank" rel="noopener noreferrer" className="resource-link"><div className="resource-icon"><Globe size={21}/></div><div><strong>Live website</strong><span>Production deployment on Vercel</span></div><ArrowUpRight size={17} className="resource-arrow"/></a>
        <a href={project.repository + '/blob/main/Sales-Prediction-Linear-Regression.ipynb'} target="_blank" rel="noopener noreferrer" className="resource-link"><div className="resource-icon"><NotebookPen size={21}/></div><div><strong>Training notebook</strong><span>Data exploration and evaluation</span></div><ArrowUpRight size={17} className="resource-arrow"/></a>
      </div>
    </section>
  </>;
}
