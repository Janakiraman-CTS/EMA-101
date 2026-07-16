import { createOptimizedPicture } from '../../scripts/aem.js';

const MONTHS = /\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2}\b/;

/**
 * Splits a meta paragraph like "Casual Cool May 12" into a category pill
 * (everything before the date) and a date span.
 * @param {Element} p the meta paragraph
 */
function decorateMeta(p) {
  const text = p.textContent.trim();
  const match = text.match(MONTHS);
  const meta = document.createElement('div');
  meta.className = 'cards-articles-meta';
  if (match) {
    const category = text.slice(0, match.index).trim();
    const date = match[0].trim();
    if (category) {
      const cat = document.createElement('span');
      cat.className = 'cards-articles-tag';
      cat.textContent = category;
      meta.append(cat);
    }
    const dateEl = document.createElement('span');
    dateEl.className = 'cards-articles-date';
    dateEl.textContent = date;
    meta.append(dateEl);
  } else {
    const cat = document.createElement('span');
    cat.className = 'cards-articles-tag';
    cat.textContent = text;
    meta.append(cat);
  }
  p.replaceWith(meta);
}

export default function decorate(block) {
  /* change to ul, li */
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) div.className = 'cards-articles-card-image';
      else div.className = 'cards-articles-card-body';
    });
    ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => {
    const optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    img.closest('picture').replaceWith(optimizedPic);
  });

  // Make each card a link and split the meta line into a category pill + date.
  ul.querySelectorAll('li').forEach((li) => {
    const body = li.querySelector('.cards-articles-card-body');
    if (!body) return;
    const paras = [...body.querySelectorAll('p')];
    const metaPara = paras.find((p) => !p.querySelector('a'));
    if (metaPara) decorateMeta(metaPara);

    // Promote the title link so the entire card is clickable.
    const titleLink = body.querySelector('a');
    if (titleLink) {
      const link = document.createElement('a');
      link.href = titleLink.href;
      link.className = 'cards-articles-card-link';
      // wrap all current li children inside the link
      while (li.firstElementChild) link.append(li.firstElementChild);
      // replace the plain title link with a heading holding just the text
      const heading = document.createElement('h3');
      heading.textContent = titleLink.textContent;
      const titleWrapper = link.querySelector('.cards-articles-card-body');
      const titlePara = [...titleWrapper.querySelectorAll('p')].find((p) => p.querySelector('a'));
      if (titlePara) titlePara.replaceWith(heading);
      li.append(link);
    }
  });

  block.textContent = '';
  block.append(ul);
}
