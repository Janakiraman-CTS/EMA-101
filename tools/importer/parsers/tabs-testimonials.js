/* eslint-disable */
/* global WebImporter */
/**
 * Parser for tabs-testimonials.
 * Base block: tabs (2 columns per row: cell1 = tab label, cell2 = tab content; one row per tab).
 * Source layout: `.tab-menu-link` buttons carry the label (avatar + name + role);
 *                matching `.tab-pane` carries the content (image + name + role + quote).
 * Source: https://wknd-trendsetters.site/
 * Generated: 2026-07-16
 */
export default function parse(element, { document }) {
  // Tab labels (buttons in the tab menu) and tab panels (content)
  const labels = Array.from(element.querySelectorAll('.tab-menu-link, [role="tab"]'));
  const panels = Array.from(element.querySelectorAll('.tab-pane, [role="tabpanel"]'));

  // Empty-block guard
  if (labels.length === 0 && panels.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];
  const count = Math.max(labels.length, panels.length);

  for (let i = 0; i < count; i += 1) {
    const label = labels[i];
    const panel = panels[i];

    // Label cell: use the inner content of the button so the raw button chrome is dropped
    const labelCell = label ? (label.firstElementChild || label) : '';
    // Content cell: the panel's inner content
    const contentCell = panel ? (panel.firstElementChild || panel) : '';

    cells.push([labelCell, contentCell]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'tabs-testimonials', cells });
  element.replaceWith(block);
}
