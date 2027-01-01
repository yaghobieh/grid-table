import type { FilterOperator } from '@/types';

export const ASK_TABLE_OPERATORS: FilterOperator[] = [
  'equals', 'notEquals', 'contains', 'notContains', 'startsWith', 'endsWith',
  'greaterThan', 'lessThan', 'greaterThanOrEqual', 'lessThanOrEqual', 'between',
  'isEmpty', 'isNotEmpty', 'in', 'notIn',
];
export const ASK_TABLE_PLACEHOLDER = 'Ask your table: “open orders over 500, newest first”';
export const ASK_TABLE_BUTTON = 'Ask';
export const ASK_TABLE_BUSY = 'Thinking…';
export const ASK_TABLE_EMPTY = 'Nothing in that request matched a column.';
export const ASK_TABLE_FAILED = 'Could not answer that.';
