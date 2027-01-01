import { run } from 'eslint-vitest-rule-tester'
import rule, { RULE_NAME } from './index'

run({
  name: RULE_NAME,
  rule,
  valid: ['const value = 1'],
  invalid: [],
})
