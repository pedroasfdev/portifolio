import { useId, useState } from 'react';
import { fullMonthLabel, monthLabel, monthYearLabel, price } from '../lib/format';

export type PricePoint = { month: string; average: number | null };

export function PriceChart({ points, compact = false }: { points: PricePoint[]; compact?: boolean }) {
  const id = useId();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const width = compact ? 420 : 625;
  const height = compact ? 175 : 260;
  const left = compact ? 20 : 88;
  const right = width - 25;
  const top = 28;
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
  const activePoint = activeIndex !== null && points[activeIndex]?.average != null ? points[activeIndex] : null;

  return <svg
    className="price-chart"
    viewBox={`0 0 ${width} ${height}`}
    role="img"
    aria-label={`Preço médio por litro. ${description}`}
    onMouseLeave={() => setActiveIndex(null)}
  >
    <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop stopColor="currentColor" stopOpacity=".23" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient></defs>
    {ticks.map((tick) => <g key={tick}>
      <line x1={left} x2={right} y1={y(tick)} y2={y(tick)} className="chart-grid" />
      {!compact && <text x={left - 11} y={y(tick) + 5} textAnchor="end" className="chart-label">{price(tick)}</text>}
    </g>)}
    {area && <path d={area} fill={`url(#${id})`} />}
    <path d={line} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    {points.map(({ month, average }, index) => <g key={month}>
      {average !== null && <>
        <circle
          cx={x(index)}
          cy={y(average)}
          r={activeIndex === index ? 7 : 5}
          className="chart-point"
        >
          <title>{`${monthYearLabel(month)} · ${price(average)}`}</title>
        </circle>
        {!compact && <circle
          cx={x(index)}
          cy={y(average)}
          r="20"
          fill="transparent"
          className="chart-hit"
          tabIndex={0}
          role="button"
          aria-label={`${fullMonthLabel(month)}: ${price(average)} por litro`}
          onMouseEnter={() => setActiveIndex(index)}
          onFocus={() => setActiveIndex(index)}
          onBlur={() => setActiveIndex(null)}
          onClick={() => setActiveIndex(activeIndex === index ? null : index)}
        />}
      </>}
      <text x={x(index)} y={height - 13} textAnchor="middle" className="chart-label">{monthLabel(month)}</text>
    </g>)}
    {!compact && activePoint && activePoint.average !== null && activeIndex !== null && (() => {
      const cx = x(activeIndex);
      const cy = y(activePoint.average);
      const label = `${monthLabel(activePoint.month)} · ${price(activePoint.average)}`;
      const boxWidth = 128;
      const boxHeight = 26;
      const bx = Math.min(Math.max(cx - boxWidth / 2, left), right - boxWidth);
      const by = cy - boxHeight - 12 < 2 ? cy + 12 : cy - boxHeight - 12;
      return <g className="chart-tooltip" pointerEvents="none">
        <rect x={bx} y={by} width={boxWidth} height={boxHeight} />
        <text x={bx + boxWidth / 2} y={by + 17} textAnchor="middle">{label}</text>
      </g>;
    })()}
  </svg>;
}
