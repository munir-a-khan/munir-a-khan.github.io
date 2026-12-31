// The links remain usable as full-resolution screenshots without scripting.
const gallery = document.querySelector('.tour');
const views = [...gallery.querySelectorAll('.screens a')];
const openImage = gallery.querySelector('.screen');
const preview = openImage.querySelector('img');
const caption = gallery.querySelector('figcaption span');
let requested = 0;

async function selectView(link) {
  const id = ++requested;
  const next = new Image();
  next.src = link.href;
  try {
    await next.decode();
    if (id !== requested) return;
    for (const option of views) option.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'true');
    openImage.href = next.src;
    preview.src = next.src;
    preview.alt = 'Open the full SkyFlip ' + link.textContent + ' screenshot with synthetic data';
    caption.textContent = link.dataset.description;
  } catch {
    if (id === requested) caption.textContent = 'Preview unavailable. Open the screenshot in a new tab to try again.';
  }
}
views[0].setAttribute('aria-current', 'true');
views.forEach((link, i) => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    selectView(link);
  });
  link.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const index = {ArrowLeft: (i + views.length - 1) % views.length, ArrowRight: (i + 1) % views.length, Home: 0, End: views.length - 1}[event.key];
    if (index === undefined) return;
    event.preventDefault();
    views[index].focus();
    selectView(views[index]);
  });
});
