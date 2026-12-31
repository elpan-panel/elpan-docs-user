/*
 * This file is part of Elpan software.
 *
 * (c) PT Elpan Solusi Digital <https://elpan.io>
 *
 * For the full copyright and license information, please view the LICENSE file
 * that was distributed with this source code.
 */

// A page's `.../screens/rendered/<name>.png` is two images, <name>-light.png
// and <name>-dark.png (screens.mjs): this puts both on the page, and the
// reader sees the one of their colour scheme.

import {defineHastPlugin, defineMdastPlugin} from 'satteri';

const rendered = /^(.*\/screens\/rendered\/.+?)(-dark|-light)?\.png$/;

export function screenPairs() {
  return () =>
    defineMdastPlugin({
      name: 'elpan-screen-pairs',
      image(node, ctx) {
        const [, stem, scheme] = node.url?.match(rendered) ?? [];
        if (!stem || scheme) return;
        const image = (s) => ({type: 'image', url: `${stem}${s}.png`, alt: node.alt, title: node.title});
        ctx.replaceNode(node, [image('-light'), image('-dark')]);
      },
    });
}

export function screenClasses() {
  return () =>
    defineHastPlugin({
      name: 'elpan-screen-classes',
      element: {
        filter: ['img'],
        visit(node, ctx) {
          const [, , scheme] = String(node.properties?.src ?? '').match(rendered) ?? [];
          if (!scheme) return;
          ctx.setProperty(node, 'className', [scheme === '-dark' ? 'light:sl-hidden' : 'dark:sl-hidden']);
        },
      },
    });
}
