const root = document.documentElement;
document.getElementById('theme').addEventListener('click', () => {
  const now = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = now === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});

const lang = document.getElementById('lang');
const sync = () => lang.setAttribute('aria-label', root.lang === 'en' ? '한국어로 보기' : 'View in English');
lang.addEventListener('click', () => {
  root.lang = root.dataset.lang = root.lang === 'en' ? 'ko' : 'en';
  try { localStorage.setItem('lang', root.lang); } catch (e) {}
  sync();
  dispatchEvent(new Event('langchange'));
});
sync();

const menu = document.getElementById('menu');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', open);
  document.getElementById('nav').classList.toggle('open', open);
});

const filter = document.getElementById('filter');
if (filter) {
  const pubs = [...document.querySelectorAll('.pub')].map(el => ({ el, text: el.textContent.toLowerCase() }));
  const years = [...document.querySelectorAll('.year')];
  for (const year of years) {
    year.dataset.open = year.open;
    year.querySelector('summary').addEventListener('click', () => { if (!filter.q.value.trim()) year.dataset.open = !year.open; });
  }
  const pick = { '#international': 'intl', '#domestic': 'dom' }[location.hash];
  if (pick) filter.querySelector(`[value=${pick}]`).checked = true;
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
    for (const year of years) year.open = words.length ? true : year.dataset.open === 'true';
    document.getElementById('count').textContent = root.lang === 'en'
      ? (shown ? `${shown} publications` : 'No publications match.')
      : (shown ? `논문 ${shown}편` : '일치하는 논문이 없습니다.');
  };
  addEventListener('langchange', apply);
  filter.hidden = false;
  filter.addEventListener('input', apply);
  filter.addEventListener('submit', e => e.preventDefault());
  apply();
}

const tabs = document.getElementById('tabs');
if (tabs) {
  const links = [...tabs.querySelectorAll('a')];
  const show = () => {
    const on = links.find(a => a.hash === location.hash) || links[0];
    for (const a of links) {
      if (a === on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      document.querySelector(a.hash).hidden = a !== on;
    }
  };
  tabs.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    e.preventDefault();
    history.replaceState(null, '', a.hash);
    show();
  });
  addEventListener('hashchange', show);
  show();
}
