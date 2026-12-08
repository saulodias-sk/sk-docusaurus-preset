const { join } = require('node:path')
const classicPreset = require('@docusaurus/preset-classic').default

const brandDirectory = join(__dirname, 'static')
const siteDefaults = {
  trailingSlash: true,
  onBrokenLinks: 'throw',
  staticDirectories: [brandDirectory, 'static'],
  favicon: 'SafeKick-Collapsed.png',
  markdown: {
    mermaid: true,
    hooks: { onBrokenMarkdownLinks: 'throw' },
  },
  themeConfig: {
    colorMode: { defaultMode: 'dark' },
    prism: { additionalLanguages: ['csharp', 'bash', 'powershell', 'docker'] },
    navbar: {
      logo: { src: 'SafeKick-Collapsed.png', alt: 'SafeKick' },
    },
  },
}

function createConfig({ markdown = {}, themeConfig = {}, staticDirectories = ['static'], ...config }) {
  return {
    ...siteDefaults,
    ...config,
    staticDirectories: [brandDirectory, ...staticDirectories],
    markdown: {
      ...siteDefaults.markdown,
      ...markdown,
      hooks: { ...siteDefaults.markdown.hooks, ...markdown.hooks },
    },
    themeConfig: {
      ...siteDefaults.themeConfig,
      ...themeConfig,
      colorMode: { ...siteDefaults.themeConfig.colorMode, ...themeConfig.colorMode },
      navbar: { ...siteDefaults.themeConfig.navbar, ...themeConfig.navbar },
      prism: { ...siteDefaults.themeConfig.prism, ...themeConfig.prism },
    },
  }
}

function handbookPreset(context, { docs, pages, theme, search } = {}) {
  const classic = classicPreset(context, {
    docs: { routeBasePath: '/', ...docs },
    blog: false,
    pages,
    theme: {
      ...theme,
      customCss: [join(__dirname, 'branding.css')].concat(theme?.customCss ?? []),
    },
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
module.exports.siteDefaults = siteDefaults
module.exports.createConfig = createConfig
