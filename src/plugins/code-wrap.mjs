/*
 * This file is part of Elpan software.
 *
 * (c) PT Elpan Solusi Digital <https://elpan.io>
 *
 * For the full copyright and license information, please view the LICENSE file
 * that was distributed with this source code.
 */

// Where inline code may break at the end of a line. Browsers break it after a
// `-`, and Firefox after a `/` too, so `/etc/fstab` could end one line with `/`
// and start the next with `etc/fstab`. Here a word of the code that fits on a line is kept
// whole, and a longer one is kept whole up to the end of its first name
// (`/etc`, `--setup`), after which it breaks as before. The words are put in
// <span class="code-unit">, styled in src/components/MarkdownContent.astro.

import {defineHastPlugin} from 'satteri';

// The longest word kept whole: it fits in a list item on a narrow phone.
const MAX = 26;

const unit = (value) => ({
  type: 'element',
  tagName: 'span',
  properties: {className: ['code-unit']},
  children: [{type: 'text', value}],
});

export function codeUnits(text) {
  const out = [];
  for (const word of text.split(/(\s+)/)) {
    if (!word) continue;
    const start = word.length <= MAX ? word : word.match(/^\W*\w+/)?.[0] ?? '';
    // Nothing to keep together in a plain word or a space.
    if (/[^\w\s]/.test(start)) {
      out.push(unit(start));
      if (start !== word) out.push({type: 'text', value: word.slice(start.length)});
    } else {
      out.push({type: 'text', value: word});
    }
  }
  return out;
}

export function codeWrap() {
  return () =>
    defineHastPlugin({
      name: 'elpan-code-wrap',
      element: {
        filter: ['code'],
        visit(node, ctx) {
          const text = ctx.textContent(node);
          // A code block's code ends in a newline; inline code has none.
          if (text.includes('\n')) return;
          const children = codeUnits(text);
          if (children.every((c) => c.type === 'text')) return;
          ctx.replaceNode(node, {
            type: 'element',
            tagName: 'code',
            properties: {...node.properties},
            children,
          });
        },
      },
    });
}
