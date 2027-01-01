import type { FC } from 'react';
import { useMemo, useRef, useState } from 'react';
import { Button, Flex, Typography, BearIcons } from '@forgedevstack/bear';
import { GridTable } from '@forgedevstack/grid-table';
import type { ColumnDefinition, GridDataSource, GridTableRef } from '@forgedevstack/grid-table';
import { Layout } from '@/components/Layout';
import { DemoCodeSection } from '@/components/DemoCodeSection';
import { useDemoNavigation } from '@/hooks';
import { useI18n } from '@/i18n';
import {
  RELEASE_119_DEALS,
  RELEASE_119_DEMO_SOURCE,
  RELEASE_119_FORMAT_RULES,
  RELEASE_119_LOG_SIZE,
  RELEASE_119_PAGE_SIZES,
  RELEASE_119_PAGE_SIZE,
  RELEASE_119_SERVER_DELAY_MS,
  RELEASE_119_TREE,
  answerLocally,
} from './Release119Demo.const';
import type { Release119Deal, Release119Node } from './Release119Demo.types';

const columns: ColumnDefinition<Release119Deal>[] = [
  { id: 'account', accessor: 'account', header: 'Account', width: 230, sortable: true },
  { id: 'region', accessor: 'region', header: 'Region', width: 200, sortable: true, filterable: true },
  { id: 'revenue', accessor: 'revenue', header: 'Revenue', width: 210, sortable: true, filterType: 'number' },
  { id: 'margin', accessor: 'margin', header: 'Margin %', width: 210, sortable: true, filterType: 'number' },
  { id: 'profit', accessor: 'profit' as keyof Release119Deal, header: 'Profit (formula)', width: 200, formula: 'Math.round(revenue * margin / 100)' },
];

const treeColumns: ColumnDefinition<Release119Node>[] = [
  { id: 'name', accessor: 'name', header: 'Name', width: 260 },
  { id: 'headcount', accessor: 'headcount', header: 'Headcount', width: 140 },
];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const dataSource: GridDataSource<Release119Deal> = {
  getRows: async ({ page, pageSize, sorting }) => {
    await wait(RELEASE_119_SERVER_DELAY_MS);
    const rows = [...RELEASE_119_DEALS];
    const sort = sorting[0];
    if (sort?.direction) {
      const key = sort.columnId as keyof Release119Deal;
      const sign = sort.direction === 'asc' ? 1 : -1;
      rows.sort((a, b) => (a[key] > b[key] ? sign : -sign));
    }
    return { rows: rows.slice((page - 1) * pageSize, page * pageSize), total: rows.length };
  },
};

const loadChildren = async (row: Record<string, unknown>) => {
  await wait(RELEASE_119_SERVER_DELAY_MS);
  return [1, 2, 3].map((team) => ({ id: `${row.id}-${team}`, name: `${row.name} team ${team}`, headcount: 3 + team }));
};

export const Release119Demo: FC = () => {
  const { t } = useI18n();
  const { openDemosIndex } = useDemoNavigation();
  const copy = t.release119Demo;
  const ref = useRef<GridTableRef<Release119Deal>>(null);
  const [log, setLog] = useState<string[]>([]);
  const record = (line: string) => setLog((current) => [line, ...current].slice(0, RELEASE_119_LOG_SIZE));
  const treeConfig = useMemo(
    () => ({ enabled: true, loadChildren, hasChildren: (row: Record<string, unknown>) => Boolean(row.folder) }),
    [],
  );

  return (
    <Layout>
      <div className="max-w-[1200px] mx-auto px-6 py-8">
        <Button variant="ghost" size="xs" leftIcon={<BearIcons.ArrowLeftIcon size="xs" />} onClick={openDemosIndex} className="mb-3">
          {t.common.demos}
        </Button>
        <Typography variant="h2" className="text-2xl font-bold mb-1">{copy.title}</Typography>
        <Typography variant="body2" className="opacity-50 mb-4">{copy.description}</Typography>
        <ul className="mb-4 opacity-70 text-sm list-disc pl-5">
          {copy.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <Flex gap={2} wrap="wrap" className="mb-3">
          <Button size="xs" variant="outline" onClick={() => ref.current?.setSorting('revenue', 'desc')}>{copy.sortRevenue}</Button>
          <Button size="xs" variant="outline" onClick={() => ref.current?.clearSorting()}>{copy.clearSort}</Button>
          <Button size="xs" variant="outline" onClick={() => ref.current?.exportData('csv')}>{copy.exportCsv}</Button>
        </Flex>
        <Typography variant="h3" className="text-xl font-semibold mb-3">{copy.mainTitle}</Typography>
        <GridTable
          data={RELEASE_119_DEALS}
          columns={columns}
          getRowId={(row) => row.id}
          tableRef={ref}
          editableHeaders
          enableExport={['csv', 'excel']}
          rangeSelection={{ enabled: true }}
          rangeChart={{ enabled: true }}
          conditionalFormat={{ rules: RELEASE_119_FORMAT_RULES }}
          enableRowSelection
          onRowSelect={(rows) => record(`onRowSelect: ${rows.length}`)}
          onSort={(sorting) => record(`onSort: ${sorting.map((s) => `${s.columnId} ${s.direction}`).join(', ') || '-'}`)}
          onFilter={(filters) => record(`onFilter: ${filters.map((f) => `${f.columnId} ${String(f.value)}`).join(', ') || '-'}`)}
          askTable={{ ask: async ({ question }) => answerLocally(question), placeholder: copy.askPlaceholder }}
          paginationConfig={{ initialPageSize: RELEASE_119_PAGE_SIZE, pageSizeOptions: RELEASE_119_PAGE_SIZES }}
        />
        <Typography variant="body2" className="font-mono opacity-60 mt-2" data-testid="event-log">
          {copy.eventsLabel}: {log.join(' · ') || '-'}
        </Typography>
        <Typography variant="h3" className="text-xl font-semibold mt-8 mb-3">{copy.serverTitle}</Typography>
        <GridTable
          data={[]}
          columns={columns}
          getRowId={(row) => row.id}
          dataSource={dataSource}
          paginationConfig={{ initialPageSize: RELEASE_119_PAGE_SIZE, pageSizeOptions: RELEASE_119_PAGE_SIZES }}
        />
        <Typography variant="h3" className="text-xl font-semibold mt-8 mb-3">{copy.treeTitle}</Typography>
        <GridTable data={RELEASE_119_TREE} columns={treeColumns} getRowId={(row) => row.id} treeData={treeConfig} />
        <Typography variant="h3" className="text-xl font-semibold mt-8 mb-3">{copy.fixesTitle}</Typography>
        <ul className="opacity-70 text-sm list-disc pl-5 mb-4">
          {copy.fixes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <DemoCodeSection title={t.demoCodeTitles.release119} code={RELEASE_119_DEMO_SOURCE} />
      </div>
    </Layout>
  );
};
