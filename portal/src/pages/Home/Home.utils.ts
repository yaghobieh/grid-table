import type { AskTableAnswer } from '@forgedevstack/grid-table';
import { STAFF_OFFICES, STAFF_ROWS, type StaffMember } from '@/data/staff.data';
import { HOME_SERVER_DELAY_MS } from './Home.redesign.const';

export function money(value: number): string {
  return `$${value.toLocaleString()}`;
}

export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Offline stand-in for a model: office names, "over 120k" and "highest". */
export function answerStaffQuestion(question: string): AskTableAnswer {
  const text = question.toLowerCase();
  const office = STAFF_OFFICES.find((name) => text.includes(name.toLowerCase()));
  const over = text.match(/(?:over|above)\s+\$?(\d+)\s*(k)?/);
  return {
    filters: [
      ...(office ? [{ columnId: 'office', operator: 'equals' as const, value: office }] : []),
      ...(over ? [{ columnId: 'salary', operator: 'greaterThan' as const, value: Number(over[1]) * (over[2] ? 1000 : 1) }] : []),
    ],
    sorting: /highest|top|largest/.test(text) ? [{ columnId: 'salary', direction: 'desc' }] : [],
  };
}

export async function getStaffPage({ page, pageSize, sorting }: { page: number; pageSize: number; sorting: Array<{ columnId: string; direction: string | null }> }) {
  await wait(HOME_SERVER_DELAY_MS);
  const rows = [...STAFF_ROWS];
  const sort = sorting[0];
  if (sort?.direction) {
    const key = sort.columnId as keyof StaffMember;
    const sign = sort.direction === 'asc' ? 1 : -1;
    rows.sort((a, b) => (String(a[key]).localeCompare(String(b[key]), undefined, { numeric: true })) * sign);
  }
  return { rows: rows.slice((page - 1) * pageSize, page * pageSize), total: rows.length };
}

export function buildStaffRows(count: number): StaffMember[] {
  return Array.from({ length: count }, (_, index) => ({ ...STAFF_ROWS[index % STAFF_ROWS.length], id: index + 1 }));
}
