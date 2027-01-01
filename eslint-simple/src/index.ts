import type { ESLint, Linter } from 'eslint'
import { rules } from './rules/index.ts'

const plugin: ESLint.Plugin = { rules }

export const config: Linter.Config = {
  plugins: { local: plugin },
  rules: Object.fromEntries(Object.keys(rules).map(name => [`local/${name}`, 'error'])),
}

export default plugin
