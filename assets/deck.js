{
  const deck = document.getElementById('deck');
  if (deck) {
    const stage = deck.querySelector('.stage');
    const slides = [...deck.querySelectorAll('.sl')];
    const count = document.querySelector('.d-count');
    let si = 0, step = 0, notesWin = null, timer = null;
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
      if (notesWin && !notesWin.closed) writeNotes();
      writeInline();
    };
    const next = () => { const n = steps(slides[si]).length; if (step < n) step++; else if (si < slides.length - 1) { si++; step = 0; } render(); };
    const prev = () => { if (step > 0) step--; else if (si > 0) { si--; step = steps(slides[si]).length; } render(); };
    const go = i => { si = Math.max(0, Math.min(slides.length - 1, i)); step = 0; render(); };
    const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
    const pres = on => { deck.classList.toggle('pres', on); document.body.classList.toggle('d-lock', on); fit(); };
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
    const writeNotes = () => {
      const d = notesWin.document, s = slides[si], n = s.querySelector('.notes');
      const nxt = slides[si + 1] ? (slides[si + 1].querySelector('h1,h2') || {}).textContent : 'Sidste slide';
      d.title = `Noter, slide ${si + 1}`;
      d.body.innerHTML = `<p style="font:600 15px system-ui;color:#666">Slide ${si + 1} af ${slides.length} · trin ${step} af ${steps(s).length} · næste: ${nxt}</p><h1 style="font:600 26px Georgia,serif;margin:0 0 14px">${(s.querySelector('h1,h2') || {}).textContent}</h1>` +
        n.textContent.split('\n').map(p => `<p style="font:20px/1.5 system-ui;margin:0 0 12px">${p.replace(/</g, '&lt;')}</p>`).join('') +
        `<p style="font:14px system-ui;color:#666;margin-top:24px">Styr oplægget fra hovedvinduet. Piletasterne virker også her.</p>`;
    };
    const notes = () => {
      notesWin = window.open('', 'ferc-noter', 'width=720,height=640');
      if (!notesWin) return;
      notesWin.document.body.style.cssText = 'margin:24px;background:#fff;color:#1F2325';
      notesWin.onkeydown = e => key(e);
      writeNotes();
    };
    const key = e => {
      if (e.target.closest && e.target.closest('input,textarea,select')) return;
      const k = e.key;
      if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); next(); }
      else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); prev(); }
      else if (k === 'Home') go(0); else if (k === 'End') go(slides.length - 1);
      else if (k === 'f' || k === 'F') full(); else if (k === 'n' || k === 'N') notes();
    };
    document.addEventListener('keydown', e => { if (document.activeElement === deck || fsEl() === deck || deck.classList.contains('pres') || e.target === document.body) key(e); });
    let tx = null, ty = 0, swiped = false;
    deck.addEventListener('touchstart', e => { const t = e.touches[0]; tx = t.clientX; ty = t.clientY; swiped = false; }, { passive: true });
    deck.addEventListener('touchend', e => { if (tx === null) return; const t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty; tx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { swiped = true; dx < 0 ? next() : prev(); } });
    deck.addEventListener('click', e => {
      if (e.target.closest('a,.d-fsbar')) return;
      if (swiped) { swiped = false; return; }
      deck.focus({ preventScroll: true });
      const r = deck.getBoundingClientRect();
      (e.clientX - r.left < r.width * 0.2) ? prev() : next();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && deck.classList.contains('pres')) pres(false); });
    document.querySelectorAll('[data-d]').forEach(b => b.addEventListener('click', () => ({ next, prev, full, notes, inline })[b.dataset.d]()));
    new ResizeObserver(fit).observe(deck);
    document.addEventListener('fullscreenchange', fit); document.addEventListener('webkitfullscreenchange', fit);
    const h = parseInt(location.hash.slice(1)); if (h) si = Math.min(slides.length, h) - 1;
    fit(); render();
  }
}
