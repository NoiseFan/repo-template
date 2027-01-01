import { writeFile } from 'node:fs/promises'
import { flatConfigsToRulesDTS } from 'eslint-typegen/core'
import { configs } from '../src'

const dts = await flatConfigsToRulesDTS([configs.all], { includeAugmentation: false })
await writeFile('src/typegen.d.ts', dts)
