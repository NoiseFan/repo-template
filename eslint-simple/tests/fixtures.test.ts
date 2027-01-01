import { readdir, readFile } from 'node:fs/promises'
import { Linter } from 'eslint'
import { expect, it } from 'vitest'
import { config } from '../src/index.ts'

const files = await readdir('tests/fixtures/input')

it.each(files)('checks and fixes %s', async (filename) => {
  const input = await readFile(`tests/fixtures/input/${filename}`, 'utf8')
  const output = await readFile(`tests/fixtures/output/${filename}`, 'utf8')
  const linter = new Linter()
  const result = linter.verifyAndFix(input, config, { filename })

  expect(result.messages).toEqual([])
  expect(result.output).toBe(output)
  expect(linter.verify(output, config, { filename })).toEqual([])
})
