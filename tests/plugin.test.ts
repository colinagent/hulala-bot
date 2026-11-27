import assert from 'node:assert/strict'
import { mkdtemp, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { apply } from '../src/host/plugin.ts'

test('a bot with no channel fails activation instead of reporting active', async () => {
  const stateDir = await mkdtemp(join(tmpdir(), 'hulala-bot-plugin-'))
  await writeFile(join(stateDir, 'config.json'), JSON.stringify({ defaultCwd: '/tmp' }))
  // `/health` and `hulala doctor` read Loader state, not stdout: a bot that
  // cannot start must reject here, or a Host with a dead bot reports healthy.
  await assert.rejects(
    apply({ effect: () => undefined } as never, { stateDir }),
    /no channel configured/u,
  )
})
