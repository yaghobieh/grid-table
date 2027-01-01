import { useImperativeHandle, type RefObject } from 'react';
import type { GridTableRef, RowData, TableInstance } from '@/types';
import type { TableContextValue } from '@/context';
import { exportToCSV, exportToJSON } from '@/utils/export.utils';

interface GridApiParams<T extends RowData> {
  context: TableContextValue<T>;
  container: RefObject<HTMLElement | null>;
  exportRows: T[];
  exportColumns: TableContextValue<T>['state']['columns'];
  exportFileName?: string;
}

/** Imperative handle behind the `tableRef` prop. */
export function useGridApi<T extends RowData>(
  ref: RefObject<GridTableRef<T>> | undefined,
  { context, container, exportRows, exportColumns, exportFileName }: GridApiParams<T>,
): void {
  const { state, actions, computed } = context;

  useImperativeHandle(ref, () => {
    const scroller = () => container.current;
    const rowElement = (index: number) =>
      scroller()?.querySelector<HTMLElement>(`[data-row-index="${index}"]`)?.parentElement ?? null;
    return {
      getInstance: () => ({ state, actions, computed }) as unknown as TableInstance<T>,
      scrollToRow: (index) => rowElement(index)?.scrollIntoView({ block: 'nearest' }),
      scrollToTop: () => scroller()?.scrollTo({ top: 0 }),
      scrollToBottom: () => scroller()?.scrollTo({ top: scroller()?.scrollHeight ?? 0 }),
      focusRow: (index) => {
        const row = rowElement(index);
        if (!row) return;
        row.tabIndex = -1;
        row.focus();
      },
      selectRow: actions.selectRow,
      deselectRow: actions.deselectRow,
      expandRow: actions.expandRow,
      collapseRow: actions.collapseRow,
      setFilter: (columnId, value) => actions.setFilter(columnId, value),
      clearFilters: actions.clearFilters,
      setSorting: actions.setSorting,
      clearSorting: actions.clearSorting,
      goToPage: actions.setPage,
      exportData: (format) =>
        (format === 'json' ? exportToJSON : exportToCSV)(exportRows, exportColumns, exportFileName),
    };
  }, [state, actions, computed, container, exportRows, exportColumns, exportFileName]);
}
