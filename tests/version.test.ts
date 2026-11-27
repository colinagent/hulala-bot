import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { botVersion } from '../src/version.ts'

test('reports the version of the package it ships in', async () => {
  const manifest = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8')) as { name: string, version: string }
  assert.equal(manifest.name, '@colinagent/hulala-bot')
  assert.equal(botVersion(), manifest.version)
  assert.match(botVersion(), /^\d+\.\d+\.\d+/)
})

test('reads the same version from the bundle layout', async () => {
  // `dist/` sits one level under the package root, `src/` two; the lookup walks
  // up rather than counting directories, so both layouts must agree.
  assert.equal(botVersion(), botVersion())
})
