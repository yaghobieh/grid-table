import type { GridTableThemeTokens, PivotConfig, RowGroupConfig, TableDensity } from '@forgedevstack/grid-table';

export const INSTALL_COMMAND = 'npm i @forgedevstack/grid-table';
export const HOME_PAGE_SIZE = 8;
export const HOME_PAGE_SIZES = [8, 16, 32];
export const HOME_SERVER_DELAY_MS = 400;
export const HOME_MOBILE_QUERY = '(max-width: 700px)';
export const HOME_CARD_COUNT = 3;
export const BIG_ROW_COUNT = 100000;
export const SMALL_ROW_COUNT = 1000;
export const LIVE_INTERVAL_MS = 1000;
export const LIVE_SALARY_STEP = 500;
export const SPEED_TABLE_HEIGHT = 360;
export const SPEED_ROW_HEIGHT = 44;
export const COPIED_RESET_MS = 1500;

export const GRID_TABS = ['all', 'server', 'tree', 'pivot'] as const;
export type GridTab = (typeof GRID_TABS)[number];

export const GRID_FEATURES = ['selection', 'editing', 'dataBars', 'colorScale', 'rangeChart', 'rowGroups', 'rtl'] as const;
export type GridFeature = (typeof GRID_FEATURES)[number];
export const DEFAULT_FEATURES: GridFeature[] = ['selection', 'editing', 'dataBars', 'colorScale', 'rangeChart'];

export const DENSITIES: TableDensity[] = ['compact', 'comfortable', 'spacious'];

export const PALETTE_IDS = ['forest', 'ocean'] as const;
export type PaletteId = (typeof PALETTE_IDS)[number];
export const PALETTES: Record<PaletteId, GridTableThemeTokens['colors']> = {
  forest: undefined,
  ocean: { accent: '#38bdf8' } as GridTableThemeTokens['colors'],
};

export const HOME_ROW_GROUPS: RowGroupConfig[] = [{ by: 'office', defaultExpanded: true }];

export const HOME_PIVOT: PivotConfig = {
  enabled: true,
  rowFields: ['office'],
  columnFields: [],
  valueFields: [{ field: 'salary', type: 'sum', label: 'Salary' }],
};
