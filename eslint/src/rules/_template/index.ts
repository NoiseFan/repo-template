import type { Rule } from 'eslint'

export const RULE_NAME = '_template'

const rule: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    docs: {
      description: '',
      recommended: false,
    },
    schema: [],
    messages: {},
  },
  create() {
    return {}
  },
}

export default rule
