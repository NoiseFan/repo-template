# eslint-plugin-starter

ESLint rules for JavaScript.

## Usage

```sh
pnpm add -D eslint eslint-plugin-starter
```

Use the recommended preset in `eslint.config.js`.

```js
import plugin from 'eslint-plugin-starter'

export default [plugin.configs.recommended]
```

Use `plugin.configs.all` to enable every rule.

## Rules

<!-- rules:start -->

| Rule | Recommended | Autofix |
| --- | --- | --- |

<!-- rules:end -->

## Development

Use Node.js 24 LTS or newer and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm run ci
```

1. Copy `src/rules/_template/` to `src/rules/<rule-name>/`. Update `RULE_NAME`, the metadata, the visitor and the tests. Leave `_template` unregistered.
2. Register it in `src/rules/index.ts`. Set `meta.docs.recommended` to include it in the recommended preset.
3. Add matching files under `tests/fixtures/input/` and `tests/fixtures/output/` to exercise the `all` preset.
4. Run `pnpm gen:rules` to refresh this table. `pnpm typecheck` and `pnpm build` regenerate the exported `RuleOptions` type.

Run `pnpm test` for watch mode or `pnpm test:cov --run` for coverage.

## Release

Check the package name, GitHub URLs, author and license before the first release. Configure npm trusted publishing for `publish.yml`. Run `pnpm release` to bump the version and push a tag. Tags matching `v*` trigger CI checks and npm publication.
