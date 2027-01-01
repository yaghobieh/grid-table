import type { ReactNode } from 'react';
import type { ColumnDefinition } from '@forgedevstack/grid-table';
import { STAFF_OFFICE_COLOR, type StaffMember } from '@/data/staff.data';
import { money } from './Home.utils';

export const HOME_COLUMNS: ColumnDefinition<StaffMember>[] = [
  { id: 'name', accessor: 'name', header: 'Name', width: 220, sortable: true },
  { id: 'position', accessor: 'position', header: 'Position', width: 260, sortable: true, editable: true },
  {
    id: 'office',
    accessor: 'office',
    header: 'Office',
    width: 190,
    sortable: true,
    filterable: true,
    render: (value: unknown): ReactNode => (
      <span className="staff-pill" style={{ background: STAFF_OFFICE_COLOR[String(value)] }}>
        {String(value)}
      </span>
    ),
  },
  { id: 'extension', accessor: 'extension', header: 'Extn.', width: 150, sortable: true, filterType: 'number' },
  { id: 'startDate', accessor: 'startDate', header: 'Start date', width: 180, sortable: true },
  { id: 'salary', accessor: 'salary', header: 'Salary', width: 200, sortable: true, filterType: 'number', render: (value: unknown): ReactNode => money(Number(value)) },
];
