/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND Trendsetters section boundaries and section metadata.
 *
 * Reads the current template's sections from payload.template.sections and:
 *  - inserts a <hr> before each section (except the first) to create a section break
 *  - appends a "Section Metadata" block to each section that defines a `style`
 *
 * Section selectors come from tools/importer/page-templates.json, which were
 * verified against migration-work/cleaned.html. Each selector begins with
 * "#main-content > ...". The importer runs against the #main-content <main>
 * element, so we normalize the selectors to be relative to `element`.
 *
 * Runs in afterTransform only.
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

/**
 * Resolve a template section selector against the transform element.
 * Template selectors are absolute from "#main-content"; the transform
 * element IS #main-content, so strip that prefix and match a direct child.
 */
function resolveSectionElement(element, selector) {
  if (!selector) return null;

  // Try the selector as-is first (works if element is the document root).
  let found = null;
  try {
    found = element.querySelector(selector);
  } catch (e) {
    found = null;
  }
  if (found) return found;

  // Strip a leading "#main-content >" (or "#main-content") and match relatively.
  const relative = selector
    .replace(/^\s*#main-content\s*>\s*/, '')
    .replace(/^\s*#main-content\s*/, '')
    .trim();
  if (relative) {
    try {
      found = element.querySelector(relative);
    } catch (e) {
      found = null;
    }
    if (found) return found;

    // Fall back to scoped direct-child match.
    try {
      found = element.querySelector(`:scope > ${relative}`);
    } catch (e) {
      found = null;
    }
  }
  return found;
}

export default function transform(hookName, element, payload) {
  if (hookName !== TransformHook.afterTransform) return;

  const sections = payload
    && payload.template
    && Array.isArray(payload.template.sections)
    ? payload.template.sections
    : [];

  if (sections.length < 2) return;

  const doc = element.ownerDocument || document;

  // Process in reverse order so inserted nodes do not disturb later lookups.
  for (let i = sections.length - 1; i >= 0; i -= 1) {
    const section = sections[i];
    const sectionEl = resolveSectionElement(element, section.selector);
    if (!sectionEl) continue;

    // Append a Section Metadata block for sections that declare a style.
    if (section.style) {
      const metadataBlock = WebImporter.Blocks.createBlock(doc, {
        name: 'Section Metadata',
        cells: { style: section.style },
      });
      sectionEl.append(metadataBlock);
    }

    // Insert a section break before every section except the first.
    if (i > 0) {
      const hr = doc.createElement('hr');
      sectionEl.parentNode.insertBefore(hr, sectionEl);
    }
  }
}
