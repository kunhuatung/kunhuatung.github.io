(() => {
  const filters = document.querySelector('.lab-filter');
  const lessons = Array.from(document.querySelectorAll('.lesson'));
  const count = document.querySelector('.lab-heading output');
  const buttons = Array.from(filters.querySelectorAll('button'));
  function select(key) {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.value === key)));
    lessons.forEach(row => { row.hidden = key !== 'all' && row.dataset.group !== key; });
    count.textContent = lessons.filter(row => !row.hidden).length + ' / ' + lessons.length;
  }
  function sync() {
    const id = location.hash.slice(1);
    const key = buttons.find(b => b.id === id)?.value || 'all';
    select(key);
    if (id.startsWith('workshop-')) document.getElementById(id)?.scrollIntoView({behavior:'instant'});
  }
  filters.hidden = false;
  buttons.forEach(b => b.addEventListener('click', () => {
    if (location.hash !== '#' + b.id) {
      history.pushState(null, '', '#' + b.id);
      window.dispatchEvent(new Event('hashchange'));
    } else select(b.value);
  }));
  window.addEventListener('hashchange', sync);
  sync();
})();
