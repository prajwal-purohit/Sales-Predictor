import { Gauge, Crosshair, ChartNoAxesCombined, Database } from 'lucide-react';
import { model, formatNumber } from '../lib/model';

export default function Metrics() {
  const metrics = [
    { title: 'R² score', value: formatNumber(model.r2, 4), note: '67.14% of variance explained', Icon: ChartNoAxesCombined },
    { title: 'Mean absolute error', value: formatNumber(model.mae), note: 'Thousands of units', Icon: Crosshair },
    { title: 'Root mean squared error', value: formatNumber(model.rmse), note: 'Thousands of units', Icon: Gauge },
    { title: 'Test observations', value: String(model.testSize), note: '30% held-out data', Icon: Database },
  ];
  return <div className="metrics-grid">{metrics.map(({title,value,note,Icon})=><article className="metric-card" key={title}><div className="metric-label"><Icon size={17}/>{title}</div><div className="metric-value">{value}</div><p>{note}</p></article>)}</div>;
}
