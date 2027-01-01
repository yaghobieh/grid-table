import type { AskTableAnswer } from '@forgedevstack/grid-table';
import type { Release119Deal, Release119Node } from './Release119Demo.types';

const REGIONS = ['North', 'South', 'East', 'West'];
const OWNERS = ['Dana', 'Omer', 'Noa', 'Itay', 'Lior'];

export const RELEASE_119_DEALS: Release119Deal[] = Array.from({ length: 120 }, (_, index) => ({
  id: index + 1,
  account: `${OWNERS[index % OWNERS.length]} account ${index + 1}`,
  region: REGIONS[index % REGIONS.length],
  revenue: 400 + ((index * 137) % 2600),
  margin: ((index * 29) % 61) - 10,
}));

export const RELEASE_119_TREE: Release119Node[] = REGIONS.map((region, index) => ({
  id: region,
  name: region,
  headcount: 12 + index * 3,
  folder: true,
}));

export const RELEASE_119_SERVER_DELAY_MS = 500;
export const RELEASE_119_PAGE_SIZE = 8;
export const RELEASE_119_PAGE_SIZES = [8, 16, 32];
export const RELEASE_119_LOG_SIZE = 3;

export const RELEASE_119_FORMAT_RULES = [
  { columnId: 'revenue', dataBar: true },
  { columnId: 'margin', colorScale: true },
  { columnId: 'account', when: (row: Record<string, unknown>) => Number(row.margin) < 0, cellStyle: { color: '#f87171', fontWeight: 700 } },
];

/** Stand-in for a real model so the demo runs offline. */
export const answerLocally = (question: string): AskTableAnswer => {
  const text = question.toLowerCase();
  const over = text.match(/(?:over|above)\s+(\d+)/);
  const region = REGIONS.find((name) => text.includes(name.toLowerCase()));
  return {
    filters: [
      ...(over ? [{ columnId: 'revenue', operator: 'greaterThan' as const, value: Number(over[1]) }] : []),
      ...(region ? [{ columnId: 'region', operator: 'equals' as const, value: region }] : []),
    ],
    sorting: /highest|top|largest/.test(text) ? [{ columnId: 'revenue', direction: 'desc' }] : [],
  };
};

export const RELEASE_119_DEMO_SOURCE = `const ref = useRef<GridTableRef<Deal>>(null);

<GridTable
  data={deals}
  columns={columns}
  tableRef={ref}
  editableHeaders
  rangeSelection={{ enabled: true }}
  rangeChart={{ enabled: true }}
  conditionalFormat={{ rules: [
    { columnId: 'revenue', dataBar: true },
    { columnId: 'margin', colorScale: true },
  ] }}
  askTable={{ ask: ({ prompt }) => myModel(prompt) }}
  enableExport={['csv', 'excel']}
/>

<GridTable data={[]} columns={columns} dataSource={{ getRows: (query, signal) => fetchDeals(query, signal) }} />`;
