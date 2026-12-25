import { lazy, Suspense, useEffect, useState } from 'react';
import Layout, { type Page } from './components/Layout';
import type { Theme } from './components/ThemeToggle';
import PredictionPage from './pages/Prediction';

const ModelPage = lazy(() => import('./pages/Model'));
const DataPage = lazy(() => import('./pages/Data'));

function getPage(): Page {
  const value = window.location.hash.slice(1);
  return value === 'model' || value === 'data' ? value : 'prediction';
}
function getTheme(): Theme {
  try {
    const stored = localStorage.getItem('sales-predictor-theme');
    if (stored === 'light' || stored === 'dark') return stored;
  } catch { /* storage unavailable */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [page, setPage] = useState<Page>(getPage);
  const [theme, setTheme] = useState<Theme>(getTheme);

  useEffect(() => {
    const handler = () => {
      if (window.location.hash === '#main-content') return;
      setPage(getPage());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#000000' : '#f7f8fc');
    try { localStorage.setItem('sales-predictor-theme', theme); }
    catch { /* storage unavailable */ }
  }, [theme]);

  useEffect(() => {
    document.title = ({ prediction: 'Predict Sales', model: 'About the Model', data: 'Data Insights' })[page] + ' | SalesPredictor';
  }, [page]);

  return (
    <Layout page={page} theme={theme} onToggle={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}>
      <div className="page-content" key={page}>
        <Suspense fallback={<div className="panel loading-panel" role="status">Loading page…</div>}>
          {page === 'prediction' ? <PredictionPage /> : page === 'model' ? <ModelPage /> : <DataPage />}
        </Suspense>
      </div>
    </Layout>
  );
}
