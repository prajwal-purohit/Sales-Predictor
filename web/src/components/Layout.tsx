import type { ReactNode } from 'react';
import { BarChart3, BookOpen, ChartNoAxesCombined, Database, ArrowUpRight } from 'lucide-react';
import { ThemeToggle, type Theme } from './ThemeToggle';

export type Page = 'prediction' | 'model' | 'data';
const nav = [
  { id: 'prediction', label: 'Prediction', icon: ChartNoAxesCombined },
  { id: 'model', label: 'About the model', icon: BookOpen },
  { id: 'data', label: 'Data insights', icon: Database },
] as const;

export default function Layout({ page, theme, onToggle, children }: { page: Page; theme: Theme; onToggle: () => void; children: ReactNode }) {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="topbar">
        <div className="header-inner">
          <a className="brand" href="#prediction" aria-label="Sales Predictor home">
            <div className="brand-mark"><BarChart3 size={23} strokeWidth={2.5} /></div>
            <div><span className="brand-name">Sales<span>Predictor</span></span><span className="brand-caption">by Prajwal Purohit</span></div>
          </a>
          <nav aria-label="Primary navigation" className="nav-tabs">
            {nav.map(({ id, label, icon: Icon }) => (
              <a key={id} className={page === id ? 'nav-link active' : 'nav-link'} aria-current={page === id ? 'page' : undefined} href={'#' + id}><Icon size={17} /><span>{label}</span></a>
            ))}
          </nav>
          <ThemeToggle theme={theme} onToggle={onToggle} />
        </div>
      </header>
      <main id="main-content" className="main-content" tabIndex={-1} key={page}>{children}</main>
      <footer className="footer"><div><a className="footer-brand" href="#prediction"><BarChart3 size={16} /> SalesPredictor</a><span className="footer-sep" /> <span>@Prajwal 2026</span></div><a href="https://github.com/prajwal-purohit" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14}/></a></footer>
    </div>
  );
}
