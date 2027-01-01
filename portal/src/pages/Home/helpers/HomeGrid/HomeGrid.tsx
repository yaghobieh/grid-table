import type { FC } from 'react';
import { useMemo, useState } from 'react';
import { Button, Flex, Typography, useBear } from '@forgedevstack/bear';
import { GridTable } from '@forgedevstack/grid-table';
import type { GridTableThemeTokens } from '@forgedevstack/grid-table';
import { STAFF_ROWS, type StaffMember } from '@/data/staff.data';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { RELEASE_119_TREE } from '@/pages/Release119Demo/Release119Demo.const';
import { useI18n } from '@/i18n';
import { HOME_COLUMNS } from '../../Home.columns';
import type { HomeCopy } from '../../Home.i18n';
import {
  DEFAULT_FEATURES,
  GRID_FEATURES,
  GRID_TABS,
  HOME_CARD_COUNT,
  HOME_MOBILE_QUERY,
  HOME_PAGE_SIZE,
  HOME_PAGE_SIZES,
  HOME_PIVOT,
  HOME_ROW_GROUPS,
  type GridFeature,
  type GridTab,
} from '../../Home.redesign.const';
import { answerStaffQuestion, getStaffPage, money, wait } from '../../Home.utils';

const treeColumns = [
  { id: 'name', accessor: 'name', header: 'Name', width: 320 },
  { id: 'headcount', accessor: 'headcount', header: 'Headcount', width: 160 },
];

const loadChildren = async (row: Record<string, unknown>) => {
  await wait(HOME_PAGE_SIZE);
  return [1, 2, 3].map((team) => ({ id: `${row.id}-${team}`, name: `${row.name} team ${team}`, headcount: 3 + team }));
};

const treeData = { enabled: true, loadChildren, hasChildren: (row: Record<string, unknown>) => Boolean(row.folder) };
const dataSource = { getRows: getStaffPage };
const paginationConfig = { initialPageSize: HOME_PAGE_SIZE, pageSizeOptions: HOME_PAGE_SIZES };

export const HomeGrid: FC<{ copy: HomeCopy; theme: GridTableThemeTokens }> = ({ copy, theme }) => {
  const { mode } = useBear();
  const { locale } = useI18n();
  const isMobile = useMediaQuery(HOME_MOBILE_QUERY);
  const [tab, setTab] = useState<GridTab>('all');
  const [features, setFeatures] = useState<GridFeature[]>(DEFAULT_FEATURES);
  const has = (feature: GridFeature) => features.includes(feature);
  const toggle = (feature: GridFeature) =>
    setFeatures((current) => (current.includes(feature) ? current.filter((item) => item !== feature) : [...current, feature]));
  const rules = useMemo(
    () => [
      { columnId: 'salary', dataBar: features.includes('dataBars') },
      { columnId: 'extension', colorScale: features.includes('colorScale') },
    ],
    [features],
  );
  const shared = { theme, themeMode: mode, locale, paginationConfig, getRowId: (row: Record<string, unknown>) => row.id as number };

  if (isMobile) {
    return (
      <Flex direction="column" gap={3}>
        {STAFF_ROWS.slice(0, HOME_CARD_COUNT).map((person) => (
          <div key={person.id} className="home-card">
            <strong>{person.name}</strong>
            <div className="home-muted">{person.position} · {person.office}</div>
            <div>{money(person.salary)}</div>
          </div>
        ))}
      </Flex>
    );
  }

  return (
    <div className="home-grid" dir={has('rtl') ? 'rtl' : undefined}>
      <Flex gap={2} wrap="wrap">
        {GRID_TABS.map((id) => (
          <Button key={id} size="sm" variant={id === tab ? 'primary' : 'outline'} aria-pressed={id === tab} onClick={() => setTab(id)}>
            {copy.tabs[id]}
          </Button>
        ))}
      </Flex>
      {tab === 'all' && (
        <>
          <Flex gap={2} wrap="wrap">
            {GRID_FEATURES.map((feature) => (
              <Button key={feature} size="xs" variant={has(feature) ? 'primary' : 'outline'} aria-pressed={has(feature)} onClick={() => toggle(feature)}>
                {copy.features[feature]}
              </Button>
            ))}
          </Flex>
          <GridTable<StaffMember>
            key={`all-${has('rowGroups')}`}
            {...shared}
            data={STAFF_ROWS}
            columns={HOME_COLUMNS}
            showGlobalFilter
            showColumnToggle
            enableColumnMenu
            enableExport={['csv', 'excel']}
            enableRowSelection={has('selection')}
            enableCellEdit={has('editing')}
            rangeSelection={{ enabled: has('rangeChart') }}
            rangeChart={{ enabled: has('rangeChart') }}
            conditionalFormat={{ rules }}
            rowGroups={has('rowGroups') ? HOME_ROW_GROUPS : undefined}
            askTable={{ ask: async ({ question }) => answerStaffQuestion(question), placeholder: copy.ask }}
          />
        </>
      )}
      {tab === 'server' && <GridTable<StaffMember> key="server" {...shared} data={[]} columns={HOME_COLUMNS} dataSource={dataSource} />}
      {tab === 'tree' && <GridTable key="tree" {...shared} data={RELEASE_119_TREE} columns={treeColumns} treeData={treeData} />}
      {tab === 'pivot' && <GridTable<StaffMember> key="pivot" {...shared} data={STAFF_ROWS} columns={HOME_COLUMNS} pivot={HOME_PIVOT} />}
    </div>
  );
};
