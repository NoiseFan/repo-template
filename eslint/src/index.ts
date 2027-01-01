import type { ESLint, Linter } from 'eslint'
import { name, version } from '../package.json'
import { rules } from './rules'

export type { RuleOptions } from './typegen'

export const namespace = name.replace(/^eslint-plugin-/, '')
export const plugin: ESLint.Plugin = {
  meta: { name, version },
  rules,
}

type Preset = 'recommended' | 'all'

function createConfig(preset: Preset): Linter.Config {
  return {
    name: `${namespace}/${preset}`,
    plugins: { [namespace]: plugin },
    rules: Object.fromEntries(Object.entries(rules)
      .filter(([, rule]) => preset === 'all' || rule.meta?.docs?.recommended)
      .map(([key]) => [`${namespace}/${key}`, 'error'])),
  }
}

export const configs: Record<Preset, Linter.Config> = {
  recommended: createConfig('recommended'),
  all: createConfig('all'),
}

const eslintPlugin: ESLint.Plugin & { configs: typeof configs } = Object.assign(plugin, { configs })

export default eslintPlugin
