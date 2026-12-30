// Ökosystem-Sandkasten: Gras, Hasen und Füchse auf einer Wiese. Bestände schwingen, Merkmale verschieben sich über Generationen
import { labor, $, $$, de, icon, chips, setzeChip, seg, setzeSeg, knopf, vollKnopf, setze, leinwand, aufgaben } from './rahmen.js';
import { Oekosystem, BEISPIELE, BODEN, GENE, DT, ZELLE, JAHR } from './oekosystem-modell.js';
import { bild } from './oekosystem-bild.js';

const CSS = `
.oe { --oe-wiese: #d8c99b; --oe-wiese-gras: #9cc274; --oe-wiese-halm: #5c9145; --oe-schnee: #eef2f6; --oe-schnee-gras: #dbe6dd; --oe-schnee-halm: #8aa583; --oe-dunkel: #54453a; --oe-dunkel-gras: #5f6741; --oe-dunkel-halm: #8a9c58;
  --oe-wasser: #8fcbe0; --oe-wasser-tief: #72b6d4; --oe-ufer: #e6d8ae; --oe-fels: #a3a7ab; --oe-fels-hell: #c3c7ca; --oe-fels-dunkel: #7c8186; --oe-schatten: #1c2418;
  --oe-fell-dunkel: #3b2c24; --oe-fell-mittel: #a97f55; --oe-fell-hell: #faf6ee; --oe-fuchs: #dd6b2a; --oe-fuchs-dunkel: #a8481a; --oe-fuchs-hell: #fff4e4; --oe-bluete: #ffffff; --oe-bluete2: #f0a3b4; --oe-ring: #1d4ed8; }
.gs-dunkel .oe { --oe-wiese: #5b5338; --oe-wiese-gras: #41603a; --oe-wiese-halm: #77a45c; --oe-schnee: #aebccb; --oe-schnee-gras: #9db0b5; --oe-schnee-halm: #5f7f69; --oe-dunkel: #2b231e; --oe-dunkel-gras: #353d26; --oe-dunkel-halm: #61723f;
  --oe-wasser: #33708c; --oe-wasser-tief: #28607c; --oe-ufer: #756a49; --oe-fels: #6c7278; --oe-fels-hell: #878e94; --oe-fels-dunkel: #4b5056; --oe-schatten: #05080a;
  --oe-fell-dunkel: #46362c; --oe-fell-mittel: #a07a55; --oe-fell-hell: #e6e4df; --oe-fuchs: #e0752f; --oe-fuchs-dunkel: #94401a; --oe-fuchs-hell: #f3e6d5; --oe-bluete: #dfe5da; --oe-bluete2: #c9879a; --oe-ring: #bfdbfe; }
.oe .lb-chips button, .oe .lb-seg button { min-height: 44px; }
.oe .lb-kopf { flex-wrap: nowrap; }
.oe-satz { margin: 0 2px 12px; color: var(--grau); }
.oe-werk button { flex-direction: column; gap: 1px; min-width: 62px; padding: 5px 8px 4px; font-size: 12.5px; line-height: 1.15; }
.oe-werk .ic { width: 21px; height: 21px; }
.oe-buehne { background: var(--hell); }
.oe-buehne canvas { position: absolute; inset: 0; width: 100%; height: 100%; touch-action: none; cursor: crosshair; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
.oe-buehne canvas.oe-schau { cursor: pointer; touch-action: pan-y; }
.oe-buehne canvas:focus-visible { outline: 3px solid var(--fach); outline-offset: -4px; }
.oe-tier { position: absolute; z-index: 2; top: 10px; right: 10px; width: 236px; padding: 10px 12px 12px; border: 1px solid var(--linie-stark); border-radius: 14px; background: var(--flaeche); box-shadow: var(--schatten); font-size: 13.5px; }
.oe-tier.oe-links { right: auto; left: 10px; }
.oe-tier header { display: flex; align-items: center; justify-content: space-between; margin: -6px -8px 0 0; } .oe-tier header b { font-size: 16px; }
.oe-tier dl { display: grid; grid-template-columns: auto 1fr; gap: 5px 14px; margin: 0; } .oe-tier dt { color: var(--grau); } .oe-tier dd { margin: 0; text-align: right; font-weight: 650; font-variant-numeric: tabular-nums; }
.oe-energie { height: 7px; margin: 3px 0 10px; border-radius: 4px; background: var(--hell); overflow: hidden; } .oe-energie i { display: block; height: 100%; border-radius: 4px; background: var(--z-gruen); }
.oe-farbe { display: inline-block; width: 13px; height: 13px; margin-right: 6px; border: 1px solid var(--grau); border-radius: 50%; vertical-align: -2px; }
.oe-meldung { position: absolute; left: 50%; bottom: 14px; transform: translateX(-50%); width: max-content; max-width: calc(100% - 28px); padding: 9px 16px; border-radius: 12px; background: var(--text); color: var(--flaeche); font-size: 14px; font-weight: 650; text-align: center; pointer-events: none; opacity: 0; transition: opacity .3s; }
.oe-meldung.an { opacity: 1; }
.oe-lauf { min-width: 112px; justify-content: center; }
.oe-dia { height: 270px; } .oe-his { height: 196px; }
.oe-karte-kopf { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 12px; margin-bottom: 8px; } .oe-karte-kopf h3 { margin: 0; }
.oe-boden-name { font-size: 13.5px; font-weight: 600; color: var(--grau); }
@media (max-width: 720px) {
  .oe .lb-kopf { padding: 6px; gap: 2px; } .oe-werk { flex: 1; flex-wrap: nowrap; padding: 2px; gap: 0; } .oe-werk button { flex: 1 1 0; min-width: 0; } .oe-werk button span { display: none; } .oe-werk .ic { width: 23px; height: 23px; }
  .oe .lb-leiste > .lb-platz, .oe .lb-leiste > [data-gross] { order: 1; } .oe .lb-leiste > [data-seg="Boden"] { order: 2; }
  .oe-boden-name { display: none; } .oe-lauf { min-width: 44px; } .oe-lauf span { display: none; }
  .oe-tier { width: 204px; padding: 8px 10px 10px; } .oe .lb-seg button { padding-left: 10px; padding-right: 10px; } .oe .oe-werk button { padding-left: 0; padding-right: 0; }
  .oe .lb-werte { justify-content: space-between; gap: 4px 12px; } .oe .lb-karte { padding: 14px; }
}
@media (prefers-reduced-motion: reduce) { .oe-meldung { transition: none; } }
`;

