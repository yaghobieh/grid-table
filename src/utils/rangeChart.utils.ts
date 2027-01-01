import type { CellRange, ColumnDefinition, RowData } from '@/types';
import { getCellAccessorValue } from './fillRange.utils';
import { toNumber } from './colorScale.utils';

export interface RangeChartData {
  valueColumnId: string;
  points: Array<{ label: string; value: number }>;
}

/**
 * First numeric column in the selection becomes the values; the first text
 * column (inside the selection, else anywhere in the grid) becomes the labels.
 */
export function buildRangeChartData<T extends RowData>(
  rows: T[],
  columns: ColumnDefinition<T>[],
  range: CellRange | null,
): RangeChartData | null {
  if (!range) return null;
  const selectedRows = rows.slice(range.startRow, range.endRow + 1);
  const selectedColumns = columns.slice(range.startCol, range.endCol + 1);
  const isNumeric = (column: ColumnDefinition<T>) =>
    selectedRows.some((row) => toNumber(getCellAccessorValue(row, column)) !== null);
  const valueColumn = selectedColumns.find(isNumeric);
  if (!valueColumn || selectedRows.length < 2) return null;
  const labelColumn =
    selectedColumns.find((column) => !isNumeric(column)) ?? columns.find((column) => !isNumeric(column));
  return {
    valueColumnId: valueColumn.id,
    points: selectedRows.map((row, index) => ({
      label: labelColumn ? String(getCellAccessorValue(row, labelColumn) ?? '') : String(range.startRow + index + 1),
      value: toNumber(getCellAccessorValue(row, valueColumn)) ?? 0,
    })),
  };
}
