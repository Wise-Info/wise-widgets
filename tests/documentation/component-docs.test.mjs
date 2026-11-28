import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const script = resolve('scripts/component-docs.mjs');
test('requires both documents to be reviewed after component source changes', () => {
  const root = mkdtempSync(join(tmpdir(), 'wise-docs-'));
  try {
    const dir = join(root, 'src/components/wi-example');
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'wi-example.ts'), 'export const value = 1;\n');
    for (const file of ['README.md', 'AGENTS.md']) writeFileSync(join(dir, file), '# Example\n');
    const run = (mode) => spawnSync(process.execPath, [script, mode, '--root', root], { encoding: 'utf8' });
    assert.notEqual(run('check').status, 0);
    assert.equal(run('stamp').status, 0);
    assert.equal(run('check').status, 0);
    writeFileSync(join(dir, 'wi-example.ts'), 'export const value = 2;\n');
    assert.notEqual(run('check').status, 0);
    assert.match(readFileSync(join(dir, 'README.md'), 'utf8'), /component-docs-source: sha256:/);
  } finally { rmSync(root, { recursive: true, force: true }); }
});
