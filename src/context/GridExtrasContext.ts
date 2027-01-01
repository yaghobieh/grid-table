import { createContext, useContext } from 'react';
import type { ColumnStats, ConditionalFormatConfig, RowData } from '@/types';

export interface GridExtrasValue {
  conditionalFormat?: ConditionalFormatConfig<RowData>;
  columnStats?: Map<string, ColumnStats>;
  onRenameColumn?: (columnId: string, header: string) => void;
}

/** Cell decorations and header renaming, without threading props through every row. */
export const GridExtrasContext = createContext<GridExtrasValue>({});

export const useGridExtras = (): GridExtrasValue => useContext(GridExtrasContext);
