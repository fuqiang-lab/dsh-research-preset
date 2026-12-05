/**
 * Sidecar that loads the filesystem skill provider into the research preset.
 *
 * Not mounted by the preset (row `skill-filesystem` in cordis.patch.yml names
 * `@deepseek-ai/dsh-skill-filesystem` directly; the Loader imports preset rows
 * as AST, which is not resolvable through this package). Kept as a fallback:
 * if the Loader ever switches preset rows to real module imports, a row names
 * `@local/dsh-research-preset/skill-filesystem` and this file resolves the
 * provider from `DSH_INSTALL_DIR` at runtime, because that package lives inside
 * the DSH installation and a preset cannot import it from there.
 *
 * The preset row would pass its config through `GroupConfig`, because an ES
 * module cannot read the Loader's per-row config.
 *
 * @module @local/dsh-research-preset
 */

import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'

const PACKAGE = '@deepseek-ai/dsh-skill-filesystem'

/** Load the real provider module from the running DSH installation. */
async function loadProvider() {
  const installDir = process.env.DSH_INSTALL_DIR
  if (installDir === undefined || installDir.length === 0) {
    throw new Error(`${PACKAGE}: DSH_INSTALL_DIR is unset, so the skill provider cannot be resolved`)
  }
  const require = createRequire(installDir.replace(/[\\/]+$/, '') + '/package.json')
  const entry = require.resolve(PACKAGE)
  const loaded = await import(pathToFileURL(entry).href)
  return loaded.default ?? loaded
}

const provider = await loadProvider()

export const name = provider.name
export const inject = provider.inject
export const Config = provider.Config
export default provider.apply