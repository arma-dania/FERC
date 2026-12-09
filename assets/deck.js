{
  const deck = document.getElementById('deck');
  if (deck) {
    const stage = deck.querySelector('.stage');
    const slides = [...deck.querySelectorAll('.sl')];
    const count = document.querySelector('.d-count');
    let si = 0, step = 0, notesWin = null, timer = null;
    const steps = s => [...s.querySelectorAll('.st')];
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
    };
    const next = () => { const n = steps(slides[si]).length; if (step < n) step++; else if (si < slides.length - 1) { si++; step = 0; } render(); };
    const prev = () => { if (step > 0) step--; else if (si > 0) { si--; step = steps(slides[si]).length; } render(); };
    const go = i => { si = Math.max(0, Math.min(slides.length - 1, i)); step = 0; render(); };
    const full = () => { if (document.fullscreenElement) document.exitFullscreen(); else deck.requestFullscreen && deck.requestFullscreen(); };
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
    document.addEventListener('keydown', e => { if (document.activeElement === deck || document.fullscreenElement === deck || e.target === document.body) key(e); });
    deck.addEventListener('click', e => { if (!e.target.closest('a')) { deck.focus(); next(); } });
    document.querySelectorAll('[data-d]').forEach(b => b.addEventListener('click', () => ({ next, prev, full, notes })[b.dataset.d]()));
    new ResizeObserver(fit).observe(deck);
    document.addEventListener('fullscreenchange', fit);
    const h = parseInt(location.hash.slice(1)); if (h) si = Math.min(slides.length, h) - 1;
    fit(); render();
  }
}
