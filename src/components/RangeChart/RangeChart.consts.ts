import type { RangeChartType } from '@/types';

export const RANGE_CHART_TYPES: RangeChartType[] = ['bar', 'line', 'pie'];
export const RANGE_CHART_HEIGHT = 220;
export const RANGE_CHART_WIDTH = 600;
export const RANGE_CHART_LABEL_SPACE = 34;
export const RANGE_CHART_VALUE_SPACE = 16;
export const RANGE_CHART_BAR_RATIO = 0.6;
export const RANGE_CHART_LABEL_MAX = 14;
export const RANGE_CHART_COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#a855f7', '#ef4444', '#14b8a6', '#ec4899', '#84cc16'];

export const RANGE_CHART_ACTIVE_VARIANT = 'primary' as const;
export const RANGE_CHART_IDLE_VARIANT = 'outline' as const;
