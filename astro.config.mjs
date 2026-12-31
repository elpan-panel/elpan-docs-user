/*
 * This file is part of Elpan software.
 *
 * (c) PT Elpan Solusi Digital <https://elpan.io>
 *
 * For the full copyright and license information, please view the LICENSE file
 * that was distributed with this source code.
 */

// The documentation is a standalone Starlight site: `npm run build` writes it
// into build/, to serve from any web server at any path. Where it is served
// and how it looks come from outside this file:
//
//   DOCS_SITE   the origin it is served from (https://docs.example.com);
//               optional, used for canonical URLs and the sitemap
//   DOCS_BASE   the path it is served at (default /)
//   DOCS_BRAND  a brand directory to use instead of src/brand/ (README.md,
//               "White-labeling")

import {defineConfig} from 'astro/config';
import {satteri} from '@astrojs/markdown-satteri';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {codeWrap} from './src/plugins/code-wrap.mjs';
import {docLinks} from './src/plugins/doc-links.mjs';
import {mermaidBlocks} from './src/plugins/mermaid.mjs';
import {sidebar} from './src/plugins/sidebar.mjs';
import {siteTheme} from './theme/brand-theme.mjs';
import {screenClasses, screenPairs} from './theme/screen-images.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const contentDir = path.join(root, 'src/content/docs');
const brandDir = path.resolve(root, process.env.DOCS_BRAND || 'src/brand');
const brand = (await import(pathToFileURL(path.join(brandDir, 'brand.mjs')).href)).default;
const base = ('/' + (process.env.DOCS_BASE || '/').replace(/^\/+|\/+$/g, '') + '/').replace(/^\/\/$/, '/');
// What brand.mjs leaves out comes from the brand's theme.json (README.md).
const theme = await siteTheme({brandDir, brand, set: 'Domain user docs', base});

// A brand's paths are relative to its directory.
const fromBrand = (p) => (p ? path.join(brandDir, p) : p);
const logo = !brand.logo ? theme.logo : {
  ...brand.logo,
  ...(brand.logo.src && {src: fromBrand(brand.logo.src)}),
  ...(brand.logo.light && {light: fromBrand(brand.logo.light), dark: fromBrand(brand.logo.dark)}),
};
const brandComponents = Object.fromEntries(
  Object.entries(brand.components ?? {}).map(([name, file]) => [name, fromBrand(file)]),
);

export default defineConfig({
  site: process.env.DOCS_SITE || undefined,
  base,
  outDir: './build',
  // The brand's public/ holds the favicon and anything else it serves as is.
  publicDir: path.join(brandDir, 'public'),
  trailingSlash: 'ignore',
  // Pages that got another address. The old one was sent to people.
  redirects: {
    '/getting-started/use-your-welcome-link': `${base}getting-started/use-your-setup-link/`,
  },
  build: {format: 'directory'},
  markdown: {
    processor: satteri({
      mdastPlugins: [screenPairs()],
      hastPlugins: [
        docLinks({base, contentDir, docSets: brand.docSets ?? {}}),
        mermaidBlocks(),
        codeWrap(),
        screenClasses(),
      ],
    }),
  },
  integrations: [
    ...theme.integrations,
    starlight({
      title: theme.title,
      description: brand.description,
      logo,
      favicon: theme.favicon,
      social: brand.social ?? [],
      head: [...theme.head, ...(brand.head ?? [])],
      customCss: [...theme.css, path.join(brandDir, 'brand.css')],
      // Code blocks (Expressive Code's options: themes, styleOverrides).
      expressiveCode: brand.expressiveCode,
      components: {
        Footer: './src/components/Footer.astro',
        MarkdownContent: './src/components/MarkdownContent.astro',
        Sidebar: './src/components/Sidebar.astro',
        ...brandComponents,
      },
      sidebar: sidebar(contentDir),
      credits: false,
      plugins: [
        starlightLinksValidator({
          errorOnRelativeLinks: false,
          // A link to another documentation set served beside this one on the
          // same host (a docSets URL like /docs/account/) is not this site's
          // to check.
          exclude: ({link}) => link.startsWith('/') && !link.startsWith(base),
        }),
      ],
    }),
  ],
  vite: {
    // The brand directory may be outside this repository (DOCS_BRAND), and
    // may use files beside it (elpan.io's brand: its header and fonts).
    server: {fs: {allow: [root, path.dirname(brandDir)]}},
  },
});
