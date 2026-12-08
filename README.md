# SafeKick Docusaurus preset

The preset supplies the SafeKick logos, favicon, light and dark palettes, handbook layout, Mermaid diagrams, local search, and strict link checks. Handbooks supply their title, URL, sidebar, content paths, and which pages they publish.

## Use in a handbook

Pin the public GitHub archive for a specific commit as the `@safekick/docusaurus-preset` dependency. Install it alongside the Docusaurus and React versions in the preset's `peerDependencies`. Use `createConfig` to combine the brand defaults with the handbook's settings:

```js
import handbookPreset from '@safekick/docusaurus-preset'

export default handbookPreset.createConfig({
  title: 'Product handbook',
  url: 'http://localhost:3000',
  baseUrl: '/',
  presets: [
    ['@safekick/docusaurus-preset', {
      docs: { path: '../docs', sidebarPath: './sidebars.mjs' },
      pages: false,
    }],
  ],
  themeConfig: {
    navbar: { title: 'Product handbook' },
  },
})
```

Set an explicit `docs.include` allowlist when the source directory contains material with a different audience. The `docs` and `theme` options extend the Docusaurus classic preset. The `search` option overrides local search defaults.

## Update a handbook

Update the commit in the dependency's GitHub archive URL, run `npm install` to update the lockfile, and build the handbook. To roll back, restore the previous dependency URL and lockfile.
