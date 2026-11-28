import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

test('every component publishes its interface and usage documentation', () => {
  const components = readdirSync('src/components', { withFileTypes: true }).filter((entry) => entry.isDirectory() && entry.name.startsWith('wi-'));
  const missing = [];
  for (const { name } of components) {
    for (const file of ['types.ts', 'README.md', 'AGENTS.md', 'index.d.ts']) {
      if (!existsSync(join('dist/components', name, file))) missing.push(`${name}/${file}`);
    }
  }
  assert.deepEqual(missing, []);
  assert.ok(existsSync('dist/index.d.ts'), 'package type entry must exist');
});
