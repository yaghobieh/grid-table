import type { ColumnDefinition, ColumnStats, ConditionalFormatConfig, RowData, ColorScaleConfig } from '@/types';
import {
  COLOR_SCALE_MAX,
  COLOR_SCALE_MID,
  COLOR_SCALE_MIN,
  HEX_COLOR_PATTERN,
  PERCENT,
} from '@constants/decorations.const';

export function toNumber(value: unknown): number | null {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value !== 'string' || !value.trim()) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

/** Min and max for every column that a colorScale or dataBar rule targets. */
export function resolveColumnStats<T extends RowData>(
  rows: T[],
  columns: ColumnDefinition<T>[],
  config: ConditionalFormatConfig<T> | undefined,
): Map<string, ColumnStats> {
  const stats = new Map<string, ColumnStats>();
  const visual = config?.rules.filter((rule) => rule.colorScale || rule.dataBar) ?? [];
  if (visual.length === 0) return stats;
  columns
    .filter((column) => visual.some((rule) => !rule.columnId || rule.columnId === column.id))
    .forEach((column) => {
      let min = Infinity;
      let max = -Infinity;
      rows.forEach((row) => {
        const { accessor } = column;
        const value = toNumber(typeof accessor === 'function' ? accessor(row) : row[accessor as keyof T]);
        if (value === null) return;
        min = Math.min(min, value);
        max = Math.max(max, value);
      });
      if (min <= max) stats.set(column.id, { min, max });
    });
  return stats;
}

export function ratioInRange(value: number, { min, max }: ColumnStats): number {
  if (max === min) return 1;
  return Math.min(1, Math.max(0, (value - min) / (max - min)));
}

const channels = (hex: string): number[] => {
  const match = hex.match(HEX_COLOR_PATTERN)?.[1] ?? '000000';
  return [0, 2, 4].map((start) => parseInt(match.slice(start, start + 2), 16));
};

const mix = (from: string, to: string, ratio: number): string => {
  const end = channels(to);
  const parts = channels(from).map((channel, i) => Math.round(channel + (end[i] - channel) * ratio));
  return `rgb(${parts.join(', ')})`;
};

/** Three-stop scale. Colors must be 6-digit hex. */
export function colorForRatio(ratio: number, config: ColorScaleConfig = {}): string {
  const { min = COLOR_SCALE_MIN, mid = COLOR_SCALE_MID, max = COLOR_SCALE_MAX } = config;
  const half = 0.5;
  return ratio <= half ? mix(min, mid, ratio / half) : mix(mid, max, (ratio - half) / half);
}

export function dataBarBackground(ratio: number, color: string): string {
  const width = Math.round(ratio * PERCENT);
  return `linear-gradient(to right, ${color} ${width}%, transparent ${width}%)`;
}
