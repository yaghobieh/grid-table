import type { CSSProperties, ReactNode, RefObject } from 'react';
import type {
  AutoFitConfig,
  Breakpoint,
  ClassNames,
  ColumnDefinition,
  AdvancedFilterConfig,
  ColumnGroupConfig,
  ColumnStatePersistenceConfig,
  ConditionalFormatConfig,
  ContextMenuConfig,
  Dimensions,
  FilterConfig,
  FrozenRowsConfig,
  MasterDetailConfig,
  RowGroupConfig,
  SavedViewsConfig,
  TableDensity,
  TouchGesturesConfig,
  ExportScope,
  VirtualizeConfig,
  RangeSelectionConfig,
  InfiniteScrollConfig,
  FlashCellsConfig,
  BulkEditConfig,
  PivotConfig,
  CellSpanConfig,
  RowHeightConfig,
  CellCommentsConfig,
  RowGroupDropZoneConfig,
  ResponsiveCollapseConfig,
  ColumnToolPanelConfig,
  GridFeature,
  GridTableRef,
  KeyboardNavConfig,
  LazyLoadConfig,
  MobileLayout,
  PaginationConfig,
  PrintConfig,
  RowData,
  RowReorderConfig,
  SortConfig,
  SortDirection,
  StatusBarConfig,
  Styles,
  TableEffects,
  Theme,
  Translations,
  GridTableThemeTokens,
  GridDataSource,
  AskTableConfig,
  RangeChartConfig,
  TreeConfig,
  UndoRedoConfig,
} from '@/types';
import type { SubCellExpandTrigger } from '@/context/TableContext.types';
import type { GridLocaleId } from '@/i18n/gridLocales';

export interface GridTableComponentProps<T extends RowData = RowData> {
  data: T[];
  columns: ColumnDefinition<T>[];
  loading?: boolean;
  error?: Error | string | null;
  emptyContent?: ReactNode;
  loadingContent?: ReactNode;
  errorContent?: ReactNode | ((error: Error | string) => ReactNode);
  theme?: Partial<Theme> | GridTableThemeTokens;
  translations?: Partial<Translations>;
  dimensions?: Dimensions;
  classNames?: ClassNames;
  styles?: Styles;
  mobileBreakpoint?: Breakpoint;
  mobileLayout?: MobileLayout;
  showMobileLabels?: boolean;
  enableDragDrop?: boolean;
  enableColumnResize?: boolean;
  enableRowSelection?: boolean;
  enableMultiSelect?: boolean;
  enableRowExpansion?: boolean;
  stickyHeader?: boolean;
  showPagination?: boolean;
  showFilter?: boolean;
  showGlobalFilter?: boolean;
  showColumnToggle?: boolean;
  showFilterChips?: boolean;
  floatingFilters?: boolean;
  enableColumnMenu?: boolean;
  enableFind?: boolean;
  showSortIndicator?: boolean;
  paginationConfig?: PaginationConfig;
  filterConfig?: FilterConfig;
  sortConfig?: SortConfig;
  onRowClick?: (row: T, index: number) => void;
  onRowDoubleClick?: (row: T, index: number) => void;
  onCellClick?: (event: { row: T; rowIndex: number; columnId: string; value: unknown }) => void;
  onRowSelect?: (selectedRows: T[]) => void;
  onSort?: (sorting: Array<{ columnId: string; direction: SortDirection }>) => void;
  onFilter?: (filters: Array<{ columnId: string; value: unknown }>) => void;
  onPageChange?: (page: number, pageSize: number) => void;
  onError?: (error: Error) => void;
  onRetry?: () => void;
  getRowId?: (row: T) => string | number;
  getRowClassName?: (row: T, index: number) => string;
  getRowStyle?: (row: T, index: number) => CSSProperties;
  isRowDisabled?: (row: T) => boolean;
  renderRowExpansion?: (row: T, rowId: string | number) => ReactNode;
  themeMode?: 'light' | 'dark' | 'system';
  renderHeader?: () => ReactNode;
  renderFooter?: () => ReactNode;
  tableRef?: RefObject<GridTableRef<T>>;
  className?: string;
  style?: CSSProperties;
  showOverflowTooltip?: boolean;
  enableCellAutoSizeOnDoubleClick?: boolean;
  subCellExpandTrigger?: SubCellExpandTrigger;
  expandRowOnDoubleClick?: boolean;
  globalFilterColumns?: string[];
  themeOverride?: Record<string, unknown>;
  studio?: boolean;
  gridThemeVars?: CSSProperties;
  tableEffects?: TableEffects;
  defaultExpandedIds?: Array<string | number>;
  lazyLoad?: LazyLoadConfig;
  enableCellEdit?: boolean;
  onCellEdit?: (rowId: string | number, columnId: string, newValue: unknown) => void;
  enableExport?: boolean | 'csv' | 'json' | 'excel' | 'pdf' | Array<'csv' | 'json' | 'excel' | 'pdf'>;
  exportFileName?: string;
  contextMenu?: ContextMenuConfig<T>;
  statusBar?: StatusBarConfig;
  frozenRows?: FrozenRowsConfig<T>;
  treeData?: TreeConfig;
  keyboardNavigation?: KeyboardNavConfig;
  rowReorder?: RowReorderConfig;
  onRowReorder?: (reordered: T[]) => void;
  undoRedo?: UndoRedoConfig;
  onUndo?: (rowId: string | number, columnId: string, value: unknown) => void;
  onRedo?: (rowId: string | number, columnId: string, value: unknown) => void;
  printConfig?: PrintConfig;
  autoFit?: AutoFitConfig;
  enableCopy?: boolean;
  savedViews?: SavedViewsConfig;
  advancedFilter?: AdvancedFilterConfig;
  rowGroups?: RowGroupConfig[];
  columnGroups?: ColumnGroupConfig[];
  conditionalFormat?: ConditionalFormatConfig<T>;
  masterDetail?: MasterDetailConfig<T>;
  virtualize?: boolean | VirtualizeConfig;
  density?: TableDensity;
  columnStatePersistence?: ColumnStatePersistenceConfig;
  touchGestures?: TouchGesturesConfig<T>;
  exportScope?: ExportScope;
  rangeSelection?: RangeSelectionConfig;
  infiniteScroll?: InfiniteScrollConfig<T>;
  flashCells?: FlashCellsConfig;
  bulkEdit?: BulkEditConfig;
  alignColumnGroups?: boolean;
  pivot?: PivotConfig;
  cellSpan?: CellSpanConfig<T>;
  rowHeight?: RowHeightConfig;
  cellComments?: CellCommentsConfig;
  rowGroupDropZone?: boolean | RowGroupDropZoneConfig;
  onRowGroupsChange?: (groups: RowGroupConfig[]) => void;
  locale?: GridLocaleId;
  responsive?: boolean | ResponsiveCollapseConfig;
  columnToolPanel?: boolean | ColumnToolPanelConfig;
  features?: GridFeature<T>[];
  /** Server rows: paging, sorting and filtering are delegated to `getRows`. Pass `data={[]}`. */
  dataSource?: GridDataSource<T>;
  /** Lets end users rename column headers. */
  editableHeaders?: boolean;
  /** Controlled header names by column id. */
  columnHeaders?: Record<string, string>;
  onColumnRename?: (columnId: string, header: string) => void;
  askTable?: AskTableConfig;
  rangeChart?: RangeChartConfig;
}

