/* FERC-animation: vandret forløb Frame → Explore ⇄ Refine → Commit.
   Blå = det, der bevæger sig / AI'ens bidrag. Koral = underviserens pen. Grøn = fasernes løkke. */
{
  const root = document.getElementById('ferc-anim');
  if (root) {
    const NS = 'http://www.w3.org/2000/svg';
    const C = { viz: '#4A6FA5', vizL: '#c9d6ea', coral: '#ff8796', coralInk: '#C9354D', sage: '#4A7350', ink: '#1F2325', muted: '#8a8f93', paper: '#fff', rule: '#d9d8d4' };
    const svg = root.querySelector('svg');
    const el = (tag, attrs, parent = svg) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); parent.appendChild(n); return n; };
    const txt = (s, attrs, parent) => { const n = el('text', attrs, parent); n.textContent = s; return n; };
    const clamp = x => Math.max(0, Math.min(1, x));
    const ease = x => x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
    const k = (t, a, b) => ease(clamp((t - a) / (b - a)));
    const lerp = (a, b, p) => a + (b - a) * p;
    const HAND = 'Caveat, cursive', SERIF = 'Literata, Georgia, serif', SANS = '"Hanken Grotesk", system-ui, sans-serif';

    // scener: start, slut, fase, billedtekst
    const SC = [
      [0, 9, 0, 'Frame. Underviseren skriver mål, kriterier og hvad opgaven ikke handler om, før AI genererer noget. Briefen sætter en ramme om søgefeltet.'],
      [9, 18, 1, 'Explore. AI fylder rammen med mulige forslag. Underviseren beder om mindst to reelt forskellige, så de kan sammenlignes.'],
      [18, 31, 2, 'Refine. Forslagene vurderes mod kriterierne. Et nyt kriterium skærper rammen, og en ny Explore-runde giver en kombineret version.'],
      [31, 40, 3, 'Commit. Underviseren vælger, skriver begrundelsen og tager ansvaret. Valget er menneskets, ikke AI\'ens.']
    ];
    const T = 40;
    const EX = {
      bnp: { lines: ['Mål: vurdere to', 'forklaringer på BNP', 'Kriterie: begrundet', 'konklusion', 'Ikke: tal udenad'],
        c1: ['Forslag 1', 'debat mellem forklaringer'], c2: ['Forslag 2', 'detektiver med spor'], cm: ['Kombineret', 'data-spor og konfrontation'],
        crit: [['Tager stilling', '✓', '–'], ['Bygger på evidens', '–', '✓'], ['AI skriver ikke', '✓', '✓']], nc: '+ rigtige tal fra DST',
        commit: ['Valgt, fordi den', 'kræver data og', 'stillingtagen.'], what: 'en aktivitet om BNP-faldet i 2020' },
      mkt: { lines: ['Mål: flere faste', 'kunder til Brewhouse', 'Kriterie: målbar', 'effekt (ROMI)', 'Ikke: kun likes'],
        c1: ['Fordeling 1', 'sociale medier og influencere'], c2: ['Fordeling 2', 'events og smagsprøver'], cm: ['Fordeling 3', 'events + målrettede annoncer'],
        crit: [['Rammer målgruppen', '✓', '✓'], ['Målbar ROMI', '✓', '–'], ['Inden for budget', '–', '✓']], nc: '+ CLV, ikke kun salg',
        commit: ['Valgt, fordi den', 'kan måles og giver', 'loyale kunder.'], what: 'et marketingbudget for Brewhouse' }
    };

    // fasebjælke
    const phases = ['Frame', 'Explore', 'Refine', 'Commit'];
    const px = [150, 450, 750, 1050];
    const chips = phases.map((p, i) => {
      const g = el('g', {});
      const human = i === 0 || i === 3;
      const r = el('rect', { x: px[i] - 80, y: 18, width: 160, height: 46, rx: 4, fill: human ? C.coral : C.paper, stroke: human ? C.coral : C.sage, 'stroke-width': 2.5 }, g);
      txt(p, { x: px[i], y: 49, 'text-anchor': 'middle', 'font-family': SANS, 'font-weight': 600, 'font-size': 22, fill: human ? C.ink : C.sage }, g);
      const bar = el('rect', { x: px[i] - 80, y: 70, width: 0, height: 5, fill: C.viz }, g);
      return { g, bar };
    });
    [[300, '→'], [900, '→']].forEach(([x, s]) => txt(s, { x, y: 50, 'text-anchor': 'middle', 'font-size': 26, fill: C.muted }));
    const loop = el('g', {});
    el('path', { d: 'M560 34 C 590 14, 610 14, 640 34', fill: 'none', stroke: C.sage, 'stroke-width': 2.5, 'marker-end': 'url(#ah)' }, loop);
    el('path', { d: 'M640 50 C 610 70, 590 70, 560 50', fill: 'none', stroke: C.sage, 'stroke-width': 2.5, 'marker-end': 'url(#ah)' }, loop);
    const defs = el('defs', {});
    const m = el('marker', { id: 'ah', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, defs);
    el('path', { d: 'M0 0 L10 5 L0 10 z', fill: C.sage }, m);
    const round = txt('', { x: 600, y: 96, 'text-anchor': 'middle', 'font-family': HAND, 'font-size': 26, fill: C.sage });

    // brief (venstre)
    const brief = el('g', {});
    el('rect', { x: 30, y: 130, width: 250, height: 300, fill: C.paper, stroke: C.rule }, brief);
    txt('Brief', { x: 50, y: 165, 'font-family': SERIF, 'font-weight': 600, 'font-size': 24, fill: C.ink }, brief);
    const lines = ['Mål: vurdere to', 'forklaringer på BNP', 'Kriterie: begrundet', 'konklusion', 'Ikke: tal udenad'];
    const lineEls = [];
    const clips = lines.map((s, i) => {
      const id = 'cl' + i;
      const cp = el('clipPath', { id }, defs);
      const r = el('rect', { x: 45, y: 185 + i * 44, width: 0, height: 40 }, cp);
      lineEls.push(txt(s, { x: 50, y: 214 + i * 44, 'font-family': HAND, 'font-size': 28, fill: C.coralInk, 'clip-path': `url(#${id})` }, brief));
      return r;
    });

    // rammen (søgefeltet)
    const frame = el('rect', { x: 300, y: 130, width: 0, height: 300, fill: 'none', stroke: C.viz, 'stroke-width': 3, 'stroke-dasharray': '10 8', rx: 6 });
    const frameLbl = txt('rammen', { x: 316, y: 122, 'font-family': HAND, 'font-size': 26, fill: C.viz });

    // prikker = mulige forslag
    let s = 11; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    const dots = Array.from({ length: 26 }, (_, i) => ({ x: 330 + rnd() * 540, y: 150 + rnd() * 260, d: rnd() * 2.4, n: el('circle', { r: 0, fill: C.viz }) }));

    // forslagskort
    const card = (label, sub) => {
      const g = el('g', { opacity: 0 });
      el('rect', { x: 0, y: 0, width: 280, height: 78, rx: 6, fill: C.paper, stroke: C.viz, 'stroke-width': 3 }, g);
      g.l = txt(label, { x: 16, y: 32, 'font-family': SERIF, 'font-weight': 600, 'font-size': 22, fill: C.ink }, g);
      g.s = txt(sub, { x: 16, y: 60, 'font-family': SANS, 'font-size': 17, fill: C.muted }, g);
      return g;
    };
    const c1 = card('Forslag 1', 'debat mellem forklaringer');
    const c2 = card('Forslag 2', 'detektiver med spor');
    const cm = card('Kombineret', 'data-spor og konfrontation');

    // kriterietabel
    const tab = el('g', { opacity: 0 });
    txt('Kriterier', { x: 632, y: 192, 'font-family': SERIF, 'font-weight': 600, 'font-size': 22, fill: C.ink }, tab);
    txt('1', { x: 828, y: 192, 'text-anchor': 'middle', 'font-family': SANS, 'font-weight': 600, 'font-size': 20, fill: C.viz }, tab);
    txt('2', { x: 868, y: 192, 'text-anchor': 'middle', 'font-family': SANS, 'font-weight': 600, 'font-size': 20, fill: C.viz }, tab);
    const crit = [['Tager stilling', '✓', '–'], ['Bygger på evidens', '–', '✓'], ['AI skriver ikke', '✓', '✓']];
    const marks = [], critEls = [];
    crit.forEach((r, i) => {
      critEls[i] = txt(r[0], { x: 632, y: 232 + i * 40, 'font-family': SANS, 'font-size': 19, fill: C.ink }, tab);
      [r[1], r[2]].forEach((v, j) => marks.push(txt(v, { x: 828 + j * 40, y: 232 + i * 40, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700, fill: v === '✓' ? C.sage : C.coralInk, opacity: 0 }, tab)));
    });
    const newCritClip = el('rect', { x: 600, y: 322, width: 0, height: 44 }, el('clipPath', { id: 'nc' }, defs));
    const newCrit = txt('+ rigtige tal fra DST', { x: 632, y: 355, 'font-family': HAND, 'font-size': 28, fill: C.coralInk, 'clip-path': 'url(#nc)' });

    // commit
    const commitClip = el('rect', { x: 920, y: 250, width: 0, height: 140 }, el('clipPath', { id: 'cc' }, defs));
    const commitTxt = el('g', { 'clip-path': 'url(#cc)' });
    const commitEls = ['Valgt, fordi den', 'kræver data og', 'stillingtagen.'].map((s2, i) => txt(s2, { x: 930, y: 290 + i * 32, 'font-family': HAND, 'font-size': 28, fill: C.coralInk }, commitTxt));
    const stamp = el('g', { opacity: 0 });
    el('rect', { x: -78, y: -26, width: 156, height: 52, rx: 4, fill: 'none', stroke: C.coralInk, 'stroke-width': 3 }, stamp);
    txt('Mit ansvar', { x: 0, y: 9, 'text-anchor': 'middle', 'font-family': SANS, 'font-weight': 700, 'font-size': 22, fill: C.coralInk }, stamp);
    const human = txt('', { x: 150, y: 470, 'text-anchor': 'middle', 'font-family': HAND, 'font-size': 26, fill: C.coralInk });
    const ai = txt('', { x: 600, y: 470, 'text-anchor': 'middle', 'font-family': HAND, 'font-size': 26, fill: C.viz });

    let ex = EX.bnp;
    const setEx = key => {
      ex = EX[key];
      ex.lines.forEach((v, i) => lineEls[i].textContent = v);
      [[c1, ex.c1], [c2, ex.c2], [cm, ex.cm]].forEach(([g, v]) => { g.l.textContent = v[0]; g.s.textContent = v[1]; });
      ex.crit.forEach((r, i) => { critEls[i].textContent = r[0]; [r[1], r[2]].forEach((v, j) => { const n = marks[i * 2 + j]; n.textContent = v; n.setAttribute('fill', v === '✓' ? C.sage : C.coralInk); }); });
      newCrit.textContent = ex.nc;
      ex.commit.forEach((v, i) => commitEls[i].textContent = v);
    };
    const place = (g, x, y, o, sc = 1) => { g.setAttribute('transform', `translate(${x} ${y}) scale(${sc})`); g.setAttribute('opacity', o); };

    function render(t) {
      // fasebjælke
      SC.forEach(([a, b, i]) => chips[i].bar.setAttribute('width', 160 * clamp((t - a) / (b - a))));
      const inLoop = t > 18 && t < 31;
      loop.setAttribute('opacity', t < 9 ? .25 : 1);
      loop.setAttribute('transform', inLoop ? `rotate(${Math.sin(t * 3) * 4} 600 42)` : '');
      round.textContent = t > 25 && t < 31 ? 'runde 2' : '';

      // Frame
      brief.setAttribute('opacity', k(t, 0, 1));
      clips.forEach((r, i) => r.setAttribute('width', 240 * k(t, 1 + i * .9, 1.9 + i * .9)));
      const shrink = k(t, 23, 25.5);
      const fw = 590 * k(t, 6, 8.5);
      const fy = lerp(130, 148, shrink), fh = lerp(300, 266, shrink);
      frame.setAttribute('width', fw); frame.setAttribute('y', fy); frame.setAttribute('height', fh);
      frame.setAttribute('opacity', 1 - k(t, 32, 34));
      frameLbl.setAttribute('opacity', k(t, 7, 8.5) * (1 - k(t, 32, 34)));
      frameLbl.setAttribute('y', fy - 8);
      human.textContent = t < 9 ? 'underviseren sætter rammen' : t >= 31 ? 'underviseren beslutter' : t >= 23 && t < 26 ? 'underviseren skærper et kriterium' : '';
      ai.textContent = t >= 9.5 && t < 18 ? 'AI udforsker inden for rammen' : t >= 26 && t < 31 ? 'AI laver en ny version' : '';

      // Explore: prikker
      dots.forEach((d, i) => {
        const appear = k(t, 9.2 + d.d, 10 + d.d);
        const fade = k(t, 13.5, 15);
        const out = d.y < fy + 8 || d.y > fy + fh - 8;
        const second = k(t, 26 + d.d * .6, 27 + d.d * .6) * (1 - k(t, 29.5, 31));
        let r = 6 * appear * (1 - fade * .65);
        let o = appear * (1 - fade * .7);
        if (t > 23) { o *= out ? 1 - shrink : 1; }
        if (t > 26) { r = Math.max(r, 5 * second); o = Math.max(o * (1 - k(t, 29.5, 31)), out ? 0 : .6 * second); }
        if (t > 31) o *= 1 - k(t, 31, 32);
        d.n.setAttribute('cx', d.x); d.n.setAttribute('cy', d.y); d.n.setAttribute('r', r); d.n.setAttribute('opacity', o);
      });

      // forslagskort
      const a1 = k(t, 13, 15), merge = k(t, 26.5, 29);
      place(c1, lerp(400, 330, a1) - merge * 0, lerp(250, lerp(172, 210, merge), a1), a1 * (1 - merge), lerp(.6, 1, a1));
      place(c2, lerp(500, 330, a1), lerp(300, lerp(290, 250, merge), a1), a1 * (1 - merge), lerp(.6, 1, a1));
      const go = k(t, 31.5, 34);
      place(cm, lerp(330, 905, go), lerp(230, 160, go), k(t, 27.5, 29.5), 1);

      // Refine: kriterier
      tab.setAttribute('opacity', k(t, 18, 19.5) * (1 - k(t, 30, 31.5)));
      marks.forEach((n, i) => n.setAttribute('opacity', k(t, 19.5 + i * .5, 20 + i * .5)));
      newCritClip.setAttribute('width', 290 * k(t, 23, 25));
      newCrit.setAttribute('opacity', 1 - k(t, 30, 31.5));

      // Commit
      commitClip.setAttribute('width', 260 * k(t, 34, 37));
      const st = k(t, 37, 38.2);
      stamp.setAttribute('opacity', st);
      stamp.setAttribute('transform', `translate(1050 ${lerp(470, 440, st)}) rotate(${lerp(-25, -6, st)}) scale(${lerp(1.6, 1, st)})`);
    }

    // afspiller
    const play = root.querySelector('[data-a=play]'), cap = root.querySelector('.cap'), prog = root.querySelector('input'), scBtns = [...root.querySelectorAll('[data-s]')];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t = 0, last = 0, running = false, curScene = -1;
    const setScene = () => {
      const i = SC.findIndex(([a, b]) => t >= a && t < b); const j = i < 0 ? 3 : i;
      if (j !== curScene) { curScene = j; cap.textContent = SC[j][3]; scBtns.forEach((b, n) => b.setAttribute('aria-pressed', n === j)); }
    };
    const draw = () => { render(t); prog.value = t; setScene(); };
    const tick = now => {
      if (!running) return;
      t += Math.min(.05, (now - last) / 1000); last = now;
      if (t >= T) { t = T; running = false; play.textContent = 'Afspil igen'; }
      draw(); if (running) requestAnimationFrame(tick);
    };
    const start = () => { if (t >= T) t = 0; running = true; last = performance.now(); play.textContent = 'Pause'; requestAnimationFrame(tick); };
    const stop = () => { running = false; play.textContent = 'Afspil'; };
    play.addEventListener('click', () => running ? stop() : start());
    prog.max = T; prog.step = .1;
    prog.addEventListener('input', () => { stop(); t = +prog.value; draw(); });
    scBtns.forEach((b, n) => b.addEventListener('click', () => { t = reduce ? SC[n][1] - .01 : SC[n][0]; draw(); if (!reduce) start(); else stop(); }));
    const exBtns = [...root.querySelectorAll('[data-ex]')];
    exBtns.forEach(b => b.addEventListener('click', () => {
      exBtns.forEach(x => x.setAttribute('aria-pressed', x === b)); setEx(b.dataset.ex);
      root.querySelector('.exwhat').textContent = ex.what; curScene = -1; t = reduce ? T : 0; draw(); if (!reduce) start();
    }));
    setEx((exBtns.find(b => b.getAttribute('aria-pressed') === 'true') || { dataset: { ex: 'bnp' } }).dataset.ex);
    if (root.querySelector('.exwhat')) root.querySelector('.exwhat').textContent = ex.what;
    if (reduce) { t = T; draw(); }
    else {
      draw();
      const io = new IntersectionObserver(es => { if (es[0].isIntersecting && t === 0) { start(); io.disconnect(); } }, { threshold: .4 });
      io.observe(root);
    }
  }
}
