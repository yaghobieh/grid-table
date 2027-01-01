import type { ReactNode } from 'react';
import type { RangeChartData } from '@/utils/rangeChart.utils';
import { colorAt, slicePath } from './RangeChart.utils';

/** Pie with a legend. Negative values have no slice. */
export function PieSlices({ points, height }: { points: RangeChartData['points']; height: number }): ReactNode {
  const total = points.reduce((sum, p) => sum + Math.max(0, p.value), 0) || 1;
  const center = height / 2;
  let drawn = 0;

  return (
    <div className="gt-range-chart-pie">
      <svg width={height} height={height} viewBox={`0 0 ${height} ${height}`}>
        {points.map((p, i) => {
          const from = drawn / total;
          drawn += Math.max(0, p.value);
          const to = drawn / total;
          if (to - from >= 1) return <circle key={i} cx={center} cy={center} r={center} fill={colorAt(i)} />;
          return (
            <path key={i} d={slicePath(from, to, center, center)} fill={colorAt(i)}>
              <title>{`${p.label}: ${p.value}`}</title>
            </path>
          );
        })}
      </svg>
      <ul>
        {points.map((p, i) => (
          <li key={i}>
            <span style={{ background: colorAt(i) }} />
            {p.label}: {p.value}
          </li>
        ))}
      </ul>
    </div>
  );
}
