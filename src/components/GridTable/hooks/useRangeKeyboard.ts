import { useEffect, type Dispatch, type RefObject, type SetStateAction } from 'react';
import type { ColumnDefinition, FlashCellsConfig, FocusedCell, RangeSelectionConfig, RowData } from '@/types';
import type { UseRangeSelectionReturn } from '@/hooks/useRangeSelection';
import { applyClipboardToRange, parseClipboardGrid } from '@/utils/transaction.utils';
import { clearRangeCells, copyRangeToClipboard } from '@/utils/rangeClipboard.utils';
import { buildFlashCellKey, scheduleFlashRemoval } from '@/utils/flashCells.utils';
import { FILL_HANDLE_KEY } from '@constants/fillHandle.const';
import { KEY_ARROW_DOWN, KEY_ARROW_LEFT, KEY_ARROW_RIGHT, KEY_ARROW_UP, KEY_C, KEY_ESCAPE, KEY_V, KEY_X } from '@constants/keyboard.const';
import { ONE, ZERO } from '@constants/numbers.const';

interface Params<T extends RowData> {
  rangeSelection?: RangeSelectionConfig;
  rangeApi: UseRangeSelectionReturn;
  enableCellEdit?: boolean;
  displayData: T[];
  visibleCols: ColumnDefinition<T>[];
  getRowId: (row: T) => string | number;
  flashCells?: FlashCellsConfig;
  activeFlashes: Set<string>;
  setActiveFlashes: Dispatch<SetStateAction<Set<string>>>;
  isEditing: boolean;
  focusedCell: FocusedCell | null;
  setFocusedCell: (cell: FocusedCell | null) => void;
  onCellEditRef: RefObject<((rowId: string | number, columnId: string, value: unknown) => void) | undefined>;
  onFill: () => void;
}

/** Escape, shift+arrows, copy, cut, paste and fill-down for the selected range. */
export function useRangeKeyboard<T extends RowData>(params: Params<T>): void {
  const { rangeSelection, rangeApi, enableCellEdit, displayData, visibleCols, getRowId, flashCells, activeFlashes, setActiveFlashes, isEditing, focusedCell, setFocusedCell, onCellEditRef, onFill } = params;

  useEffect(() => {
    if (!rangeSelection?.enabled) return;
    const handleRangeKeys = async (event: KeyboardEvent) => {
      if (event.key === KEY_ESCAPE && !isEditing) {
        if (rangeApi.range) {
          event.preventDefault();
          rangeApi.clearRange();
        }
        return;
      }

      if (
        event.shiftKey &&
        !isEditing &&
        (event.key === KEY_ARROW_UP ||
          event.key === KEY_ARROW_DOWN ||
          event.key === KEY_ARROW_LEFT ||
          event.key === KEY_ARROW_RIGHT)
      ) {
        const maxRow = Math.max(ZERO, displayData.length - ONE);
        const maxCol = Math.max(ZERO, visibleCols.length - ONE);
        const next = rangeApi.extendWithArrowKey(event.key, maxRow, maxCol, focusedCell);
        if (next) {
          event.preventDefault();
          setFocusedCell(next);
        }
        return;
      }

      const meta = event.metaKey || event.ctrlKey;
      if (!meta || !rangeApi.range) return;

      if (event.key.toLowerCase() === KEY_C && rangeSelection.enableCopy !== false) {
        event.preventDefault();
        copyRangeToClipboard(displayData, visibleCols, rangeApi.range);
        return;
      }

      if (event.key.toLowerCase() === KEY_X && rangeSelection.enableCut !== false && enableCellEdit) {
        event.preventDefault();
        copyRangeToClipboard(displayData, visibleCols, rangeApi.range);
        clearRangeCells(displayData, visibleCols, rangeApi.range, (row, columnId, value) => {
          onCellEditRef.current?.(getRowId(row), columnId, value);
        });
        return;
      }

      if (!enableCellEdit) return;

      if (event.key.toLowerCase() === KEY_V && rangeSelection.enablePaste !== false) {
        event.preventDefault();
        const text = await navigator.clipboard.readText();
        const matrix = parseClipboardGrid(text);
        if (matrix.length === 0) return;
        applyClipboardToRange(matrix, displayData, visibleCols, rangeApi.range, (row, columnId, value) => {
          const rowId = getRowId(row);
          onCellEditRef.current?.(rowId, columnId, value);
          if (flashCells?.enabled !== false) {
            scheduleFlashRemoval([buildFlashCellKey(rowId, columnId)], activeFlashes, setActiveFlashes, flashCells?.durationMs);
          }
        });
        return;
      }

      if (event.key.toLowerCase() === FILL_HANDLE_KEY && rangeSelection.fillHandle !== false) {
        event.preventDefault();
        onFill();
      }
    };
    window.addEventListener('keydown', handleRangeKeys);
    return () => window.removeEventListener('keydown', handleRangeKeys);
  }, [
    rangeSelection,
    rangeApi,
    enableCellEdit,
    displayData,
    visibleCols,
    getRowId,
    flashCells,
    activeFlashes,
    isEditing,
    focusedCell,
    setFocusedCell,
    onFill,
  ]);

}
