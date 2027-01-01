import {
  SPREADSHEET_ESCAPE_PREFIX,
  SPREADSHEET_FORMULA_PREFIXES,
  SPREADSHEET_NUMERIC_TEXT,
} from '@constants/export.const';

/** Stops spreadsheet apps from running a text cell as a formula. Numbers stay untouched. */
export function neutralizeFormula(value: unknown): string {
  const text = value == null ? '' : String(value);
  if (typeof value === 'number' || SPREADSHEET_NUMERIC_TEXT.test(text)) return text;
  return SPREADSHEET_FORMULA_PREFIXES.test(text) ? `${SPREADSHEET_ESCAPE_PREFIX}${text}` : text;
}
