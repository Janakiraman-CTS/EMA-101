/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-overlay.
 * Base block: hero (1 column, 3 rows: row2 = background image, row3 = title + subheading + CTA).
 * Source layout: full-width background `img.cover-image` with overlay; card-body holds
 *                heading, subheading, and a single CTA button.
 * Source: https://wknd-trendsetters.site/
 * Generated: 2026-07-16
 */
export default function parse(element, { document }) {
  // Background image (rendered behind the overlay)
  const bgImage = element.querySelector('img.cover-image, img.utility-overlay, img, picture');

  // Text content within the card body
  const heading = element.querySelector('h1, h2, .h1-heading, [class*="heading"]');
  const subheading = element.querySelector('p.subheading, .subheading, p');
  const ctaLinks = Array.from(element.querySelectorAll('.button-group a, a.button'));

  // Empty-block guard
  if (!heading && !subheading && !bgImage) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  // Row 2: background image — optional
  if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 3: title + subheading + CTA (all in one cell for this 1-column block)
  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (subheading) contentCell.push(subheading);
  contentCell.push(...ctaLinks);
  cells.push([contentCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-overlay', cells });
  element.replaceWith(block);
}
