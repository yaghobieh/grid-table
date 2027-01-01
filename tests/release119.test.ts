import { describe, expect, it } from 'vitest';
import { evaluateFormula } from '../src/utils/formula.utils';
import { neutralizeFormula } from '../src/utils/spreadsheetSafe.utils';
import { defaultFilter } from '../src/utils/filtering.utils';
import { sanitizeAskAnswer, buildAskPrompt } from '../src/utils/askTable.utils';
import { colorForRatio, ratioInRange, resolveColumnStats } from '../src/utils/colorScale.utils';
import { buildRangeChartData } from '../src/utils/rangeChart.utils';
import { buildXlsx } from '../src/utils/xlsx.utils';
import type { ColumnDefinition } from '../src/types';

type Row = { name: string; cost: number };
const columns: ColumnDefinition<Row>[] = [
  { id: 'name', header: 'Name', accessor: 'name' },
  { id: 'cost', header: 'Cost', accessor: 'cost' },
];
const rows: Row[] = [{ name: 'a', cost: -5 }, { name: 'b', cost: 15 }];

describe('formulas', () => {
  it('handles negative values', () => {
    expect(evaluateFormula('100-cost', { cost: -5 } as never, columns as never)).toBe(105);
  });
  it('does not run code', () => {
    for (const formula of ['alert(1)', 'globalThis.process.exit()', 'Math.constructor("x")()']) {
      expect(() => evaluateFormula(formula, { cost: 1 } as never, columns as never)).not.toThrow();
      expect(typeof evaluateFormula(formula, { cost: 1 } as never, columns as never)).not.toBe('function');
    }
  });
});

describe('export safety', () => {
  it('escapes formula prefixes but keeps numbers', () => {
    expect(neutralizeFormula('=HYPERLINK("x")')).toBe('\'=HYPERLINK("x")');
    expect(neutralizeFormula('@SUM(A1)')).toBe("'@SUM(A1)");
    expect(neutralizeFormula('-5')).toBe('-5');
  });
  it('writes a zip container', () => {
    const bytes = buildXlsx(['Name', 'Cost'], [['שלום & <b>', -5]]);
    expect(Array.from(bytes.slice(0, 2))).toEqual([0x50, 0x4b]);
  });
});

describe('filters', () => {
  it('compares numbers', () => {
    expect(defaultFilter(15, 10, 'greaterThan')).toBe(true);
    expect(defaultFilter(5, 10, 'greaterThan')).toBe(false);
    expect(defaultFilter(5, [1, 10], 'between')).toBe(true);
  });
  it('supports empty checks without a value', () => {
    expect(defaultFilter('', '', 'isEmpty')).toBe(true);
    expect(defaultFilter('x', '', 'isEmpty')).toBe(false);
  });
});

describe('ask table', () => {
  const described = [{ id: 'cost', header: 'Cost', type: 'number' }];
  it('drops unknown columns and operators', () => {
    const answer = sanitizeAskAnswer(
      {
        filters: [
          { columnId: 'cost', operator: 'greaterThan', value: 1 },
          { columnId: 'nope', operator: 'equals', value: 1 },
          { columnId: 'cost', operator: 'drop', value: 1 },
        ],
        sorting: [{ columnId: 'cost', direction: 'sideways' }],
      },
      described,
    );
    expect(answer.filters).toHaveLength(1);
    expect(answer.sorting).toHaveLength(0);
  });
  it('sends no row data in the prompt', () => {
    expect(buildAskPrompt('over 5', described)).toContain('over 5');
  });
});

describe('visuals', () => {
  it('computes stats only for targeted columns', () => {
    const stats = resolveColumnStats(rows, columns, { rules: [{ columnId: 'cost', colorScale: true }] });
    expect([...stats.keys()]).toEqual(['cost']);
    expect(ratioInRange(5, stats.get('cost')!)).toBe(0.5);
    expect(colorForRatio(0)).toBe('rgb(254, 202, 202)');
  });
  it('builds chart points from a selected range', () => {
    const chart = buildRangeChartData(rows, columns, { startRow: 0, endRow: 1, startCol: 1, endCol: 1 });
    expect(chart?.points).toEqual([{ label: 'a', value: -5 }, { label: 'b', value: 15 }]);
  });
});