const I = {
  auge: 'auge',
  hase: '<path d="M9.500 11C7 7 7 3 8.500 3s2.500 4 2.700 7M14.500 11C17 7 17 3 15.500 3s-2.500 4-2.700 7"/><circle cx="12" cy="15.500" r="5.500"/><path d="M10 14.800h.01M14 14.800h.01M12 17.300v.8"/>',
  fuchs: '<path d="M4 4l4.500 3.500h7L20 4l.5 8.500L12 21l-8.500-8.500z"/><path d="M8.800 12.500h.01M15.200 12.500h.01M11 18h2"/>',
  gras: '<path d="M12 21C12 14 11 8 8 4M12 21c0-6 1-10 5-14M12 21c-1-5-3-8-7-10M12 21c1-4 3-6 7-7"/>',
  wasser: '<path d="M12 3s6.500 6.800 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 9.800 12 3 12 3z"/>',
  fels: '<path d="M3 19l3-9 6-5 6 4 3 10z"/><path d="M6 10l5 3 1-8M11 13l-1 6"/>',
  weg: '<path d="M7 20h13M5 14l8.500-9.500 6 5.500L11 19.500H8z"/><path d="M9.500 9l6 5.500"/>',
};
const WERKZEUG = { schau: ['auge', 'Ansehen'], hase: ['hase', 'Hase'], fuchs: ['fuchs', 'Fuchs'], gras: ['gras', 'Gras'], wasser: ['wasser', 'Wasser'], fels: ['fels', 'Felsen'], weg: ['weg', 'Entfernen'] };
const MERKMAL = {
  fell: { name: 'Fellfarbe', links: 'dunkel', rechts: 'hell', wert: (v) => `${de(v * 100, 0)} % hell` },
  tempo: { name: 'Tempo', links: 'langsam', rechts: 'schnell', wert: (v) => `${de(v, 2)}-fach` },
  sicht: { name: 'Sichtweite', links: 'kurz', rechts: 'weit', wert: (v) => `${de(v / 10, 1)} m` },
};
const HINWEIS = { schau: 'Tippe ein Tier an.', hase: 'Tippe oder zieh, um Hasen zu setzen.', fuchs: 'Tippe, um einen Fuchs zu setzen.', gras: 'Zieh, um Gras zu säen.', wasser: 'Zieh, um Wasser zu malen.', fels: 'Tippe, um Felsen zu setzen.', weg: 'Zieh, um Tiere, Wasser und Felsen zu entfernen.' };
const TUT = { flieht: 'flieht', frisst: 'frisst', sucht: 'sucht Futter', ruht: 'ruht sich aus', jagt: 'jagt' };
const FACH = 14;

