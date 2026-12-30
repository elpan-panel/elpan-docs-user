/*
 * This file is part of Elpan software.
 *
 * (c) PT Elpan Solusi Digital <https://elpan.io>
 *
 * For the full copyright and license information, please view the LICENSE file
 * that was distributed with this source code.
 */

// Links in the pages, rewritten to URLs before Starlight's link checker sees
// them:
//
//  - a link to a page's file (`../mail/forwarders.md#spf`, `../hosting/index.mdx`)
//    goes to that page's URL; a file that is not there fails the build;
//  - `docset:<set>/<path>#<hash>` goes to <path> in another documentation set,
//    at its URL in the brand's `docSets`; with no URL for the set, the link is
//    replaced by its text.

import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {defineHastPlugin} from 'satteri';

export function docLinks({base, contentDir, docSets}) {
  return ({fileURL}) => {
    if (!fileURL) return undefined;
    const file = fileURLToPath(fileURL);
    if (!file.startsWith(contentDir + path.sep)) return undefined;

    return defineHastPlugin({
      name: 'elpan-doc-links',
      element: {
        filter: ['a'],
        visit(node, ctx) {
          const href = node.properties?.href;
          if (typeof href !== 'string') return;

          const docset = href.match(/^docset:([a-z]+)\/([^#]*)(#.*)?$/);
          if (docset) {
            const [, set, rest, hash = ''] = docset;
            const url = docSets[set];
            if (url) {
              ctx.setProperty(node, 'href', url.replace(/\/?$/, '/') + rest + hash);
            } else {
              ctx.replaceNode(node, node.children);
            }
            return;
          }

          if (/^[a-z][a-z0-9+.-]*:|^\/|^#/i.test(href)) return;
          const [target, hash = ''] = href.split(/(?=#)/);
          if (!/\.mdx?$/.test(target)) return;
          const targetFile = path.resolve(path.dirname(file), decodeURIComponent(target));
          if (!fs.existsSync(targetFile)) {
            throw new Error(`${path.relative(contentDir, file)}: link to a missing page: ${href}`);
          }
          const slug = path
            .relative(contentDir, targetFile)
            .split(path.sep)
            .join('/')
            .replace(/\.mdx?$/, '')
            .replace(/(^|\/)index$/, '');
          ctx.setProperty(node, 'href', base + (slug ? slug + '/' : '') + hash);
        },
      },
    });
  };
}
