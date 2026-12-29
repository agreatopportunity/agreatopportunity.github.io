(() => {
  const $$ = (q, r = document) => [...r.querySelectorAll(q)], bar = document.querySelector('.bar'), menu = document.querySelector('.menu');
  if (menu) menu.addEventListener('click', () => menu.setAttribute('aria-expanded', bar.classList.toggle('open')));
  // Copy buttons
  document.addEventListener('click', async e => {
    const b = e.target.closest('.copy'); if (!b) return;
    const text = b.closest('.code').querySelector('pre').textContent; let ok = true;
    try { await navigator.clipboard.writeText(text); } catch { const t = document.createElement('textarea'); t.value = text; document.body.append(t); t.select(); ok = document.execCommand('copy'); t.remove(); }
    b.textContent = ok ? 'Copied' : 'Press Ctrl+C'; setTimeout(() => b.textContent = 'Copy', 1800);
  });
  // Tabs
  $$('[role=tablist]').forEach(l => { const t = $$('[role=tab]', l);
    const go = i => t.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; document.getElementById(b.getAttribute('aria-controls')).hidden = k !== i; });
    t.forEach((b, i) => { b.onclick = () => go(i); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); const n = (i + d + t.length) % t.length; go(n); t[n].focus(); } }; }); go(0); });
  // Table of contents
  const links = $$('.toc a'); if (links.length && 'IntersectionObserver' in window) { const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '-20% 0px -70% 0px' }); links.forEach(a => { const s = document.getElementById(a.hash.slice(1)); if (s) o.observe(s); }); }
})();
