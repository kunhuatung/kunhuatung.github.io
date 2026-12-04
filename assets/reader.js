const drawing = document.getElementById('drawing');
const selector = document.getElementById('page');
const previous = document.getElementById('previous');
const next = document.getElementById('next');
const pageCount = Number(drawing.dataset.pages);
const bookTitle = document.querySelector('h1').textContent;

function displayPage() {
  const match = /^#page-(\d+)$/.exec(location.hash);
  const page = Math.min(pageCount, Math.max(1, match ? Number(match[1]) : 1));
  const padded = String(page).padStart(String(pageCount).length, '0');
  const url = 'assets/pages/' + drawing.dataset.slug + '-' + padded + '.jpg';
  if (drawing.getAttribute('src') !== url) drawing.src = url;
  drawing.alt = bookTitle + ' · ' + drawing.dataset.label + ' ' + page;
  selector.value = String(page);
  previous.disabled = page === 1;
  next.disabled = page === pageCount;
}
function goToPage(page) {
  if (page >= 1 && page <= pageCount) location.hash = 'page-' + page;
}
selector.addEventListener('change', () => goToPage(Number(selector.value)));
previous.addEventListener('click', () => goToPage(Number(selector.value) - 1));
next.addEventListener('click', () => goToPage(Number(selector.value) + 1));
window.addEventListener('hashchange', displayPage);
displayPage();
document.querySelector('.pager').hidden = false;
