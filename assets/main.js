(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Toast ---------- */
  const toastEl = $('#toast');
  let toastTimer;
  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  };

  $('#year').textContent = new Date().getFullYear();

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menuToggle');
  const nav = $('#nav');
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.innerHTML = open ? menuBtn.dataset.close : menuBtn.dataset.open;
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('a', nav).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Theme (remembers choice, otherwise follows the device) ---------- */
  const root = document.documentElement;
  const themeBtn = $('#themeToggle');
  const sun = themeBtn.dataset.sun, moon = themeBtn.dataset.moon;
  const paint = () => {
    const dark = root.dataset.theme === 'dark';
    themeBtn.innerHTML = dark ? sun : moon;
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  };
  paint();
  themeBtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('vb-theme', next); } catch (e) { /* storage unavailable */ }
    paint();
    toast(next === 'dark' ? 'Dark theme on' : 'Light theme on');
  });

  /* ---------- Share ---------- */
  $('#shareBtn').addEventListener('click', async () => {
    const data = { title: document.title, text: 'Venkateswararao Banday — Operations & Business Transformation Leader', url: location.href.split('#')[0] };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(data.url); toast('Portfolio link copied'); }
    } catch (e) {
      if (e.name !== 'AbortError') toast('Copy the page address from your browser bar to share');
    }
  });

  const links = $$('#nav a[href^="#"]:not(.btn)');

  /* ---------- Scroll progress, back-to-top ---------- */
  const bar = $('#progress');
  const toTop = $('#toTop');
  const onScroll = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    toTop.classList.toggle('show', h.scrollTop > 700);
    if (h.scrollTop < 250) links.forEach((a) => a.classList.remove('current'));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Active nav link ---------- */
  const sections = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((a) => a.classList.toggle('current', a.getAttribute('href') === '#' + en.target.id));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Reveal on scroll ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el, i) => { el.style.transitionDelay = ((i % 3) * 80) + 'ms'; io.observe(el); });
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Count-up metrics ---------- */
  const counters = $$('[data-count]');
  const fmt = (el, v) => { el.textContent = (el.dataset.prefix || '') + Math.round(v) + (el.dataset.suffix || ''); };
  if ('IntersectionObserver' in window && !reduceMotion) {
    counters.forEach((el) => fmt(el, 0));
    const co = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target, end = +el.dataset.count, dur = 1400, t0 = performance.now();
        const tick = (t) => {
          const p = Math.min(1, (t - t0) / dur);
          fmt(el, end * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        co.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => co.observe(el));
  }

  /* ---------- Filter helper ---------- */
  function makeFilter({ group, items, search, empty }) {
    let active = 'All';
    const apply = () => {
      const term = search ? search.value.trim().toLowerCase() : '';
      let shown = 0;
      items.forEach((card) => {
        const okCat = active === 'All' || card.dataset.category === active;
        const okTxt = !term || card.textContent.toLowerCase().includes(term);
        card.hidden = !(okCat && okTxt);
        if (!card.hidden) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    };
    $$('.filter', group).forEach((btn) => btn.addEventListener('click', () => {
      $$('.filter', group).forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      active = btn.dataset.filter;
      apply();
    }));
    if (search) search.addEventListener('input', apply);
  }
  makeFilter({ group: $('#bizFilters'), items: $$('#bizGrid .biz-card'), empty: $('#bizEmpty') });
  makeFilter({ group: $('#appFilters'), items: $$('#appGrid .app-card'), search: $('#appSearch'), empty: $('#appEmpty') });

  /* ---------- Contact helpers ---------- */
  const contactText = 'Venkateswararao Banday | WhatsApp UK: +44 7391 522993 | WhatsApp India: +91 9962507575 | Email: venkatesh.banday@gmail.com | LinkedIn: linkedin.com/in/venkateswararao-banday';
  $('#copyContact').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(contactText); toast('Contact details copied'); }
    catch (e) { toast('Copy is not available in this browser'); }
  });

  $$('[data-vcard]').forEach((btn) => btn.addEventListener('click', () => {
    const vcf = [
      'BEGIN:VCARD', 'VERSION:3.0',
      'N:Banday;Venkateswararao;;;', 'FN:Venkateswararao Banday',
      'TITLE:Multi-Sector Operations & Business Transformation Leader',
      'TEL;TYPE=CELL,VOICE:+447391522993', 'TEL;TYPE=CELL,VOICE:+919962507575',
      'EMAIL;TYPE=INTERNET:venkatesh.banday@gmail.com',
      'ADR;TYPE=HOME:;;;London;;;United Kingdom',
      'URL:https://venkatbanday.github.io/venkateswararao-banday-portfolio/',
      'URL:https://www.linkedin.com/in/venkateswararao-banday',
      'END:VCARD'
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob([vcf], { type: 'text/vcard' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'Venkateswararao_Banday.vcf' });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Contact card downloaded');
  }));
})();
