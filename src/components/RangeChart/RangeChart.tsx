import { useState, type ReactNode } from 'react';
import type { RangeChartType } from '@/types';
import type { RangeChartData } from '@/utils/rangeChart.utils';
import { RANGE_CHART_HEIGHT, RANGE_CHART_TYPES } from './RangeChart.consts';
import { PieSlices } from './PieSlices';
import { SeriesChart } from './SeriesChart';

export interface RangeChartProps {
  data: RangeChartData;
  title: string;
  type?: RangeChartType;
  height?: number;
}

export function RangeChart({ data, title, type = 'bar', height = RANGE_CHART_HEIGHT }: RangeChartProps): ReactNode {
  const [active, setActive] = useState<RangeChartType>(type);

  return (
    <div className="gt-range-chart" role="figure" aria-label={title}>
      <div className="gt-range-chart-types">
        <strong>{title}</strong>
        {RANGE_CHART_TYPES.map((option) => (
          <button key={option} type="button" aria-pressed={option === active} onClick={() => setActive(option)}>
            {option}
          </button>
        ))}
      </div>
      {active === 'pie' ? (
        <PieSlices points={data.points} height={height} />
      ) : (
        <SeriesChart points={data.points} height={height} line={active === 'line'} />
      )}
    </div>
  );
}
