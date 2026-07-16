/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-articles.
 * Base block: cards (2 columns per row: cell1 = image, cell2 = text content; one row per card).
 * Source layout: each `.article-card` anchor = one card; image in `.article-card-image`,
 *                text (tag + date + title) in `.article-card-body`. Whole card is linked.
 * Source: https://wknd-trendsetters.site/
 * Generated: 2026-07-16
 */
export default function parse(element, { document }) {
  // Each article card is a linked anchor
  const cards = Array.from(element.querySelectorAll(':scope > a.article-card, :scope > a.card-link, :scope > a'));

  // Empty-block guard
  if (cards.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  cards.forEach((card) => {
    const href = card.getAttribute('href');

    // Image cell
    const img = card.querySelector('.article-card-image img, img, picture');

    // Text content cell: tag, date, title
    const body = card.querySelector('.article-card-body') || card;
    const contentCell = [];
    const meta = body.querySelector('.article-card-meta');
    if (meta) contentCell.push(meta);
    const title = body.querySelector('h1, h2, h3, h4, h5, h6, [class*="heading"]');

    if (title && href) {
      // Wrap the title in a link so the card destination is preserved as a CTA
      const link = document.createElement('a');
      link.setAttribute('href', href);
      link.textContent = title.textContent;
      contentCell.push(link);
    } else if (title) {
      contentCell.push(title);
    } else if (href) {
      const link = document.createElement('a');
      link.setAttribute('href', href);
      link.textContent = href;
      contentCell.push(link);
    }

    cells.push([img || '', contentCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-articles', cells });
  element.replaceWith(block);
}
