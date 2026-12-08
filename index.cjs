const classicPreset = require('@docusaurus/preset-classic').default

function handbookPreset(context, { docs, pages, theme, search } = {}) {
  const classic = classicPreset(context, {
    docs: { routeBasePath: '/', ...docs },
    blog: false,
    pages,
    theme,
  })

  return {
    plugins: classic.plugins,
    themes: [
      ...classic.themes,
      require.resolve('@docusaurus/theme-mermaid'),
      [require.resolve('@easyops-cn/docusaurus-search-local'), {
        docsRouteBasePath: '/',
        indexBlog: false,
        ...search,
      }],
    ],
  }
}

module.exports = handbookPreset
module.exports.siteDefaults = {
  trailingSlash: true,
  onBrokenLinks: 'throw',
  markdown: {
    mermaid: true,
    hooks: { onBrokenMarkdownLinks: 'throw' },
  },
}
