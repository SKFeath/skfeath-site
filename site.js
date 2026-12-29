(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // count up numbers once visible
  const count = el => {
    const to = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), pre = el.dataset.pre || '', suf = el.dataset.suf || '';
    const fmt = v => pre + v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec}) + suf;
    if (calm) { el.textContent = fmt(to); return; }
    const t0 = performance.now(), dur = 1300;
    const f = now => {
      const p = Math.min((now - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(to * e);
      if (p < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  };

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const t = e.target;
    t.classList.add('in');
    t.querySelectorAll('[data-count]').forEach(count);
    if (t.dataset.count) count(t);
    t.querySelectorAll('[data-w]').forEach(b => b.style.width = b.dataset.w);
    t.dispatchEvent(new CustomEvent('seen'));
    io.unobserve(t);
  }), {threshold: .18, rootMargin: '0px 0px -40px 0px'});
  document.querySelectorAll('.rv,.watch').forEach(el => io.observe(el));

  // sticky top bar border on scroll
  const top = document.querySelector('.top');
  if (top) {
    const s = () => top.classList.toggle('sc', scrollY > 8);
    addEventListener('scroll', s, {passive: true}); s();
  }

  // sidebar: highlight the section in view
  const links = [...document.querySelectorAll('.sidenav a[href^="#"]')];
  if (links.length) {
    const map = new Map(links.map(a => [document.querySelector(a.getAttribute('href')), a]));
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { links.forEach(l => l.classList.remove('on')); map.get(e.target)?.classList.add('on'); }
    }), {rootMargin: '-35% 0px -60% 0px'});
    map.forEach((_, sec) => sec && spy.observe(sec));
  }
})();
