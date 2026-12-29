// Ton: Oszilloskop mit Trigger, Spektrum, Tonhöhe mit Cent, Pegel und Tongenerator mit Schwebung
import { icon, $, $$, de, lies, leinwand, linie, schrift, teilung, seg, setzeSeg, knopf, chips, setzeChip, setze, aufgaben } from './sensoren-ui.js';
import { audio, mikrofon, MIKRO_FEHLER } from './sensoren-geraet.js';
import { FORMEN, obertoene, erzeuge, grundton, note, pegel, spektrum, spitzen, trigger, frequenz, ton } from './sensoren-mathe.js';

const einTon = (f, form = 'sinus', amp = 0.6) => ({ f, form, amp });
const BEISPIELE = {
  gabel: { name: 'Stimmgabel a′', a: einTon(440), zeit: 10, text: 'Ein reiner Sinus: im Spektrum steht genau eine Linie.' },
  geige: { name: 'Geige', a: einTon(294, [1, 0.62, 0.45, 0.34, 0.2, 0.22, 0.12, 0.08], 0.7), zeit: 10, text: 'Gleiche Tonhöhe, anderer Klang: die Obertöne bei 2f, 3f, 4f machen die Klangfarbe.' },
  klarinette: { name: 'Klarinette', a: einTon(233.1, [1, 0.02, 0.55, 0.03, 0.3, 0.02, 0.14], 0.7), zeit: 20, text: 'Fast nur ungerade Vielfache. Das liegt an der einseitig geschlossenen Röhre.' },
  schwebung: { name: 'Schwebung', a: einTon(440, 'sinus', 0.4), b: einTon(444, 'sinus', 0.4), zeit: 500, text: '440 Hz und 444 Hz: die Lautstärke schwillt 4-mal in der Sekunde an und ab.' },
  fehlt: { name: 'Fehlender Grundton', a: einTon(200, [0, 1, 0.8, 0.65, 0.5], 0.6), zeit: 20, text: 'Bei 200 Hz steht keine Linie, und doch wiederholt sich das Signal mit 200 Hz. So hörst du auch den Ton.' },
  pfeifen: { name: 'Pfeifen', a: einTon(1568, [1, 0.04], 0.5), zeit: 5, text: 'Pfeifen ist fast ein reiner Sinus.' },
  rauschen: { name: 'Rauschen', rausch: 0.35, zeit: 20, text: 'Alle Frequenzen gleichzeitig, nichts wiederholt sich: keine Tonhöhe.' },
};
const TASTEN = ['KeyA', 'KeyW', 'KeyS', 'KeyE', 'KeyD', 'KeyF', 'KeyT', 'KeyG', 'KeyY', 'KeyH', 'KeyU', 'KeyJ', 'KeyK'];
const BUCHST = ['A', 'W', 'S', 'E', 'D', 'F', 'T', 'G', 'Z', 'H', 'U', 'J', 'K'];
const GR = 32768, FFT = 8192, MPM = 4096;
const hz = (f) => (f < 100 ? de(f, 2) : f < 1000 ? de(f, 1) : de(f, 0));

