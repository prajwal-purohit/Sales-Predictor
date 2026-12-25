import type { ReactNode } from 'react';
import { BarChart3, BookOpen, ChartNoAxesCombined, Database, ArrowUpRight, GitFork } from 'lucide-react';
import { ThemeToggle, type Theme } from './ThemeToggle';
import { project } from '../lib/project';

export type Page = 'prediction' | 'model' | 'data';
const nav = [
  { id: 'prediction', label: 'Prediction', shortLabel: 'Prediction', icon: ChartNoAxesCombined },
  { id: 'model', label: 'About the model', shortLabel: 'Model', icon: BookOpen },
  { id: 'data', label: 'Data insights', shortLabel: 'Data insights', icon: Database },
] as const;

export default function Layout({ page, theme, onToggle, children }: {
  page: Page; theme: Theme; onToggle: () => void; children: ReactNode;
}) {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content" onClick={event => {
        event.preventDefault();
        document.getElementById('main-content')?.focus();
      }}>Skip to content</a>
      <header className="topbar">
        <div className="header-inner">
          <a className="brand" href="#prediction" aria-label="Sales Predictor home">
            <div className="brand-mark"><BarChart3 size={23} strokeWidth={2.5} /></div>
            <div><span className="brand-name">Sales<span>Predictor</span></span><span className="brand-caption">by {project.author}</span></div>
          </a>
          <nav aria-label="Primary navigation" className="nav-tabs">
            {nav.map(({ id, label, shortLabel, icon: Icon }) => (
              <a key={id} className={page === id ? 'nav-link active' : 'nav-link'} aria-label={label} aria-current={page === id ? 'page' : undefined} href={'#' + id}>
                <Icon size={17} aria-hidden="true" />
                <span className="nav-full">{label}</span><span className="nav-short">{shortLabel}</span>
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a className="github-button" href={project.repository} target="_blank" rel="noopener noreferrer" aria-label="View Sales Predictor on GitHub (opens in a new tab)" title="View source on GitHub">
              <GitFork size={19} aria-hidden="true" /><span>GitHub</span>
            </a>
            <ThemeToggle theme={theme} onToggle={onToggle} />
          </div>
        </div>
      </header>
      <main id="main-content" className="main-content" tabIndex={-1}>{children}</main>
      <footer className="footer">
        <div><a className="footer-brand" href="#prediction"><BarChart3 size={16} aria-hidden="true" /> SalesPredictor</a><span className="footer-sep" aria-hidden="true" /><span>@Prajwal {project.year}</span></div>
        <a href={project.repository} target="_blank" rel="noopener noreferrer"><GitFork size={16} aria-hidden="true" /> GitHub repository <ArrowUpRight size={14} aria-hidden="true" /></a>
      </footer>
    </div>
  );
}
