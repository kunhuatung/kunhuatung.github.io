const button = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
function closeMenu() {
  nav.classList.remove('is-open');
  button?.setAttribute('aria-expanded', 'false');
}
button?.addEventListener('click', () => {
  const open = button.getAttribute('aria-expanded') !== 'true';
  nav.classList.toggle('is-open', open);
  button.setAttribute('aria-expanded', String(open));
});
nav?.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav?.classList.contains('is-open')) {
    closeMenu();
    button.focus();
  }
});
const notebookArchive = document.getElementById('city-notes-archive');
if (notebookArchive && location.hash === '#city-notes-archive') {
  notebookArchive.open = true;
}

// Corresponding pages share section anchors and reader page numbers.
document.querySelectorAll('.languages a').forEach(link => {
  const page = link.getAttribute('href');
  function syncSection() { link.setAttribute('href', page + location.hash); }
  syncSection();
  window.addEventListener('hashchange', syncSection);
  notebookArchive?.addEventListener('toggle', () => {
    const section = notebookArchive.open ? '#city-notes-archive' : '#city-notes';
    link.setAttribute('href', page + section);
  });
});

// Media is requested only after a visitor chooses to load it.
document.querySelectorAll('.film-load').forEach(load => {
  load.addEventListener('click', () => {
    const holder = load.closest('.film-player');
    const frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + holder.dataset.video + '?rel=0';
    frame.title = holder.dataset.title;
    frame.allow = 'encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    holder.replaceChildren(frame);
    frame.focus();
  });
});
