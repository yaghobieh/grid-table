import { useEffect, useRef } from 'react';
import type { DataSourceQuery, FilterValue, RowData, SortDirection } from '@/types';

interface GridCallbacksParams<T extends RowData> {
  query: DataSourceQuery;
  selectedIds: Set<string | number>;
  data: T[];
  getRowId: (row: T) => string | number;
  error: Error | string | null;
  onRowSelect?: (rows: T[]) => void;
  onSort?: (sorting: Array<{ columnId: string; direction: SortDirection }>) => void;
  onFilter?: (filters: FilterValue[]) => void;
  onError?: (error: Error) => void;
  onQueryChange?: (query: DataSourceQuery) => void;
}

const useChangeEffect = (value: unknown, effect: () => void) => {
  const previous = useRef(value);
  useEffect(() => {
    if (Object.is(previous.current, value)) return;
    previous.current = value;
    effect();
  }, [value]);
};

/** Reports selection, sort, filter, error and query changes to the host. */
export function useGridCallbacks<T extends RowData>(params: GridCallbacksParams<T>): void {
  const { query, selectedIds, data, getRowId, error, onRowSelect, onSort, onFilter, onError, onQueryChange } = params;

  useChangeEffect(selectedIds, () => onRowSelect?.(data.filter((row) => selectedIds.has(getRowId(row)))));
  useChangeEffect(query.sorting, () => onSort?.(query.sorting));
  useChangeEffect(query.filters, () => onFilter?.(query.filters));

  useEffect(() => {
    if (error) onError?.(typeof error === 'string' ? new Error(error) : error);
  }, [error]);

  const key = JSON.stringify(query);
  useEffect(() => {
    onQueryChange?.(query);
  }, [key]);
}
