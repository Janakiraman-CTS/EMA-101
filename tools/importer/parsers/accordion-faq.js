/* eslint-disable */
/* global WebImporter */
/**
 * Parser for accordion-faq.
 * Base block: accordion (2 columns per row: cell1 = title, cell2 = content; one row per item).
 * Source layout: `<details class="faq-item">` with `.faq-question span` (question text)
 *                and `.faq-answer` (answer content).
 * Source: https://wknd-trendsetters.site/
 * Generated: 2026-07-16
 */
export default function parse(element, { document }) {
  // Each FAQ item is a <details> element
  const items = Array.from(element.querySelectorAll(':scope > details.faq-item, :scope > details, .faq-item'));

  // Empty-block guard
  if (items.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  items.forEach((item) => {
    // Question text lives in the summary span (excludes the toggle svg icon)
    const questionEl = item.querySelector('.faq-question span, summary span, summary, .faq-question');
    // Answer content
    const answerEl = item.querySelector('.faq-answer, details > div:last-child');

    const titleCell = questionEl ? questionEl.textContent.trim() : '';
    const contentCell = answerEl || '';

    cells.push([titleCell, contentCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-faq', cells });
  element.replaceWith(block);
}
