import { useId } from 'react';

export type PricePoint = { month: string; average: number | null };

const ptBR = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const monthName = new Intl.DateTimeFormat('pt-BR', { month: 'short', timeZone: 'UTC' });

export const price = (value: number) => ptBR.format(value);
export const monthLabel = (month: string) => monthName.format(new Date(`${month}-01T00:00:00Z`)).replace('.', '');

export function PriceChart({ points, compact = false }: { points: PricePoint[]; compact?: boolean }) {
  const id = useId();
  const width = compact ? 420 : 625;
  const height = compact ? 175 : 260;
  const left = compact ? 20 : 88;
  const right = width - 25;
  const top = 22;
  const bottom = height - 39;
  const values = points.flatMap(({ average }) => average === null ? [] : [average]);
  if (!values.length) return <p>Sem observações para este recorte.</p>;

  const low = Math.min(...values);
  const high = Math.max(...values);
  const padding = Math.max((high - low) * 0.17, 0.035);
  const min = low - padding;
  const max = high + padding;
  const ticks = Array.from({ length: 4 }, (_, index) => max - index * (max - min) / 3);
  const x = (index: number) => points.length === 1 ? (left + right) / 2 : left + (right - left) * index / (points.length - 1);
  const y = (value: number) => bottom - (value - min) / (max - min) * (bottom - top);
  const line = points.map(({ average }, index) => average === null ? '' : `${index && points[index - 1].average !== null ? 'L' : 'M'}${x(index)},${y(average)}`).join(' ');
  const area = points.every(({ average }) => average !== null) && points.length > 1 ? `${line} L${right},${bottom} H${left} Z` : null;
  const description = points.map(({ month, average }) => `${monthLabel(month)} ${average === null ? 'sem observações' : price(average)}`).join(', ');

  return <svg className="price-chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Preço médio por litro. ${description}`}>
    <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop stopColor="currentColor" stopOpacity=".23" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient></defs>
    {ticks.map((tick) => <g key={tick}>
      <line x1={left} x2={right} y1={y(tick)} y2={y(tick)} className="chart-grid" />
      {!compact && <text x={left - 11} y={y(tick) + 5} textAnchor="end" className="chart-label">{price(tick)}</text>}
    </g>)}
    {area && <path d={area} fill={`url(#${id})`} />}
    <path d={line} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    {points.map(({ month, average }, index) => <g key={month}>
      {average !== null && <circle cx={x(index)} cy={y(average)} r="5" className="chart-point"><title>{`${monthLabel(month)} · ${price(average)}`}</title></circle>}
      <text x={x(index)} y={height - 13} textAnchor="middle" className="chart-label">{monthLabel(month)}</text>
    </g>)}
  </svg>;
}
