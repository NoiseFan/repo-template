const pluginName = {
  from: 'starter',
  to: ({ project }) => project.folderName
    .toLowerCase()
    .replace(/^eslint-plugin-/, '')
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'starter',
}

export default {
  templates: [
    {
      name: 'ESLint Plugin',
      url: 'NoiseFan/repo-template/eslint#main',
      replaces: [{ ...pluginName, include: ['package.json', 'README.md'] }],
    },
    {
      name: 'ESLint Simple',
      url: 'NoiseFan/repo-template/eslint-simple#main',
      git: { init: false },
      replaces: [{ ...pluginName, include: ['package.json'] }],
    },
  ],
}
