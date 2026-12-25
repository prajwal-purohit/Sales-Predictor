import { memo, useMemo } from 'react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, ReferenceDot } from 'recharts';
import { model, predictSales, formatNumber } from '../lib/model';

function TrendChart({ budget }: { budget: number }) {
  const max = Math.max(300, Math.ceil(budget / 50) * 50);
  const points = useMemo(() => Array.from({ length: 31 }, (_, i) => ({ budget: (i / 30) * max, sales: predictSales((i / 30) * max) })), [max]);
  return <div className="chart-frame trend-chart" aria-label="Linear relationship between TV advertising budget and predicted sales">
    <div className="chart-canvas"><ResponsiveContainer width="100%" height="100%" minWidth={0}>
      <LineChart accessibilityLayer data={points} margin={{ top: 12, right: 12, bottom: 12, left: 0 }}>
        <CartesianGrid stroke="var(--grid)" vertical={false} strokeDasharray="3 5" />
        <XAxis type="number" dataKey="budget" domain={[0, max]} tick={{ fill: 'var(--muted)', fontSize: 11 }} tickFormatter={value => '$' + value + 'k'} axisLine={false} tickLine={false} minTickGap={18} />
        <YAxis domain={['auto', 'auto']} tick={{ fill: 'var(--muted)', fontSize: 11 }} axisLine={false} tickLine={false} width={36} tickFormatter={value => value + 'k'} />
        <Tooltip labelFormatter={v => 'Budget: $' + formatNumber(Number(v), 0) + 'k'} formatter={v => [formatNumber(Number(v)) + 'k units', 'Forecast']} contentStyle={{ background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)' }} labelStyle={{ color: 'var(--muted)' }}/>
        <Line dataKey="sales" stroke="var(--accent)" strokeWidth={3} dot={false} activeDot={{ r: 5 }} isAnimationActive={false} />
        <ReferenceDot x={budget} y={model.intercept + model.coefficient * budget} r={6} fill="var(--accent)" stroke="var(--panel)" strokeWidth={3} />
      </LineChart>
    </ResponsiveContainer></div>
    <div className="chart-caption"><span><i className="legend-dot"/>Linear prediction</span><span>TV advertising budget ($ thousands)</span></div>
  </div>;
}

export default memo(TrendChart);
