import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

test('tag group has its own source, package entry and manifest module', () => {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  const manifest = JSON.parse(readFileSync('custom-elements.json', 'utf8'));
  assert.ok(existsSync('src/components/wi-tag-group/wi-tag-group.ts'));
  assert.equal(pkg.exports['./wi-tag-group'].import, './dist/components/wi-tag-group/wi-tag-group.js');
  assert.equal(pkg.exports['./wi-tag-group'].types, './dist/components/wi-tag-group/index.d.ts');
  assert.ok(manifest.modules.some((module) => module.path === 'src/components/wi-tag-group/wi-tag-group.ts'));
});
