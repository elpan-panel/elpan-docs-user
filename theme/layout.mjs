/*
 * This file is part of Elpan software.
 *
 * (c) PT Elpan Solusi Digital <https://elpan.io>
 *
 * For the full copyright and license information, please view the LICENSE file
 * that was distributed with this source code.
 */

/**
 * Runs in the page: the panel's card grids are packed by script
 * (its masonry and cardgrid-masonry controllers), and another font changes
 * the heights.
 */
export function layOut() {
  for (const grid of document.querySelectorAll('.el-masonry')) {
    const cards = [...grid.children];
    for (const card of cards) card.style.gridRowEnd = '';
    grid.classList.add('is-packed');
    const style = getComputedStyle(grid);
    if (style.display !== 'grid') continue;
    const gap = parseFloat(style.columnGap) || 0;
    const spans = cards.map((card) => Math.max(1, Math.ceil(card.getBoundingClientRect().height + gap)));
    cards.forEach((card, i) => (card.style.gridRowEnd = `span ${spans[i]}`));
  }
  for (const body of document.querySelectorAll('.el-htable-wrap.is-cardgrid tbody')) {
    const rows = [...body.querySelectorAll(':scope > tr')];
    for (const row of rows) row.style.gridRowEnd = '';
    const style = getComputedStyle(body);
    if (style.display !== 'grid' || parseFloat(style.gridAutoRows) > 1) continue;
    for (const row of rows) row.style.gridRowEnd = `span ${Math.ceil(row.getBoundingClientRect().height)}`;
  }
}
