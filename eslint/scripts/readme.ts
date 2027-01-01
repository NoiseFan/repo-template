import { readFile, writeFile } from 'node:fs/promises'
import { namespace } from '../src'
import { rules } from '../src/rules'

const readme = await readFile('README.md', 'utf8')
const section = /<!-- rules:start -->[\s\S]*?<!-- rules:end -->/
if (!section.test(readme))
  throw new Error('Missing rule table markers in README.md')

const table = [
  '<!-- rules:start -->',
  '',
  '| Rule | Recommended | Autofix |',
  '| --- | --- | --- |',
  ...Object.entries(rules)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, rule]) => {
      const recommended = rule.meta?.docs?.recommended ? '✅' : ''
      const autofix = rule.meta?.fixable ? '🔧' : ''
      return `| \`${namespace}/${name}\` | ${recommended} | ${autofix} |`
    }),
  '',
  '<!-- rules:end -->',
].join('\n')

await writeFile('README.md', readme.replace(section, table))
