/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND Trendsetters site-wide cleanup.
 *
 * Removes non-authorable site chrome and non-authorable decorative artifacts.
 * All selectors verified against migration-work/cleaned.html.
 *
 * Non-authorable content found in captured DOM:
 *  - <a class="skip-link" href="#main-content">  (accessibility skip link, before navbar)
 *  - <div class="navbar">                        (global header / mega-menu, outside #main-content)
 *  - <footer class="footer inverse-footer">      (global footer, outside #main-content)
 *  - <div class="breadcrumbs">                    (breadcrumb trail inside featured-story section)
 *
 * Non-authorable decorative artifacts found in captured DOM:
 *  - <img src="data:image/svg+xml;base64,...">    (inline SVG icons: nav carets, FAQ +/- icons,
 *                                                  breadcrumb chevron, footer social icons)
 *  - data-astro-cid-* attributes                  (Astro build attributes on <body> and FAQ SVGs)
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Remove data-uri SVG icons before block parsing so parsers do not
    // pick up base64 SVGs as authorable images (found: <img src="data:image/svg+xml;base64,...">).
    element.querySelectorAll('img[src^="data:image"]').forEach((img) => img.remove());
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove non-authorable site chrome (selectors from captured DOM).
    WebImporter.DOMUtils.remove(element, [
      'a.skip-link',
      '.navbar',
      'footer.footer',
      '.breadcrumbs',
    ]);

    // Strip Astro build attributes (data-astro-cid-*) from any remaining elements.
    element.querySelectorAll('*').forEach((el) => {
      [...el.attributes]
        .filter((attr) => attr.name.startsWith('data-astro-cid-'))
        .forEach((attr) => el.removeAttribute(attr.name));
    });
  }
}