export default (el) => labor(el, CSS, (box, ctx) => {
  const { F, ruhig } = ctx;
  let w, bsp = 'raeuber', werk = 'schau', tempo = 1, laeuft = !ruhig, merkmal = 'fell', wahl = null, zeiger = null, rest = 0, uhr = 0, malUhr = 9, textUhr = 9, meldeUhr = 0;
  let zeit, start, start0, m = 1, ox = 0, oy = 0, dpr = 1, geprueft = 0, spitzen, neu, fuchsWar, unwetterGesehen, steinNeu = false, tasten = false;

  box.innerHTML = `<div class="oe">
    ${chips(BEISPIELE, bsp)}<p class="oe-satz" aria-live="polite"></p>
    <div class="lb-haupt">
      <div class="lb-kopf"><div class="lb-seg oe-werk" role="radiogroup" aria-label="Werkzeug" data-seg="werk">${Object.entries(WERKZEUG).map(([k, [i, n]], j) => `<button type="button" role="radio" aria-checked="${k === werk}" data-k="${k}" title="${n} (Taste ${j + 1})">${icon(I[i])}<span>${n}</span></button>`).join('')}</div></div>
      <div class="lb-buehne oe-buehne"><canvas tabindex="0" role="application" aria-label="Wiese von oben. Pfeiltasten bewegen den Zeiger, die Eingabetaste benutzt das Werkzeug, die Leertaste hält an."></canvas><div class="oe-tier" hidden></div><div class="oe-meldung" role="status"></div></div>
      <div class="lb-leiste">${knopf('lauf', '', 'haupt oe-lauf')}${knopf('neu', icon('nochmal'), 'leise', 'aria-label="Neustart" title="Neustart (R)"')}${seg('Zeittempo', { 1: '1×', 4: '4×', 16: '16×' }, '1')}${knopf('unwetter', 'Unwetter', 'leise', 'hidden')}<span class="lb-platz"></span><span class="oe-boden-name">Boden</span>${seg('Boden', { wiese: 'Wiese', schnee: 'Schnee', dunkel: 'Dunkel' }, 'wiese')}${vollKnopf()}</div>
      <div class="lb-werte"></div>
    </div>
    <div class="lb-zwei">
      <section class="lb-karte"><div class="oe-karte-kopf"><h3>Bestände</h3></div><canvas class="oe-dia" role="img"></canvas></section>
      <section class="lb-karte"><div class="oe-karte-kopf"><h3>Merkmal der Hasen</h3>${seg('Merkmal', { fell: 'Fell', tempo: 'Tempo', sicht: 'Sicht' }, 'fell')}</div><canvas class="oe-his" role="img"></canvas><p class="lb-klein oe-mittel"></p></section>
      <section class="oe-auf"></section>
      <section class="lb-karte"><h3>So rechnet das Modell</h3><p class="lb-klein">Jedes Tier handelt für sich. Ein Junges bekommt jedes Merkmal von einem der beiden Eltern, dazu kommt eine kleine zufällige Mutation. Hohes Tempo hilft bei der Flucht und kostet Energie. Hebt sich das Fell vom Boden ab, sieht der Fuchs den Hasen von weiter weg.</p><p class="lb-klein">Das ist ein vereinfachtes Modell. Geschlechter, Krankheiten, Jahreszeiten und andere Arten fehlen, und bei echten Hasen steuern mehrere Gene die Fellfarbe. Solange noch Füchse da sind, wandert ab und zu einer zu. Ein Jahr dauert bei 1× zwölf Sekunden.</p></section>
    </div></div>`;
  const q = (s) => $(s, box), cv = q('.oe-buehne canvas'), x = cv.getContext('2d'), buehne = q('.oe-buehne'), haupt = q('.lb-haupt'), karte = q('.oe-tier'), melde = q('.oe-meldung'), dia = leinwand(q('.oe-dia')), his = leinwand(q('.oe-his'));
  const B = bild(q('.oe'));
  const geloest = aufgaben(q('.oe-auf'), [
    { id: 'oe-schwingung', text: 'Lass Räuber und Beute laufen, bis die Füchse zweimal einen Höchststand hatten.', nach: 'Die Füchse erreichen ihn später als die Hasen. Viele Beutetiere ernähren mehr Räuber, viele Räuber drücken dann die Beute.' },
    { id: 'oe-kapazitaet', text: 'Finde heraus, bei wie vielen Hasen sich der Bestand ohne Füchse einpendelt.', nach: 'Diese Zahl ist die Umweltkapazität K. Das Gras begrenzt den Bestand.' },
    { id: 'oe-fell', text: 'Verschiebe die mittlere Fellfarbe um mindestens 25 Prozentpunkte, ohne selbst Hasen zu setzen.', nach: 'Kein Hase hat sich umgefärbt. Gut getarnte hatten mehr Nachkommen. Das ist natürliche Selektion.' },
    { id: 'oe-drift', text: 'Löse beim Flaschenhals ein Unwetter aus und warte, bis es wieder 100 Hasen gibt.', nach: 'Der Zufall entschied, welche Gene übrig blieben. Das heißt Gendrift. Neustart liefert ein anderes Ergebnis.' },
  ]);

  const melden = (t) => { melde.textContent = t; melde.classList.add('an'); meldeUhr = 4.5; };
  const verteilung = (k) => { const [a, b] = GENE[k], h = new Array(FACH).fill(0); for (const t of w.hasen) h[Math.min(FACH - 1, ((t.g[k] - a) / (b - a) * FACH) | 0)]++; const n = w.hasen.length || 1; return h.map((v) => v / n); };
  const laufKnopf = () => { const k = q('[data-a="lauf"]'); setze(k, `${icon(laeuft ? 'pause' : 'play')}<span>${laeuft ? 'Pause' : 'Start'}</span>`); k.setAttribute('aria-label', laeuft ? 'Pause' : 'Start'); };
  const setzTempo = (t) => { tempo = t; setzeSeg(box, 'Zeittempo', String(t)); };
  const setzMerkmal = (k) => { merkmal = k; setzeSeg(box, 'Merkmal', k); textUhr = 9; };
  const setzWerk = (k, hinweis = true) => { werk = k; setzeSeg(box, 'werk', k); cv.classList.toggle('oe-schau', k === 'schau'); if (hinweis) melden(HINWEIS[k]); };

  function laden(k = bsp, wechsel = false) {
    bsp = k; const b = BEISPIELE[k], hoch = buehne.clientWidth < 560;
    w = new Oekosystem({ bsp: k, breite: hoch ? 640 : 1040, hoehe: hoch ? 740 : 520, saat: (Math.random() * 1e9) | 0 });
    zeit = { h: [], f: [], g: [], schritt: 1 }; wahl = null; rest = 0; geprueft = 0; neu = false; fuchsWar = w.fuechse.length > 0; unwetterGesehen = 0; spitzen = { n: 0, hoch: 0, tief: 99, auf: true };
    start = Object.fromEntries(Object.keys(GENE).map((g) => [g, verteilung(g)])); start0 = Object.fromEntries(Object.keys(GENE).map((g) => [g, w.mittel(g)[0]]));
    setzeChip(box, k); setzeSeg(box, 'Boden', w.boden); setze(q('.oe-satz'), b.satz); q('[data-a="unwetter"]').hidden = !b.unwetter;
    if (wechsel) { setzTempo(b.tempo || 1); setzMerkmal(b.merkmal); if (!ruhig) laeuft = true; }
    laufKnopf(); messen(); groesse(); uhr = 0; textUhr = 9; zeigTier();
  }
  function groesse() {
    const voll = haupt.classList.contains('lb-voll'), br = buehne.clientWidth; if (!br) return;
    buehne.style.height = voll ? '' : `${Math.round(br * w.H / w.B)}px`;
    const b = buehne.clientWidth, h = buehne.clientHeight; dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = Math.round(b * dpr); cv.height = Math.round(h * dpr); m = Math.min(cv.width / w.B, cv.height / w.H); if (!voll) m = cv.width / w.B; ox = Math.round((cv.width - w.B * m) / 2); oy = Math.round((cv.height - w.H * m) / 2);
    B.welt(w, m); B.gras(); malUhr = 0; textUhr = 9; zeichne();
  }
  function messen() {
    zeit.h.push(w.hasen.length); zeit.f.push(w.fuechse.length); zeit.g.push(w.grasAnteil());
    if (zeit.h.length > 600) { for (const k of ['h', 'f', 'g']) zeit[k] = zeit[k].filter((_, i) => i % 2 === 0); zeit.schritt *= 2; }
  }
  function pruefen() { // einmal je Modellsekunde
    const f = w.fuechse.length, n = w.hasen.length;
    if (f) fuchsWar = true;
    if (bsp === 'raeuber') { const s = spitzen; if (s.auf) { s.hoch = Math.max(s.hoch, f); if (s.hoch >= 12 && f < s.hoch * 0.65) { s.n++; s.auf = false; s.tief = f; if (s.n === 2) geloest('oe-schwingung'); } } else { s.tief = Math.min(s.tief, f); if (f > s.tief * 1.5 + 2) { s.auf = true; s.hoch = f; } } }
    if (!f && n > 60 && w.t > 180) { const l = zeit.h.slice(-Math.ceil(70 / zeit.schritt)), a = l.reduce((p, c) => p + c, 0) / l.length; if (!fuchsWar && Math.max(...l) - Math.min(...l) < a * 0.42) geloest('oe-kapazitaet'); }
    if (!neu && n > 30 && w.t > 60 && !w.unw && Math.abs(w.mittel('fell')[0] - start0.fell) >= 0.25) geloest('oe-fell');
    if (w.unw && w.unw !== unwetterGesehen) { unwetterGesehen = w.unw; melden(`Ein Unwetter lässt nur ${n} Hasen übrig.`); }
    if (w.unw && w.t > w.unw + 5 && n >= 100) geloest('oe-drift');
    if (!n && !w._leer) { w._leer = true; melden('Alle Hasen sind weg. Setz neue oder starte neu.'); } if (n) w._leer = false;
    if (fuchsWar && !f && !w._ohne) { w._ohne = true; if (n) melden('Der letzte Fuchs ist weg. Setz neue oder sieh zu, was passiert.'); } if (f) w._ohne = false;
  }

  /* ---------- Bild und Anzeigen ---------- */
  function zeichne() {
    if (!w || !cv.width) return;
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); x.save(); x.beginPath(); x.rect(ox, oy, w.B * m, w.H * m); x.clip(); x.translate(ox, oy);
    if (steinNeu) { steinNeu = false; B.hindernisse(); B.gras(); }
    B.mal(x, laeuft ? Math.min(1, rest / DT) : 1, uhr, wahl, tasten && document.activeElement === cv && zeiger, ruhig); x.restore();
  }
  function zeigTier() {
    karte.hidden = !wahl; if (!wahl) return; const a = wahl, h = a.art === 'hase', t = h && Math.abs(a.g.fell - BODEN[w.boden]);
    const reihe = (n, v) => `<dt>${n}</dt><dd>${v}</dd>`, max = h ? w.p.hMax : w.p.fMax, e = Math.max(0, Math.round(a.e / max * 100));
    if (!karte._da) { karte._da = true; karte.innerHTML = `<header><b></b><button type="button" class="lb-rund" data-a="zu" aria-label="Karte schließen">${icon('zu')}</button></header><div class="oe-inhalt"></div>`; }
    setze($('header b', karte), h ? 'Hase' : 'Fuchs');
    setze($('.oe-inhalt', karte), `<dl>${reihe('Zustand', a.lebt ? TUT[a.tut] || a.tut : a.ende || 'entfernt')}${reihe('Energie', `${e} %`)}</dl><div class="oe-energie"><i style="width:${e}%"></i></div><dl>${reihe('Alter', a.alter < JAHR ? `${de(Math.floor(a.alter / JAHR * 12), 0)} Monate` : `${de(a.alter / JAHR, 1)} Jahre`)}${reihe('Generation', a.gen)}${reihe('Junge', a.kinder)}${h ? reihe('Fellfarbe', `<i class="oe-farbe" style="background:${B.fell(a.g.fell)}"></i>${MERKMAL.fell.wert(a.g.fell)}`) + reihe('Tarnung', t < 0.17 ? 'gut' : t < 0.38 ? 'mittel' : 'schlecht') + reihe('Tempo', MERKMAL.tempo.wert(a.g.tempo)) + reihe('Sichtweite', MERKMAL.sicht.wert(a.g.sicht)) : ''}</dl>`);
  }
  function werte() {
    const L = w.hasen, g = L.length ? L.reduce((s, a) => s + a.gen, 0) / L.length : 0;
    setze(q('.lb-werte'), [['Hasen', L.length], ['Füchse', w.fuechse.length], ['Gras', `${Math.round(w.grasAnteil() * 100)} %`], ['Generation', L.length ? de(g, 0) : '0'], ['Jahre', de(Math.floor(w.t / JAHR), 0)]].map(([n, v]) => `<span>${n}<b>${v}</b></span>`).join(''));
  }
  const schoen = (v) => { for (const s of [5, 10, 20, 30, 40, 50, 80, 100, 150, 200, 250, 300, 400, 500, 600]) if (s >= v) return s; return Math.ceil(v / 100) * 100; };
  function diagramm() {
    const { x: c, b, h } = dia(), li = 44, re = b - 8, un = h - 24, n = zeit.h.length, ges = Math.max(60, (n - 1) * zeit.schritt), hatF = fuchsWar;
    const teile = [['Hasen', zeit.h, F.blau, schoen(Math.max(20, ...zeit.h)), hatF ? 0.44 : 0.66], ...(hatF ? [['Füchse', zeit.f, F.orange, schoen(Math.max(8, ...zeit.f)), 0.32]] : []), ['Gras', zeit.g, F.gruen, 1, hatF ? 0.24 : 0.34]];
    c.font = '600 12px Inter, system-ui, sans-serif'; c.lineJoin = 'round'; let o = 0;
    for (const [name, l, farbe, max, teil] of teile) {
      const hh = un * teil, ob = o + 21, u = o + hh - 5, X = (i) => li + (re - li) * i * zeit.schritt / ges, Y = (v) => u - (u - ob) * v / max;
      c.strokeStyle = F.linie; c.lineWidth = 1; c.beginPath(); c.moveTo(li, ob + 0.5); c.lineTo(re, ob + 0.5); c.moveTo(li, u + 0.5); c.lineTo(re, u + 0.5); c.stroke();
      c.fillStyle = F.grau; c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillText(name === 'Gras' ? '100 %' : max, li - 5 + (name === 'Gras' ? 1 : 0), ob); c.fillText('0', li - 5, u);
      c.textAlign = 'left'; c.fillStyle = farbe; c.beginPath(); c.arc(li + 5, ob - 10, 4, 0, 7); c.fill(); c.fillStyle = F.text; c.fillText(name, li + 14, ob - 9.5);
      if (n > 1) { c.beginPath(); l.forEach((v, i) => (i ? c.lineTo(X(i), Y(v)) : c.moveTo(X(i), Y(v)))); c.strokeStyle = farbe; c.lineWidth = 2; c.stroke(); c.lineTo(X(n - 1), u); c.lineTo(X(0), u); c.globalAlpha = 0.1; c.fillStyle = farbe; c.fill(); c.globalAlpha = 1; }
      o += hh;
    }
    const jahre = ges / JAHR, s = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find((v) => jahre / v <= (b < 420 ? 5 : 8)) || 2000; c.fillStyle = F.grau; c.textBaseline = 'alphabetic'; c.textAlign = 'center';
    for (let j = 0; j <= jahre + 1e-6; j += s) { const X = li + (re - li) * j / jahre; if (X < re - 92) c.fillText(String(j), X, h - 6); } c.textAlign = 'right'; c.fillText('Zeit in Jahren', re, h - 6);
    q('.oe-dia').setAttribute('aria-label', `Bestände über ${Math.round(w.t / JAHR)} Jahre: ${w.hasen.length} Hasen, ${w.fuechse.length} Füchse, Gras ${Math.round(w.grasAnteil() * 100)} Prozent`);
  }
  function histogramm() {
    const { x: c, b, h } = his(), li = 4, re = b - 4, un = h - 24, ob = 30, a = verteilung(merkmal), s = start[merkmal], max = Math.max(0.25, ...a, ...s), bb = (re - li) / FACH, M = MERKMAL[merkmal], [g0, g1] = GENE[merkmal];
    const Y = (v) => un - (un - ob) * v / max; c.font = '600 12px Inter, system-ui, sans-serif';
    a.forEach((v, i) => { if (!v) return; const y = Y(v); c.fillStyle = merkmal === 'fell' ? B.fell((i + 0.5) / FACH) : F.blau; c.strokeStyle = F.grau; c.lineWidth = 1; c.beginPath(); c.roundRect(li + i * bb + 2, y, bb - 4, un - y, [4, 4, 0, 0]); c.fill(); if (merkmal === 'fell') c.stroke(); });
    c.beginPath(); s.forEach((v, i) => { const X = li + i * bb; if (!i) c.moveTo(X, Y(v)); else c.lineTo(X, Y(v)); c.lineTo(X + bb, Y(v)); }); c.strokeStyle = F.orange; c.lineWidth = 2; c.setLineDash([5, 4]); c.stroke(); c.setLineDash([]);
    c.strokeStyle = F.stark; c.lineWidth = 1; c.beginPath(); c.moveTo(li, un + 0.5); c.lineTo(re, un + 0.5); c.stroke();
    c.textBaseline = 'middle'; c.textAlign = 'left'; c.strokeStyle = F.orange; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(li, 11); c.lineTo(li + 22, 11); c.stroke(); c.setLineDash([]); c.fillStyle = F.text; c.fillText('am Start', li + 28, 11.5);
    c.fillStyle = merkmal === 'fell' ? B.fell(0.5) : F.blau; c.beginPath(); c.roundRect(li + 92, 5, 14, 12, 3); c.fill(); c.fillStyle = F.text; c.fillText('jetzt', li + 112, 11.5);
    if (merkmal === 'fell') { const X = li + (re - li) * BODEN[w.boden]; c.fillStyle = F.text; c.beginPath(); c.moveTo(X, un + 2); c.lineTo(X - 5, un + 10); c.lineTo(X + 5, un + 10); c.fill(); c.textAlign = BODEN[w.boden] > 0.8 ? 'right' : BODEN[w.boden] < 0.2 ? 'left' : 'center'; c.fillText('Boden', X + (BODEN[w.boden] > 0.8 ? -10 : BODEN[w.boden] < 0.2 ? 10 : 0), h - (BODEN[w.boden] > 0.2 && BODEN[w.boden] < 0.8 ? 6 : 12)); }
    c.fillStyle = F.grau; c.textAlign = 'left'; const ran = merkmal === 'fell'; if (!(ran && w.boden === 'dunkel')) c.fillText(M.links, li, h - 11); c.textAlign = 'right'; if (!(ran && w.boden === 'schnee')) c.fillText(M.rechts, re, h - 11);
    const [mi] = w.mittel(merkmal); setze(q('.oe-mittel'), w.hasen.length ? `Mittelwert am Start ${M.wert(start0[merkmal])}, jetzt <b>${M.wert(mi)}</b>.` : 'Es gibt gerade keine Hasen.');
    q('.oe-his').setAttribute('aria-label', `Verteilung ${M.name}: Mittelwert am Start ${M.wert(start0[merkmal])}, jetzt ${M.wert(mi)}`);
  }

  /* ---------- Werkzeuge ---------- */
  const ort = (e) => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) * dpr - ox) / m, ((e.clientY - r.top) * dpr - oy) / m]; };
  const drin = (p) => p[0] >= 0 && p[1] >= 0 && p[0] < w.B && p[1] < w.H;
  function naechstes(p, r) { let b = null, d = r; for (const a of [...w.fuechse, ...w.hasen]) { const v = Math.hypot(a.x - p[0], a.y - p[1]) - (a.art === 'fuchs' ? 8 : 0); if (v < d) { d = v; b = a; } } return b; }
  function zellen(p, r, tu) { const s = Math.ceil(r / ZELLE), a = (p[0] / ZELLE) | 0, b = (p[1] / ZELLE) | 0; for (let y = b - s; y <= b + s; y++) for (let k = a - s; k <= a + s; k++) if (k >= 0 && y >= 0 && k < w.sp && y < w.ze && Math.hypot((k + 0.5) * ZELLE - p[0], (y + 0.5) * ZELLE - p[1]) <= r) tu(y * w.sp + k); }
  function benutze(p) {
    if (!drin(p)) return; const frei = !w.sperre[w.zelle(...p)];
    if (werk === 'schau') { wahl = naechstes(p, 26 * Math.max(1, dpr / m)); if (wahl) karte.classList.toggle('oe-links', p[0] > w.B * 0.55); zeigTier(); }
    else if (werk === 'hase' || werk === 'fuchs') { const L = werk === 'hase' ? w.hasen : w.fuechse; if (!frei) melden('Dort ist kein Platz für ein Tier.'); else if (L.length >= (werk === 'hase' ? 450 : 60)) melden('Mehr Tiere passen nicht auf die Wiese.'); else { const a = w.setze(werk, ...p); a.alter = (werk === 'hase' ? w.p.hReif : w.p.fReif) + 1; w.faecher(); if (werk === 'hase') { neu = true; } else fuchsWar = true; } }
    else if (werk === 'gras') zellen(p, 46, (i) => { if (!w.sperre[i]) w.gras[i] = Math.min(1, w.gras[i] + 0.7); });
    else if (werk === 'wasser') { zellen(p, 23, (i) => { w.sperre[i] = 1; w.gras[i] = 0; }); (steinNeu = true); }
    else if (werk === 'fels') { const i = w.zelle(...p); w.sperre[i] = 2; w.gras[i] = 0; (steinNeu = true); }
    else { const nah = (a) => Math.hypot(a.x - p[0], a.y - p[1]) > 22; for (const a of [...w.hasen, ...w.fuechse]) if (!nah(a)) { a.lebt = false; a.ende = 'entfernt'; } w.hasen = w.hasen.filter(nah); w.fuechse = w.fuechse.filter(nah); w.faecher(); zellen(p, 23, (i) => { if (w.sperre[i]) { w.sperre[i] = 0; w.gras[i] = 0.3; } }); (steinNeu = true); }
    malUhr = 9; textUhr = 9;
  }
  let zug = null;
  const ab = (e) => { if (e.button) return; const p = ort(e); zeiger = p; tasten = false; if (werk === 'schau') { zug = { p, schau: [e.clientX, e.clientY] }; return; } e.preventDefault(); cv.focus({ preventScroll: true }); zug = { p }; try { cv.setPointerCapture(e.pointerId); } catch { /* egal */ } benutze(p); };
  const zieh = (e) => { if (!zug || zug.schau) return; const p = ort(e), weit = { hase: 34, fuchs: 90, gras: 24, wasser: 12, fels: 18, weg: 12 }[werk]; let d = Math.hypot(p[0] - zug.p[0], p[1] - zug.p[1]); while (d >= weit) { const k = weit / d; zug.p = [zug.p[0] + (p[0] - zug.p[0]) * k, zug.p[1] + (p[1] - zug.p[1]) * k]; benutze(zug.p); d = Math.hypot(p[0] - zug.p[0], p[1] - zug.p[1]); } zeiger = p; };
  const auf = (e) => { if (zug?.schau && e.type === 'pointerup' && Math.hypot(e.clientX - zug.schau[0], e.clientY - zug.schau[1]) < 12) benutze(zug.p); zug = null; };
  cv.addEventListener('pointerdown', ab); cv.addEventListener('pointermove', zieh); cv.addEventListener('pointerup', auf); cv.addEventListener('pointercancel', auf);

  const lauf = () => { laeuft = !laeuft; laufKnopf(); };
  box.addEventListener('click', (e) => {
    const k = e.target.closest('button'); if (!k) return; const s = k.closest('[data-seg]')?.dataset.seg, v = k.dataset.k;
    if (k.dataset.bsp) laden(k.dataset.bsp, true);
    else if (s === 'werk') setzWerk(v); else if (s === 'Zeittempo') setzTempo(+v); else if (s === 'Merkmal') setzMerkmal(v);
    else if (s === 'Boden') { w.boden = v; setzeSeg(box, s, v); malUhr = textUhr = 9; zeigTier(); }
    else if (k.dataset.a === 'lauf') lauf(); else if (k.dataset.a === 'neu') laden(); else if (k.dataset.a === 'zu') { wahl = null; zeigTier(); }
    else if (k.dataset.a === 'unwetter') { if (w.hasen.length > 6) { w.unwetter(); if (!laeuft) pruefen(); textUhr = 9; } else melden('Es sind schon zu wenige Hasen.'); }
  });
  // Pfeiltasten in den Auswahlreihen
  box.addEventListener('keydown', (e) => { const r = e.target.closest?.('[role="radiogroup"]'), d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!r || !d) return; e.preventDefault(); const l = $$('button', r), z = l[(l.indexOf(e.target.closest('button')) + d + l.length) % l.length]; z.focus(); z.click(); });

  B.farben(); laden('raeuber', true); setzWerk('schau', false);
  return {
    takt(t, dt) {
      if (cv.width !== Math.round(buehne.clientWidth * dpr) || cv.height !== Math.round(buehne.clientHeight * dpr)) groesse();
      if (laeuft) {
        rest += dt * tempo; const bis = performance.now() + 10; // höchstens 10 ms je Bild rechnen
        while (rest >= DT) { w.tick(); rest -= DT; const s = Math.floor(w.t + 1e-6); if (s > geprueft) { geprueft = s; if (s % zeit.schritt === 0) messen(); pruefen(); } if (performance.now() > bis) { rest = Math.min(rest, DT); break; } }
        if (w.ereignisse.length > 40) w.ereignisse.splice(0, 20);
      }
      uhr += dt; malUhr += dt; textUhr += dt; if (meldeUhr > 0 && (meldeUhr -= dt) <= 0) melde.classList.remove('an');
      if (malUhr > 0.25) { malUhr = 0; B.gras(); }
      if (textUhr > 0.3) { textUhr = 0; werte(); diagramm(); histogramm(); zeigTier(); }
      zeichne();
    },
    taste(e) {
      if (e.key === ' ') { lauf(); return true; } if (e.key === 'r' || e.key === 'R') { laden(); return true; }
      const n = Object.keys(WERKZEUG)[+e.key - 1]; if (n) { setzWerk(n); return true; }
      if (document.activeElement !== cv) return false; const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (d) { const s = e.shiftKey ? 60 : 20, z = zeiger || [w.B / 2, w.H / 2]; tasten = true; zeiger = [Math.max(5, Math.min(w.B - 5, z[0] + d[0] * s)), Math.max(5, Math.min(w.H - 5, z[1] + d[1] * s))]; return true; }
      if (e.key === 'Enter') { tasten = true; zeiger ||= [w.B / 2, w.H / 2]; benutze(zeiger); return true; }
      return false;
    },
    groesse, farben() { B.farben(); steinNeu = true; malUhr = textUhr = 9; }, weg() { laeuft = false; w = null; },
  };
});
