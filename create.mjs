export default {
  templates: [
    {
      name: 'ESLint Plugin',
      url: 'NoiseFan/repo-template/eslint#main',
      replaces: [
        {
          include: ['package.json', 'README.md'],
          from: 'starter',
          to: ({ project }) => project.folderName
            .toLowerCase()
            .replace(/^eslint-plugin-/, '')
            .replace(/[^a-z0-9-]+/g, '-')
            .replace(/^-+|-+$/g, '') || 'starter',
        },
      ],
    },
  ],
}
