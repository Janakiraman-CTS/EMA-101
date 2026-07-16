export default function decorate(block) {
  const rows = [...block.children];

  // Identify the image cell (a cell whose content is primarily pictures)
  // and the text cell (a cell containing a heading).
  let imageCell = null;
  let textCell = null;

  rows.forEach((row) => {
    const cell = row.firstElementChild;
    if (!cell) return;
    if (cell.querySelector('h1, h2, h3, h4, h5, h6')) {
      textCell = cell;
    } else if (cell.querySelector('picture, img')) {
      imageCell = cell;
    }
  });

  if (imageCell) {
    imageCell.classList.add('hero-side-images-media');
    // Pictures may be wrapped in a <p> by EDS decoration. Unwrap so the
    // grid can be applied directly to the pictures.
    imageCell.querySelectorAll('p').forEach((p) => {
      if (p.querySelector('picture, img') && !p.textContent.trim()) {
        p.replaceWith(...p.childNodes);
      }
    });
  }

  if (textCell) {
    textCell.classList.add('hero-side-images-content');

    // Group standalone link paragraphs into a single actions container so
    // the CTAs sit side-by-side. Handles cases where buttons are or are not
    // auto-decorated by the framework.
    const actionParagraphs = [...textCell.children].filter(
      (el) => el.tagName === 'P'
        && el.children.length === 1
        && el.firstElementChild.tagName === 'A'
        && el.firstElementChild.textContent.trim() === el.textContent.trim(),
    );

    if (actionParagraphs.length) {
      const actions = document.createElement('div');
      actions.className = 'hero-side-images-actions';
      actionParagraphs[0].before(actions);
      actionParagraphs.forEach((p, i) => {
        const a = p.firstElementChild;
        a.classList.add('button');
        a.classList.add(i === 0 ? 'primary' : 'secondary');
        actions.append(a);
        p.remove();
      });
    }
  }
}
