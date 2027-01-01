import { RANGE_CHART_COLORS, RANGE_CHART_LABEL_MAX } from './RangeChart.consts';

export const colorAt = (index: number): string => RANGE_CHART_COLORS[index % RANGE_CHART_COLORS.length];

export const shortLabel = (label: string): string =>
  label.length > RANGE_CHART_LABEL_MAX ? `${label.slice(0, RANGE_CHART_LABEL_MAX - 1)}…` : label;

/** Maps a value to a y coordinate; the axis always includes zero. */
export function verticalScale(values: number[], top: number, bottom: number): (value: number) => number {
  const max = Math.max(0, ...values);
  const min = Math.min(0, ...values);
  const span = max - min || 1;
  return (value) => top + ((max - value) / span) * (bottom - top);
}

/** SVG path of one pie slice between two fractions of the circle. */
export function slicePath(from: number, to: number, center: number, radius: number): string {
  const point = (fraction: number) => {
    const angle = fraction * Math.PI * 2 - Math.PI / 2;
    return `${center + radius * Math.cos(angle)} ${center + radius * Math.sin(angle)}`;
  };
  const large = to - from > 0.5 ? 1 : 0;
  return `M ${center} ${center} L ${point(from)} A ${radius} ${radius} 0 ${large} 1 ${point(to)} Z`;
}
