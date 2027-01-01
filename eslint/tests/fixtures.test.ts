import { readdir, readFile } from 'node:fs/promises'
import { Linter } from 'eslint'
import { describe, expect, it } from 'vitest'
import plugin, { namespace } from '@/index'

describe.each(['recommended', 'all'] as const)('%s config', (preset) => {
  it('registers the plugin without exposing the rule template', () => {
    const config = plugin.configs[preset]
    expect(config.plugins?.[namespace]).toBe(plugin)
    expect(plugin.rules).not.toHaveProperty('_template')
    expect(config.rules).not.toHaveProperty(`${namespace}/_template`)
  })
})

const files = await readdir('tests/fixtures/input')

it.each(files)('applies all rules to %s and leaves the result clean', async (filename) => {
  const input = await readFile(`tests/fixtures/input/${filename}`, 'utf8')
  const output = await readFile(`tests/fixtures/output/${filename}`, 'utf8')
  const linter = new Linter()
  const config = plugin.configs.all
  const result = linter.verifyAndFix(input, config, { filename })

  expect(result.messages).toEqual([])
  expect(result.output).toBe(output)
  expect(linter.verify(output, config, { filename })).toEqual([])
})
