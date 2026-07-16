/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-side-images.
 * Base block: hero (1 column, 3 rows: row2 = image(s), row3 = title + subheading + CTAs).
 * Source: https://wknd-trendsetters.site/
 * Generated: 2026-07-16
 */
export default function parse(element, { document }) {
  // Text content: heading, subheading, and CTA buttons live in the first text column
  const heading = element.querySelector('h1, h2, .h1-heading, [class*="heading"]');
  const subheading = element.querySelector('p.subheading, .subheading, p');
  const ctaLinks = Array.from(element.querySelectorAll('.button-group a, a.button'));

  // Side images (rendered as the hero visual). Collect all cover images.
  const images = Array.from(element.querySelectorAll('img.cover-image, img'));

  // Empty-block guard
  if (!heading && !subheading && images.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  // Row 2: image(s) — optional
  if (images.length) {
    cells.push([images]);
  }

  // Row 3: title + subheading + CTAs (all in one cell for this 1-column block)
  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (subheading) contentCell.push(subheading);
  contentCell.push(...ctaLinks);
  cells.push([contentCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-side-images', cells });
  element.replaceWith(block);
}
