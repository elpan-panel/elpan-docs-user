/*
 * This file is part of Elpan software.
 *
 * (c) PT Elpan Solusi Digital <https://elpan.io>
 *
 * For the full copyright and license information, please view the LICENSE file
 * that was distributed with this source code.
 */

// The sidebar, from the files: a page is an entry, ordered by its
// `sidebar.order`; a directory with a `_category_.json` ({"label", "position"})
// is a group, ordered among its siblings by `position`, holding its own pages
// and directories the same way. Its index page has the group's label and the
// attribute data-section-index: src/components/SidebarSublist.astro draws it as
// the group's name, a link, not as an entry.

import fs from 'node:fs';
import path from 'node:path';

// The `sidebar.order` of a page: the pages' front matter is simple YAML, and
// this is the only key read here (Starlight reads the rest).
function order(file) {
  const fm = fs.readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---/);
  const m = fm?.[1].match(/^sidebar:\n(?:[ \t]+.*\n)*?[ \t]+order:[ \t]*(-?\d+(?:\.\d+)?)/m);
  return m ? Number(m[1]) : Infinity;
}

function entries(contentDir, dir, groupLabel) {
  const items = [];
  for (const name of fs.readdirSync(dir).sort()) {
    const full = path.join(dir, name);
    const slug = path.relative(contentDir, full).split(path.sep).join('/');
    if (fs.statSync(full).isDirectory()) {
      const category = path.join(full, '_category_.json');
      if (!fs.existsSync(category)) continue;
      const {label, position} = JSON.parse(fs.readFileSync(category, 'utf8'));
      items.push({
        rank: position ?? Infinity,
        item: {label, collapsed: true, items: entries(contentDir, full, label)},
      });
    } else if (/\.mdx?$/.test(name)) {
      const pageSlug = slug.replace(/\.mdx?$/, '').replace(/(^|\/)index$/, '');
      const item = {slug: pageSlug === '' ? 'index' : pageSlug};
      if (groupLabel !== undefined && /^index\.mdx?$/.test(name)) {
        item.label = groupLabel;
        item.attrs = {'data-section-index': true};
      }
      items.push({rank: order(full), item});
    }
  }
  return items.sort((a, b) => a.rank - b.rank).map(({item}) => item);
}

export function sidebar(contentDir) {
  return entries(contentDir, contentDir);
}
