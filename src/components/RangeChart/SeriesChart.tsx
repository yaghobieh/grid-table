import type { ReactNode } from 'react';
import type { RangeChartData } from '@/utils/rangeChart.utils';
import {
  RANGE_CHART_BAR_RATIO,
  RANGE_CHART_LABEL_SPACE,
  RANGE_CHART_VALUE_SPACE,
  RANGE_CHART_WIDTH,
} from './RangeChart.consts';
import { colorAt, shortLabel, verticalScale } from './RangeChart.utils';

interface Props {
  points: RangeChartData['points'];
  height: number;
  line: boolean;
}

/** Bar or line chart drawn as plain SVG, so it needs no host CSS. */
export function SeriesChart({ points, height, line }: Props): ReactNode {
  const y = verticalScale(points.map((p) => p.value), RANGE_CHART_VALUE_SPACE, height - RANGE_CHART_LABEL_SPACE);
  const slot = RANGE_CHART_WIDTH / points.length;
  const x = (index: number) => slot * index + slot / 2;
  const barWidth = slot * RANGE_CHART_BAR_RATIO;

  return (
    <svg viewBox={`0 0 ${RANGE_CHART_WIDTH} ${height}`} width="100%" height={height}>
      <line x1={0} x2={RANGE_CHART_WIDTH} y1={y(0)} y2={y(0)} stroke="currentColor" opacity={0.25} />
      {line && (
        <polyline
          fill="none"
          stroke={colorAt(0)}
          strokeWidth={2}
          points={points.map((p, i) => `${x(i)},${y(p.value)}`).join(' ')}
        />
      )}
      {points.map((p, i) => (
        <g key={`${p.label}-${i}`}>
          <title>{`${p.label}: ${p.value}`}</title>
          {line ? (
            <circle cx={x(i)} cy={y(p.value)} r={4} fill={colorAt(0)} />
          ) : (
            <rect
              x={x(i) - barWidth / 2}
              y={Math.min(y(p.value), y(0))}
              width={barWidth}
              height={Math.abs(y(p.value) - y(0))}
              rx={3}
              fill={colorAt(0)}
            />
          )}
          <text x={x(i)} y={height - RANGE_CHART_LABEL_SPACE / 2} textAnchor="middle" fontSize={11} fill="currentColor">
            {shortLabel(p.label)}
          </text>
          <text x={x(i)} y={height - 3} textAnchor="middle" fontSize={11} fill="currentColor" opacity={0.6}>
            {p.value}
          </text>
        </g>
      ))}
    </svg>
  );
}
