/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-featured.
 * Base block: columns (first row = block name; second row = N columns of content).
 * Source layout: 2 columns — cell1 = image, cell2 = breadcrumbs + heading + author/date meta.
 * Source: https://wknd-trendsetters.site/
 * Generated: 2026-07-16
 */
export default function parse(element, { document }) {
  // Each direct child div of the grid is one column
  const columns = Array.from(element.querySelectorAll(':scope > div'));

  // Empty-block guard
  if (columns.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  // Single content row where each column div becomes a cell
  const row = columns.map((col) => col);
  cells.push(row);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-featured', cells });
  element.replaceWith(block);
}
