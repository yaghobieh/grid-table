import {
  XLSX_MAX_CELL_LENGTH,
  XLSX_SHEET_CLOSE,
  XLSX_SHEET_OPEN,
  XLSX_STATIC_PARTS,
} from '@constants/xlsx.const';
import { buildZip } from './zip.utils';

const escapeText = (value: string) =>
  value
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

/** Inline strings are never evaluated as formulas by spreadsheet apps. */
function cellXml(value: unknown): string {
  if (typeof value === 'number' && Number.isFinite(value)) return `<c><v>${value}</v></c>`;
  if (typeof value === 'boolean') return `<c t="b"><v>${value ? 1 : 0}</v></c>`;
  const text = value == null ? '' : String(value).slice(0, XLSX_MAX_CELL_LENGTH);
  return `<c t="inlineStr"><is><t xml:space="preserve">${escapeText(text)}</t></is></c>`;
}

export function buildXlsx(headers: string[], rows: unknown[][]): Uint8Array<ArrayBuffer> {
  const sheet = [headers, ...rows].map((row) => `<row>${row.map(cellXml).join('')}</row>`).join('');
  return buildZip({
    ...XLSX_STATIC_PARTS,
    'xl/worksheets/sheet1.xml': `${XLSX_SHEET_OPEN}${sheet}${XLSX_SHEET_CLOSE}`,
  });
}
