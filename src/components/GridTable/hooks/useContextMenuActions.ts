import { useMemo, type RefObject } from 'react';
import type { ColumnDefinition, ColumnState, ContextMenuAction, ContextMenuConfig, RangeSelectionConfig, RowData } from '@/types';
import type { TableContextActions } from '@/context';
import type { UseRangeSelectionReturn } from '@/hooks/useRangeSelection';
import { clearRangeCells, copyRangeToClipboard } from '@/utils/rangeClipboard.utils';
import {
  RANGE_COPY_MENU_ID,
  RANGE_COPY_MENU_LABEL,
  RANGE_COPY_SHORTCUT,
  RANGE_CUT_MENU_ID,
  RANGE_CUT_MENU_LABEL,
  RANGE_CUT_SHORTCUT,
} from '@constants/rangeSelection.const';
import {
  CONTEXT_MENU_COPY_CELL,
  CONTEXT_MENU_FILTER_VALUE,
  CONTEXT_MENU_HIDE,
  CONTEXT_MENU_PIN_LEFT,
  CONTEXT_MENU_PIN_RIGHT,
} from '@constants/strings.const';

interface Params<T extends RowData> {
  config?: ContextMenuConfig<T>;
  actions: TableContextActions<T>;
  columnStates: ColumnState[];
  rangeSelection?: RangeSelectionConfig;
  rangeApi: UseRangeSelectionReturn;
  enableCellEdit?: boolean;
  getRowId?: (row: T) => string | number;
  rangeRowsRef: RefObject<T[]>;
  visibleColsRef: RefObject<ColumnDefinition<T>[]>;
  onCellEditRef: RefObject<((rowId: string | number, columnId: string, value: unknown) => void) | undefined>;
}

/** Built-in context menu entries plus the ones the host adds. */
export function useContextMenuActions<T extends RowData>(params: Params<T>): ContextMenuAction<T>[] {
  const { config, actions, columnStates, rangeSelection, rangeApi, enableCellEdit, getRowId, rangeRowsRef, visibleColsRef, onCellEditRef } = params;

  return useMemo((): ContextMenuAction<T>[] => {
    const acts: ContextMenuAction<T>[] = [];
    if (config?.showCopy !== false) {
      acts.push({
        id: 'copy',
        label: CONTEXT_MENU_COPY_CELL,
        shortcut: RANGE_COPY_SHORTCUT,
        onClick: (ctx) => navigator.clipboard?.writeText(ctx.value == null ? '' : String(ctx.value)),
      });
    }
    if (rangeSelection?.enabled && rangeSelection.enableCopy !== false) {
      acts.push({
        id: RANGE_COPY_MENU_ID,
        label: RANGE_COPY_MENU_LABEL,
        shortcut: RANGE_COPY_SHORTCUT,
        onClick: () => {
          copyRangeToClipboard(rangeRowsRef.current!, visibleColsRef.current!, rangeApi.range);
        },
      });
    }
    if (rangeSelection?.enabled && rangeSelection.enableCut !== false && enableCellEdit) {
      acts.push({
        id: RANGE_CUT_MENU_ID,
        label: RANGE_CUT_MENU_LABEL,
        shortcut: RANGE_CUT_SHORTCUT,
        onClick: () => {
          const range = rangeApi.range;
          if (!range) return;
          copyRangeToClipboard(rangeRowsRef.current!, visibleColsRef.current!, range);
          clearRangeCells(rangeRowsRef.current!, visibleColsRef.current!, range, (row, columnId, value) => {
            const rowId = getRowId
              ? getRowId(row)
              : 'id' in row
                ? (row.id as string | number)
                : rangeRowsRef.current!.indexOf(row);
            onCellEditRef.current?.(rowId, columnId, value);
          });
        },
      });
    }
    if (config?.showFilter !== false) {
      acts.push({
        id: 'filter',
        label: CONTEXT_MENU_FILTER_VALUE,
        onClick: (ctx) => actions.setFilter(ctx.columnId, ctx.value, 'equals'),
      });
    }
    if (config?.showPin !== false) {
      acts.push({
        id: 'pin-left',
        label: CONTEXT_MENU_PIN_LEFT,
        onClick: (ctx) => {
          const cs = columnStates.find(c => c.id === ctx.columnId);
          actions.pinColumn(ctx.columnId, cs?.pinned === 'left' ? null : 'left');
        },
      });
      acts.push({
        id: 'pin-right',
        label: CONTEXT_MENU_PIN_RIGHT,
        onClick: (ctx) => {
          const cs = columnStates.find(c => c.id === ctx.columnId);
          actions.pinColumn(ctx.columnId, cs?.pinned === 'right' ? null : 'right');
        },
      });
    }
    if (config?.showHide !== false) {
      acts.push({
        id: 'divider-hide',
        label: '',
        divider: true,
        onClick: () => {},
      });
      acts.push({
        id: 'hide',
        label: CONTEXT_MENU_HIDE,
        onClick: (ctx) => actions.toggleColumnVisibility(ctx.columnId),
      });
    }
    return [...acts, ...(config?.actions ?? [])];
  }, [config, actions, columnStates, rangeSelection, rangeApi.range, enableCellEdit, getRowId]);

}
