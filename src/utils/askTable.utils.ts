import type { AskTableAnswer, AskTableColumn, ColumnDefinition, FilterOperator, RowData } from '@/types';
import { ASK_TABLE_OPERATORS } from '@constants/askTable.const';

export function describeColumns<T extends RowData>(columns: ColumnDefinition<T>[]): AskTableColumn[] {
  return columns.map((column) => ({
    id: column.id,
    header: typeof column.header === 'string' ? column.header : column.id,
    type: column.filterType ?? 'text',
  }));
}

/** Ready-made prompt. Only column names and types are included, never row data. */
export function buildAskPrompt(question: string, columns: AskTableColumn[]): string {
  return [
    'Turn the request into JSON for a data table. Reply with JSON only.',
    'Shape: {"filters":[{"columnId","operator","value"}],"sorting":[{"columnId","direction":"asc"|"desc"}],"globalFilter"?:string}',
    `Operators: ${ASK_TABLE_OPERATORS.join(', ')}`,
    `Columns: ${JSON.stringify(columns)}`,
    `Request: ${question}`,
  ].join('\n');
}

/** Drops anything a model made up: unknown columns, operators and directions. */
export function sanitizeAskAnswer(answer: unknown, columns: AskTableColumn[]): Required<AskTableAnswer> {
  const input = (answer ?? {}) as AskTableAnswer;
  const known = new Set(columns.map((column) => column.id));
  return {
    filters: (Array.isArray(input.filters) ? input.filters : []).filter(
      (filter) => known.has(filter?.columnId) && ASK_TABLE_OPERATORS.includes(filter.operator as FilterOperator),
    ),
    sorting: (Array.isArray(input.sorting) ? input.sorting : []).filter(
      (sort) => known.has(sort?.columnId) && (sort.direction === 'asc' || sort.direction === 'desc'),
    ),
    globalFilter: typeof input.globalFilter === 'string' ? input.globalFilter : '',
  };
}
