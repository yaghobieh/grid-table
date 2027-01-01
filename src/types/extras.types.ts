import type { FilterValue } from './filter.types';
import type { SortValue } from './sort.types';
import type { RowData } from './row.types';

export interface ColorScaleConfig {
  min?: string;
  mid?: string;
  max?: string;
}

export interface DataBarConfig {
  color?: string;
}

export interface ColumnStats {
  min: number;
  max: number;
}

export interface DataSourceQuery {
  page: number;
  pageSize: number;
  sorting: SortValue[];
  filters: FilterValue[];
  globalFilter: string;
}

export interface DataSourceResult<T extends RowData = RowData> {
  rows: T[];
  total: number;
}

export interface GridDataSource<T extends RowData = RowData> {
  getRows: (query: DataSourceQuery, signal: AbortSignal) => Promise<DataSourceResult<T>>;
  /** Pages kept in memory. `0` turns caching off. */
  cacheSize?: number;
  onError?: (error: Error) => void;
}

export type RangeChartType = 'bar' | 'line' | 'pie';

export interface RangeChartConfig {
  enabled?: boolean;
  type?: RangeChartType;
  height?: number;
}

export interface AskTableColumn {
  id: string;
  header: string;
  type: string;
}

export interface AskTableAnswer {
  filters?: FilterValue[];
  sorting?: SortValue[];
  globalFilter?: string;
}

export interface AskTableConfig {
  /** Call your own model here and return what the grid should apply. */
  ask: (request: { question: string; columns: AskTableColumn[]; prompt: string }) => Promise<AskTableAnswer>;
  placeholder?: string;
}
