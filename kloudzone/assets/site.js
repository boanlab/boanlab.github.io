/* KloudZone — 공통 스크립트 (언어 전환 · 테마 · 등장 애니메이션 · 구 링크 호환) */
(function(){
  "use strict";

  var me = document.currentScript;
  var ROOT = me ? me.src.replace(/assets\/site\.js(\?.*)?$/, '') : '';

  /* ---- 구 SPA 해시 링크 호환 (#/products/{id} → products/{id}.html) ---- */
  var hash = location.hash || '';
  if (hash.indexOf('#/') === 0) {
    var parts = hash.replace(/^#\/?/, '').split('/'),
        key = parts[0] || '', slug = parts[1], to = null;
    if ((key === 'products' || key === 'services') && slug) to = ROOT + key + '/' + slug + '.html';
    else if (key === 'technology' || key === 'products' || key === 'services' || key === 'about') to = ROOT + key + '.html';
    else if (!key) to = ROOT + 'index.html';
    if (to) { location.replace(to); return; }
  }

  /* ---- 저장소 (차단된 환경에서도 안전하게) ---- */
  function get(k){ try { return localStorage.getItem(k); } catch(e) { return null; } }
  function set(k,v){ try { localStorage.setItem(k,v); } catch(e) {} }

  /* ---- 언어 ---- */
  var LANG = get('lang') || ((navigator.language || 'ko').indexOf('ko') === 0 ? 'ko' : 'en');

  function applyLang(){
    var en = (LANG === 'en');
    document.documentElement.setAttribute('lang', LANG);
    [].forEach.call(document.querySelectorAll('[data-en]'), function(el){
      if (el.getAttribute('data-ko') === null) el.setAttribute('data-ko', el.innerHTML);
      el.innerHTML = en ? el.getAttribute('data-en') : el.getAttribute('data-ko');
    });
    [].forEach.call(document.querySelectorAll('[data-en-href]'), function(el){
      if (el.getAttribute('data-ko-href') === null) el.setAttribute('data-ko-href', el.getAttribute('href') || '');
      el.setAttribute('href', en ? el.getAttribute('data-en-href') : el.getAttribute('data-ko-href'));
    });
    [].forEach.call(document.querySelectorAll('[data-en-title]'), function(el){
      if (el.getAttribute('data-ko-title') === null) el.setAttribute('data-ko-title', el.getAttribute('title') || '');
      el.setAttribute('title', en ? el.getAttribute('data-en-title') : el.getAttribute('data-ko-title'));
    });
    var lb = document.getElementById('langbtn');
    if (lb) lb.textContent = en ? '한국어' : 'EN';
    if (window.phrase) window.phrase();
  }

  applyLang();

  var langbtn = document.getElementById('langbtn');
  if (langbtn) langbtn.addEventListener('click', function(){
    LANG = (LANG === 'en') ? 'ko' : 'en';
    set('lang', LANG);
    applyLang();
    [].forEach.call(document.querySelectorAll('.reveal'), function(e){ e.classList.add('in'); });
  });

  /* ---- 테마 ---- */
  var themebtn = document.getElementById('themebtn');
  if (themebtn) themebtn.addEventListener('click', function(){
    var r = document.documentElement, c = r.getAttribute('data-theme');
    if (!c) c = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    var next = (c === 'dark') ? 'light' : 'dark';
    r.setAttribute('data-theme', next);
    set('theme', next);
  });

  /* ---- 상단 드롭다운 (마우스는 CSS hover, 터치·키보드는 아래 토글) ---- */
  var navitems = [].slice.call(document.querySelectorAll('.nav .navitem'));
  function closeAllDrops(){
    navitems.forEach(function(it){
      it.classList.remove('open');
      var t = it.querySelector('.ddtrigger');
      if (t && t.tagName === 'BUTTON') t.setAttribute('aria-expanded','false');
    });
  }
  navitems.forEach(function(it){
    var trigger = it.querySelector('.ddtrigger');
    if (!trigger) return;
    trigger.addEventListener('click', function(e){
      var isButton = trigger.tagName === 'BUTTON';
      var noHover  = window.matchMedia('(hover:none)').matches;
      if (!isButton && !noHover) return;      // 마우스 환경의 링크는 그대로 이동
      e.preventDefault();
      var open = !it.classList.contains('open');
      closeAllDrops();
      if (open) {
        it.classList.add('open');
        if (isButton) trigger.setAttribute('aria-expanded','true');
      }
    });
  });
  document.addEventListener('click', function(e){
    if (!e.target.closest('.navitem')) closeAllDrops();
  });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape') closeAllDrops();
  });

  /* ---- 모바일 메뉴 ---- */
  var menubtn = document.getElementById('menubtn'),
      mobilemenu = document.getElementById('mobilemenu');
  if (menubtn && mobilemenu) {
    function setMenu(open){
      mobilemenu.classList.toggle('open', open);
      menubtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menubtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    }
    menubtn.addEventListener('click', function(){ setMenu(!mobilemenu.classList.contains('open')); });
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && mobilemenu.classList.contains('open')) { setMenu(false); menubtn.focus(); }
    });
    window.addEventListener('resize', function(){
      if (window.innerWidth > 1040 && mobilemenu.classList.contains('open')) setMenu(false);
    });
  }

  /* ---- 등장 애니메이션 ---- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = [].slice.call(document.querySelectorAll('.reveal'));
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function(e){ e.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(x){
        if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
      });
    }, { threshold: .1 });
    els.forEach(function(e){ io.observe(e); });
  }
})();
