# SafeKick Docusaurus preset

The preset packages the shared docs configuration for SafeKick handbooks. It enables the classic docs theme, Mermaid diagrams, local search, and strict link checks. Each handbook supplies its title, URL, sidebar, content paths, publish allowlist, and branding in its own Docusaurus config.

## Use in a handbook

Install the preset alongside the Docusaurus and React versions listed in its `peerDependencies`. Register the package in `presets` and include its site defaults:

```js
import handbookPreset from '@safekick/docusaurus-preset'

export default {
  ...handbookPreset.siteDefaults,
  title: 'Product handbook',
  url: 'http://localhost:3000',
  baseUrl: '/',
  presets: [
    ['@safekick/docusaurus-preset', {
      docs: { path: '../docs', sidebarPath: './sidebars.mjs' },
      pages: false,
    }],
  ],
}
```

Set an explicit `docs.include` allowlist if the selected source directory contains private or operational material. The `docs` and `theme` options go to the Docusaurus classic preset. The `search` option overrides defaults for local search.

## Release a version locally

Increment the package version and run `npm pack` from this repository. Copy the resulting archive into the handbook's `docs-site/vendor/` directory. Update the `file:vendor/...` dependency and lockfile, then run the handbook's `npm ci` and build. The archive and lockfile let the handbook build from its own checkout. Roll back by restoring the previous dependency and lockfile with its matching archive.