export default function (el, ctx) {
  const F = ctx.F;
  const S = { a: einTon(440), b: einTon(444, 'sinus', 0.4), zwei: false, rausch: 0, wahl: 'a', lauter: 0.15, spielt: false, bsp: 'gabel', zeit: 10, trig: 'auto', pegelTrig: 0, fmax: 2000, fest: false, oktave: 4 };
  el.innerHTML = `
  <div class="sn-haupt sn-ton">
    <div class="sn-kopf"><span class="sn-quelle"></span><span class="sn-platz"></span>${knopf('mikro', '', 'haupt')}${ctx.vollKnopf()}</div>
    <p class="sn-meldung" role="status" hidden></p>
    <div class="sn-ton-raster">
      <div class="sn-stimm" aria-live="off">
        <div class="sn-note"><b data-o="name">a′</b></div>
        <div class="sn-hz"><b data-o="hz">440 Hz</b><span data-o="cent">0 Cent</span></div>
        <div class="sn-cent" role="img" aria-label="Abweichung in Cent"><i class="sn-cent-mitte"></i><i class="sn-cent-zeiger"></i><span>−50</span><span>0</span><span>+50</span></div>
        <div class="sn-pegel"><span>Pegel <b data-o="db"></b></span><div><i data-o="balken"></i></div><small>relativ zum Vollausschlag, nicht geeicht</small></div>
      </div>
      <div class="sn-schirme">
        <div class="sn-schirm">
          <canvas class="sn-scope" role="img" aria-label="Oszilloskop: Auslenkung über der Zeit. Ziehe über das Bild, um eine Zeit zu messen."></canvas>
          <button type="button" class="sn-trig" aria-label="Triggerpegel, mit den Pfeiltasten verschieben" title="Triggerpegel ziehen"><i></i></button>
        </div>
        <div class="sn-leiste">
          ${seg('zeit', { 5: '5 ms', 10: '10 ms', 20: '20 ms', 50: '50 ms', 500: '0,5 s' }, '10')}
          ${seg('trig', { auto: 'Auto', normal: 'Normal', aus: 'Ohne' }, 'auto')}
          ${knopf('fest', '', 'leise', 'aria-pressed="false"')}
        </div>
        <canvas class="sn-spek" role="img" aria-label="Spektrum: Stärke über der Frequenz"></canvas>
        <div class="sn-leiste"><span class="sn-leise-text">Spektrum bis</span>${seg('fmax', { 1000: '1 kHz', 2000: '2 kHz', 5000: '5 kHz', 10000: '10 kHz' }, '2000')}</div>
      </div>
    </div>
    <div class="sn-aktion">${knopf('spiel', '', 'haupt sn-breit')}<label class="sn-laut"><span>Lautstärke</span><input type="range" data-r="lauter" min="0" max="1" step="0.01" value="0.15"></label></div>
  </div>
  ${chips(BEISPIELE, 'gabel')}
  <p class="sn-erkl"></p>
  <div class="sn-karte sn-gen">
    <div class="sn-zeile"><h3>Tongenerator</h3><label class="sn-schalter"><input type="checkbox" data-h="zwei"><span>Zweiter Ton</span></label></div>
    <div class="sn-toene">${['a', 'b'].map((k) => `
      <fieldset class="sn-tonfeld" data-t="${k}">
        <legend><button type="button" data-wahl="${k}"><i></i>Ton ${k.toUpperCase()}<span data-o="ton-${k}"></span></button></legend>
        ${seg(`form-${k}`, Object.fromEntries(Object.entries(FORMEN).map(([f, n]) => [f, `<svg viewBox="0 0 28 16" aria-hidden="true"><path d="${{ sinus: 'M2 8c3-8 9-8 12 0s9 8 12 0', rechteck: 'M2 13V3h12v10h12V3', dreieck: 'M2 8l6-6 12 12 6-6', saege: 'M2 13 14 3v10l12-10v10' }[f]}"/></svg><span>${n}</span>`])), 'sinus', 'sn-formen')}
        <div class="sn-freq">${[-10, -1].map((d) => `<button type="button" data-d="${d}" data-t="${k}">−${-d}</button>`).join('')}<span><input type="text" inputmode="decimal" enterkeyhint="done" autocomplete="off" data-zahl="f-${k}" aria-label="Frequenz von Ton ${k.toUpperCase()} in Hertz"><i>Hz</i></span>${[1, 10].map((d) => `<button type="button" data-d="${d}" data-t="${k}">+${d}</button>`).join('')}</div>
        <input type="range" data-r="f-${k}" min="0" max="1000" step="1" aria-label="Frequenz von Ton ${k.toUpperCase()}">
      </fieldset>`).join('')}
    </div>
    <p class="sn-schwebung" hidden></p>
    <div class="sn-klavier-kopf"><span>Tasten setzen <b data-o="ziel">Ton A</b></span><span class="sn-okt">${knopf('okt-', '−', 'leise', 'aria-label="Oktave tiefer"')}<b data-o="okt"></b>${knopf('okt+', '+', 'leise', 'aria-label="Oktave höher"')}</span></div>
    <div class="sn-klavier" role="group" aria-label="Klaviertasten"></div>
  </div>
  <div class="sn-karte sn-aufgaben"></div>
  <p class="sn-tasten">Leertaste Ton an oder aus, P Schirm anhalten, ← → Frequenz, A bis K Klaviertasten.</p>`;

  const haupt = $('.sn-haupt', el), cvS = $('.sn-scope', el), cvF = $('.sn-spek', el), maleS = leinwand(cvS), maleF = leinwand(cvF), meldung = $('.sn-meldung', el);
  const o = Object.fromEntries($$('[data-o]', el).map((x) => [x.dataset.o, x]));
  const loesen = aufgaben($('.sn-aufgaben', el), [
    { id: 'periode', text: 'Halte den Schirm an und miss eine Periode der Stimmgabel: ziehe von einem Berg zum nächsten.', nach: '$T$ = 1 / 440 Hz ≈ 2,27 ms.'.replaceAll('$', '') },
    { id: 'schweb', text: 'Stelle zwei Töne so ein, dass die Lautstärke genau 2-mal in der Sekunde anschwillt, und höre sie dir an.', nach: 'Die Schwebungsfrequenz ist der Unterschied der beiden Frequenzen.' },
    { id: 'saege', text: 'Finde eine Wellenform, deren Spektrum nur 1f, 3f, 5f und so weiter enthält, und stelle sie auf 300 Hz.', nach: 'Rechteck und Dreieck enthalten nur ungerade Vielfache, beim Dreieck werden sie schneller schwach.' },
    { id: 'sing', text: 'Mit Mikrofon: Sing oder pfeif ein a in irgendeiner Lage, höchstens 15 Cent daneben, eine Sekunde lang.' },
  ]);

  let mic = null, osz = null, sr = 48000, micSr = 48000;
  const puffer = new Float32Array(GR), anzeigeBild = new Float32Array(GR);
  let quelle = puffer, db = null, spitzenListe = [], ton0 = null, liste = [], stand = { t: -1 }, halt = null, skala = 0.7, cursor = null, zuletztBild = null, seitA = 0, simZeit = 0;

  /* ---------- Ton ausgeben ---------- */
  const signal = () => ({ toene: [S.a, ...(S.zwei ? [S.b] : [])], rausch: S.rausch });
  const welle = (a, form) => { const h = obertoene(form, 48), im = new Float32Array(h.length + 1); h.forEach((v, i) => { im[i + 1] = v; }); return a.createPeriodicWave(new Float32Array(h.length + 1), im); };
  function aus() {
    if (!osz) return;
    const { a, meister, teile } = osz; osz = null;
    meister.gain.cancelScheduledValues(a.currentTime); meister.gain.setTargetAtTime(0, a.currentTime, 0.015);
    teile.forEach((t) => { try { t.q.stop(a.currentTime + 0.1); } catch {} });
  }
  const laut = () => 0.6 * S.lauter * S.lauter; // feiner im leisen Bereich
  function an() {
    const a = audio(); if (!a) { sag('Dieser Browser kann keine Töne erzeugen.'); return false; }
    sr = a.sampleRate;
    const meister = a.createGain(); meister.gain.value = 0; meister.connect(a.destination); meister.gain.setTargetAtTime(laut(), a.currentTime, 0.02);
    osz = { a, meister, teile: [] };
    if (S.rausch) {
      const p = a.createBuffer(1, sr * 2, sr); p.getChannelData(0).set(erzeuge({ toene: [], rausch: 0.8 }, sr, sr * 2, 0.1));
      const q = a.createBufferSource(); q.buffer = p; q.loop = true; q.connect(meister); q.start(); osz.teile.push({ q });
    } else for (const t of signal().toene) {
      const q = a.createOscillator(), g = a.createGain(); q.setPeriodicWave(welle(a, t.form)); q.frequency.value = t.f; g.gain.value = t.amp; q.connect(g); g.connect(meister); q.start(); osz.teile.push({ q, g, form: String(t.form), t });
    }
    return true;
  }
  function tonNeu(umbau) {
    if (osz) {
      if (umbau) { aus(); an(); } else for (const x of osz.teile) if (x.t) x.q.frequency.setTargetAtTime(x.t.f, osz.a.currentTime, 0.01);
    }
  }
  const spielen = (x = !S.spielt) => { S.spielt = x && an(); if (!x) aus(); stand.t = -1; knoepfe(); };

  /* ---------- Mikrofon ---------- */
  const sag = (t) => { meldung.textContent = t || ''; meldung.hidden = !t; };
  let fragt = false, weg = false;
  async function mikro() {
    if (mic) { mikroZu(); return; }
    if (fragt) return; fragt = true; sag('');
    const m = await mikrofon(); fragt = false;
    if (weg || document.hidden) { m.zu?.(); return; }
    if (m.fehler) { sag(MIKRO_FEHLER[m.fehler]); return; }
    mic = m; micSr = m.sr; S.fest = false; halt = null; cursor = null; liste = []; knoepfe();
  }
  function mikroZu() { mic?.zu(); mic = null; liste = []; stand.t = -1; knoepfe(); }

  /* ---------- Bedienung ---------- */
  const logF = (f) => Math.round((1000 * Math.log(f / 50)) / Math.log(100)), ausLog = (v) => 50 * 100 ** (v / 1000);
  function freq(k, f, von) {
    if (!Number.isFinite(f)) return;
    S[k].f = Math.min(8000, Math.max(20, Math.round(f * 10) / 10));
    if (Array.isArray(S[k].form)) S[k].form = 'sinus', umbauen(); else tonNeu();
    liste = []; stand.t = -1; knoepfe(von);
  }
  const umbauen = () => tonNeu(true);
  function knoepfe(von) {
    const q = $('.sn-quelle', el);
    setze(q, mic ? '<i class="sn-punkt an"></i>Mikrofon' : `<i class="sn-punkt"></i>${S.spielt ? 'Tongenerator, berechnet' : S.bsp ? `Beispiel: ${BEISPIELE[S.bsp].name}` : 'Eigenes Signal, berechnet'}`);
    setze($('[data-a="mikro"]', el), mic ? `${icon('zu')}<span>Mikrofon aus</span>` : `${icon('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>')}<span>Mikrofon</span>`);
    setze($('[data-a="spiel"]', el), S.spielt ? `${icon('pause')}<span>Ton aus</span>` : `${icon('play')}<span>Ton hören</span>`);
    setze($('[data-a="fest"]', el), S.fest ? `${icon('play')}<span>Weiter</span>` : `${icon('pause')}<span>Anhalten</span>`);
    $('[data-a="fest"]', el).setAttribute('aria-pressed', S.fest);
    for (const k of ['a', 'b']) {
      const t = S[k], kl = Array.isArray(t.form);
      setzeSeg(el, `form-${k}`, kl ? '' : t.form);
      const e = $(`[data-zahl="f-${k}"]`, el); if (von !== e && document.activeElement !== e) e.value = de(t.f, 1).replace('\u202f', '');
      const r = $(`[data-r="f-${k}"]`, el); if (von !== r) r.value = logF(t.f);
      const n = note(t.f); o[`ton-${k}`].textContent = `${n.name}${Math.round(n.cent) ? ` ${n.cent > 0 ? '+' : '−'}${Math.abs(Math.round(n.cent))}` : ''}`;
      $(`[data-wahl="${k}"]`, el).setAttribute('aria-pressed', S.wahl === k);
    }
    $('[data-t="b"].sn-tonfeld', el).hidden = !S.zwei; $('[data-h="zwei"]', el).checked = S.zwei;
    o.ziel.textContent = `Ton ${S.wahl.toUpperCase()}`;
    const s = $('.sn-schwebung', el); s.hidden = !S.zwei;
    if (S.zwei) { const d = Math.abs(S.a.f - S.b.f); s.innerHTML = d < 0.05 ? 'Beide Töne gleich: keine Schwebung.' : d <= 20 ? `Schwebung: <b>${de(d, 1)} Hz</b> = |f<sub>A</sub> − f<sub>B</sub>|, ein Anschwellen alle <b>${de(1 / d, 2)} s</b>.${S.zeit < 500 ? ' <button type="button" data-a="lang">Im Schirm zeigen</button>' : ''}` : `Unterschied ${hz(d)} Hz: zu schnell für eine hörbare Schwebung, du hörst zwei Töne.`; }
    $('.sn-erkl', el).textContent = S.bsp ? BEISPIELE[S.bsp].text : '';
    setzeChip(el, S.bsp); setzeSeg(el, 'zeit', String(S.zeit));
    klavier();
    if (S.zwei && S.spielt && Math.abs(Math.abs(S.a.f - S.b.f) - 2) < 0.05) loesen('schweb');
    if (!S.zwei && (S.a.form === 'rechteck' || S.a.form === 'dreieck') && Math.abs(S.a.f - 300) < 1) loesen('saege');
  }
  let klavierStand = '';
  function klavier() {
    const basis = 12 * (S.oktave + 1), aktiv = note(S[S.wahl].f), k = `${S.oktave}|${aktiv.midi}|${Math.abs(aktiv.cent) < 3}`;
    if (k === klavierStand) return; klavierStand = k;
    let weiss = 0; const halb = [1, 3, 6, 8, 10];
    const t = TASTEN.map((_, i) => {
      const m = basis + i, s = halb.includes(i % 12), links = s ? weiss : weiss++;
      return `<button type="button" data-midi="${m}" class="${s ? 'sn-schwarz' : 'sn-weiss'}${aktiv.midi === m && Math.abs(aktiv.cent) < 3 ? ' an' : ''}" style="--i:${links}" aria-label="${ton(m)}, ${hz(frequenz(m))} Hertz"><span>${ton(m)}</span><kbd>${BUCHST[i]}</kbd></button>`;
    });
    $('.sn-klavier', el).innerHTML = t.join('');
    o.okt.textContent = `${ton(basis)} bis ${ton(basis + 12)}`;
  }
  function beispiel(k) {
    const b = BEISPIELE[k]; S.bsp = k;
    Object.assign(S, { zwei: !!b.b, rausch: b.rausch || 0, zeit: b.zeit, wahl: 'a', fest: false }); halt = null; cursor = null;
    S.a = { ...(b.a || einTon(440, 'sinus', 0)) }; if (b.b) S.b = { ...b.b };
    S.oktave = Math.min(6, Math.max(2, Math.floor(note(S.a.f).midi / 12) - 1));
    S.fmax = k === 'pfeifen' || k === 'rauschen' ? 5000 : 2000; setzeSeg(el, 'fmax', String(S.fmax));
    liste = []; stand.t = -1; umbauen(); if (mic) mikroZu(); knoepfe();
  }
  const fest = () => { S.fest = !S.fest; if (S.fest) { anzeigeBild.set(puffer); halt = zuletztBild; } else { halt = null; cursor = null; } stand.t = -1; knoepfe(); };

  el.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const s = b.closest('[data-seg]');
    if (b.dataset.bsp) return beispiel(b.dataset.bsp);
    if (s) {
      const n = s.dataset.seg, k = b.dataset.k;
      if (n.startsWith('form-')) { const t = n.slice(5); S[t].form = k; S.rausch = 0; if (!S[t].amp) S[t].amp = 0.6; S.bsp = ''; S.wahl = t; liste = []; umbauen(); }
      else if (n === 'trig') S.trig = k; else S[n] = +k;
      if (n === 'zeit') cursor = null;
      setzeSeg(el, n, k); stand.t = -1; return knoepfe();
    }
    if (b.dataset.d) { S.bsp = ''; S.wahl = b.dataset.t; return freq(b.dataset.t, S[b.dataset.t].f + +b.dataset.d); }
    if (b.dataset.wahl) { S.wahl = b.dataset.wahl; return knoepfe(); }
    if (b.dataset.midi) return taste_(+b.dataset.midi);
    const a = b.dataset.a;
    if (a === 'mikro') mikro();
    if (a === 'spiel') spielen();
    if (a === 'fest') fest();
    if (a === 'lang') { S.zeit = 500; cursor = null; knoepfe(); }
    if (a === 'okt-' || a === 'okt+') { S.oktave = Math.min(6, Math.max(2, S.oktave + (a === 'okt+' ? 1 : -1))); klavierStand = ''; klavier(); }
  });
  function taste_(midi) {
    S.bsp = ''; S.rausch = 0; if (!S[S.wahl].amp) S[S.wahl].amp = 0.6;
    const warAus = !S.spielt; freq(S.wahl, frequenz(midi)); umbauen(); if (warAus) spielen(true);
  }
  el.addEventListener('input', (e) => {
    const r = e.target.dataset.r;
    if (r === 'lauter') { S.lauter = +e.target.value; if (osz) osz.meister.gain.setTargetAtTime(laut(), osz.a.currentTime, 0.02); }
    else if (r) { S.bsp = ''; const k = r.slice(2), f = ausLog(+e.target.value); S.wahl = k; freq(k, f < 1000 ? Math.round(f) : Math.round(f / 5) * 5, e.target); }
  });
  el.addEventListener('change', (e) => {
    if (e.target.dataset.h === 'zwei') { S.zwei = e.target.checked; S.rausch = 0; S.bsp = ''; if (S.zwei && !S.a.amp) S.a.amp = 0.6; S.a.amp = Math.min(S.a.amp, S.zwei ? 0.4 : 0.6); S.b.amp = 0.4; if (!S.zwei) S.a.amp = 0.6; S.wahl = S.zwei ? 'b' : 'a'; liste = []; stand.t = -1; umbauen(); knoepfe(); }
    const z = e.target.dataset.zahl;
    if (z) { const v = lies(e.target.value), k = z.slice(2); if (Number.isFinite(v) && v > 0) { S.bsp = ''; S.wahl = k; freq(k, v); } e.target.value = de(S[k].f, 1).replace('\u202f', ''); }
  });
  el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.dataset.zahl) { e.target.dispatchEvent(new Event('change', { bubbles: true })); e.target.blur(); } });

  // Zeit messen: über den Schirm ziehen. Triggerpegel: der Griff am linken Rand
  let zieht = false;
  const wo = (e) => { const r = cvS.getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); };
  cvS.addEventListener('pointerdown', (e) => { zieht = true; cvS.setPointerCapture(e.pointerId); cursor = [wo(e), wo(e)]; });
  cvS.addEventListener('pointermove', (e) => { if (zieht) cursor[1] = wo(e); });
  for (const n of ['pointerup', 'pointercancel']) cvS.addEventListener(n, () => {
    if (!zieht) return; zieht = false;
    const dt = Math.abs(cursor[1] - cursor[0]) * S.zeit;
    if (dt < S.zeit * 0.015) cursor = null;
    else if (S.fest && S.bsp === 'gabel' && !mic && Math.abs(dt - 1000 / 440) < 0.12) loesen('periode');
  });
  const griff = $('.sn-trig', el); let greift = false;
  const trigVon = (y) => { const r = cvS.getBoundingClientRect(); S.pegelTrig = Math.min(0.9, Math.max(-0.9, -((y - r.top) / r.height - 0.5) * 2.2)); };
  griff.addEventListener('pointerdown', (e) => { greift = true; griff.setPointerCapture(e.pointerId); });
  griff.addEventListener('pointermove', (e) => { if (greift) trigVon(e.clientY); });
  for (const n of ['pointerup', 'pointercancel']) griff.addEventListener(n, () => { greift = false; });
  griff.addEventListener('keydown', (e) => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); S.pegelTrig = Math.min(0.9, Math.max(-0.9, S.pegelTrig + (e.key === 'ArrowUp' ? 0.05 : -0.05))); } });

  /* ---------- Zeichnen ---------- */
  function scope(rate) {
    const { x, b, h } = maleS(), m = h / 2, x0 = 0;
    const n = Math.round((S.zeit / 1000) * rate);
    let start;
    if (S.fest && halt) start = halt.start;
    else {
      let max = 0.02; for (let i = Math.max(0, GR - Math.max(n * 2, 4096)); i < GR; i++) max = Math.max(max, Math.abs(puffer[i]));
      const ziel = max * 1.25; skala = !skala || ziel > skala ? ziel : skala + (ziel - skala) * 0.08;
      const t = S.trig === 'aus' || S.zeit >= 500 ? null : trigger(puffer, n + 2, S.pegelTrig * skala, skala * 0.04);
      if (t !== null) start = t;
      else if (S.trig === 'normal' && zuletztBild && S.zeit < 500) start = null;
      else start = GR - n - 2;
      if (start !== null) { anzeigeBild.set(puffer); zuletztBild = { start, skala, rate, getriggert: t !== null }; }
    }
    const z = S.fest && halt ? halt : zuletztBild;
    // Raster: 10 Teile
    for (let i = 1; i < 10; i++) linie(x, (i / 10) * b, 0, (i / 10) * b, h, F.fein, 1);
    for (let i = -2; i <= 2; i++) linie(x, 0, m - (i / 2.2) * m, b, m - (i / 2.2) * m, i ? F.fein : F.linie, 1);
    if (!z) { schrift(x, 'Warte auf eine Flanke', b / 2, m, { farbe: F.grau }); return; }
    const k = z.skala * 1.1, y = (v) => m - (v / k) * m, len = Math.round((S.zeit / 1000) * z.rate), s0 = Math.min(z.start, GR - len - 2);
    x.strokeStyle = F.blau; x.lineWidth = 2; x.lineJoin = 'round'; x.beginPath();
    if (len > b * 2) { // viele Werte je Bildpunkt: Hüllkurve
      x.lineWidth = 1;
      for (let px = 0; px < b; px++) {
        let lo = 9, hi = -9; const a = Math.floor(s0 + (px / b) * len), e = Math.floor(s0 + ((px + 1) / b) * len);
        for (let i = a; i <= e; i++) { const v = anzeigeBild[i]; if (v < lo) lo = v; if (v > hi) hi = v; }
        x.moveTo(px + 0.5, y(hi) - 0.5); x.lineTo(px + 0.5, y(lo) + 0.5);
      }
    } else {
      const schritt = Math.max(0.25, len / (b * 1.5));
      for (let i = 0; i <= len + 1e-6; i += schritt) { const q = s0 + i, j = q | 0, v = anzeigeBild[j] + (anzeigeBild[j + 1] - anzeigeBild[j]) * (q - j); if (i) x.lineTo(x0 + (i / len) * b, y(v)); else x.moveTo(x0, y(v)); }
    }
    x.stroke();
    // Triggerpegel
    const zeigTrig = S.trig !== 'aus' && S.zeit < 500;
    griff.hidden = !zeigTrig;
    if (zeigTrig) { const ty = m - (S.pegelTrig / 1.1) * m; linie(x, 0, ty, b, ty, F.orange, 1, [3, 5]); griff.style.top = `${cvS.offsetTop + ty}px`; }
    const teil = S.zeit / 10;
    schrift(x, `${teil >= 50 ? de(teil) + ' ms' : de(teil, 1) + ' ms'} je Kästchen`, b - 8, h - 11, { farbe: F.grau, gr: 11, aus: 'right', grund: F.karte });
    schrift(x, `Höhe ±${de(k, k < 0.1 ? 3 : 2)}`, 38, h - 11, { farbe: F.grau, gr: 11, aus: 'left', grund: F.karte });
    if (cursor) {
      const [a, e] = cursor, dt = Math.abs(e - a) * S.zeit;
      x.save(); x.globalAlpha = 0.1; x.fillStyle = F.text; x.fillRect(Math.min(a, e) * b, 0, Math.abs(e - a) * b, h); x.restore();
      for (const c of cursor) linie(x, c * b, 0, c * b, h, F.text, 1.5);
      if (dt > 0) schrift(x, `Δt = ${de(dt, dt < 20 ? 2 : 0)} ms   1/Δt = ${hz(1000 / dt)} Hz`, b / 2, 14, { farbe: F.text, fett: true, grund: F.karte });
    } else schrift(x, S.fest ? 'Angehalten. Ziehe, um eine Zeit zu messen' : z.getriggert ? 'Auslenkung über der Zeit' : 'Auslenkung über der Zeit, läuft frei', b / 2, 13, { farbe: F.grau, gr: 11, grund: F.karte });
  }
  function spek(rate) {
    const { x, b, h } = maleF(); if (!db) return;
    const u = h - 20, fm = S.fmax, X = (f) => (f / fm) * b, Y = (d) => 8 + Math.min(1, Math.max(0, -d / 80)) * (u - 8);
    const sch = teilung(fm, Math.max(4, b / 90));
    for (let f = sch; f < fm; f += sch) { linie(x, X(f), 0, X(f), u, F.fein, 1); schrift(x, f >= 1000 ? `${de(f / 1000)} k` : de(f), X(f), h - 9, { farbe: F.grau, gr: 11 }); }
    schrift(x, 'Hz', b - 6, h - 9, { farbe: F.grau, gr: 11, aus: 'right' });
    for (let d = -20; d > -80; d -= 20) { linie(x, 0, Y(d), b, Y(d), F.fein, 1); schrift(x, `${de(d)} dB`, 4, Y(d) - 7, { farbe: F.grau, gr: 10, aus: 'left' }); }
    linie(x, 0, u, b, u, F.linie, 1);
    const n = db.length * 2;
    x.beginPath(); x.moveTo(0, u);
    const je = (fm / b) * (n / rate);
    for (let px = 0; px <= b; px++) {
      let v;
      if (je <= 1) { const k = px * je, i = Math.floor(k); v = db[i] + (db[i + 1] - db[i]) * (k - i); }
      else { v = -200; for (let i = Math.floor(px * je); i < (px + 1) * je && i < db.length; i++) v = Math.max(v, db[i]); }
      x.lineTo(px, Y(v));
    }
    x.lineTo(b, u); x.save(); x.globalAlpha = 0.16; x.fillStyle = F.tuerkis; x.fill(); x.restore(); x.strokeStyle = F.tuerkis; x.lineWidth = 1.5; x.stroke();
    let rechts = -99;
    for (const p of spitzenListe) {
      if (p.f > fm) continue;
      const px = X(p.f), py = Y(p.db); x.beginPath(); x.arc(px, py, 3, 0, 7); x.fillStyle = F.tuerkis; x.fill();
      const t = `${hz(p.f)}${ton0 && p.f / ton0.f > 1.5 && Math.abs(p.f / ton0.f - Math.round(p.f / ton0.f)) < 0.03 ? ` · ${Math.round(p.f / ton0.f)}f` : ''}`;
      const mitte = Math.min(b - 26, Math.max(26, px)); x.font = '700 11px Inter'; const w = x.measureText(t).width;
      if (mitte - w / 2 > rechts + 4) { schrift(x, t, mitte, Math.max(9, py - 10), { farbe: F.text, gr: 11, fett: true }); rechts = mitte + w / 2; }
    }
  }
  function werte() {
    const roh = quelle.subarray(GR - FFT), p = pegel(roh);
    o.db.textContent = p <= -99 ? 'still' : `${de(p, 0)} dB`;
    o.balken.style.width = `${Math.max(0, Math.min(100, (p + 70) * (100 / 70)))}%`;
    o.balken.classList.toggle('sn-voll-aus', p > -5);
    const zeiger = $('.sn-cent-zeiger', el), kasten = $('.sn-stimm', el);
    kasten.classList.toggle('leer', !ton0);
    if (!ton0) { o.name.textContent = '–'; o.hz.textContent = 'kein klarer Ton'; o.cent.textContent = p < -48 ? 'zu leise' : 'keine feste Periode'; zeiger.style.left = '50%'; kasten.classList.remove('gut'); return; }
    const n = note(ton0.f), c = Math.round(n.cent);
    o.name.textContent = n.name; o.hz.textContent = `${hz(ton0.f)} Hz`; o.cent.textContent = c ? `${c > 0 ? '+' : '−'}${Math.abs(c)} Cent` : 'genau';
    zeiger.style.left = `${50 + n.cent}%`; kasten.classList.toggle('gut', Math.abs(n.cent) <= 5);
  }

  knoepfe();
  return {
    takt(t, dt, neu) {
      if (mic && !mic.lebt()) mikroZu();
      const rate = mic ? micSr : sr;
      if (!ctx.ruhig) simZeit = t;
      if (!S.fest || neu) {
        if (!S.fest) { if (mic) mic.lies(puffer); else erzeuge(signal(), rate, GR, simZeit % 100, puffer); }
      }
      quelle = S.fest ? anzeigeBild : puffer;
      if (neu) stand.t = -1;
      if (t - stand.t > 0.09 || stand.t < 0) {
        stand.t = t;
        db = spektrum(quelle.subarray(GR - FFT));
        spitzenListe = spitzen(db, rate, { anzahl: 6, ab: -65, unter: S.rausch && !mic ? 6 : 34 });
        if (S.rausch && !mic) spitzenListe = [];
        const g = grundton(quelle.subarray(GR - MPM), rate, { leise: mic ? 0.006 : 0.004 });
        // ruhige Anzeige: Median der letzten Messungen
        if (g) { if (liste.length && Math.abs(Math.log2(g.f / liste.at(-1))) > 0.04) liste = []; liste.push(g.f); if (liste.length > 5) liste.shift(); ton0 = { f: [...liste].sort((a, b) => a - b)[liste.length >> 1] }; }
        else { liste = []; ton0 = null; }
        werte();
        if (mic && ton0 && note(ton0.f).midi % 12 === 9 && Math.abs(note(ton0.f).cent) <= 15) { seitA ||= t; if (t - seitA > 1) loesen('sing'); } else seitA = 0;
      }
      scope(rate); spek(rate);
    },
    taste(e) {
      const i = TASTEN.indexOf(e.code);
      if (e.key === ' ') { if (!e.repeat) spielen(); return true; }
      if (e.code === 'KeyP') { fest(); return true; }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { if (e.target.closest?.('input[type="range"]')) return false; S.bsp = ''; freq(S.wahl, S[S.wahl].f + (e.key === 'ArrowRight' ? 1 : -1) * (e.shiftKey ? 10 : 1)); return true; }
      if (i >= 0 && !e.shiftKey) { if (!e.repeat) taste_(12 * (S.oktave + 1) + i); return true; }
      return false;
    },
    pause() { spielen(false); mikroZu(); },
    weg() { weg = true; aus(); mic?.zu(); mic = null; haupt.classList.remove('sn-voll'); },
  };
}
