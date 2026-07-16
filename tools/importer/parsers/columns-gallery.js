/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-gallery.
 * Base block: columns (first row = block name; subsequent rows = columns of content).
 * Source layout: captionless image grid — 8 images, each in its own column div.
 * Source: https://wknd-trendsetters.site/
 * Generated: 2026-07-16
 */
export default function parse(element, { document }) {
  // Each direct child div holds a single gallery image
  const columns = Array.from(element.querySelectorAll(':scope > div'));

  // Empty-block guard
  if (columns.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  // Single row: one cell per image column
  const row = columns.map((col) => {
    const img = col.querySelector('img, picture');
    return img || col;
  });
  cells.push(row);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-gallery', cells });
  element.replaceWith(block);
}
