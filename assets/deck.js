{
  const deck = document.getElementById('deck');
  if (deck) {
    const stage = deck.querySelector('.stage');
    const slides = [...deck.querySelectorAll('.sl')];
    const count = document.querySelector('.d-count');
    let si = 0, step = 0, timer = null;
    const steps = s => [...s.querySelectorAll('.st')].map((e, i) => [e, e.dataset.o != null ? +e.dataset.o : i]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
    const fit = () => {
      const W = deck.clientWidth, H = deck.clientHeight;
      const k = Math.min(W / 1280, H / 720);
      stage.style.transform = `translate(${(W - 1280 * k) / 2}px,${(H - 720 * k) / 2}px) scale(${k})`;
    };
    const showSrc = s => { const src = s.querySelector('.d-src'); if (src) src.classList.add('in'); };
    const render = () => {
      clearTimeout(timer);
      slides.forEach((s, i) => s.classList.toggle('on', i === si));
      const s = slides[si], st = steps(s);
      st.forEach((e, i) => e.classList.toggle('in', i < step));
      const src = s.querySelector('.d-src');
      if (src) { src.classList.remove('in'); if (step >= st.length) timer = setTimeout(() => showSrc(s), st.length ? 500 : 300); }
      count.textContent = `Slide ${si + 1} af ${slides.length}`;
      location.replace('#' + (si + 1));
      markJump();
      writeInline();
    };
    const next = () => { const n = steps(slides[si]).length; if (step < n) step++; else if (si < slides.length - 1) { si++; step = 0; } render(); };
    const prev = () => { if (step > 0) step--; else if (si > 0) { si--; step = steps(slides[si]).length; } render(); };
    const go = i => { si = Math.max(0, Math.min(slides.length - 1, i)); step = 0; render(); };
    const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
    const pres = on => { if (!on && ov) ov.hidden = true; deck.classList.toggle('pres', on); document.body.classList.toggle('d-lock', on); fit(); };
    const full = () => {
      if (fsEl()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
      if (deck.classList.contains('pres')) { pres(false); return; }
      const req = deck.requestFullscreen || deck.webkitRequestFullscreen;
      if (req) { const r = req.call(deck); if (r && r.catch) r.catch(() => pres(true)); } else pres(true);
    };
    const inl = document.querySelector('.d-inotes'), inlBtn = document.querySelector('[data-d=inline]');
    const inline = () => { const on = inl.hidden; inl.hidden = !on; inlBtn.setAttribute('aria-pressed', on); writeInline(); };
    const writeInline = () => { if (!inl || inl.hidden) return; const s = slides[si];
      inl.innerHTML = `<p class="h">Noter til slide ${si + 1} · trin ${step} af ${steps(s).length}</p>` + s.querySelector('.notes').textContent.split('\n').map(t => `<p>${t.replace(/</g, '&lt;')}</p>`).join(''); };
    const ov = deck.querySelector('.d-ov');
    const ovShow = on => { ov.hidden = !on; if (on) requestAnimationFrame(() => fitMini()); };
    const ovToggle = () => ovShow(ov.hidden);
    const jumps = [...document.querySelectorAll('.d-jump')];
    const ttl = s => ((s.querySelector('h1,h2') || {}).textContent || '').replace(/"/g, '&quot;');
    jumps.forEach(l => {
      l.innerHTML = slides.map((s, i) => `<li><button type="button" data-go="${i}" title="${i + 1}. ${ttl(s)}" aria-label="Slide ${i + 1}: ${ttl(s)}"><span class="mini"><span class="mst"></span></span><b>${i + 1}</b></button></li>`).join('');
      l.querySelectorAll('.mst').forEach((m, i) => {
        const c = slides[i].cloneNode(true); c.classList.add('on'); c.removeAttribute('aria-label'); c.setAttribute('aria-hidden', 'true');
        c.querySelectorAll('.st,.d-src').forEach(e => e.classList.add('in')); c.querySelectorAll('.notes,[id]').forEach(e => e.matches('.notes') ? e.remove() : e.removeAttribute('id'));
        m.appendChild(c);
      });
    });
    const fitMini = () => jumps.forEach(l => l.querySelectorAll('.mini').forEach(m => { const k = m.clientWidth / 1280; m.firstChild.style.transform = `scale(${k})`; }));
    new ResizeObserver(fitMini).observe(document.body); document.addEventListener('fullscreenchange', fitMini);
    document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (!b) return; e.stopPropagation(); ovShow(false); go(+b.dataset.go); if (!deck.classList.contains('pres') && !fsEl()) deck.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, true);
    const markJump = () => jumps.forEach(l => l.querySelectorAll('button').forEach((b, i) => b.toggleAttribute('aria-current', i === si)));
    let num = '';
    const key = e => {
      if (e.target.closest && e.target.closest('input,textarea,select')) return;
      const k = e.key;
      if (/^[0-9]$/.test(k)) { num = (num + k).slice(-2); return; }
      if (k === 'Enter' && num) { e.preventDefault(); const n = +num; num = ''; if (n >= 1) go(n - 1); return; }
      num = '';
      if (k === 'Escape' && !ov.hidden) { ovShow(false); return; }
      if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); next(); }
      else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); prev(); }
      else if (k === 'Home') go(0); else if (k === 'End') go(slides.length - 1);
      else if (k === 'f' || k === 'F') full();
    };
    document.addEventListener('keydown', e => { if (document.activeElement === deck || fsEl() === deck || deck.classList.contains('pres') || e.target === document.body) key(e); });
    let tx = null, ty = 0, swiped = false;
    deck.addEventListener('touchstart', e => { const t = e.touches[0]; tx = t.clientX; ty = t.clientY; swiped = false; }, { passive: true });
    deck.addEventListener('touchend', e => { if (tx === null) return; const t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty; tx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { swiped = true; dx < 0 ? next() : prev(); } });
    deck.addEventListener('click', e => {
      if (e.target.closest('a,.d-fsbar,.d-ov')) return;
      if (swiped) { swiped = false; return; }
      deck.focus({ preventScroll: true });
      const r = deck.getBoundingClientRect();
      (e.clientX - r.left < r.width * 0.2) ? prev() : next();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && deck.classList.contains('pres')) pres(false); });
    document.querySelectorAll('[data-d]').forEach(b => b.addEventListener('click', () => ({ next, prev, full, inline, ov: ovToggle })[b.dataset.d]()));
    new ResizeObserver(fit).observe(deck);
    document.addEventListener('fullscreenchange', fit); document.addEventListener('webkitfullscreenchange', fit);
    const h = parseInt(location.hash.slice(1)); if (h) si = Math.min(slides.length, h) - 1;
    fit(); render();
  }
}
