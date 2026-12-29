// Wellenwanne: Wellen in zwei Dimensionen. Rechnung in wellenwanne-physik.js, Rechenwerke in
// wellenwanne-motor.js, fertige Aufbauten in wellenwanne-beispiele.js. Hier: Bedienung und Überlagerung.
import { icon, de, $, $$ } from '../../gemeinsam/nawi/js/kern.js';
import { DX, C, DT, RAND, ort, beitrag, frequenz, gang, knotenlinien, strich, material as ausbreiten } from './wellenwanne-physik.js';
import { motor } from './wellenwanne-motor.js';
import { BEISPIELE } from './wellenwanne-beispiele.js';

const VERH_START = 12;                       // cm/s im flachen Wasser
const WERKZEUGE = [
  ['tropfen', 'Tropfen', '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>'],
  ['quelle', 'Quelle', '<circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 7.5a6.4 6.4 0 0 1 0 9M4.6 4.6a10.5 10.5 0 0 0 0 14.8M19.4 4.6a10.5 10.5 0 0 1 0 14.8"/>'],
  ['wand', 'Wand', '<path d="M4 20 20 4" stroke-width="4.5"/>'],
  ['flach', 'Flach', '<path d="M3 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 19h18M6 15h.01M12 15h.01M18 15h.01"/>'],
  ['radier', 'Radieren', '<path d="m7 21-4-4a2 2 0 0 1 0-2.8L13.2 4a2 2 0 0 1 2.8 0l4 4a2 2 0 0 1 0 2.8L9.800 21H20M9 8.500l7 7"/>'],
  ['messen', 'Messen', '<path d="M3 12h3l3-8 4 16 3-11 2 3h3"/>'],
];
const PINSEL = { fein: 0.2, mittel: 0.5, breit: 1.2 };
const ANSICHTEN = [['wasser', 'Wasser'], ['farbe', 'Berg und Tal'], ['staerke', 'Stärke']];

const CSS = `
.ww { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; color: var(--text); }
.ww-chips { display: flex; gap: 5px; overflow-x: auto; scrollbar-width: none; margin: 0; padding: 1px; }
.ww-chips::-webkit-scrollbar { display: none; }
.ww-chips button { flex: none; min-height: 40px; padding: 0 10px; border-radius: 12px; border: 1px solid var(--linie-stark); background: var(--flaeche); font: 650 13.5px Inter, sans-serif; color: var(--text); }
.ww-chips button.an { background: var(--text); border-color: var(--text); color: var(--flaeche); }
.ww-haupt { min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.ww-buehne { position: relative; overflow: hidden; border-radius: 18px; background: var(--hell); height: 520px; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
.ww-buehne canvas { position: absolute; display: block; }
.ww-welle { border-radius: 14px; }
.ww-oben { left: 0; top: 0; cursor: crosshair; touch-action: none; }
.ww-buehne:focus-visible { outline: 2px solid var(--fach); outline-offset: 2px; }
.ww-knoepfe { position: absolute; top: 8px; right: 8px; display: flex; gap: 4px; }
.ww-knoepfe button { display: grid; place-items: center; width: 40px; height: 40px; padding: 0; border-radius: 12px; background: color-mix(in srgb, var(--flaeche) 88%, transparent); color: var(--text); box-shadow: 0 1px 4px rgba(15, 23, 42, .18); }
.ww-knoepfe button:disabled { display: none; }
.ww-knoepfe .ic { width: 19px; height: 19px; }
.ww-leiste { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 2px; padding: 3px; border-radius: 16px; background: var(--hell); }
.ww-leiste button { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-height: 54px; padding: 0; border-radius: 13px; font: 650 11.5px Inter, sans-serif; color: var(--grau); }
.ww-leiste .ic { width: 22px; height: 22px; }
.ww-leiste button.an { background: var(--flaeche); color: var(--text); box-shadow: 0 1px 3px rgba(15, 23, 42, .18); }
.ww-seite { display: flex; flex-direction: column; min-width: 0; font-size: 14px; }
.ww-block { padding: 12px 2px; border-top: 1px solid var(--linie); }
.ww-block:first-child { border-top: 0; padding-top: 2px; }
.ww-block:empty, .ww-block[hidden] { display: none; }
.ww-zeile { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }
.ww-zeile + .ww-zeile, .ww-block .sim-regler + .sim-regler, .ww-zeile + .sim-regler, .sim-regler + .ww-zeile, .ww-block .stufen + .sim-regler { margin-top: 10px; }
.ww-block .sim-regler { display: block; }
.ww-block .stufen > * { min-height: 40px; }
.ww-block .knopf { min-height: 40px; }
.ww-hinweis { margin: 0; color: var(--grau); line-height: 1.45; }
.ww-titel { font-weight: 700; margin-right: auto; }
.ww-auftrag { display: flex; gap: 10px; align-items: flex-start; line-height: 1.45; }
.ww-auftrag > i { flex: none; display: grid; place-items: center; width: 24px; height: 24px; margin-top: -1px; border-radius: 50%; border: 2px solid var(--linie-stark); }
.ww-auftrag.ok > i { background: var(--z-gruen); border-color: var(--z-gruen); color: var(--flaeche); }
.ww-auftrag .ic { width: 15px; height: 15px; }
.ww-auftrag small { display: block; margin-top: 3px; font-size: 13.5px; color: var(--grau); }
.ww-auftrag b { display: block; font-size: 12.5px; color: var(--grau); }
.ww-mess { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; font-variant-numeric: tabular-nums; }
.ww-mess dt { font-weight: 800; } .ww-mess dd { margin: 0; }
.ww-theorie { margin: 8px 0 0; color: var(--grau); line-height: 1.45; }
.ww-haken { display: flex; align-items: center; gap: 8px; min-height: 40px; font-weight: 600; cursor: pointer; }
.ww-haken input { width: 19px; height: 19px; margin: 0; accent-color: var(--fach); }
@media (min-width: 900px) {
  .ww { grid-template-columns: minmax(0, 1fr) 300px; column-gap: 20px; }
  .ww-chips { grid-column: 1 / 3; flex-wrap: wrap; }
  .ww-seite { grid-column: 2; }
}
@media (max-width: 599px) { .ww { margin: 0 -14px; } .ww-chips { padding: 1px 10px; } .ww-haupt { padding: 0 6px; } .ww-seite { padding: 0 14px; } }
.ww-voll { position: fixed; inset: 0; z-index: 1500; margin: 0; padding: 8px; overflow: auto; background: var(--flaeche); align-content: start; grid-auto-rows: max-content; }
.ww-voll .ww-chips { flex-wrap: nowrap; padding: 1px; }
.ww-voll .ww-haupt { padding: 0; }
@media (min-width: 900px) { .ww-voll { grid-template-rows: auto minmax(0, 1fr); } .ww-voll .ww-seite { min-height: 0; overflow: auto; } }
.ww-offen { overflow: hidden; }
`;

