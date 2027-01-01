// Finishes the dist folder after tsup: client directive and the ./hooks, ./context subpaths.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const DIRECTIVE = '"use client";\n';

for (const file of ['dist/index.js', 'dist/index.mjs']) {
  const code = readFileSync(file, 'utf8');
  if (!code.startsWith(DIRECTIVE)) writeFileSync(file, DIRECTIVE + code);
}

// Subpaths re-export the main bundle so there is only one React context instance.
for (const name of ['hooks', 'context']) {
  mkdirSync(`dist/${name}`, { recursive: true });
  writeFileSync(`dist/${name}/index.js`, `${DIRECTIVE}module.exports = require('../index.js');\n`);
  writeFileSync(`dist/${name}/index.mjs`, `${DIRECTIVE}export * from '../index.mjs';\n`);
  writeFileSync(`dist/${name}/index.d.ts`, `export * from '../index';\n`);
}
