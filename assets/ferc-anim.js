/* FERC-animation: vandret forløb Frame → Explore ⇄ Refine → Commit.
   Blå = det, der bevæger sig / AI'ens bidrag. Koral = underviserens pen. Grøn = løkken mellem Explore og Refine. */
{
  const root = document.getElementById('ferc-anim');
  if (root) {
    const NS = 'http://www.w3.org/2000/svg';
    const C = { viz: '#4A6FA5', coral: '#ff8796', coralInk: '#C9354D', sage: '#4A7350', sageL: '#e4eee5', ink: '#1F2325', muted: '#8a8f93', paper: '#fff', rule: '#d9d8d4' };
    const svg = root.querySelector('svg');
    svg.setAttribute('viewBox', '0 0 1200 640');
    const el = (tag, attrs, parent = svg) => { const n = document.createElementNS(NS, tag); for (const a in attrs) n.setAttribute(a, attrs[a]); parent.appendChild(n); return n; };
    const txt = (s, attrs, parent) => { const n = el('text', attrs, parent); n.textContent = s; return n; };
    const clamp = x => Math.max(0, Math.min(1, x));
    const ease = x => x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
    const k = (t, a, b) => ease(clamp((t - a) / (b - a)));
    const lerp = (a, b, p) => a + (b - a) * p;
    const HAND = 'Caveat, cursive', SERIF = 'Literata, Georgia, serif', SANS = '"Hanken Grotesk", system-ui, sans-serif';

    // scener: start, slut, fase, billedtekst
    const SC = [
      [0, 9, 0, 'Frame. Underviseren skriver mål, kriterier og hvad opgaven ikke handler om, før AI genererer noget. Briefen bliver til en ramme om søgefeltet.'],
      [9, 18, 1, 'Explore, runde 1. AI fylder rammen med mulige forslag. Underviseren beder om mindst to reelt forskellige, så de kan sammenlignes.'],
      [18, 28, 2, 'Refine, runde 1. Underviseren sammenligner forslagene mod kriterierne og opdager, hvad der mangler. Underviseren skærper et kriterium, og rammen strammes.'],
      [28, 34, 1, 'Tilbage til Explore, runde 2. Løkken går rundt: AI laver en ny version, men nu inden for den skærpede ramme, som underviseren har sat.'],
      [34, 40, 2, 'Refine, runde 2. Underviseren vurderer den nye version mod alle kriterier, også det nye. Holder den ikke, går løkken en runde mere.'],
      [40, 50, 3, 'Commit. Løkken stopper, fordi underviseren beslutter det. Underviseren vælger, skriver begrundelsen og tager ansvaret.']
    ];
    const T = 50;
    const EX = {
      bnp: { lines: ['Mål: vurdere to', 'forklaringer på BNP', 'Kriterie: begrundet', 'konklusion', 'Ikke: tal udenad'],
        c1: ['Forslag 1', 'debat mellem forklaringer'], c2: ['Forslag 2', 'detektiver med spor'], cm: ['Forslag 3', 'data-spor og konfrontation'],
        crit: [['Tager stilling', '✓', '–'], ['Bygger på evidens', '–', '✓'], ['AI skriver ikke', '✓', '✓']], nc: 'Rigtige tal fra DST', ncWhy: 'påstande om 2020 skal kunne efterprøves',
        commit: ['Valgt, fordi den', 'kræver data og', 'stillingtagen.'], what: 'en aktivitet om BNP-faldet i 2020' },
      mkt: { lines: ['Mål: flere faste', 'kunder til Brewhouse', 'Kriterie: målbar', 'effekt (ROMI)', 'Ikke: kun likes'],
        c1: ['Fordeling 1', 'sociale medier og influencere'], c2: ['Fordeling 2', 'events og smagsprøver'], cm: ['Fordeling 3', 'events + målrettede annoncer'],
        crit: [['Rammer målgruppen', '✓', '✓'], ['Målbar ROMI', '✓', '–'], ['Inden for budget', '–', '✓']], nc: 'CLV, ikke kun salg', ncWhy: 'målet er faste kunder, ikke ét køb',
        commit: ['Valgt, fordi den', 'kan måles og giver', 'loyale kunder.'], what: 'et marketingbudget for Brewhouse' },
      kr: { lines: ['Mål: kortlægge en', 'kunderejse på hotel', 'Kriterie: bygger på', 'rigtige gæstesvar', 'Ikke: kun skabelonen'],
        c1: ['Opgave 1', 'udfyld skabelon i grupper'], c2: ['Opgave 2', 'interview tre hotelgæster'], cm: ['Opgave 3', 'interview + følelseskurve'],
        crit: [['Følger alle faser', '✓', '–'], ['Bruger rigtige data', '–', '✓'], ['Finder smertepunkt', '–', '✓']], nc: 'Konkret forslag', ncWhy: 'kortet skal føre til en forbedring',
        commit: ['Valgt, fordi den', 'bygger på gæster', 'og ender i handling.'], what: 'et forløb om kunderejsen på serviceøkonom' }
    };
    EX.gen = { lines: ['Mål: hvad skal', 'opgaven opnå?', 'Kriterier: hvad', 'er godt nok?', 'Ikke: hvad udelades?'],
      c1: ['Forslag A', 'én mulig vej'], c2: ['Forslag B', 'en reelt anden vej'], cm: ['Forslag C', 'ny version i skærpet ramme'],
      crit: [['Kriterium 1', '✓', '–'], ['Kriterium 2', '–', '✓'], ['Kriterium 3', '✓', '✓']], nc: 'Skærpet kriterium', ncWhy: 'sammenligningen viste, hvad der manglede',
      ncStep: 'skærper et kriterium, fordi sammenligningen viste, hvad der manglede.',
      commit: ['Valgt, fordi …', 'begrundelsen', 'skriver jeg selv.'], what: '' };
    let ex = EX.mkt;

    const defs = el('defs', {});
    const mk = el('marker', { id: 'ah', viewBox: '0 0 10 10', refX: 7, refY: 5, markerWidth: 5, markerHeight: 5, orient: 'auto-start-reverse' }, defs);
    el('path', { d: 'M0 0 L10 5 L0 10 z', fill: C.sage }, mk);

    // grøn løkke om Explore og Refine
    const loopG = el('g', {});
    const loopTop = el('path', { d: 'M470 26 C 540 -6, 660 -6, 730 26', fill: 'none', stroke: C.sage, 'stroke-width': 4, 'marker-end': 'url(#ah)' }, loopG);
    const loopBot = el('path', { d: 'M730 92 C 660 124, 540 124, 470 92', fill: 'none', stroke: C.sage, 'stroke-width': 4, 'marker-end': 'url(#ah)' }, loopG);
    const loopDot = el('circle', { r: 8, fill: C.sage, opacity: 0 });
    const loopLbl = txt('', { x: 600, y: 140, 'text-anchor': 'middle', 'font-family': HAND, 'font-size': 28, fill: C.sage });
    const loopLen = [loopTop.getTotalLength ? loopTop.getTotalLength() : 280, loopBot.getTotalLength ? loopBot.getTotalLength() : 280];

    // fasebjælke
    const phases = ['Frame', 'Explore', 'Refine', 'Commit'];
    const px = [150, 450, 750, 1050];
    const chips = phases.map((p, i) => {
      const human = i === 0 || i === 3;
      const r = el('rect', { x: px[i] - 80, y: 36, width: 160, height: 46, rx: 4, fill: human ? C.coral : C.paper, stroke: human ? C.coral : C.sage, 'stroke-width': 2.5 });
      txt(p, { x: px[i], y: 67, 'text-anchor': 'middle', 'font-family': SANS, 'font-weight': 600, 'font-size': 22, fill: human ? C.ink : C.sage });
      const bar = el('rect', { x: px[i] - 80, y: 86, width: 0, height: 5, fill: C.viz });
      return { r, bar, human };
    });
    [[300, '→'], [900, '→']].forEach(([x, s]) => txt(s, { x, y: 68, 'text-anchor': 'middle', 'font-size': 26, fill: C.muted }));

    // brief
    const Y0 = 160;
    const brief = el('g', {});
    el('rect', { x: 30, y: Y0, width: 250, height: 290, fill: C.paper, stroke: C.rule }, brief);
    txt('Underviserens brief', { x: 48, y: Y0 + 34, 'font-family': SERIF, 'font-weight': 600, 'font-size': 20, fill: C.ink }, brief);
    const lineEls = [], clips = [];
    for (let i = 0; i < 5; i++) {
      const cp = el('clipPath', { id: 'cl' + i }, defs);
      clips.push(el('rect', { x: 45, y: Y0 + 52 + i * 44, width: 0, height: 40 }, cp));
      lineEls.push(txt('', { x: 50, y: Y0 + 82 + i * 44, 'font-family': HAND, 'font-size': 28, fill: C.coralInk, 'clip-path': `url(#cl${i})` }, brief));
    }

    // rammen
    const FX = 300, FW = 610;
    const frame = el('rect', { x: FX, y: Y0, width: 0, height: 290, fill: 'none', stroke: C.viz, 'stroke-width': 3, 'stroke-dasharray': '10 8', rx: 6 });
    const frameLbl = txt('rammen', { x: FX + 16, y: Y0 - 8, 'font-family': HAND, 'font-size': 26, fill: C.viz });

    // prikker = mulige forslag
    let s = 11; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    const dots = Array.from({ length: 26 }, () => ({ x: FX + 30 + rnd() * 550, y: Y0 + 20 + rnd() * 250, d: rnd() * 2.4, n: el('circle', { r: 0, fill: C.viz }) }));

    // forslagskort
    const card = () => {
      const g = el('g', { opacity: 0 });
      el('rect', { x: 0, y: 0, width: 280, height: 78, rx: 6, fill: C.paper, stroke: C.viz, 'stroke-width': 3 }, g);
      g.l = txt('', { x: 16, y: 32, 'font-family': SERIF, 'font-weight': 600, 'font-size': 22, fill: C.ink }, g);
      g.s = txt('', { x: 16, y: 60, 'font-family': SANS, 'font-size': 17, fill: C.muted }, g);
      return g;
    };
    const c1 = card(), c2 = card(), cm = card();

    // kriterietabel
    const TX = 620, CX = [822, 858, 894];
    const tab = el('g', { opacity: 0 });
    txt('Kriterier', { x: TX, y: Y0 + 46, 'font-family': SERIF, 'font-weight': 600, 'font-size': 22, fill: C.ink }, tab);
    const colH = ['1', '2', '3'].map((v, j) => txt(v, { x: CX[j], y: Y0 + 46, 'text-anchor': 'middle', 'font-family': SANS, 'font-weight': 600, 'font-size': 20, fill: C.viz }, tab));
    const critEls = [], marks = [];
    for (let i = 0; i < 3; i++) {
      critEls.push(txt('', { x: TX, y: Y0 + 86 + i * 40, 'font-family': SANS, 'font-size': 19, fill: C.ink }, tab));
      for (let j = 0; j < 3; j++) marks.push(txt('', { x: CX[j], y: Y0 + 86 + i * 40, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700, opacity: 0 }, tab));
    }
    const ncClip = el('rect', { x: TX - 10, y: Y0 + 182, width: 0, height: 44 }, el('clipPath', { id: 'nc' }, defs));
    const newCrit = txt('', { x: TX, y: Y0 + 213, 'font-family': HAND, 'font-size': 28, fill: C.coralInk, 'clip-path': 'url(#nc)' });
    const ncMarks = ['–', '–', '✓'].map((v, j) => txt(v, { x: CX[j], y: Y0 + 213, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700, fill: v === '✓' ? C.sage : C.coralInk, opacity: 0 }));
    const pen = el('g', { opacity: 0 });
    el('path', { d: 'M0 0 L26 -26 L34 -18 L8 8 Z', fill: C.coral, stroke: C.coralInk, 'stroke-width': 2 }, pen);
    el('path', { d: 'M0 0 L-6 14 L8 8 Z', fill: C.coralInk }, pen);

    // forklarende tekst under rammen
    const STEPS = [
      [0.5, 'hu', () => 'skriver mål, kriterier og hvad opgaven ikke handler om.'],
      [5.5, 'hu', () => 'sætter dermed rammen: kun forslag inden for den er relevante.'],
      [9.5, 'ai', () => 'fylder rammen med mulige forslag.'],
      [13, 'hu', () => 'beder om mindst to reelt forskellige forslag.'],
      [18.5, 'hu', () => 'sammenligner forslagene mod kriterierne: hvad mangler i hvert?'],
      [23, 'hu', () => ex.ncStep || `skærper et kriterium: »${ex.nc}«, fordi ${ex.ncWhy}.`],
      [25.5, 'hu', () => 'strammer dermed rammen: forslag uden for den falder væk.'],
      [28.5, 'ai', () => 'laver en ny version inden for den skærpede ramme.'],
      [34.5, 'hu', () => 'vurderer den nye version mod alle kriterier, også det nye.'],
      [37.5, 'hu', () => 'afgør: godt nok, eller en runde mere i løkken?'],
      [40.5, 'hu', () => 'stopper løkken og vælger.'],
      [44, 'hu', () => 'skriver begrundelsen og tager ansvaret.']
    ];
    const SY = 500, SL = 3;
    const stepEls = Array.from({ length: SL }, (_, i) => {
      const g = el('g', {});
      const who = txt('', { x: 40, y: SY + i * 40, 'font-family': SANS, 'font-weight': 700, 'font-size': 21 }, g);
      const body = txt('', { x: 190, y: SY + i * 40, 'font-family': SANS, 'font-size': 21, fill: C.ink }, g);
      return { g, who, body };
    });
    el('line', { x1: 30, y1: SY - 34, x2: 1170, y2: SY - 34, stroke: C.rule, 'stroke-width': 1.5 });

    // commit
    const ccClip = el('rect', { x: 900, y: 270, width: 0, height: 140 }, el('clipPath', { id: 'cc' }, defs));
    const commitG = el('g', { 'clip-path': 'url(#cc)' });
    const commitEls = [0, 1, 2].map(i => txt('', { x: 910, y: 310 + i * 32, 'font-family': HAND, 'font-size': 28, fill: C.coralInk }, commitG));
    const stamp = el('g', { opacity: 0 });
    el('rect', { x: -78, y: -26, width: 156, height: 52, rx: 4, fill: 'none', stroke: C.coralInk, 'stroke-width': 3 }, stamp);
    txt('Mit ansvar', { x: 0, y: 9, 'text-anchor': 'middle', 'font-family': SANS, 'font-weight': 700, 'font-size': 22, fill: C.coralInk }, stamp);

    const setEx = key => {
      ex = EX[key];
      ex.lines.forEach((v, i) => lineEls[i].textContent = v);
      [[c1, ex.c1], [c2, ex.c2], [cm, ex.cm]].forEach(([g, v]) => { g.l.textContent = v[0]; g.s.textContent = v[1]; });
      ex.crit.forEach((r, i) => { critEls[i].textContent = r[0]; [r[1], r[2], '✓'].forEach((v, j) => { const n = marks[i * 3 + j]; n.textContent = v; n.setAttribute('fill', v === '✓' ? C.sage : C.coralInk); }); });
      newCrit.textContent = '+ ' + ex.nc;
      ex.commit.forEach((v, i) => commitEls[i].textContent = v);
    };
    const place = (g, x, y, o) => { g.setAttribute('transform', `translate(${x} ${y})`); g.setAttribute('opacity', o); };

    function render(t) {
      const si = Math.max(0, SC.findIndex(([a, b]) => t >= a && t < b)), cur = t >= T ? SC.length - 1 : si;
      const ph = SC[cur][2];
      // fasebjælke: aktiv fase fremhæves
      chips.forEach((c, i) => {
        const segs = SC.filter(x => x[2] === i);
        const done = segs.reduce((acc, [a, b]) => acc + clamp((t - a) / (b - a)) * (b - a), 0) / segs.reduce((acc, [a, b]) => acc + b - a, 0);
        c.bar.setAttribute('width', 160 * done);
        if (!c.human) c.r.setAttribute('fill', ph === i ? C.sageL : C.paper);
        c.r.setAttribute('stroke-width', ph === i ? 4 : 2.5);
      });
      // løkke
      const inLoop = t >= 9 && t < 40;
      loopG.setAttribute('opacity', inLoop ? 1 : .3);
      let dp = null;
      if (t >= 16 && t < 18.5) dp = [0, k(t, 16, 18.5)];
      else if (t >= 26.5 && t < 28.5) dp = [1, k(t, 26.5, 28.5)];
      else if (t >= 32.5 && t < 34.5) dp = [0, k(t, 32.5, 34.5)];
      if (dp && loopTop.getPointAtLength) { const p = (dp[0] ? loopBot : loopTop).getPointAtLength(loopLen[dp[0]] * dp[1]); loopDot.setAttribute('cx', p.x); loopDot.setAttribute('cy', p.y); loopDot.setAttribute('opacity', 1); }
      else loopDot.setAttribute('opacity', 0);
      loopTop.setAttribute('stroke-width', dp && dp[0] === 0 ? 7 : 4);
      loopBot.setAttribute('stroke-width', dp && dp[0] === 1 ? 7 : 4);
      loopLbl.textContent = t >= 9 && t < 28 ? 'løkken, runde 1' : t >= 28 && t < 40 ? 'løkken, runde 2' : '';

      // Frame
      brief.setAttribute('opacity', k(t, 0, 1));
      clips.forEach((r, i) => r.setAttribute('width', 240 * k(t, 1 + i * .9, 1.9 + i * .9)));
      const shrink = k(t, 25.5, 27.5);
      const fy = lerp(Y0, Y0 + 18, shrink), fh = lerp(290, 254, shrink);
      const fo = 1 - k(t, 41, 43);
      frame.setAttribute('width', FW * k(t, 6, 8.5)); frame.setAttribute('y', fy); frame.setAttribute('height', fh); frame.setAttribute('opacity', fo);
      frame.setAttribute('stroke-width', lerp(3, 4.5, shrink));
      frameLbl.textContent = shrink > .5 ? 'den skærpede ramme' : 'rammen';
      frameLbl.setAttribute('opacity', k(t, 7, 8.5) * fo); frameLbl.setAttribute('y', fy - 8);

      // prikker
      dots.forEach(d => {
        const out = d.y < fy + 10 || d.y > fy + fh - 10 || d.x > FX + 300;
        const a1 = k(t, 9.2 + d.d, 10 + d.d) * (1 - .7 * k(t, 13.5, 15));
        const a2 = out ? 0 : k(t, 28.6 + d.d * .5, 29.4 + d.d * .5) * (1 - k(t, 31.5, 33));
        let o = Math.max(a1 * (t > 25.5 && out ? 1 - shrink : 1), a2 * .7);
        if (t > 40) o *= 1 - k(t, 40, 41);
        d.n.setAttribute('cx', d.x); d.n.setAttribute('cy', d.y); d.n.setAttribute('r', a2 > a1 ? 5 : 6 * Math.max(.4, 1 - .6 * k(t, 13.5, 15)) * k(t, 9.2 + d.d, 10 + d.d)); d.n.setAttribute('opacity', o);
      });

      // kort
      const a1 = k(t, 13, 15), merge = k(t, 29.5, 32);
      place(c1, lerp(400, FX + 28, a1), lerp(Y0 + 120, lerp(Y0 + 36, Y0 + 90, merge), a1), a1 * (1 - merge));
      place(c2, lerp(500, FX + 28, a1), lerp(Y0 + 170, lerp(Y0 + 160, Y0 + 90, merge), a1), a1 * (1 - merge));
      const go = k(t, 41.5, 44);
      place(cm, lerp(FX + 28, 895, go), lerp(Y0 + 90, Y0 + 20, go), k(t, 30.5, 32.5));

      // Refine
      tab.setAttribute('opacity', k(t, 18, 19.5) * (1 - k(t, 40, 41.5)));
      colH[2].setAttribute('opacity', k(t, 34, 35));
      marks.forEach((n, i) => { const j = i % 3, r = Math.floor(i / 3); n.setAttribute('opacity', j < 2 ? k(t, 19.5 + (r * 2 + j) * .5, 20 + (r * 2 + j) * .5) : k(t, 35 + r * .5, 35.5 + r * .5)); });
      ncClip.setAttribute('width', 290 * k(t, 23, 25));
      newCrit.setAttribute('opacity', 1 - k(t, 40, 41.5));
      ncMarks.forEach((n, j) => n.setAttribute('opacity', (j < 2 ? k(t, 25.5 + j * .4, 26 + j * .4) : k(t, 36.5, 37)) * (1 - k(t, 40, 41.5))));
      const pw = k(t, 23, 25);
      pen.setAttribute('opacity', t > 22.6 && t < 25.6 ? 1 : 0);
      pen.setAttribute('transform', `translate(${TX + 290 * pw} ${Y0 + 205})`);

      // forklarende tekst: de seneste tre trin
      const shown = STEPS.filter(x => x[0] <= t).slice(-SL);
      stepEls.forEach((e, i) => {
        const st = shown[i];
        if (!st) { e.g.setAttribute('opacity', 0); return; }
        const last = i === shown.length - 1;
        e.who.textContent = st[1] === 'hu' ? 'Underviseren' : 'AI';
        e.who.setAttribute('fill', st[1] === 'hu' ? C.coralInk : C.viz);
        e.body.textContent = st[2]();
        e.g.setAttribute('opacity', last ? k(t, st[0], st[0] + .6) : .45);
      });

      // Commit
      ccClip.setAttribute('width', 270 * k(t, 44, 47));
      const sp = k(t, 47, 48.2);
      stamp.setAttribute('opacity', sp);
      stamp.setAttribute('transform', `translate(1030 ${lerp(450, 420, sp)}) rotate(${lerp(-25, -6, sp)}) scale(${lerp(1.6, 1, sp)})`);
    }

    // afspiller
    const play = root.querySelector('[data-a=play]'), cap = root.querySelector('.cap'), prog = root.querySelector('.scrub input'), scBtns = [...root.querySelectorAll('[data-s]')];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t = 0, last = 0, running = false, curScene = -1;
    const setScene = () => {
      const i = SC.findIndex(([a, b]) => t >= a && t < b); const j = i < 0 ? SC.length - 1 : i;
      if (j !== curScene) { curScene = j; cap.textContent = SC[j][3]; scBtns.forEach(b => b.setAttribute('aria-pressed', +b.dataset.s === SC[j][2])); }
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
    scBtns.forEach(b => b.addEventListener('click', () => {
      const seg = SC.find(x => x[2] === +b.dataset.s);
      t = reduce ? SC.filter(x => x[2] === +b.dataset.s).pop()[1] - .01 : seg[0]; draw(); reduce ? stop() : start();
    }));
    const exBtns = [...root.querySelectorAll('[data-ex]')];
    const what = root.querySelector('.exwhat');
    exBtns.forEach(b => b.addEventListener('click', () => {
      exBtns.forEach(x => x.setAttribute('aria-pressed', x === b)); setEx(b.dataset.ex);
      if (what) what.textContent = ex.what; curScene = -1; t = reduce ? T : 0; draw(); if (!reduce) start();
    }));
    const init = exBtns.find(b => b.getAttribute('aria-pressed') === 'true');
    setEx(root.dataset.mode === 'general' ? 'gen' : init ? init.dataset.ex : 'mkt');
    if (what) what.textContent = ex.what;
    if (reduce) { t = T; draw(); }
    else {
      draw();
      const io = new IntersectionObserver(es => { if (es[0].isIntersecting && t === 0) { start(); io.disconnect(); } }, { threshold: .4 });
      io.observe(root);
    }
  }
}
