import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@tests': fileURLToPath(new URL('./tests', import.meta.url)),
    },
  },
  test: {
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.test.ts', 'src/**/*.d.ts', 'src/rules/_template/**'],
      reporter: ['text', 'html', 'clover'],
    },
    server: {
      deps: {
        inline: ['eslint-vitest-rule-tester'],
      },
    },
    include: ['**/*.test.ts'],
  },
})
