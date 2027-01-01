import antfu from '@antfu/eslint-config'

export default antfu(
  {
    type: 'lib',
    pnpm: true,
    typescript: true,
    antislop: true,
    test: {
      overrides: {
        'test/padding-around-after-all-blocks': 'error',
        'test/padding-around-after-each-blocks': 'error',
        'test/padding-around-before-all-blocks': 'error',
        'test/padding-around-before-each-blocks': 'error',
        'test/padding-around-describe-blocks': 'error',
        'test/padding-around-test-blocks': 'error',
        'test/prefer-to-be-truthy': 'error',
        'test/prefer-to-be-falsy': 'error',
      },
    },
    ignores: [
      'src/typegen.d.ts',
      '**/tests/fixtures',
    ],
  },
  {
    files: ['**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['src/*'],
              message: 'Use @/ aliases instead of src/ import paths.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/rules/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^(?:src/|@/rules(?:$|/(?!shared/)))',
              message: 'Use @/ aliases and keep shared rule helpers in @/rules/shared.',
            },
          ],
        },
      ],
    },
  },
)
