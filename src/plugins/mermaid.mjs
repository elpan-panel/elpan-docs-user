/*
 * This file is part of Elpan software.
 *
 * (c) PT Elpan Solusi Digital <https://elpan.io>
 *
 * For the full copyright and license information, please view the LICENSE file
 * that was distributed with this source code.
 */

// A ```mermaid fence becomes <pre class="mermaid"> with the diagram's source,
// which the browser draws (src/components/MarkdownContent.astro). Runs before
// Expressive Code, which then leaves it alone.

import {defineHastPlugin} from 'satteri';

const classes = (node) => {
  const c = node?.properties?.className;
  return Array.isArray(c) ? c : String(c ?? '').split(/\s+/);
};

export function mermaidBlocks() {
  return () =>
    defineHastPlugin({
      name: 'elpan-mermaid',
      element: {
        filter: ['pre'],
        visit(node, ctx) {
          const code = node.children?.find((c) => c.type === 'element' && c.tagName === 'code');
          if (!code || !classes(code).includes('language-mermaid')) return;
          ctx.replaceNode(node, {
            type: 'element',
            tagName: 'pre',
            properties: {className: ['mermaid']},
            children: [{type: 'text', value: ctx.textContent(code)}],
          });
        },
      },
    });
}
