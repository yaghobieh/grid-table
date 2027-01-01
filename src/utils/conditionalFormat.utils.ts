import type { ColumnDefinition, ColumnStats, ConditionalCellFormat, ConditionalFormatConfig, RowData } from '@/types';
import { COLOR_SCALE_CLASS, COLOR_SCALE_TEXT, DATA_BAR_COLOR } from '@constants/decorations.const';
import { EMPTY_STRING } from '@constants/strings.const';
import { colorForRatio, dataBarBackground, ratioInRange, toNumber } from './colorScale.utils';

export function resolveConditionalCellFormat<T extends RowData>(
  row: T,
  column: ColumnDefinition<T>,
  config: ConditionalFormatConfig<T> | undefined,
  stats?: ColumnStats,
): ConditionalCellFormat {
  if (!config) {
    return { className: EMPTY_STRING, style: {} };
  }

  const accessor = column.accessor;
  const value = typeof accessor === 'function' ? accessor(row) : row[accessor as keyof T];
  let className = EMPTY_STRING;
  let style: ConditionalCellFormat['style'] = {};

  for (const rule of config.rules) {
    if (rule.columnId && rule.columnId !== column.id) continue;
    if (rule.when && !rule.when(row, value)) continue;
    if (rule.className) className = `${className} ${rule.className}`.trim();
    if (rule.cellStyle) style = { ...style, ...rule.cellStyle };
    const numeric = toNumber(value);
    if (numeric === null || !stats) continue;
    const ratio = ratioInRange(numeric, stats);
    if (rule.colorScale) {
      const scale = typeof rule.colorScale === 'object' ? rule.colorScale : undefined;
      style = { ...style, backgroundColor: colorForRatio(ratio, scale), color: COLOR_SCALE_TEXT };
      className = `${className} ${COLOR_SCALE_CLASS}`.trim();
    }
    if (rule.dataBar) {
      const bar = typeof rule.dataBar === 'object' ? rule.dataBar : undefined;
      style = { ...style, backgroundImage: dataBarBackground(ratio, bar?.color ?? DATA_BAR_COLOR) };
    }
  }

  return { className, style };
}
