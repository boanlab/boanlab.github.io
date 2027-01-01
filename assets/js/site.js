const root = document.documentElement;
document.getElementById('theme').addEventListener('click', () => {
  const now = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = now === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});

const menu = document.getElementById('menu');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', open);
  document.getElementById('nav').classList.toggle('open', open);
});

const filter = document.getElementById('filter');
if (filter) {
  const pubs = [...document.querySelectorAll('.pub')].map(el => ({ el, text: el.textContent.toLowerCase() }));
  const apply = () => {
    const words = filter.q.value.toLowerCase().split(/\s+/).filter(Boolean);
    const scope = filter.scope.value;
    let shown = 0;
    for (const { el, text } of pubs) {
      const ok = (!scope || el.dataset.scope === scope) && words.every(w => text.includes(w));
      el.hidden = !ok;
      shown += ok;
    }
    for (const box of document.querySelectorAll('.year, .set')) box.hidden = !box.querySelector('.pub:not([hidden])');
    document.getElementById('count').textContent = shown ? `${shown} publications` : 'No publications match.';
  };
  filter.hidden = false;
  filter.addEventListener('input', apply);
  filter.addEventListener('submit', e => e.preventDefault());
  apply();
}
