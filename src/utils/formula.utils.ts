import type { RowData } from '@/types';
import type { ColumnDefinition } from '@/types/column.types';
import { parseFormula } from './formulaParser.utils';
import { ZERO } from '@constants/numbers.const';

function getNumericFieldValue<T extends RowData>(
  row: T,
  field: string,
  columns: ColumnDefinition<T>[],
): number {
  const column = columns.find((col) => col.id === field);
  if (!column) {
    const raw = (row as Record<string, unknown>)[field];
    return Number(raw ?? ZERO);
  }
  const accessor = column.accessor;
  const value = typeof accessor === 'function' ? accessor(row) : row[accessor as keyof T];
  return Number(value ?? ZERO);
}

export function evaluateFormula<T extends RowData>(
  formula: string,
  row: T,
  columns: ColumnDefinition<T>[],
): number | null {
  return parseFormula(
    formula,
    columns.map((col) => col.id),
    (field) => getNumericFieldValue(row, field, columns),
  );
}

export function applyFormulaColumns<T extends RowData>(
  row: T,
  columns: ColumnDefinition<T>[],
): T {
  const next = { ...row } as T;
  for (const column of columns) {
    if (!column.formula) continue;
    const value = evaluateFormula(column.formula, row, columns);
    if (value === null) continue;
    const accessor = column.accessor;
    if (typeof accessor === 'string') {
      (next as Record<string, unknown>)[accessor] = value;
    }
  }
  return next;
}

export function applyFormulaColumnsToData<T extends RowData>(
  data: T[],
  columns: ColumnDefinition<T>[],
): T[] {
  const hasFormula = columns.some((col) => Boolean(col.formula));
  if (!hasFormula) return data;
  return data.map((row) => applyFormulaColumns(row, columns));
}
