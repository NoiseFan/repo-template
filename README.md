# repo-template

在新项目的上级目录运行以下命令。[@sxzz/create](https://github.com/sxzz/create) 会读取 [create.mjs](./create.mjs)，提示你选择模板并输入目标目录。无需克隆本仓库。

```sh
npx @sxzz/create from NoiseFan/repo-template/main/create.mjs
```

建议使用 Node.js 24.11+ 和 pnpm 12。目标目录可以是相对路径，包名取自最后一级目录。例如输入 `tools/eslint-plugin-demo` 或 `tools/demo`，生成的包名都是 `eslint-plugin-demo`。

| 模板 | 适用场景 | Git 初始化 |
| --- | --- | --- |
| [ESLint Simple](./eslint-simple/) | 在现有仓库中维护私有规则，直接加载 TypeScript 源码 | 不创建嵌套仓库 |
| [ESLint Plugin](./eslint/) | 独立开发和发布插件，包含构建、CI 和发布脚本 | 自动执行 `git init` |
