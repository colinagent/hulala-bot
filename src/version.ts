/**
 * Which version of this bot a running process is.
 *
 * A published version that a stale process never loaded looks exactly like a
 * successful upgrade from the outside: the profile on disk names the new
 * package, `plugin list` reads that same manifest, and the Host keeps serving
 * the old module it imported at boot. `/status` and the Host startup line carry
 * this value so "which bot is this Host actually running" is answerable without
 * comparing file mtimes.
 *
 * @module hulala-bot/version
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

/** The package this module belongs to. */
const PACKAGE = '@colinagent/hulala-bot'

let cached: string | undefined

/**
 * Read the version from the nearest package.json above this module.
 *
 * One lookup serves both layouts this code runs in — `src/` under
 * `node --test` and `dist/` inside the published tarball — because it walks up
 * until the manifest names this package. A missing manifest is fatal: a bot
 * that cannot name its own version cannot report a broken install.
 * @returns the `version` field of this package's manifest.
 */
export function botVersion(): string {
  if (cached !== undefined) return cached
  for (let dir = dirname(fileURLToPath(import.meta.url));; dir = dirname(dir)) {
    try {
      const manifest = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')) as {
        name?: unknown
        version?: unknown
      }
      if (manifest.name === PACKAGE && typeof manifest.version === 'string') {
        cached = manifest.version
        return cached
      }
    } catch {
      // No readable manifest here; a parent may still be the package root.
    }
    if (dirname(dir) === dir) throw new Error(`${PACKAGE}: no package.json above ${import.meta.url}`)
  }
}