export default (el) => {
  const stil = document.createElement('style'); stil.textContent = CSS; document.head.append(stil);
  const box = document.createElement('div'); box.className = 'ww';
  const knopf = (a, ic, name) => `<button type="button" data-a="${a}" aria-label="${name}" title="${name}">${icon(ic)}</button>`;
  box.innerHTML = `
    <div class="ww-chips" role="group" aria-label="Beispiele">${BEISPIELE.map((b) => `<button type="button" data-b="${b.id}">${b.titel}</button>`).join('')}</div>
    <div class="ww-haupt">
      <div class="ww-buehne" tabindex="0" role="application" aria-label="Wellenwanne. Pfeiltasten bewegen das Kreuz oder die gewählte Quelle, Eingabetaste wendet das Werkzeug an.">
        <canvas class="ww-oben"></canvas>
        <div class="ww-knoepfe">${knopf('lauf', 'pause', 'Anhalten')}${knopf('glatt', '<path d="M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 16h18"/>', 'Wasser glätten')}${knopf('zurueck', '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>', 'Rückgängig')}${knopf('neu', 'nochmal', 'Beispiel neu starten')}${knopf('gross', 'gross', 'Vollbild')}</div>
      </div>
      <div class="ww-leiste" role="radiogroup" aria-label="Werkzeug">${WERKZEUGE.map(([id, n, p]) => `<button type="button" role="radio" data-w="${id}">${icon(p)}<span>${n}</span></button>`).join('')}</div>
    </div>
    <div class="ww-seite">
      <div class="ww-block" data-t="kontext"></div>
      <div class="ww-block" data-t="beispiel"></div>
      <div class="ww-block" data-t="auftrag" aria-live="polite"></div>
      <div class="ww-block" data-t="mess"></div>
      <div class="ww-block">
        <div class="ww-zeile"><div class="stufen" role="radiogroup" aria-label="Ansicht">${ANSICHTEN.map(([k, n]) => `<button type="button" role="radio" data-v="${k}">${n}</button>`).join('')}</div>
        <label class="ww-haken"><input type="checkbox" data-r="theorie">Theorie zeigen</label></div>
        <p class="ww-theorie" data-t="theorie" hidden></p>
      </div>
      <div class="ww-block">
        <label class="sim-regler"><span>Wellenlänge<b data-z="lam"></b></span><input type="range" data-r="lam" min="1" max="4" step="0.1"></label>
        <label class="sim-regler"><span>Dämpfung<b data-z="daempf"></b></span><input type="range" data-r="daempf" min="0" max="2" step="0.05"></label>
        <label class="sim-regler"><span>Tempo im flachen Wasser<b data-z="flach"></b></span><input type="range" data-r="flach" min="8" max="18" step="1" value="${VERH_START}"></label>
        <div class="ww-zeile"><span class="ww-titel">Zeitlupe</span><div class="stufen" role="radiogroup" aria-label="Zeitlupe">${[10, 5, 2].map((z) => `<button type="button" role="radio" data-zl="${z}">${z}×</button>`).join('')}</div></div>
      </div>
    </div>`;
  el.append(box);

  const buehne = $('.ww-buehne', box), oben = $('.ww-oben', box), ox = oben.getContext('2d');
  const teil = (n) => $(`[data-t="${n}"]`, box);
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const z = { bsp: null, vari: '', wert: 0, lam: 1.5, daempf: 0.2, flach: VERH_START, zeitlupe: 5, ansicht: 'wasser', theorie: false, werkzeug: 'tropfen', pinsel: 'mittel', linie: false, neuArt: 'punkt', lauf: !ruhig };
  let m = null, welle = null, W = 24, H = 25, k = 20, ox0 = 0, oy0 = 0, sw = 0, sh = 0, dpr = 1;
  let t = 0, quellen = [], sonden = [], ops = [], wahl = null, grund = null, vorlauf = 0, vorher = 0, fest = true, gemalt = false;
  let regen = null, tropfZeit = null, loesung = null, seit = 0, vorherWert = 0, kreuz = null, zug = null, voll = false, uhr = 0, zuletzt = performance.now(), sichtbar = true, weg = false, neuZeichnen = true, rest = 0, takte = 0;
  const F = {};

  /* ---------- Farben ---------- */
  const hex = document.createElement('canvas').getContext('2d');
  const rgb = (farbe) => { hex.canvas.width = hex.canvas.height = 1; hex.fillStyle = '#888'; hex.fillStyle = farbe; hex.fillRect(0, 0, 1, 1); return [...hex.getImageData(0, 0, 1, 1).data].slice(0, 3).map((v) => v / 255); };
  const misch = (a, b, x) => a.map((v, i) => v + (b[i] - v) * x);
  let wasserFarben = {}, dunkel = false;
  function farben() {
    const st = getComputedStyle(document.documentElement), v = (n) => st.getPropertyValue(n).trim() || '#888';
    for (const [n, q] of Object.entries({ text: '--text', grau: '--grau', karte: '--flaeche', hell: '--hell', linie: '--linie-stark', a: '--z-orange', b: '--z-violett', fach: '--fach' })) F[n] = v(q);
    const fl = rgb(F.karte), blau = rgb(v('--z-blau')), wasser = rgb(v('--z-wasser')), orange = rgb(v('--z-orange')), weiss = [1, 1, 1], schwarz = [0, 0, 0];
    dunkel = fl[0] + fl[1] + fl[2] < 1.5;
    wasserFarben = {
      uTief: dunkel ? misch(misch(fl, blau, 0.12), schwarz, 0.4) : misch(blau, [0.02, 0.2, 0.36], 0.45),
      uHell: dunkel ? misch(fl, [0.2, 0.62, 0.86], 0.6) : misch(wasser, [0.45, 0.88, 0.93], 0.55),
      uGlanz: dunkel ? [0.66, 0.92, 1] : [0.94, 1, 1],
      uSand: rgb(v('--z-gelb')), uWand: dunkel ? misch(rgb(F.text), fl, 0.12) : rgb(F.text),
      uBerg: orange, uTal: blau, uNull: fl,
      uS1: blau, uS2: dunkel ? misch(wasser, weiss, 0.7) : misch(blau, schwarz, 0.72),
    };
    neuZeichnen = true;
  }

  /* ---------- Gitter und Größe ---------- */
  function masse() {
    const r = Math.min(1.75, Math.max(1.15, Math.max(sw, sh) / Math.min(sw, sh))), la = Math.sqrt(600 * r), lq = 600 / la;
    const [a, b] = sw >= sh ? [la, lq] : [lq, la];
    return [Math.round(a / DX), Math.round(b / DX)];
  }
  function baueMotor(nx, ny, nurCpu = !!window.__wwCPU) {
    m?.weg(); welle?.remove();
    const neuesBild = () => { const c = document.createElement('canvas'); c.className = 'ww-welle'; buehne.prepend(c); return c; };
    welle = neuesBild();
    m = motor(welle, nx, ny, nurCpu);
    W = nx * DX; H = ny * DX;
    welle.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (weg || !welle.isConnected) return; baueMotor(nx, ny, true); lade(z.bsp.id, z.vari); });
  }
  function platz() {
    if (!voll) {
      const oberkante = Math.max(0, buehne.getBoundingClientRect().top + scrollY);
      const h = innerWidth >= 900 ? Math.min(820, Math.max(440, innerHeight - oberkante - 80)) : Math.min(760, Math.max(360, innerHeight - Math.min(oberkante, 260) - 70));
      buehne.style.height = `${Math.round(h)}px`;
    } else {
      const chips = $('.ww-chips', box).offsetHeight;
      buehne.style.height = `${Math.max(300, innerHeight - chips - 62 - 34)}px`;
    }
    sw = buehne.clientWidth; sh = buehne.clientHeight;
  }
  function passeEin() {
    if (!m || !sw) return;
    k = Math.min(sw / W, sh / H); ox0 = (sw - W * k) / 2; oy0 = (sh - H * k) / 2;
    dpr = Math.min(2, devicePixelRatio || 1);
    const zf = m.art === 'cpu' ? 1 : dpr;
    Object.assign(welle.style, { left: `${ox0}px`, top: `${oy0}px`, width: `${W * k}px`, height: `${H * k}px` });
    welle.width = Math.round(W * k * zf); welle.height = Math.round(H * k * zf);
    oben.style.width = `${sw}px`; oben.style.height = `${sh}px`; oben.width = Math.round(sw * dpr); oben.height = Math.round(sh * dpr);
    neuZeichnen = true;
  }

  /* ---------- Beispiel laden ---------- */
  const werkbank = () => { const quer = W >= H, La = quer ? W : H, Lq = quer ? H : W; return { quer, La, Lq }; };
  let bankAkt = null;
  function baueAuf() {
    // Grundaufbau des Beispiels, darüber alles, was selbst gemalt wurde
    const f = m.f; f.wand.fill(0); f.flach.fill(0);
    const erg = z.bsp.baue(f, bankAkt, z.wert, z.vari);
    grund = erg;
    for (const o of ops) male(o);
    materialNeu();
    return erg;
  }
  function male(o) {
    const f = m.f, [x1, y1, x2, y2] = o.p;
    if (o.art !== 'flach') strich(f.wand, f.nx, f.ny, x1, y1, x2, y2, o.r, o.art === 'wand' ? 1 : 0);
    if (o.art !== 'wand') strich(f.flach, f.nx, f.ny, x1, y1, x2, y2, o.r, o.art === 'flach' ? 1 : 0);
  }
  const materialNeu = () => { m.material(); ausbreiten(m.f, z.flach / C); neuZeichnen = true; };

  // Die Bank rechnet längs/quer (cm) auf x/y um, die Beispiele kennen nur längs/quer
  function bank() {
    const { quer, La, Lq } = werkbank(), xy = (a, q) => (quer ? [a, q] : [q, a]), aq = (x, y) => (quer ? [x, y] : [y, x]);
    const b = { W, H, La, Lq, quer, xy, aq, P: (a, q) => { const [x, y] = xy(a, q); return { x, y }; } };
    b.gerade = (a, q1 = -4, q2 = Lq + 4, mehr = {}) => { const [x, y] = xy(a, q1), [x2, y2] = xy(a, q2); return { art: 'gerade', x, y, x2, y2, ...mehr }; };
    b.punkt = (a, q, mehr = {}) => ({ art: 'punkt', ...b.P(a, q), ...mehr });
    return b;
  }
  function lade(id, vari) {
    const bsp = BEISPIELE.find((b) => b.id === id) || BEISPIELE[0];
    if (sw) { const [nx, ny] = masse(); if (!m || Math.abs(nx - m.nx) > 8 || Math.abs(ny - m.ny) > 8) baueMotor(nx, ny); }
    z.bsp = bsp; z.vari = vari || bsp.varianten?.[0][0] || '';
    z.lam = bsp.lam; z.daempf = bsp.daempf; z.wert = bsp.regler?.wert ?? 0; z.flach = VERH_START;
    bankAkt = bank(); ops = []; t = 0; rest = 0; wahl = null; kreuz = null; loesung = null; seit = 0; fest = true; gemalt = false; tropfZeit = null;
    const erg = baueAuf();
    quellen = erg.quellen.map((q) => ({ f: C / z.lam, phase: 0, ...q }));
    sonden = erg.sonden.map((p) => ({ x: p.x, y: p.y, spur: [], a: 0 }));
    regen = bsp.regen && !ruhig ? { naechster: 0, n: 0 } : null;
    z.werkzeug = bsp.werkzeug || 'tropfen';
    m.leeren(); passeEin();
    // Vorlauf, damit sofort ein fertiges Bild entsteht
    vorlauf = quellen.length ? Math.round(((werkbank().La / C) * 1.5 + (bsp.id === 'hafen' ? 1.5 : 0)) / DT) : 0;
    vorherWert = 0;
    if (ruhig) { while (vorlauf > 0) rechne(Math.min(100, vorlauf), true); if (bsp.regen) { for (const [a, b] of [[0.3, 0.35], [0.62, 0.66]]) m.tropfen(a * m.nx + RAND, b * m.ny + RAND, -1.6, 3); rechne(120); } }
    zeigeSeite();
    for (const b of $$('[data-b]', box)) { b.classList.toggle('an', b.dataset.b === bsp.id); b.setAttribute('aria-pressed', b.dataset.b === bsp.id); }
    const an = $(`[data-b="${bsp.id}"]`, box), leiste = an.parentElement;
    if (an.offsetLeft < leiste.scrollLeft || an.offsetLeft + an.offsetWidth > leiste.scrollLeft + leiste.clientWidth) leiste.scrollLeft = an.offsetLeft - 12;
    neuZeichnen = true;
  }

  /* ---------- Rechnen ---------- */
  const aktiv = (zeit) => quellen.map((q) => beitrag(q, zeit));
  function rechne(n, vor = false) {
    if (n <= 0) return;
    const t0 = t;
    m.rechne(n, { verh: z.flach / C, daempf: z.daempf }, (i) => aktiv(t0 + (i + 1) * DT));
    t += n * DT; neuZeichnen = true;
    if (vor) { vorlauf -= n; if (vorlauf <= 0) { messen(); vorherWert = sonden[0]?.a || 0; for (const s of sonden) s.spur = []; } }
  }
  const zelle = (p) => [Math.min(m.nx - 1, Math.max(0, Math.floor(p.x / DX))), Math.min(m.ny - 1, Math.max(0, Math.floor(p.y / DX)))];
  function messen() {
    for (const s of sonden) {
      const [u, e] = m.lese(...zelle(s));
      s.u = u; s.a = Math.sqrt(2 * Math.max(0, e)); s.spur.push([t, u]);
      while (s.spur.length && s.spur[0][0] < t - 1.2) s.spur.shift();
    }
    // Laufzeit eines Tropfens: Zeit bis zum größten Ausschlag am Messpunkt
    if (tropfZeit && sonden.length) {
      const s = sonden[0], r = Math.hypot(s.x - tropfZeit.x, s.y - tropfZeit.y), dauer = t - tropfZeit.t;
      if (Math.abs(s.u) > tropfZeit.max) { tropfZeit.max = Math.abs(s.u); tropfZeit.bei = dauer; }
      if (dauer > r / C + 0.12) {
        if (r >= 4 && tropfZeit.max > 0.02 && z.bsp.aufgabe.art === 'laufzeit') { loesung = `${de(r, 1)} cm in ${de(tropfZeit.bei, 2)} s, also etwa ${de(r / tropfZeit.bei, 0)} cm/s. Eingestellt sind ${C} cm/s.`; zeigeAuftrag(); }
        tropfZeit = null;
      }
    }
  }

  /* ---------- Seitenleiste ---------- */
  const aufgabe = () => (z.bsp.aufgabe.text ? z.bsp.aufgabe : z.bsp.aufgabe[z.vari]);
  const stufen = (name, attr, werte, an) => `<div class="stufen" role="radiogroup" aria-label="${name}">${werte.map(([k2, n]) => `<button type="button" role="radio" data-${attr}="${k2}" class="${k2 === an ? 'aktiv' : ''}" aria-checked="${k2 === an}">${n}</button>`).join('')}</div>`;
  const regler = (id, name, min, max, schritt, wert, text) => `<label class="sim-regler"><span>${name}<b data-z="${id}">${text}</b></span><input type="range" data-r="${id}" min="${min}" max="${max}" step="${schritt}" value="${wert}"></label>`;
  const quelleText = { f: (q) => `${de(q.f, 1)} Hz`, phase: (q) => `${de(q.phase || 0, 0)}°`, v: (q) => `${de(q.v || 0, 2)} · c` };
  function zeigeKontext() {
    const k2 = teil('kontext'), q = wahl?.art === 'quelle' ? quellen[wahl.i] : null;
    let h = '';
    if (q) {
      h = `<div class="ww-zeile"><span class="ww-titel">Quelle ${wahl.i + 1}</span>${stufen('Form', 'qa', [['punkt', 'Punkt'], ['gerade', 'Gerade']], q.art)}</div>
        ${regler('qf', 'Frequenz', 4, 20, 0.1, q.f, quelleText.f(q))}
        ${regler('qphase', 'Phase', 0, 360, 15, q.phase || 0, quelleText.phase(q))}
        ${q.art === 'punkt' ? regler('qv', 'Fahrtempo', 0, 1.5, 0.05, q.v || 0, quelleText.v(q)) : ''}
        <div class="ww-zeile"><label class="ww-haken"><input type="checkbox" data-r="qtakt"${q.takt ? ' checked' : ''}>Einzelne Stöße</label><button type="button" class="knopf leise" data-a="loesche">Entfernen</button><button type="button" class="knopf still" data-a="fertig">Fertig</button></div>`;
    } else if (['wand', 'flach', 'radier'].includes(z.werkzeug)) {
      h = `<div class="ww-zeile">${stufen('Pinsel', 'pi', [['fein', 'Fein'], ['mittel', 'Mittel'], ['breit', 'Breit']], z.pinsel)}${stufen('Form', 'li', [['frei', 'Frei'], ['gerade', 'Lineal']], z.linie ? 'gerade' : 'frei')}</div>`;
    } else if (z.werkzeug === 'quelle') {
      h = `<div class="ww-zeile">${stufen('Neue Quelle', 'na', [['punkt', 'Punkt'], ['gerade', 'Gerade']], z.neuArt)}<p class="ww-hinweis">Aufs Wasser tippen. Antippen zum Einstellen, ziehen zum Verschieben.</p></div>`;
    } else if (z.werkzeug === 'messen') h = '<p class="ww-hinweis">Tippe aufs Wasser. Zwei Messpunkte sind möglich.</p>';
    else h = '<p class="ww-hinweis">Tippe oder wische übers Wasser.</p>';
    k2.innerHTML = h;
    for (const b of $$('[data-w]', box)) { const an = b.dataset.w === z.werkzeug; b.classList.toggle('an', an); b.setAttribute('aria-checked', an); }
  }
  function zeigeBeispiel() {
    const r = z.bsp.regler, mitR = r && (!r.nur || r.nur === z.vari);
    teil('beispiel').innerHTML = `${z.bsp.varianten ? `<div class="ww-zeile">${stufen('Aufbau', 'va', z.bsp.varianten, z.vari)}</div>` : ''}${mitR ? regler('wert', r.name, r.min, r.max, r.schritt, z.wert, wertText()) : ''}`;
  }
  const wertText = () => `${de(z.wert, 2)}${z.bsp.regler.einheit === '°' ? '°' : ` ${z.bsp.regler.einheit}`}`;
  function zeigeAuftrag() {
    const a = aufgabe();
    teil('auftrag').innerHTML = `<div class="ww-auftrag${loesung ? ' ok' : ''}"><i>${loesung ? icon('ok') : ''}</i><div><b>${loesung ? 'Geschafft' : 'Probier das'}</b>${a.text}${loesung ? `<small>${loesung}</small>` : ''}</div></div>`;
  }
  const paar = () => {
    if (z.bsp.id === 'doppelspalt') return { ...z.bsp.paar(bankAkt, z.wert), ab: 7 };
    const p = quellen.filter((q) => q.art === 'punkt' && !q.v);
    if (p.length !== 2 || Math.abs(p[0].f - p[1].f) > 0.05 || quellen.length !== 2 || p[0].takt || p[1].takt) return null;
    return { a: p[0], b: p[1], f: p[0].f };
  };
  function gangBei(p) {
    const pa = paar(); if (!pa) return null;
    if (pa.ab && bankAkt.aq(p.x, p.y)[0] < pa.ab + 0.3) return null;
    return gang(p, pa.a, pa.b, C / (pa.f || quellen[0]?.f || C / z.lam));
  }
  let messAlt = '';
  function zeigeMess() {
    const h = sonden.length ? `<dl class="ww-mess">${sonden.map((s, i) => {
      const jetzt = frequenz(s.spur); if (jetzt) { s.fr = jetzt; s.frT = t; }
      const fr = t - s.frT < 2 ? s.fr : null, g = gangBei(s), r = g === null ? null : Math.abs(g) % 1;
      return `<dt style="color:${i ? F.b : F.a}">${'AB'[i]}</dt><dd>${fr ? `f = ${de(fr, 1)} Hz, ` : ''}Stärke ${de(Math.round(s.a * 100) / 100, 2)}${g === null ? '' : `<br>Wegunterschied ${de(Math.abs(g), 1)} λ: ${r < 0.15 || r > 0.85 ? 'Verstärkung' : Math.abs(r - 0.5) < 0.15 ? 'Auslöschung' : 'dazwischen'}`}</dd>`;
    }).join('')}</dl>` : '';
    if (h !== messAlt) teil('mess').innerHTML = messAlt = h;
  }
  let theorie = null;
  function rechneTheorie() {
    const lam = C / (quellen[0]?.f || C / z.lam), verh = z.flach / C;
    let th = z.bsp.theorie ? z.bsp.theorie(bankAkt, z.wert, lam, z.vari, verh) : null;
    const pa = paar();
    if (pa) {
      const teile = knotenlinien(pa.a, pa.b, C / (pa.f || quellen[0]?.f || C / z.lam)).map((p) => ({ art: 'linie', strich: true, p: pa.ab ? p.filter(([x, y]) => bankAkt.aq(x, y)[0] > pa.ab) : p }));
      th = { teile, text: 'Gestrichelt: Ruhelinien. Dort ist ein Weg um eine halbe, anderthalb, zweieinhalb … Wellenlängen länger.' };
    }
    return th;
  }
  function zeigeSeite() {
    zeigeKontext(); zeigeBeispiel(); zeigeAuftrag(); messAlt = null; zeigeMess(); zeigeTheorie();
    for (const [n, v] of [['lam', z.lam], ['daempf', z.daempf], ['flach', z.flach]]) $(`[data-r="${n}"]`, box).value = v;
    zeigeZahlen();
  }
  function zeigeZahlen() {
    $('[data-z="lam"]', box).textContent = `${de(z.lam, 1)} cm · ${de(C / z.lam, 1)} Hz`;
    $('[data-z="daempf"]', box).textContent = z.daempf ? de(z.daempf, 2) : 'keine';
    $('[data-z="flach"]', box).textContent = `${de(z.flach)} statt ${C} cm/s`;
    for (const b of $$('[data-v]', box)) { const an = b.dataset.v === z.ansicht; b.classList.toggle('aktiv', an); b.setAttribute('aria-checked', an); }
    for (const b of $$('[data-zl]', box)) { const an = +b.dataset.zl === z.zeitlupe; b.classList.toggle('aktiv', an); b.setAttribute('aria-checked', an); }
    $('[data-r="theorie"]', box).checked = z.theorie;
    $('[data-a="zurueck"]', box).disabled = !ops.length;
    const l = $('[data-a="lauf"]', box); l.innerHTML = icon(z.lauf ? 'pause' : 'play'); l.title = z.lauf ? 'Anhalten' : 'Weiter'; l.setAttribute('aria-label', l.title);
  }
  function zeigeTheorie() {
    theorie = z.theorie ? rechneTheorie() : null;
    const p = teil('theorie'); p.hidden = !z.theorie; p.textContent = theorie?.text || (z.theorie ? 'Zu diesem Aufbau gibt es keine einfache Formel.' : '');
    neuZeichnen = true;
  }

  /* ---------- Überlagerung ---------- */
  const X = (x) => ox0 + x * k, Y = (y) => oy0 + y * k;
  const zug2 = (p, farbe, dicke, strichel) => {
    if (p.length < 2) return;
    ox.beginPath(); p.forEach(([x, y], i) => (i ? ox.lineTo(x, y) : ox.moveTo(x, y)));
    ox.setLineDash(strichel ? [7, 6] : []); ox.lineCap = 'round'; ox.lineJoin = 'round';
    ox.strokeStyle = F.karte; ox.globalAlpha = 0.75; ox.lineWidth = dicke + 2.5; ox.stroke();
    ox.strokeStyle = farbe; ox.globalAlpha = 1; ox.lineWidth = dicke; ox.stroke(); ox.setLineDash([]);
  };
  const schrift = (s, x, y, { farbe = F.text, gr = 12.5, aus = 'center', grund: g = true } = {}) => {
    ox.font = `700 ${gr}px Inter, system-ui, sans-serif`; ox.textAlign = aus; ox.textBaseline = 'middle';
    if (g) { const w = ox.measureText(s).width, x0 = aus === 'center' ? x - w / 2 : aus === 'right' ? x - w : x; ox.fillStyle = F.karte; ox.globalAlpha = 0.85; ox.beginPath(); ox.roundRect(x0 - 5, y - gr * 0.8, w + 10, gr * 1.6, 6); ox.fill(); ox.globalAlpha = 1; }
    ox.fillStyle = farbe; ox.fillText(s, x, y);
  };
  const kreis = (x, y, r, fuell, rand = F.karte, dicke = 2.5) => { ox.beginPath(); ox.arc(x, y, r, 0, 7); if (fuell) { ox.fillStyle = fuell; ox.fill(); } if (rand) { ox.strokeStyle = rand; ox.lineWidth = dicke; ox.stroke(); } };
  function griffe(q) { if (q.art !== 'gerade') { const o = ort(q, t); return [[o.x, o.y]]; }
    // Griffe der geraden Quelle liegen im sichtbaren Teil
    const innen = (s) => { const x = q.x + (q.x2 - q.x) * s, y = q.y + (q.y2 - q.y) * s; return x >= 0 && x <= W && y >= 0 && y <= H; };
    let a = 0, b = 1; while (a < 1 && !innen(a)) a += 0.01; while (b > 0 && !innen(b)) b -= 0.01;
    const l = Math.hypot(q.x2 - q.x, q.y2 - q.y) || 1, e = Math.min(0.3, 1.3 / l), p = (s) => [q.x + (q.x2 - q.x) * s, q.y + (q.y2 - q.y) * s];
    return [p((a + b) / 2), p(Math.min(b, a + e)), p(Math.max(a, b - e))];
  }
  function zeichneOben() {
    ox.setTransform(dpr, 0, 0, dpr, 0, 0); ox.clearRect(0, 0, sw, sh);
    ox.save(); ox.beginPath(); ox.roundRect(ox0, oy0, W * k, H * k, 14); ox.clip();
    if (theorie) {
      for (const s of theorie.teile) {
        if (s.art === 'punkt') { const [x, y] = s.p; kreis(X(x), Y(y), 6, null, F.karte, 5); kreis(X(x), Y(y), 6, null, F.text, 2.5); schrift(s.t, X(x), Y(y) - 19); }
        else if (s.art === 'text') schrift(s.t, X(s.p[0]), Y(s.p[1]));
        else {
          const p = s.p.map(([x, y]) => [X(x), Y(y)]); zug2(p, F.text, s.art === 'pfeil' ? 2.5 : 1.8, s.strich);
          if (s.art === 'pfeil') { const [[x1, y1], [x2, y2]] = p, w = Math.atan2(y2 - y1, x2 - x1), mx = x1 + (x2 - x1) * 0.62, my = y1 + (y2 - y1) * 0.62; zug2([[mx - 10 * Math.cos(w - 0.5), my - 10 * Math.sin(w - 0.5)], [mx, my], [mx - 10 * Math.cos(w + 0.5), my - 10 * Math.sin(w + 0.5)]], F.text, 2.5); }
        }
      }
      if (theorie.kegel) for (const q of quellen) if (q.v > 1) { const o = ort(q, t), w = ((q.richtung || 0) * Math.PI) / 180, l = Math.min(o.s || 0, 16); for (const s of [-1, 1]) { const a = w + Math.PI + s * theorie.kegel; zug2([[X(o.x), Y(o.y)], [X(o.x + l * Math.cos(a)), Y(o.y + l * Math.sin(a))]], F.text, 2, true); } }
    }
    quellen.forEach((q, i) => {
      const an = wahl?.art === 'quelle' && wahl.i === i, p = griffe(q);
      if (q.art === 'gerade') {
        zug2([[X(q.x), Y(q.y)], [X(q.x2), Y(q.y2)]], F.a, an ? 4 : 3, !an);
        kreis(X(p[0][0]), Y(p[0][1]), an ? 11 : 9, F.a);
        if (an) for (const [x, y] of p.slice(1)) kreis(X(x), Y(y), 8, F.karte, F.a, 3);
      } else {
        const x = X(p[0][0]), y = Y(p[0][1]);
        if (q.v) { const w = ((q.richtung || 0) * Math.PI) / 180, l = 16 + 20 * q.v; zug2([[x, y], [x + l * Math.cos(w), y + l * Math.sin(w)]], F.a, 3); zug2([[x + (l - 8) * Math.cos(w - 0.35), y + (l - 8) * Math.sin(w - 0.35)], [x + l * Math.cos(w), y + l * Math.sin(w)], [x + (l - 8) * Math.cos(w + 0.35), y + (l - 8) * Math.sin(w + 0.35)]], F.a, 3); }
        if (an) kreis(x, y, 17, null, F.a, 2.5);
        kreis(x, y, 9, F.a);
      }
    });
    sonden.forEach((s, i) => { const x = X(s.x), y = Y(s.y), f = i ? F.b : F.a, an = wahl?.art === 'sonde' && wahl.i === i; kreis(x, y, an ? 15 : 11, null, F.karte, 6); kreis(x, y, an ? 15 : 11, null, F.text, 2.5); kreis(x, y, 2.5, F.text, null); schrift('AB'[i], x + 18, y - 14, { farbe: f }); });
    if (zug?.art === 'linie') zug2([[X(zug.x0), Y(zug.y0)], [X(zug.x), Y(zug.y)]], z.werkzeug === 'radier' ? F.grau : F.text, 3, true);
    if (zug?.art === 'male' && z.werkzeug === 'radier') kreis(X(zug.x), Y(zug.y), PINSEL[z.pinsel] * k, null, F.text, 1.5);
    if (kreuz) { const x = X(kreuz.x), y = Y(kreuz.y); zug2([[x - 14, y], [x + 14, y]], F.text, 2); zug2([[x, y - 14], [x, y + 14]], F.text, 2); }
    ox.restore();
    spur();
    // Maßstab und Zeit
    const l = 5 * k, mx = ox0 + W * k - 14 - l, my = oy0 + H * k - 16;
    zug2([[mx, my], [mx + l, my]], F.text, 3); zug2([[mx, my - 4], [mx, my + 4]], F.text, 2); zug2([[mx + l, my - 4], [mx + l, my + 4]], F.text, 2);
    schrift('5 cm', mx + l / 2, my - 13, { gr: 12 });
    schrift(`${de(t, 2).replace(/^(\d+)$/, '$1,00').replace(/,(\d)$/, ',$10')} s · ${z.zeitlupe}× langsamer`, ox0 + 14, oy0 + 22, { aus: 'left', gr: 11.5 });
  }
  // Schwingung an den Messpunkten über der Zeit
  function spur() {
    if (!sonden.length) return;
    const b = Math.min(W * k - 150, 340), h = 86, unten = !sonden.some((s) => Y(s.y) > oy0 + H * k - h - 30 && X(s.x) < ox0 + b + 30), x = ox0 + 8, y = unten ? oy0 + H * k - h - 8 : oy0 + 40;
    ox.fillStyle = F.karte; ox.globalAlpha = 0.9; ox.beginPath(); ox.roundRect(x, y, b, h, 12); ox.fill(); ox.globalAlpha = 1;
    const innen = b - 20, mitte = y + h / 2 + 3, max = Math.max(0.15, ...sonden.flatMap((s) => s.spur.map((p) => Math.abs(p[1])))), D = 0.8;
    ox.strokeStyle = F.linie; ox.lineWidth = 1; ox.beginPath(); ox.moveTo(x + 10, mitte); ox.lineTo(x + b - 10, mitte);
    for (let s = Math.ceil((t - D) / 0.2) * 0.2; s <= t; s += 0.2) { const px = x + 10 + ((s - (t - D)) / D) * innen; ox.moveTo(px, y + 20); ox.lineTo(px, y + h - 6); }
    ox.stroke();
    sonden.forEach((s, i) => {
      ox.beginPath(); let los = false;
      for (const [zeit, u] of s.spur) { if (zeit < t - D) continue; const px = x + 10 + ((zeit - (t - D)) / D) * innen, py = mitte - (u / max) * (h / 2 - 18); if (los) ox.lineTo(px, py); else { ox.moveTo(px, py); los = true; } }
      ox.strokeStyle = i ? F.b : F.a; ox.lineWidth = 2.2; ox.lineJoin = 'round'; ox.stroke();
    });
    schrift('Auslenkung, Strich alle 0,2 s', x + 10, y + 11, { aus: 'left', gr: 10.5, farbe: F.grau, grund: false });
  }
  function zeichne() {
    m.male({ art: ['wasser', 'farbe', 'staerke'].indexOf(z.ansicht), dunkel, k: (2 * Math.PI * DX) / z.lam, farben: wasserFarben });
    zeichneOben();
  }

  /* ---------- Ablauf ---------- */
  function takt(jetzt) {
    if (weg) return;
    uhr = requestAnimationFrame(takt);
    const dt = Math.min(0.05, (jetzt - zuletzt) / 1000 || 0); zuletzt = jetzt;
    if (!sichtbar || document.hidden || !m) return;
    if (vorlauf > 0) rechne(Math.min(vorlauf, m.art === 'gpu' ? 90 : 30), true);
    else if (z.lauf) {
      rest += dt / z.zeitlupe / DT;
      const n = Math.floor(rest); rest -= n;
      if (regen && t >= regen.naechster) {
        // Regentropfen in fester, gut verteilter Folge, bis selbst getippt wird
        const i = ++regen.n; m.tropfen(((i * 0.618) % 1) * 0.7 * m.nx + 0.15 * m.nx + RAND, ((i * 0.414) % 1) * 0.7 * m.ny + 0.15 * m.ny + RAND, -1.6, 3);
        regen.naechster = t + 0.55;
      }
      if (n) { rechne(n); messen(); }
    }
    takte++;
    if (takte % 12 === 0 && vorlauf <= 0) { zeigeMess(); pruefe(); }
    if (neuZeichnen) { neuZeichnen = false; zeichne(); }
  }
  function pruefe() {
    const a = aufgabe(); if (loesung || !a.pruefe) return;
    const s = sonden[0], laengs = (p) => bankAkt.aq(p.x, p.y)[0], quer = (p) => bankAkt.aq(p.x, p.y)[1];
    const text = a.pruefe({ wert: z.wert, lam: z.lam, verh: z.flach / C, sonde: s, gang: s ? gangBei(s) : null, fest, gemalt, vorher: vorherWert, punktquellen: quellen.filter((q) => q.art === 'punkt').length, laengs, quer, La: bankAkt.La, Lq: bankAkt.Lq });
    // erst gelten lassen, wenn es eine Weile so bleibt
    if (!text) { seit = 0; return; }
    if (!seit) seit = performance.now();
    if (performance.now() - seit > 1200) { loesung = text; zeigeAuftrag(); }
  }

  /* ---------- Eingriffe ---------- */
  function tropfen(x, y, a = -1.6) {
    m.tropfen(x / DX + RAND - 0.5, y / DX + RAND - 0.5, a, 3);
    regen = null; tropfZeit = { x, y, t, max: 0, bei: 0 }; neuZeichnen = true;
    if (!z.lauf) zeichne();
  }
  function neueQuelle(x, y) {
    if (quellen.length >= 8) return null;
    let q = { art: 'punkt', x, y, f: C / z.lam, phase: 0, ab: t };
    if (z.neuArt === 'gerade') { const b = bankAkt, a = b.aq(x, y)[0]; q = { ...q, ...b.gerade(a) }; }
    quellen.push(q); return q;
  }
  function neueSonde(x, y) {
    if (sonden.length >= 2) sonden.shift();
    sonden.push({ x, y, spur: [], a: 0 }); loesung = z.bsp.aufgabe.art === 'laufzeit' ? null : loesung; fest = false; tropfZeit = null;
    return sonden.length - 1;
  }
  const treffer = (px, py) => {
    const nah = (x, y) => Math.hypot(X(x) - px, Y(y) - py);
    let best = null, d = 24;
    sonden.forEach((s, i) => { if (nah(s.x, s.y) < d) { d = nah(s.x, s.y); best = { art: 'sonde', i, teil: 0 }; } });
    quellen.forEach((q, i) => griffe(q).forEach(([x, y], teil2) => { if (teil2 && !(wahl?.art === 'quelle' && wahl.i === i)) return; if (nah(x, y) < d) { d = nah(x, y); best = { art: 'quelle', i, teil: teil2 }; } }));
    return best;
  };
  function entferne(w) {
    if (w.art === 'quelle') quellen.splice(w.i, 1); else { sonden.splice(w.i, 1); fest = false; }
    wahl = null; zeigeKontext(); messAlt = null; zeigeMess(); if (z.theorie) zeigeTheorie(); neuZeichnen = true;
  }
  let strichNr = 0;
  function malStrich(x1, y1, x2, y2) {
    const o = { art: z.werkzeug === 'radier' ? 'weg' : z.werkzeug, p: [x1, y1, x2, y2], r: z.werkzeug === 'wand' ? PINSEL[z.pinsel] * 0.6 : PINSEL[z.pinsel] * (z.werkzeug === 'flach' ? 2 : 1.4), nr: strichNr };
    ops.push(o); male(o); materialNeu(); if (o.art !== 'weg') gemalt = true;
    $('[data-a="zurueck"]', box).disabled = false;
  }
  function rueckgaengig() {
    if (!ops.length) return;
    const nr = ops.at(-1).nr; while (ops.length && ops.at(-1).nr === nr) ops.pop();
    gemalt = ops.some((o) => o.art !== 'weg'); baueAuf(); zeigeZahlen();
  }
  function verschiebe(w, x, y, dx, dy) {
    if (w.art === 'sonde') { const s = sonden[w.i]; s.x = Math.min(W - DX, Math.max(DX, x)); s.y = Math.min(H - DX, Math.max(DX, y)); s.spur = []; fest = false; return; }
    const q = quellen[w.i];
    if (q.art === 'punkt') { q.x = Math.min(W, Math.max(0, x)); q.y = Math.min(H, Math.max(0, y)); q.t0 = t; q.s0 = 0; if (q.fahrt || q.v) bahn(q); }
    else if (w.teil === 0) { q.x += dx; q.x2 += dx; q.y += dy; q.y2 += dy; }
    else {
      // am Griff drehen und kürzen: das andere Ende bleibt stehen
      if (w.teil === 1) { q.x = x; q.y = y; } else { q.x2 = x; q.y2 = y; }
    }
    if (z.theorie) zeigeTheorie();
  }
  function bahn(q) {
    const w = bankAkt.quer ? 0 : 90, a = bankAkt.aq(q.x, q.y)[0], vor = a < bankAkt.La * 0.6;
    q.richtung = vor ? w : w + 180; q.bahn = Math.max(4, (vor ? bankAkt.La - a : a) - 2); q.t0 = t; q.s0 = 0; q.fahrt = true;
  }
  function tempo(q, v) {
    const o = ort(q, t);
    if (!q.fahrt) bahn(q);
    q.v = v; if (v) q.t0 = t - (o.s || 0) / (v * C); else q.s0 = o.s || 0;
  }

  const lage = (e) => { const r = oben.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top; return { px, py, x: (px - ox0) / k, y: (py - oy0) / k }; };
  oben.addEventListener('pointerdown', (e) => {
    if (zug || e.button > 0) return;
    e.preventDefault(); buehne.focus({ preventScroll: true }); kreuz = null;
    const p = lage(e), innen = p.x >= 0 && p.x <= W && p.y >= 0 && p.y <= H, h = treffer(p.px, p.py);
    oben.setPointerCapture(e.pointerId);
    if (h) {
      if (z.werkzeug === 'radier') { entferne(h); return; }
      wahl = { art: h.art, i: h.i }; const q = h.art === 'quelle' ? quellen[h.i] : null; if (q) q.zieht = false;
      zug = { art: 'ding', w: h, x: p.x, y: p.y, weit: 0, id: e.pointerId };
      zeigeKontext(); neuZeichnen = true; return;
    }
    if (!innen) return;
    if (wahl) { wahl = null; zeigeKontext(); }
    const w = z.werkzeug;
    if (w === 'tropfen') { tropfen(p.x, p.y); zug = { art: 'tropfen', x: p.x, y: p.y, id: e.pointerId }; }
    else if (w === 'quelle') { const q = neueQuelle(p.x, p.y); if (q) { wahl = { art: 'quelle', i: quellen.length - 1 }; zug = { art: 'ding', w: { ...wahl, teil: 0 }, x: p.x, y: p.y, weit: 9, id: e.pointerId }; zeigeKontext(); messAlt = null; if (z.theorie) zeigeTheorie(); } }
    else if (w === 'messen') { const i = neueSonde(p.x, p.y); wahl = { art: 'sonde', i }; zug = { art: 'ding', w: { ...wahl, teil: 0 }, x: p.x, y: p.y, weit: 9, id: e.pointerId }; zeigeAuftrag(); messAlt = null; zeigeMess(); }
    else if (z.linie) { strichNr++; zug = { art: 'linie', x0: p.x, y0: p.y, x: p.x, y: p.y, id: e.pointerId }; }
    else { strichNr++; zug = { art: 'male', x: p.x, y: p.y, id: e.pointerId }; malStrich(p.x, p.y, p.x, p.y); }
    neuZeichnen = true;
  });
  oben.addEventListener('pointermove', (e) => {
    if (!zug || e.pointerId !== zug.id) return;
    const p = lage(e);
    if (zug.art === 'ding') {
      const q = zug.w.art === 'quelle' ? quellen[zug.w.i] : null;
      zug.weit += Math.hypot(p.x - zug.x, p.y - zug.y) * k;
      if (zug.weit > 6) { if (q) q.zieht = q.art === 'punkt'; verschiebe(zug.w, p.x, p.y, p.x - zug.x, p.y - zug.y); }
      zug.x = p.x; zug.y = p.y;
    } else if (zug.art === 'tropfen') { if (Math.hypot(p.x - zug.x, p.y - zug.y) > 0.5) { tropfen(p.x, p.y, -0.6); tropfZeit = null; zug.x = p.x; zug.y = p.y; } }
    else if (zug.art === 'male') { if (Math.hypot(p.x - zug.x, p.y - zug.y) > 0.15) { malStrich(zug.x, zug.y, p.x, p.y); zug.x = p.x; zug.y = p.y; } }
    else { zug.x = p.x; zug.y = p.y; }
    neuZeichnen = true;
  });
  const ende = (e) => {
    if (!zug || e.pointerId !== zug.id) return;
    if (zug.art === 'linie') malStrich(zug.x0, zug.y0, zug.x, zug.y);
    if (zug.art === 'ding' && zug.w.art === 'quelle') { const q = quellen[zug.w.i]; if (q?.zieht) { q.zieht = false; bahnNach(q); } }
    zug = null; neuZeichnen = true;
  };
  const bahnNach = (q) => { if (q.fahrt || q.v) bahn(q); };
  oben.addEventListener('pointerup', ende); oben.addEventListener('pointercancel', ende);

  box.addEventListener('input', (e) => {
    const r = e.target.dataset.r; if (!r) return;
    const v = +e.target.value, q = wahl?.art === 'quelle' ? quellen[wahl.i] : null, zahl = $(`[data-z="${r}"]`, box);
    if (r === 'lam') { z.lam = v; for (const s of quellen) s.f = C / v; if (q) zeigeKontext(); }
    else if (r === 'daempf') { z.daempf = v; fest = fest && v <= z.bsp.daempf; }
    else if (r === 'flach') { z.flach = v; materialNeu(); }
    else if (r === 'theorie') z.theorie = e.target.checked;
    else if (r === 'wert') {
      z.wert = v; zahl.textContent = wertText();
      if (z.bsp.regler.live) { for (const s of quellen) if (s.fahrt) tempo(s, v); }
      else {
        const erg = baueAuf();
        erg.quellen.forEach((neu, i) => { const alt = quellen[i]; if (alt) Object.assign(alt, neu); });
      }
    } else if (q) {
      if (r === 'qf') q.f = v; if (r === 'qphase') q.phase = v; if (r === 'qtakt') q.takt = e.target.checked; if (r === 'qv') tempo(q, v);
      if (r !== 'qtakt') zahl.textContent = quelleText[r.slice(1)](q);
    }
    zeigeZahlen(); if (z.theorie || r === 'theorie') zeigeTheorie(); neuZeichnen = true;
  });
  box.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if (d.b) lade(d.b);
    else if (d.w) { z.werkzeug = d.w; wahl = null; zeigeKontext(); }
    else if (d.v) z.ansicht = d.v;
    else if (d.zl) z.zeitlupe = +d.zl;
    else if (d.pi) { z.pinsel = d.pi; zeigeKontext(); }
    else if (d.li) { z.linie = d.li === 'gerade'; zeigeKontext(); }
    else if (d.na) { z.neuArt = d.na; zeigeKontext(); }
    else if (d.va) lade(z.bsp.id, d.va);
    else if (d.qa && wahl) {
      const q = quellen[wahl.i];
      if (d.qa !== q.art) {
        const o = ort(q, t);
        if (d.qa === 'gerade') Object.assign(q, bankAkt.gerade(Math.min(bankAkt.La, Math.max(0, bankAkt.aq(o.x, o.y)[0]))), { v: 0, fahrt: false });
        else { const [x, y] = griffe(q)[0]; Object.assign(q, { art: 'punkt', x, y }); delete q.x2; delete q.y2; }
        zeigeKontext(); if (z.theorie) zeigeTheorie();
      }
    } else if (d.a === 'lauf') z.lauf = !z.lauf;
    else if (d.a === 'glatt') { m.leeren(); vorlauf = 0; regen = null; tropfZeit = null; for (const s of sonden) s.spur = []; }
    else if (d.a === 'zurueck') rueckgaengig();
    else if (d.a === 'neu') lade(z.bsp.id, z.vari);
    else if (d.a === 'gross') gross(!voll);
    else if (d.a === 'loesche' && wahl) entferne(wahl);
    else if (d.a === 'fertig') { wahl = null; zeigeKontext(); }
    zeigeZahlen(); neuZeichnen = true;
  });

  function gross(x) {
    voll = x; box.classList.toggle('ww-voll', x); document.documentElement.classList.toggle('ww-offen', x);
    const b = $('[data-a="gross"]', box); b.innerHTML = icon(x ? 'zu' : 'gross'); b.title = x ? 'Vollbild beenden' : 'Vollbild'; b.setAttribute('aria-label', b.title);
    platz(); passeEin(); box.scrollTop = 0;
  }
  function taste(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) { if ((e.ctrlKey || e.metaKey) && e.key === 'z' && box.contains(e.target)) { e.preventDefault(); rueckgaengig(); } return; }
    const ziel = e.target;
    if (ziel !== document.body && !box.contains(ziel)) return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(ziel.tagName)) return;
    const auf = ziel === buehne, n = '123456'.indexOf(e.key);
    const pfeil = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (e.key === ' ' && ziel.tagName !== 'BUTTON') { z.lauf = !z.lauf; }
    else if (n >= 0) { z.werkzeug = WERKZEUGE[n][0]; wahl = null; zeigeKontext(); }
    else if (pfeil && auf) {
      const s = e.shiftKey ? 1.5 : 0.3, [dx, dy] = [pfeil[0] * s, pfeil[1] * s];
      if (wahl) { const q = wahl.art === 'quelle' ? quellen[wahl.i] : sonden[wahl.i], o = wahl.art === 'quelle' && q.art === 'punkt' ? ort(q, t) : q; verschiebe({ ...wahl, teil: 0 }, o.x + dx, o.y + dy, dx, dy); }
      else { kreuz ||= { x: W / 2, y: H / 2 }; kreuz.x = Math.min(W, Math.max(0, kreuz.x + dx)); kreuz.y = Math.min(H, Math.max(0, kreuz.y + dy)); }
    } else if (e.key === 'Enter' && auf) {
      if (wahl) { wahl = null; zeigeKontext(); }
      else {
        kreuz ||= { x: W / 2, y: H / 2 };
        const { x, y } = kreuz, h = treffer(X(x), Y(y)), w = z.werkzeug;
        if (h) { if (w === 'radier') entferne(h); else { wahl = { art: h.art, i: h.i }; zeigeKontext(); } }
        else if (w === 'tropfen') tropfen(x, y);
        else if (w === 'quelle') { if (neueQuelle(x, y)) { wahl = { art: 'quelle', i: quellen.length - 1 }; zeigeKontext(); } }
        else if (w === 'messen') { neueSonde(x, y); zeigeAuftrag(); }
        else if (z.linie) { if (zug?.art === 'linie') { malStrich(zug.x0, zug.y0, x, y); zug = null; } else { strichNr++; zug = { art: 'linie', x0: x, y0: y, x, y }; } }
        else { strichNr++; malStrich(x, y, x, y); }
      }
    } else if ((e.key === 'Delete' || e.key === 'Backspace') && wahl) entferne(wahl);
    else if (e.key === 't') { z.theorie = !z.theorie; zeigeTheorie(); }
    else if (e.key === 'a') z.ansicht = ANSICHTEN[(ANSICHTEN.findIndex((a) => a[0] === z.ansicht) + 1) % 3][0];
    else if (e.key === 'f') gross(!voll);
    else return;
    if (zug?.art === 'linie' && kreuz) { zug.x = kreuz.x; zug.y = kreuz.y; }
    e.preventDefault(); e.stopPropagation(); zeigeZahlen(); neuZeichnen = true;
  }
  const escape = (e) => {
    if (e.key !== 'Escape' || !(voll || wahl || kreuz || zug)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (zug || kreuz || wahl) { zug = null; kreuz = null; wahl = null; zeigeKontext(); neuZeichnen = true; } else gross(false);
  };
  addEventListener('keydown', escape, true); addEventListener('keydown', taste);

  let breite = 0, hoehe = 0;
  const neuMass = () => {
    if (weg) return;
    if (innerWidth === breite && Math.abs(innerHeight - hoehe) < 90 && !voll) { if (buehne.clientWidth !== sw) { platz(); passeEin(); } return; }
    breite = innerWidth; hoehe = innerHeight; platz();
    // andere Form (z. B. Handy gedreht) und noch nichts gemalt: passend neu aufbauen
    const [nx, ny] = masse();
    if (!voll && m && !ops.length && (nx > ny) !== (m.nx > m.ny)) lade(z.bsp.id, z.vari); else passeEin();
  };
  addEventListener('resize', neuMass);
  const ro = new ResizeObserver(() => { if (buehne.clientWidth && buehne.clientWidth !== sw) { platz(); passeEin(); } });
  const io = new IntersectionObserver((l) => { sichtbar = l.at(-1).isIntersecting; });
  const hell = () => { farben(); messAlt = null; if (m) { zeigeMess(); zeichne(); } };
  document.addEventListener('gs-darstellung', hell);

  farben(); breite = innerWidth; hoehe = innerHeight; platz(); baueMotor(...masse()); lade('doppelspalt');
  ro.observe(buehne); io.observe(buehne); uhr = requestAnimationFrame(takt);
  document.fonts?.ready.then(() => { neuZeichnen = true; });
  // zum Prüfen
  box.wanne = { get m() { return m; }, get t() { return t; }, get quellen() { return quellen; }, get sonden() { return sonden; }, z, get vorlauf() { return vorlauf; }, get loesung() { return loesung; }, X, Y, lies: (x, y) => m.lese(...zelle({ x, y })) };

  return () => {
    weg = true; cancelAnimationFrame(uhr); m?.weg(); ro.disconnect(); io.disconnect();
    removeEventListener('keydown', escape, true); removeEventListener('keydown', taste); removeEventListener('resize', neuMass); document.removeEventListener('gs-darstellung', hell);
    document.documentElement.classList.remove('ww-offen'); box.remove(); stil.remove();
  };
};
