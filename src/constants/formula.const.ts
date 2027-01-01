export const FORMULA_NUMBER_PATTERN = /^(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?/;
export const FORMULA_MATH_PREFIX = 'Math.';
export const FORMULA_IDENTIFIER_CHAR = /[A-Za-z0-9_$]/;
export const FORMULA_MATH_FUNCTIONS: Record<string, (value: number) => number> = {
  abs: Math.abs,
  ceil: Math.ceil,
  floor: Math.floor,
  round: Math.round,
  sqrt: Math.sqrt,
  trunc: Math.trunc,
};
export const FORMULA_MAX_LENGTH = 500;
