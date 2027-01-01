import {
  FORMULA_IDENTIFIER_CHAR,
  FORMULA_MATH_FUNCTIONS,
  FORMULA_MATH_PREFIX,
  FORMULA_MAX_LENGTH,
  FORMULA_NUMBER_PATTERN,
} from '@constants/formula.const';

type Token = number | string;

function tokenize(formula: string, fieldIds: string[], read: (id: string) => number): Token[] | null {
  const ids = [...fieldIds].sort((a, b) => b.length - a.length);
  const tokens: Token[] = [];
  let index = 0;
  while (index < formula.length) {
    const rest = formula.slice(index);
    const char = rest[0];
    if (/\s/.test(char)) {
      index += 1;
      continue;
    }
    const field = ids.find(
      (id) =>
        rest.startsWith(id) &&
        !(FORMULA_IDENTIFIER_CHAR.test(id.slice(-1)) && FORMULA_IDENTIFIER_CHAR.test(rest[id.length] ?? '')),
    );
    if (field) {
      tokens.push(read(field));
      index += field.length;
      continue;
    }
    if (rest.startsWith(FORMULA_MATH_PREFIX)) {
      const name = rest.slice(FORMULA_MATH_PREFIX.length).match(/^[a-z]+/)?.[0] ?? '';
      if (!Object.prototype.hasOwnProperty.call(FORMULA_MATH_FUNCTIONS, name)) return null;
      tokens.push(name);
      index += FORMULA_MATH_PREFIX.length + name.length;
      continue;
    }
    const numeric = rest.match(FORMULA_NUMBER_PATTERN)?.[0];
    if (numeric) {
      tokens.push(Number(numeric));
      index += numeric.length;
      continue;
    }
    const operator = rest.startsWith('**') ? '**' : '+-*/()'.includes(char) ? char : null;
    if (!operator) return null;
    tokens.push(operator);
    index += operator.length;
  }
  return tokens;
}

/** Arithmetic only: no `eval` or `Function`, so it is safe with user input and strict CSP. */
export function parseFormula(
  formula: string,
  fieldIds: string[],
  read: (id: string) => number,
): number | null {
  if (!formula.trim() || formula.length > FORMULA_MAX_LENGTH) return null;
  const tokens = tokenize(formula, fieldIds, read);
  if (!tokens) return null;
  let position = 0;
  let failed = false;

  const take = (token: string) => {
    if (tokens[position] !== token) return false;
    position += 1;
    return true;
  };

  const primary = (): number => {
    const token = tokens[position];
    position += 1;
    if (typeof token === 'number') return token;
    if (token === '(') {
      const value = sum();
      if (!take(')')) failed = true;
      return value;
    }
    if (typeof token === 'string' && Object.prototype.hasOwnProperty.call(FORMULA_MATH_FUNCTIONS, token)) {
      if (tokens[position] !== '(') failed = true;
      return FORMULA_MATH_FUNCTIONS[token](primary());
    }
    failed = true;
    return 0;
  };

  const unary = (): number => {
    if (take('-')) return -unary();
    if (take('+')) return unary();
    const base = primary();
    return take('**') ? base ** unary() : base;
  };

  const product = (): number => {
    let value = unary();
    for (;;) {
      if (take('*')) value *= unary();
      else if (take('/')) value /= unary();
      else return value;
    }
  };

  function sum(): number {
    let value = product();
    for (;;) {
      if (take('+')) value += product();
      else if (take('-')) value -= product();
      else return value;
    }
  }

  const result = sum();
  if (failed || position !== tokens.length || !Number.isFinite(result)) return null;
  return result;
}
