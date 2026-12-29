// Labor: Stromkreis-Baukasten. Bauteile auf einem Punktraster, gerechnet mit dem Knotenpotenzialverfahren.
import { icon, de, $, $$ } from '../../gemeinsam/nawi/js/kern.js';
import { ARTEN, REIHEN, DREH, LED_FARBEN, enden, kante, kanteVon, knoten, pruefe, schritt, loese, helligkeit } from './stromkreis-rechnen.js';
import { NAMEN, ampere, volt, watt, ohm, wertText, zeichneTeil, zeichneWechsel, symbol, glimmen, draehte, KOERPER, LED_TON } from './stromkreis-bild.js';
import { BEISPIELE, beispiel, AUFTRAEGE } from './stromkreis-beispiele.js';

const SCHLUESSEL = 'physik:labor.stromkreis';
const WERKZEUGE = [['draht', 'Leitung', 'D'], ['batterie', 'Batterie', 'B'], ['lampe', 'Lampe', 'L'], ['widerstand', 'Widerstand', 'W'], ['schalter', 'Schalter', 'S'], ['wechsel', 'Wechsler', 'X'], ['led', 'LED', 'E'], ['motor', 'Motor', 'M'], ['sicherung', 'Sicherung', 'F'], ['kondensator', 'Konden\u00adsator', 'C'], ['amperemeter', 'Ampere\u00admeter', 'A'], ['voltmeter', 'Volt\u00admeter', 'V'], ['radierer', 'Radierer', 'Q']];
const P = {
  zurueck: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.500a5.500 5.500 0 0 1 0 11H11"/>', vor: '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.500a5.500 5.500 0 0 0 0 11H13"/>',
  leer: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>', passen: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/><circle cx="12" cy="12" r="2.500"/>',
};

const CSS = `
.sk { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.sk button { -webkit-tap-highlight-color: transparent; }
.sk-reihe { flex: none; display: flex; gap: 6px; margin-top: 6px; overflow-x: auto; scrollbar-width: none; min-width: 0; } .sk-reihe::-webkit-scrollbar { display: none; }
.sk-chip { flex: none; min-height: 40px; padding: 0 14px; border: 1px solid var(--linie-stark); border-radius: 20px; background: var(--flaeche); color: var(--text); font-size: 14px; font-weight: 600; white-space: nowrap; }
.sk-chip.an { background: var(--text); border-color: var(--text); color: var(--flaeche); }
.sk-rahmen { border: 1px solid var(--linie-stark); border-radius: 18px; background: var(--flaeche); overflow: hidden; }
.sk-flaeche { position: relative; }
.sk-flaeche canvas { display: block; width: 100%; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; cursor: crosshair; }
.sk-flaeche canvas:focus-visible { outline: 3px solid var(--fach); outline-offset: -3px; }
.sk-meldung { position: absolute; left: 10px; right: 10px; top: 10px; display: flex; justify-content: center; pointer-events: none; }
.sk-meldung p { margin: 0; max-width: 520px; padding: 7px 13px; border-radius: 12px; background: var(--hell); color: var(--text); font-size: 14px; font-weight: 600; line-height: 1.35; text-align: center; }
.sk-meldung p.alarm { background: color-mix(in srgb, var(--z-rot) 14%, var(--flaeche)); border: 1.5px solid var(--z-rot); }
.sk-karte { position: absolute; right: 10px; bottom: 10px; width: 290px; max-width: calc(100% - 20px); padding: 12px 14px 14px; border: 1px solid var(--linie-stark); border-radius: 16px; background: var(--flaeche); box-shadow: var(--schatten-gross); font-size: 14px; }
.sk-karte.oben { bottom: auto; top: 10px; }
.sk-karte header { display: flex; align-items: center; justify-content: space-between; margin: -4px -8px 4px 0; } .sk-karte header b { font-size: 16px; }
.sk-zu { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 10px; color: var(--grau); }
.sk-uip { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; font-variant-numeric: tabular-nums; }
.sk-uip span { display: block; font-size: 12px; font-weight: 700; color: var(--grau); } .sk-uip b { display: block; font-size: 15.5px; white-space: nowrap; }
.sk-uip .u b { color: var(--z-violett); } .sk-uip .i b { color: var(--z-orange); }
.sk-wert { display: grid; grid-template-columns: 44px 1fr 44px; align-items: center; gap: 8px; margin-top: 10px; text-align: center; }
.sk-wert > button { height: 44px; border-radius: 12px; background: var(--hell); color: var(--text); font-size: 22px; font-weight: 600; }
.sk-wert b { display: block; font-size: 19px; font-variant-numeric: tabular-nums; } .sk-wert input { display: block; width: 100%; height: 22px; margin: 0; accent-color: var(--fach); }
.sk-tun { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.sk-tun button { display: inline-flex; align-items: center; justify-content: center; gap: 6px; flex: 1 0 auto; min-height: 40px; padding: 0 12px; border-radius: 11px; background: var(--hell); color: var(--text); font-weight: 650; }
.sk-tun button.weg { color: var(--z-rot); }
.sk-farbe i { width: 14px; height: 14px; border-radius: 50%; } .sk-tun .sk-farbe.an { box-shadow: inset 0 0 0 2px var(--text); }
.sk-leiste { display: flex; gap: 2px; padding: 6px; border-top: 1px solid var(--linie); overflow-x: auto; scrollbar-width: thin; }
.sk-wz { position: relative; display: flex; flex-direction: column; align-items: center; gap: 2px; flex: 1 0 66px; min-height: 58px; padding: 5px 2px 3px; border-radius: 12px; color: var(--grau); font-size: 11.5px; font-weight: 650; line-height: 1.2; touch-action: pan-x; user-select: none; -webkit-user-select: none; }
.sk-wz canvas { width: 48px; height: 34px; pointer-events: none; }
.sk-wz:hover { background: var(--hell); }
.sk-wz.an { background: color-mix(in srgb, var(--fach) 14%, var(--flaeche)); color: var(--text); box-shadow: inset 0 0 0 2px var(--fach); }
.sk-wz kbd { display: none; position: absolute; top: 2px; right: 5px; font: 600 10px Inter, sans-serif; color: var(--grau); opacity: .7; }
@media (hover: hover) and (pointer: fine) { .sk-wz kbd { display: block; } }
.sk-steuer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.sk-ic { display: grid; place-items: center; width: 42px; height: 42px; border: 1px solid var(--linie-stark); border-radius: 12px; background: var(--flaeche); color: var(--text); } .sk-ic:disabled { opacity: .35; } .sk-ic .ic { width: 19px; height: 19px; }
.sk-steuer .stufen button { min-height: 36px; }
.sk-rechts { display: flex; gap: 8px; margin-left: auto; }
.sk-auftrag { display: flex; align-items: center; gap: 10px; padding: 8px 8px 8px 14px; border: 1px solid var(--linie-stark); border-radius: 14px; line-height: 1.4; }
.sk-auftrag > p { flex: 1; margin: 0; font-size: 14.5px; } .sk-auftrag > p b { display: block; font-size: 12.5px; color: var(--grau); }
.sk-auftrag.ok { border-color: var(--z-gruen); background: color-mix(in srgb, var(--z-gruen) 10%, var(--flaeche)); } .sk-auftrag.ok > p b { color: var(--z-gruen); }
.sk-tasten { margin: 0; font-size: 12.5px; color: var(--grau); display: none; } @media (hover: hover) and (pointer: fine) { .sk-tasten { display: block; } }
.sk-tasten kbd { padding: 0 5px; border: 1px solid var(--linie-stark); border-radius: 5px; font: 600 11px Inter, sans-serif; }
.sk-geist { position: fixed; z-index: 1600; pointer-events: none; width: 72px; height: 51px; transform: translate(-50%, -110%); }
.sk.voll { position: fixed; inset: 0; z-index: 1500; overflow: auto; padding: 10px; background: var(--flaeche); }
.sk.voll .sk-rahmen { display: flex; flex-direction: column; flex: 1 0 auto; } .sk.voll .sk-auftrag, .sk.voll .sk-tasten { display: none; }
.sk-offen { overflow: hidden; }
@media (min-width: 701px) { .sk-reihe { flex-wrap: wrap; } }
@media (min-width: 701px) and (max-width: 940px) { .sk-wz { flex: 1 1 0; min-width: 0; font-size: 10px; } }
@media (max-width: 700px) {
  .werkzeug-seite:has(.sk) { padding: 12px 10px 48px; } .werkzeug-seite:has(.sk) > .gross { margin-bottom: 8px; font-size: 22px; } .werkzeug-seite:has(.sk) > .zurueck { margin-bottom: 4px; }
  .sk { gap: 8px; } .sk-reihe { margin-top: 0; }
  .sk-leiste { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 2px; padding: 4px; overflow: visible; }
  .sk-wz { justify-content: flex-start; min-width: 0; min-height: 54px; padding: 3px 0 2px; border-radius: 10px; font-size: 9.5px; touch-action: none; } .sk-wz canvas { width: 42px; height: 30px; } .sk-karte { left: 8px; right: 8px; bottom: 8px; width: auto; max-width: none; } .sk-karte.oben { top: 8px; }
  .sk-steuer { gap: 6px; } .sk-steuer .stufen button { padding: 0 10px; } .sk-meldung p { font-size: 13px; }
}`;

export default (el) => {
  const stil = document.createElement('style'); stil.textContent = CSS; document.head.append(stil);
  if (el.previousElementSibling?.classList.contains('gross')) el.parentElement.classList.add('werkzeug-seite');
  const box = document.createElement('div'); box.className = 'sk';
  box.innerHTML = `<div class="sk-reihe" role="group" aria-label="Beispiele">${BEISPIELE.map((b) => `<button type="button" class="sk-chip" data-bsp="${b.id}">${b.name}</button>`).join('')}</div>
    <div class="sk-rahmen"><div class="sk-flaeche"><canvas tabindex="0" role="application" aria-label="Schaltbrett. Pfeiltasten bewegen den Zeiger, Umschalt und Pfeil setzt das gewählte Bauteil, Eingabe wählt aus."></canvas><div class="sk-meldung" aria-live="polite"></div><div class="sk-karte" hidden></div></div>
      <div class="sk-leiste" role="toolbar" aria-label="Bauteile">${WERKZEUGE.map(([a, n, k]) => `<button type="button" class="sk-wz" data-wz="${a}" title="${n.replace('\u00ad', '')} (${k})"><canvas></canvas><span>${n}</span><kbd>${k}</kbd></button>`).join('')}</div></div>
    <div class="sk-steuer"><button type="button" class="sk-ic" data-t="rueck" aria-label="Rückgängig" title="Rückgängig (Strg Z)">${icon(P.zurueck)}</button><button type="button" class="sk-ic" data-t="vor" aria-label="Wiederholen" title="Wiederholen (Strg Y)">${icon(P.vor)}</button>
      <div class="stufen" role="group" aria-label="Darstellung"><button type="button" data-plan="1">Schaltplan</button><button type="button" data-plan="0">Bild</button></div>
      <div class="stufen" role="group" aria-label="Wandernde Punkte"><button type="button" data-el="0">Strom</button><button type="button" data-el="1">Elektronen</button></div>
      <span class="sk-rechts"><button type="button" class="sk-ic" data-t="passen" aria-label="Einpassen" title="Einpassen">${icon(P.passen)}</button><button type="button" class="sk-ic" data-t="leer" aria-label="Alles löschen" title="Alles löschen">${icon(P.leer)}</button><button type="button" class="sk-ic" data-t="gross" aria-label="Vollbild" title="Vollbild">${icon('gross')}</button></span></div>
    <div class="sk-auftrag"></div>
    <p class="sk-tasten">Tasten: Buchstabe wählt ein Bauteil, <kbd>Pfeile</kbd> bewegen, <kbd>⇧ Pfeil</kbd> setzt, <kbd>Enter</kbd> wählt aus, <kbd>R</kbd> dreht, <kbd>U</kbd> polt um, <kbd>Entf</kbd> löscht.</p>`;
  el.append(box);
  const cv = $('.sk-flaeche canvas', box), ctx = cv.getContext('2d'), karte = $('.sk-karte', box), meldung = $('.sk-meldung', box), rahmen = $('.sk-rahmen', box), flaeche = $('.sk-flaeche', box);
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Zustand ---------- */
  let teile = [], sonden = null, mem = new Map(), erg = loese([], mem), werkzeug = 'draht', gewaehlt = null, cursor = null, gebaut = false, angefasst = false;
  let plan = true, elektronen = false, bsp = null, hinweis = '', hinweisBis = 0, auftrag = 0; const geschafft = new Set();
  const zurueck = [], vor = [];
  let B = 0, H = 0, S = 70, OX = 0, OY = 0, F = {}, voll = false, uhr = 0, vorher = 0, sichtbar = true, weg = false, speicherUhr = 0, karteUhr = 0;

  const bild = () => JSON.stringify({ teile, sonden });
  const speichern = () => { clearTimeout(speicherUhr); speicherUhr = setTimeout(sichere, 250); };
  const sichere = () => { try { localStorage.setItem(SCHLUESSEL, JSON.stringify({ v: 1, teile, sonden, plan, elektronen })); } catch { /* Speicher voll oder gesperrt */ } };
  function setze(d) {   // neuen Stand übernehmen, Ladungen und Drehzahlen an gleicher Stelle behalten
    const alt = new Map(teile.map((t) => [t.art + kanteVon(t), mem.get(t)]));
    teile = d.teile; sonden = d.sonden; mem = new Map(); for (const t of teile) { const m = alt.get(t.art + kanteVon(t)); if (m) mem.set(t, m); }
  }
  function merke() { for (const m of mem.values()) m.weg = 0; hinweisBis = 0; zurueck.push(bild()); if (zurueck.length > 120) zurueck.shift(); vor.length = 0; }
  function neu() { erg = loese(teile, mem, 0); speichern(); leiste(); bitte(); }
  function zeit(von, nach) { if (!von.length) return; nach.push(bild()); setze(JSON.parse(von.pop())); gewaehlt = null; angefasst = true; kartenBau(); neu(); }

  /* ---------- Bauen ---------- */
  const anKante = (k) => teile.find((t) => kanteVon(t) === k);
  function setzeTeil(art, a, d, s = 1) {   // gibt das neue oder das vorhandene Bauteil zurück
    const [dx, dy] = DREH[d], b = [a[0] + dx, a[1] + dy], alt = anKante(kante(a, b));
    if (alt && (art === 'draht' || alt.art !== 'draht')) return alt;
    if (teile.length >= 200 || Math.max(...[...a, ...b].map(Math.abs)) > 40) return null;
    merke(); if (alt) teile.splice(teile.indexOf(alt), 1);
    const t = { art, x: a[0], y: a[1], d, ...ARTEN[art] }; if (art === 'wechsel') t.s = s; if (art === 'schalter') t.zu = false;
    teile.push(t); gebaut = angefasst = true; neu(); return t;
  }
  function loesche(t) { if (!t) return; merke(); teile.splice(teile.indexOf(t), 1); mem.delete(t); if (gewaehlt === t) { gewaehlt = null; kartenBau(); } gebaut = angefasst = true; neu(); }
  function aendere(f) { merke(); f(); angefasst = true; neu(); kartenBau(); }
  const schalte = (t) => aendere(() => { if (t.art === 'schalter') t.zu = !t.zu; else t.pos = 1 - t.pos; });
  function umpole(t) { const [a, b] = enden(t), ziel = { x: b[0], y: b[1], d: (t.d + 2) % 4 }; aendere(() => Object.assign(t, ziel, t.art === 'wechsel' ? { s: -t.s } : null)); }
  function drehe(t) {   // um den ersten Anschluss auf die nächste freie Kante drehen
    for (let k = 1; k < 4; k++) {
      const d = (t.d + k) % 4, neuK = kanteVon({ ...t, d }), da = anKante(neuK);
      if (!da || da === t) { aendere(() => { t.d = d; mem.delete(t); }); gebaut = true; return; }
    }
    sage('Kein Platz zum Drehen.');
  }
  function waehle(t) { gewaehlt = t; kartenBau(); bitte(); }
  function nimm(a) {
    if (a === 'voltmeter') { merke(); if (sonden) sonden = null; else sonden = startSonden(); angefasst = true; neu(); return; }
    werkzeug = werkzeug === a ? 'draht' : a; if (werkzeug !== 'draht') waehle(null); leiste(); bitte();
  }
  function startSonden() {   // an die Enden eines Verbrauchers oder der Batterie
    const t = ['widerstand', 'lampe', 'led', 'motor', 'kondensator', 'batterie'].map((a) => teile.find((x) => x.art === a)).find(Boolean);
    if (t) { const [a, b] = enden(t); return { rot: a, schwarz: b }; }
    const g = welt(B / 2, H / 2).map(Math.round); return { rot: [g[0] - 1, g[1]], schwarz: [g[0] + 1, g[1]] };
  }
  function lade(id) {
    if (teile.length) merke();
    setze(beispiel(id)); mem = new Map(); bsp = id; gewaehlt = null; gebaut = false; angefasst = false; werkzeug = 'draht'; cursor = null;
    sage(BEISPIELE.find((b) => b.id === id).text, 9000); kartenBau(); passe(); neu();
  }
  const sage = (t, ms = 4000) => { hinweis = t; hinweisBis = performance.now() + ms; meldungNeu(); };

  /* ---------- Ansicht ---------- */
  const welt = (x, y) => [(x - OX) / S, (y - OY) / S];
  const bs = (p) => [OX + p[0] * S, OY + p[1] * S];
  function passe() {
    if (!B) return;
    const p = [...teile.flatMap(enden), ...(sonden ? [sonden.rot, sonden.schwarz] : [])];
    const xs = p.length ? p.map((q) => q[0]) : [0, 4], ys = p.length ? p.map((q) => q[1]) : [0, 3];
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const oben = 46, unten = sonden ? 58 : 8;   // Platz für Hinweis und Voltmeter
    S = Math.max(34, Math.min(voll ? 130 : 96, B / (x1 - x0 + 1.5), (H - oben - unten) / (y1 - y0 + 0.9)));
    OX = B / 2 - ((x0 + x1) / 2) * S; OY = oben + (H - oben - unten) / 2 - ((y0 + y1) / 2) * S; bitte();
  }
  function mass() {
    const b = Math.round(flaeche.clientWidth); if (!b) return;
    const schmal = b < 700;
    const h = voll ? Math.max(320, Math.round(innerHeight - ['.sk-reihe', '.sk-leiste', '.sk-steuer'].reduce((a, q) => a + $(q, box).offsetHeight, 44))) : Math.round(schmal ? Math.max(380, Math.min(innerHeight - 350, b * 1.45)) : Math.max(440, Math.min(innerHeight - 300, 640)));
    const d = Math.min(2.5, devicePixelRatio || 1);
    if (b === B && h === H && cv.width === Math.round(b * d)) return;
    const erst = !B || Math.abs(b - B) > 40; const dx = (b - B) / 2, dy = (h - H) / 2;
    B = b; H = h; cv.style.height = `${h}px`; cv.width = Math.round(b * d); cv.height = Math.round(h * d); ctx.setTransform(d, 0, 0, d, 0, 0);
    if (erst) passe(); else { OX += dx; OY += dy; }
    zeichne();
  }
  function farben() {
    const st = getComputedStyle(document.documentElement), v = (n) => st.getPropertyValue(n).trim() || '#888';
    F = { text: v('--text'), grau: v('--grau'), flaeche: v('--flaeche'), hell: v('--hell'), linie: v('--linie'), stark: v('--linie-stark'), fach: v('--fach'), orange: v('--z-orange'), violett: v('--z-violett'), rot: v('--z-rot'), blau: v('--z-blau'), gelb: v('--z-gelb'), licht: v('--z-licht'), tuerkis: v('--z-tuerkis'), metall: v('--z-metall'), gruen: v('--z-gruen') };
    F.draht = F.text;
  }
  function leiste() {
    for (const k of $$('[data-wz]', box)) { const a = k.dataset.wz, an = a === 'voltmeter' ? !!sonden : werkzeug === a; k.classList.toggle('an', an); k.setAttribute('aria-pressed', an); }
    for (const k of $$('[data-plan]', box)) k.classList.toggle('aktiv', +k.dataset.plan === +plan);
    for (const k of $$('[data-el]', box)) k.classList.toggle('aktiv', +k.dataset.el === +elektronen);
    for (const k of $$('[data-bsp]', box)) { k.classList.toggle('an', k.dataset.bsp === bsp && !angefasst); }
    $('[data-t="rueck"]', box).disabled = !zurueck.length; $('[data-t="vor"]', box).disabled = !vor.length;
  }
  const symbole = () => { for (const k of $$('[data-wz]', box)) symbol($('canvas', k), F, k.dataset.wz, plan); };

  /* ---------- Karte zum gewählten Bauteil ---------- */
  function kartenBau() {
    const t = gewaehlt; karte.hidden = !t; if (!t) return;
    const r = t.defekt ? null : REIHEN[t.art], kn = (a, n, kl = '') => `<button type="button" data-a="${a}" class="${kl}">${n}</button>`;
    karte.innerHTML = `<header><b>${t.art === 'led' ? 'Leuchtdiode' : NAMEN[t.art]}</b><button type="button" class="sk-zu" data-a="zu" aria-label="Schließen">${icon('zu')}</button></header>
      <div class="sk-uip"><div class="u"><span>Spannung U</span><b data-u></b></div><div class="i"><span>Stromstärke I</span><b data-i></b></div><div><span>Leistung P</span><b data-p></b></div></div>
      ${r ? `<div class="sk-wert">${kn('minus', '−')}<div><b data-w>${wertText(t)}</b><input type="range" min="0" max="${r.length - 1}" value="${r.indexOf(t.wert)}" aria-label="${t.art === 'lampe' ? 'Nennspannung' : 'Wert'}"></div>${kn('plus', '+')}</div>` : ''}
      <div class="sk-tun">${t.defekt ? kn('neu', 'Ersetzen') : ''}${t.art === 'schalter' ? kn('um', t.zu ? 'Öffnen' : 'Schließen') : ''}${t.art === 'wechsel' ? kn('um', 'Umlegen') : ''}${t.art === 'led' ? Object.keys(LED_FARBEN).map((f) => `<button type="button" class="sk-farbe${t.farbe === f ? ' an' : ''}" data-f="${f}" aria-label="${f === 'gruen' ? 'grün' : f}"><i style="background:${LED_TON[f]}"></i></button>`).join('') : ''}
      ${['batterie', 'led'].includes(t.art) ? kn('pol', 'Umpolen') : ''}${kn('dreh', 'Drehen')}${kn('weg', 'Löschen', 'weg')}</div>`;
    kartenWerte(); kartenOrt();
  }
  function kartenOrt() {   // nicht über das gewählte Bauteil legen
    if (!gewaehlt || karte.hidden) return;
    karte.classList.remove('oben'); const [a, b] = enden(gewaehlt).map(bs), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    if (my > karte.offsetTop - 30 && mx > karte.offsetLeft - 30) karte.classList.add('oben');
  }
  function kartenWerte() {
    const t = gewaehlt, w = t && erg.werte.get(t); if (!w) return;
    const s = (k, v) => { const e = $(`[data-${k}]`, karte); if (e && e.textContent !== v) e.textContent = v; };
    s('u', volt(w.u)); s('i', ampere(w.i)); s('p', watt(w.p));
  }
  const setzeWert = (i) => { const r = REIHEN[gewaehlt.art]; gewaehlt.wert = r[Math.max(0, Math.min(r.length - 1, i))]; $('[data-w]', karte).textContent = wertText(gewaehlt); $('input', karte).value = r.indexOf(gewaehlt.wert); angefasst = true; neu(); kartenWerte(); };
  let regelt = false;
  karte.addEventListener('input', (e) => { if (!regelt) { merke(); regelt = true; } setzeWert(+e.target.value); });
  karte.addEventListener('change', () => { regelt = false; });
  karte.addEventListener('click', (e) => {
    const k = e.target.closest('button'), t = gewaehlt; if (!k || !t) return;
    if (k.dataset.f) return aendere(() => { t.farbe = k.dataset.f; });
    ({ zu: () => waehle(null), weg: () => loesche(t), dreh: () => drehe(t), pol: () => umpole(t), um: () => schalte(t), neu: () => aendere(() => { delete t.defekt; mem.delete(t); }),
      minus: () => { merke(); setzeWert(REIHEN[t.art].indexOf(t.wert) - 1); }, plus: () => { merke(); setzeWert(REIHEN[t.art].indexOf(t.wert) + 1); } })[k.dataset.a]?.();
  });

  /* ---------- Meldungen und Auftrag ---------- */
  let meldungText = '';
  function meldungNeu() {
    let t = '', alarm = false;
    const kaputt = teile.find((x) => x.defekt), kurz = [...erg.werte.entries()].find(([, w]) => w.kurz);
    if (kurz) { t = `Kurzschluss: ${ampere(kurz[1].i)} fließen fast ohne Widerstand von Pol zu Pol. Die Batterie wird heiß.`; alarm = true; }
    else if (kaputt) { t = { led: 'Die LED ist durchgebrannt: zu viel Strom. Sie braucht einen Vorwiderstand.', lampe: 'Die Lampe ist durchgebrannt: viel mehr als ihre Nennspannung.', sicherung: 'Die Sicherung hat ausgelöst. Der Kreis ist unterbrochen.' }[kaputt.art]; alarm = true; }
    else if (performance.now() < hinweisBis) t = hinweis;
    const h = t ? `<p${alarm ? ' class="alarm"' : ''}>${t}</p>` : '';
    if (h !== meldungText) meldung.innerHTML = meldungText = h;
  }
  const uvolt = () => (sonden && erg.verbunden(sonden.rot, sonden.schwarz) ? erg.v(sonden.rot) - erg.v(sonden.schwarz) : null);
  let auftragText = '';
  function auftragNeu() {
    const a = AUFTRAEGE[auftrag];
    if (!geschafft.has(auftrag) && angefasst && (!a.gebaut || gebaut) && !drueckt && a.ok({ teile, erg, mem, uv: uvolt(), gebaut })) geschafft.add(auftrag);
    const ok = geschafft.has(auftrag), h = `<p><b>${ok ? 'Geschafft' : 'Probier das'} · ${auftrag + 1} von ${AUFTRAEGE.length}</b>${a.text}</p><button type="button" class="knopf leise" data-t="weiter">Nächster</button>`;
    if (h === auftragText) return; auftragText = h; const e = $('.sk-auftrag', box); e.innerHTML = h; e.classList.toggle('ok', ok);
  }

  /* ---------- Zeichnen ---------- */
  const tempo = (i) => (Math.abs(i) < 1e-4 ? 0 : Math.sign(i) * Math.min(130, 220 * Math.abs(i) ** 0.65));
  function punktAuf(x, y, w) {
    ctx.beginPath(); ctx.arc(x, y, Math.max(2.6, S * 0.048), 0, 7); ctx.fillStyle = elektronen ? F.tuerkis : F.orange; ctx.fill();
    if (ruhig) return;
    if (elektronen && S > 50) { ctx.fillStyle = F.flaeche; ctx.fillRect(x - 2, y - 0.6, 4, 1.2); }
  }
  function punkte(a, b, weg_, von = 0, bis = 1) {   // zwei Punkte je Kantenlänge, weg_ in Punktabständen
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round((l / S) * 2)), f = ((weg_ % 1) + 1) % 1;
    for (let k = 0; k < n; k++) { const q = (k + f) / n; if (q >= von && q <= bis) punktAuf(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q); }
  }
  function pfeilchen(a, b, sinn) {
    const w = Math.atan2(b[1] - a[1], b[0] - a[0]) + (sinn > 0 ? 0 : Math.PI), x = a[0] + (b[0] - a[0]) * 0.14, y = a[1] + (b[1] - a[1]) * 0.14, r = Math.max(6, S * 0.1);
    ctx.beginPath(); ctx.moveTo(x + Math.cos(w) * r, y + Math.sin(w) * r); ctx.lineTo(x + Math.cos(w + 2.4) * r, y + Math.sin(w + 2.4) * r); ctx.lineTo(x + Math.cos(w - 2.4) * r, y + Math.sin(w - 2.4) * r); ctx.closePath(); ctx.fillStyle = elektronen ? F.tuerkis : F.orange; ctx.fill();
  }
  function inKante(t, f) { const [a, b] = enden(t).map(bs); ctx.save(); ctx.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); ctx.rotate((t.d * Math.PI) / 2); ctx.scale(S / 72, S / 72); f(); ctx.restore(); }
  const optionen = (t) => { const w = erg.werte.get(t), m = mem.get(t) || {}; return { plan, dreh: (t.d * Math.PI) / 2, hell: helligkeit(t, w), winkel: m.winkel || 0, tempo: m.e || 0, strom: w?.i || 0, ladung: t.art === 'kondensator' ? Math.max(-1, Math.min(1, (m.uc || 0) / 9)) : 0, heiss: !!w?.kurz }; };
  function schrift(t, x, y, { farbe = F.text, gr = 13, aus = 'center' } = {}) {
    ctx.font = `650 ${gr}px Inter, system-ui, sans-serif`; ctx.textAlign = aus; ctx.textBaseline = 'middle';
    const br = ctx.measureText(t).width; x = Math.max(3 + (aus === 'center' ? br / 2 : aus === 'right' ? br : 0), Math.min(B - 3 - (aus === 'center' ? br / 2 : aus === 'left' ? br : 0), x));
    ctx.lineWidth = 3.5; ctx.strokeStyle = F.flaeche; ctx.lineJoin = 'round'; ctx.strokeText(t, x, y); ctx.fillStyle = farbe; ctx.fillText(t, x, y);
  }
  function zeichne() {
    if (!B || weg) return;
    ctx.clearRect(0, 0, B, H);
    // Raster
    ctx.fillStyle = F.stark;
    for (let x = ((OX % S) + S) % S; x < B; x += S) for (let y = ((OY % S) + S) % S; y < H; y += S) { ctx.beginPath(); ctx.arc(x, y, 2, 0, 7); ctx.fill(); }
    const kurz = [...erg.werte.values()].find((w) => w.kurz);
    const grad = new Map(), xs = [], ys = [];
    for (const t of teile) for (const p of enden(t)) { const k = knoten(...p); grad.set(k, (grad.get(k) || 0) + 1); xs.push(p[0]); ys.push(p[1]); }
    const mitte = bs([(Math.min(...xs) + Math.max(...xs)) / 2 || 0, (Math.min(...ys) + Math.max(...ys)) / 2 || 0]);
    // Kurzschlussweg und Licht unter alles
    if (kurz) {
      ctx.save(); ctx.globalAlpha = 0.24 + (ruhig ? 0 : 0.08 * Math.sin(performance.now() / 180)); ctx.strokeStyle = F.rot; ctx.lineWidth = S * 0.24; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath();
      for (const t of teile) { const w = erg.werte.get(t); if (w && Math.abs(w.i) > 0.5 * Math.abs(kurz.i)) { const [a, b] = enden(t).map(bs); ctx.moveTo(...a); ctx.lineTo(...b); } }
      ctx.stroke(); ctx.restore();
    }
    for (const t of teile) {
      const [a, b] = enden(t).map(bs), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, w = erg.werte.get(t), h = helligkeit(t, w);
      if (h > 0.01) glimmen(ctx, mx, my, S * (t.art === 'led' ? 0.55 + 0.25 * Math.min(1, h) : 0.45 + 0.75 * Math.min(1.3, h)), t.art === 'led' ? LED_TON[t.farbe] : F.gelb, 0.15 + 0.7 * h);
    }
    // Leitungen und Anschlussdrähte
    for (const t of teile) {
      if (t.art === 'wechsel') continue;
      inKante(t, () => (t.art === 'draht' ? zeichneTeil(ctx, F, t, { plan }) : draehte(ctx, F, KOERPER[t.art][plan ? 0 : 1], plan)));
    }
    // wandernde Punkte (technische Stromrichtung, Elektronen laufen entgegen)
    for (const t of teile) {
      if (t.art === 'wechsel') continue;
      const w = erg.werte.get(t), v = w ? tempo(w.i) * (elektronen ? -1 : 1) : 0; if (!v) continue;
      const [a, b] = enden(t).map(bs);
      if (ruhig) pfeilchen(a, b, v); else punkte(a, b, mem.get(t)?.weg || 0);
    }
    // Körper
    for (const t of teile) {
      if (t.art === 'draht') continue;
      if (t.art === 'wechsel') {
        const [p, q1, q2] = enden(t).map(bs); const wege = zeichneWechsel(ctx, F, p, q1, q2, t.pos, S / 72, plan);
        const w = erg.werte.get(t), v = w ? tempo(w.i) * (elektronen ? -1 : 1) : 0; if (v) { const l = wege[t.pos]; if (ruhig) pfeilchen(l[0], l[1], v); else for (let k = 1; k < l.length; k++) punkte(l[k - 1], l[k], mem.get(t)?.weg || 0); }
        continue;
      }
      inKante(t, () => zeichneTeil(ctx, F, t, { ...optionen(t), ohneDraht: true }));
    }
    // Knoten: Verzweigung als Punkt, offenes Ende als Ring
    for (const [k, n] of grad) { const [x, y] = bs(k.split(',').map(Number)); if (n >= 3) { ctx.beginPath(); ctx.arc(x, y, Math.max(3.5, S * 0.065), 0, 7); ctx.fillStyle = F.text; ctx.fill(); } else if (n === 1) { ctx.beginPath(); ctx.arc(x, y, Math.max(3.5, S * 0.06), 0, 7); ctx.fillStyle = F.flaeche; ctx.fill(); ctx.strokeStyle = F.text; ctx.lineWidth = 1.8; ctx.stroke(); } }
    // Beschriftung, vom Schaltungsinneren weg
    const gr = Math.max(11, Math.min(15, S * 0.18));
    for (const t of teile) {
      const w = erg.werte.get(t), text = t.art === 'amperemeter' ? ampere(w?.i || 0) : t.art === 'wechsel' ? '' : wertText(t); if (!text) continue;
      const [a, b] = enden(t).map(bs), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, farbe = t.art === 'amperemeter' ? F.orange : t.art === 'batterie' ? F.violett : F.text;
      const hoch = t.d % 2, ab = S * (plan ? 0.23 : 0.29) + 4;
      if (hoch) { let r = mx >= mitte[0] - 1 ? 1 : -1; ctx.font = `650 ${gr}px Inter, system-ui, sans-serif`; const br = ctx.measureText(text).width, passt = (s) => (s > 0 ? mx + ab + br <= B - 3 : mx - ab - br >= 3);
        const voll_ = (s) => teile.some((o) => { if (o === t || o.art === 'draht') return false; const [p, q] = enden(o).map(bs), ox = (p[0] + q[0]) / 2, oy = (p[1] + q[1]) / 2; return Math.abs(oy - my) < S * 0.4 && (ox - mx) * s > 0 && Math.abs(ox - mx) < ab + br + S * 0.25; });
        if ((!passt(r) || voll_(r)) && passt(-r) && !voll_(-r)) r = -r; schrift(text, mx + r * ab, my, { farbe, gr, aus: r > 0 ? 'left' : 'right' }); }
      else { const r = my > mitte[1] + 1 ? 1 : -1; schrift(text, mx, my + r * (ab + 4), { farbe, gr }); }
    }
    // Auswahl, Zeiger, Vorschau
    const rahme = (p, q, farbe, strich) => { ctx.save(); ctx.strokeStyle = farbe; ctx.lineWidth = 2; if (strich) ctx.setLineDash([5, 5]); const [a, b] = [bs(p), bs(q)], r = S * 0.3; ctx.beginPath(); ctx.roundRect(Math.min(a[0], b[0]) - (a[0] === b[0] ? r : 0), Math.min(a[1], b[1]) - (a[1] === b[1] ? r : 0), Math.abs(b[0] - a[0]) || 2 * r, Math.abs(b[1] - a[1]) || 2 * r, 10); ctx.stroke(); ctx.restore(); };
    if (gewaehlt && teile.includes(gewaehlt)) rahme(...enden(gewaehlt).slice(0, 2), F.fach);
    if (geist) { const t = { ...ARTEN[geist.art], art: geist.art, x: geist.a[0], y: geist.a[1], d: geist.d, s: geist.s }; const da = anKante(kanteVon(t)), frei = !da || da.art === 'draht' || da === geist.von; rahme(...enden(t).slice(0, 2), frei ? F.fach : F.rot, true); ctx.save(); ctx.globalAlpha = 0.6; if (t.art === 'wechsel') zeichneWechsel(ctx, F, ...enden(t).map(bs), 0, S / 72, plan); else inKante(t, () => zeichneTeil(ctx, F, t, { plan, dreh: (t.d * Math.PI) / 2 })); ctx.restore(); }
    if (pfad?.length) { ctx.save(); ctx.strokeStyle = F.fach; ctx.lineWidth = Math.max(4, S * 0.08); ctx.lineCap = ctx.lineJoin = 'round'; ctx.globalAlpha = 0.75; ctx.beginPath(); pfad.forEach((p, i) => (i ? ctx.lineTo(...bs(p)) : ctx.moveTo(...bs(p)))); ctx.stroke(); ctx.beginPath(); ctx.arc(...bs(pfad[0]), S * 0.1, 0, 7); ctx.fillStyle = F.fach; ctx.fill(); ctx.restore(); }
    if (cursor) { const [x, y] = bs(cursor); ctx.save(); ctx.strokeStyle = F.fach; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.stroke(); ctx.restore(); }
    if (sonden) voltmeter();
    if (!teile.length) { schrift('Zieh von Punkt zu Punkt für eine Leitung.', B / 2, H / 2 - 12, { farbe: F.grau, gr: 14 }); schrift('Wähl unten ein Bauteil und tipp aufs Brett.', B / 2, H / 2 + 12, { farbe: F.grau, gr: 14 }); }
  }
  /* Voltmeter: Kästchen unten links, zwei Messspitzen mit Kabel */
  const griff = (farbe) => { const [x, y] = sondeZieht?.farbe === farbe ? sondeZieht.pos : bs(sonden[farbe]); return { spitze: [x, y], griff: [x + (farbe === 'rot' ? -24 : 24), y + 30] }; };
  function voltmeter() {
    const u = uvolt(), text = u === null ? '– V' : `${u < -0.005 ? '−' : ''}${volt(u)}`, bx = 10, by = H - 54, bw = 108;
    for (const farbe of ['schwarz', 'rot']) {
      const g = griff(farbe), c = farbe === 'rot' ? '#dc2626' : F.text, start = [bx + (farbe === 'rot' ? 24 : bw - 24), by];
      ctx.save(); ctx.strokeStyle = c; ctx.lineCap = 'round'; ctx.lineWidth = 2; ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.moveTo(...start); ctx.bezierCurveTo(start[0], start[1] - 50, g.griff[0], g.griff[1] + 60, ...g.griff); ctx.stroke(); ctx.globalAlpha = 1;
      ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(...g.spitze); ctx.lineTo(...g.griff); ctx.stroke(); ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo((g.spitze[0] + g.griff[0]) / 2, (g.spitze[1] + g.griff[1]) / 2); ctx.lineTo(...g.griff); ctx.stroke();
      ctx.beginPath(); ctx.arc(...g.griff, 11, 0, 7); ctx.fillStyle = c; ctx.fill(); ctx.beginPath(); ctx.arc(...g.spitze, 4, 0, 7); ctx.fill();
      ctx.fillStyle = F.flaeche; ctx.font = '700 13px Inter, system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(farbe === 'rot' ? '+' : '−', g.griff[0], g.griff[1] + 0.5); ctx.restore();
    }
    ctx.save(); ctx.beginPath(); ctx.roundRect(bx, by, bw, 44, 11); ctx.fillStyle = F.flaeche; ctx.fill(); ctx.strokeStyle = F.violett; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    schrift('Voltmeter', bx + bw / 2, by + 11, { farbe: F.grau, gr: 10.5 }); schrift(text, bx + bw / 2, by + 30, { farbe: F.violett, gr: 17 });
  }

  /* ---------- Ablauf ---------- */
  function takt(z) {
    uhr = 0; if (weg) return;
    if (!box.isConnected) return;
    const dt = Math.min(0.05, Math.max(0, (z - vorher) / 1000)); vorher = z;
    if (dt > 0) {
      erg = schritt(teile, mem, dt);
      if (erg.kaputt.length) { speichern(); if (gewaehlt) kartenBau(); }
      for (const t of teile) { const w = erg.werte.get(t); let m = mem.get(t); if (!m) mem.set(t, (m = { uc: 0, e: 0, winkel: 0, u: 0 })); m.weg = ((m.weg || 0) + dt * tempo(w.i) * (elektronen ? -1 : 1) / 36) % 1; }
    }
    zeichne();
    if ((karteUhr += dt) > 0.12 || !dt) { karteUhr = 0; kartenWerte(); meldungNeu(); auftragNeu(); }
    bitte();
  }
  function bitte() { if (!uhr && !weg && sichtbar && !document.hidden) uhr = requestAnimationFrame((z) => takt(z)); }
  const wecke = () => { vorher = performance.now(); bitte(); };

  /* ---------- Finger und Maus ---------- */
  let drueckt = null, geist = null, pfad = null, sondeZieht = null; const finger = new Map();
  const ort = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function naechsteKante([gx, gy]) {   // { a, d, ab, s }
    const h = { a: [Math.floor(gx), Math.round(gy)], d: 0 }, v = { a: [Math.round(gx), Math.floor(gy)], d: 1 };
    const dh = Math.hypot(gx - h.a[0] - 0.5, gy - h.a[1]), dv = Math.hypot(gx - v.a[0], gy - v.a[1] - 0.5);
    const k = dh <= dv ? { ...h, ab: dh } : { ...v, ab: dv };
    k.s = k.d === 0 ? (gy >= k.a[1] ? 1 : -1) : gx <= k.a[0] ? 1 : -1;
    return k;
  }
  function teilBei(g) {
    let best = null, ab = Math.max(0.3, 20 / S);
    for (const t of teile) {
      const p = enden(t), strecken = t.art === 'wechsel' ? [[p[0], p[1]], [p[0], p[2]]] : [p];
      for (const [a, b] of strecken) { const dx = b[0] - a[0], dy = b[1] - a[1], q = Math.max(0.12, Math.min(0.88, ((g[0] - a[0]) * dx + (g[1] - a[1]) * dy) / (dx * dx + dy * dy))), d = Math.hypot(g[0] - a[0] - q * dx, g[1] - a[1] - q * dy) - (t.art === 'draht' ? 0 : 0.04); if (d < ab) { ab = d; best = t; } }
    }
    return best;
  }
  const beiKnoten = (g) => { const k = g.map(Math.round); return Math.hypot(g[0] - k[0], g[1] - k[1]) < Math.max(0.27, 17 / S) ? k : null; };
  function geistVon(g, art, von) {
    const k = naechsteKante(g), [dx, dy] = DREH[k.d]; let a = k.a, d = k.d, s = k.s;
    if (von && (von.d % 2) === d && von.d >= 2) { a = [a[0] + dx, a[1] + dy]; d += 2; s = -s; }   // Richtung beim Verschieben behalten
    else if (!von && art === 'led') d = d === 0 ? 0 : 1;
    return { art, a, d, s: von?.art === 'wechsel' ? von.s : s, von };
  }
  function weiterPfad(g) {   // Leitung folgt dem Finger von Punkt zu Punkt
    const ziel = g.map(Math.round); if (Math.hypot(g[0] - ziel[0], g[1] - ziel[1]) > 0.42) return;
    for (let n = 0; n < 40; n++) {
      const l = pfad.at(-1), dx = ziel[0] - l[0], dy = ziel[1] - l[1]; if (!dx && !dy) return;
      const p = Math.abs(dx) >= Math.abs(dy) && dx ? [l[0] + Math.sign(dx), l[1]] : [l[0], l[1] + Math.sign(dy)];
      const vorletzt = pfad.at(-2); if (vorletzt && vorletzt[0] === p[0] && vorletzt[1] === p[1]) pfad.pop(); else pfad.push(p);
    }
  }
  function legeLeitung(p) {
    const neue = [];
    for (let i = 1; i < p.length; i++) { const a = p[i - 1], d = DREH.findIndex(([x, y]) => x === p[i][0] - a[0] && y === p[i][1] - a[1]); if (!anKante(kante(a, p[i])) && teile.length + neue.length < 200 && Math.max(...p[i].map(Math.abs), ...a.map(Math.abs)) <= 40) neue.push({ art: 'draht', x: a[0], y: a[1], d }); }
    if (!neue.length) return; merke(); teile.push(...neue); gebaut = angefasst = true; waehle(null); neu();
  }
  cv.addEventListener('pointerdown', (e) => {
    if (e.button > 0) return;
    e.preventDefault(); cv.setPointerCapture(e.pointerId); cv.focus({ preventScroll: true }); cursor = null;
    const xy = ort(e); finger.set(e.pointerId, xy);
    if (finger.size === 2) { if (drueckt?.lang) clearTimeout(drueckt.lang); drueckt = { zoom: true }; geist = pfad = sondeZieht = null; return; }
    if (finger.size > 2) return;
    const g = welt(...xy);
    if (sonden) for (const farbe of ['rot', 'schwarz']) { const q = griff(farbe); if (Math.hypot(xy[0] - q.griff[0], xy[1] - q.griff[1]) < 24 || Math.hypot(xy[0] - q.spitze[0], xy[1] - q.spitze[1]) < 14) { merke(); drueckt = { sonde: true }; sondeZieht = { farbe, pos: q.spitze, dx: q.spitze[0] - xy[0], dy: q.spitze[1] - xy[1] }; bitte(); return; } }
    const t = teilBei(g), k = beiKnoten(g);
    drueckt = { xy, g, t, k, bewegt: false };
    if (werkzeug === 'radierer') { drueckt.radiert = true; loesche(t); return; }
    if (werkzeug !== 'draht') { if (!t || t.art === 'draht') { drueckt.setzt = true; geist = geistVon(g, werkzeug); } }
    else if (k) drueckt.draht = k;
    else if (!t) drueckt.draht = g.map(Math.round);
    if (t && t.art !== 'draht' && !drueckt.draht) drueckt.lang = setTimeout(() => { if (drueckt && !drueckt.bewegt) { drueckt.fertig = true; waehle(t); } }, 450);
    bitte();
  });
  cv.addEventListener('pointermove', (e) => {
    if (!finger.has(e.pointerId)) return;
    const xy = ort(e), alt = finger.get(e.pointerId); finger.set(e.pointerId, xy);
    if (drueckt?.zoom) {
      const andere = [...finger.entries()].find(([id]) => id !== e.pointerId)?.[1]; if (!andere) return;
      const d0 = Math.hypot(alt[0] - andere[0], alt[1] - andere[1]), d1 = Math.hypot(xy[0] - andere[0], xy[1] - andere[1]);
      OX += (xy[0] - alt[0]) / 2; OY += (xy[1] - alt[1]) / 2; if (d0 > 20) zoome(d1 / d0, (xy[0] + andere[0]) / 2, (xy[1] + andere[1]) / 2); bitte(); return;
    }
    if (!drueckt) return;
    if (drueckt.sonde) { sondeZieht.pos = [xy[0] + sondeZieht.dx, xy[1] + sondeZieht.dy]; sonden[sondeZieht.farbe] = welt(...sondeZieht.pos).map((v) => Math.max(-41, Math.min(41, Math.round(v)))); bitte(); return; }
    const g = welt(...xy);
    if (drueckt.radiert) { loesche(teilBei(g)); return; }
    if (!drueckt.bewegt && Math.hypot(xy[0] - drueckt.xy[0], xy[1] - drueckt.xy[1]) < 9) return;
    drueckt.bewegt = true; clearTimeout(drueckt.lang);
    if (drueckt.setzt) geist = geistVon(g, werkzeug);
    else if (drueckt.draht) { pfad ||= [drueckt.draht]; weiterPfad(g); }
    else if (drueckt.t?.art === 'draht') { pfad ||= [drueckt.g.map(Math.round)]; weiterPfad(g); }
    else if (drueckt.t) geist = geistVon(g, drueckt.t.art, drueckt.t);
    bitte();
  });
  function los(e, abbruch) {
    if (!finger.delete(e.pointerId)) return;
    const d = drueckt; if (!d) return;
    if (d.zoom) { if (!finger.size) drueckt = null; return; }
    drueckt = null; clearTimeout(d.lang);
    const g = geist, p = pfad; geist = pfad = null;
    if (d.sonde) { sondeZieht = null; angefasst = true; neu(); return; }
    if (!abbruch && !d.fertig) {
      if (g && d.setzt) { const t = setzeTeil(g.art, g.a, g.d, g.s); if (t && ['batterie', 'widerstand', 'led', 'kondensator', 'sicherung'].includes(t.art)) waehle(t); }
      else if (g) verschiebe(g);
      else if (p && p.length > 1) legeLeitung(p);
      else if (!d.bewegt && !d.radiert) { if (d.t && (d.t.art === 'schalter' || d.t.art === 'wechsel')) { if (gewaehlt && gewaehlt !== d.t) waehle(null); schalte(d.t); } else waehle(d.t || null); }
    }
    bitte();
  }
  cv.addEventListener('pointerup', (e) => los(e)); cv.addEventListener('pointercancel', (e) => los(e, true));
  function verschiebe(g) {
    const t = g.von, k = kanteVon({ ...t, x: g.a[0], y: g.a[1], d: g.d, s: g.s }), da = anKante(k);
    if ((da && da !== t && da.art !== 'draht') || Math.max(...g.a.map(Math.abs)) > 39) return;
    if (da === t) return;
    merke(); if (da) teile.splice(teile.indexOf(da), 1); Object.assign(t, { x: g.a[0], y: g.a[1], d: g.d }, t.art === 'wechsel' ? { s: g.s } : null); gebaut = angefasst = true; neu(); if (gewaehlt === t) kartenBau();
  }
  function zoome(f, x, y) { const n = Math.max(30, Math.min(140, S * f)), q = n / S; OX = x - (x - OX) * q; OY = y - (y - OY) * q; S = n; }
  cv.addEventListener('wheel', (e) => { if (!e.ctrlKey && !voll) return; e.preventDefault(); zoome(Math.exp(-e.deltaY * 0.002), ...ort(e)); bitte(); }, { passive: false });
  cv.addEventListener('contextmenu', (e) => { e.preventDefault(); const t = teilBei(welt(...ort(e))); if (t) waehle(t); });

  /* Bauteil aus der Leiste aufs Brett ziehen */
  let zug = null;
  const leisteEl = $('.sk-leiste', box);
  leisteEl.addEventListener('pointerdown', (e) => { const k = e.target.closest('[data-wz]'); if (!k || e.button > 0) return; const a = k.dataset.wz; if (a === 'radierer' || a === 'draht') return; zug = { a, k, x: e.clientX, y: e.clientY, id: e.pointerId, el: null }; });
  const zugWeg = (e) => {
    if (!zug || e.pointerId !== zug.id) return;
    if (!zug.el) {
      if (Math.hypot(e.clientX - zug.x, e.clientY - zug.y) < 10) return;
      if (e.pointerType !== 'mouse' && Math.abs(e.clientX - zug.x) > Math.abs(e.clientY - zug.y)) { zug = null; return; }   // die Leiste wird gewischt
      zug.el = document.createElement('canvas'); zug.el.className = 'sk-geist'; document.body.append(zug.el); symbol(zug.el, F, zug.a, plan); zug.el.style.width = '72px'; zug.el.style.height = '51px';
    }
    e.preventDefault(); zug.el.style.left = `${e.clientX}px`; zug.el.style.top = `${e.clientY}px`;
    const r = cv.getBoundingClientRect(), drin = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
    zug.el.hidden = drin; const g = welt(...ort(e));
    geist = drin && zug.a !== 'voltmeter' ? geistVon(g, zug.a) : null; zug.drin = drin; bitte();
  };
  const zugEnde = (e) => {
    if (!zug || e.pointerId !== zug.id) return;
    const z = zug; zug = null; if (!z.el) return;
    z.el.remove(); const g = geist; geist = null; ignoriereKlick = performance.now();
    if (e.type === 'pointercancel' || !z.drin) { bitte(); return; }
    if (z.a === 'voltmeter') { if (!sonden) nimm('voltmeter'); } else if (g) { const t = setzeTeil(g.art, g.a, g.d, g.s); if (t) waehle(t); }
    bitte();
  };
  let ignoriereKlick = 0;
  addEventListener('pointermove', zugWeg, { passive: false }); addEventListener('pointerup', zugEnde); addEventListener('pointercancel', zugEnde);
  const nichtWischen = (e) => { if (zug?.el) e.preventDefault(); }; leisteEl.addEventListener('touchmove', nichtWischen, { passive: false });

  /* ---------- Knöpfe ---------- */
  let leerSicher = 0;
  function gross(x) { voll = x; box.classList.toggle('voll', x); document.documentElement.classList.toggle('sk-offen', x); const k = $('[data-t="gross"]', box); k.innerHTML = icon(x ? 'zu' : 'gross'); k.title = x ? 'Vollbild beenden' : 'Vollbild'; k.setAttribute('aria-label', k.title); B = 0; mass(); if (!x) box.scrollIntoView({ block: 'nearest' }); }
  box.addEventListener('click', (e) => {
    const k = e.target.closest('button'); if (!k || karte.contains(k)) return;
    if (k.dataset.wz) { if (performance.now() - ignoriereKlick > 300) nimm(k.dataset.wz); }
    else if (k.dataset.bsp) lade(k.dataset.bsp);
    else if (k.dataset.plan) { plan = k.dataset.plan === '1'; leiste(); symbole(); speichern(); bitte(); }
    else if (k.dataset.el) { elektronen = k.dataset.el === '1'; leiste(); speichern(); if (elektronen) sage('Elektronen wandern vom Minuspol zum Pluspol, entgegen der technischen Stromrichtung.', 5000); bitte(); }
    else ({ rueck: () => zeit(zurueck, vor), vor: () => zeit(vor, zurueck), gross: () => gross(!voll), passen: () => { passe(); kartenOrt(); },
      weiter: () => { auftrag = (auftrag + 1) % AUFTRAEGE.length; gebaut = false; angefasst = false; auftragNeu(); leiste(); },
      leer: () => { if (!teile.length && !sonden) return; merke(); teile = []; sonden = null; mem = new Map(); gewaehlt = null; bsp = null; gebaut = angefasst = true; kartenBau(); sage('Alles gelöscht. Mit Rückgängig holst du es zurück.'); neu(); } })[k.dataset.t]?.();
  });

  /* ---------- Tasten ---------- */
  function taste(e) {
    if (e.key === 'Escape') {
      if (gewaehlt || werkzeug !== 'draht' || cursor || voll) { e.preventDefault(); e.stopImmediatePropagation(); if (gewaehlt) waehle(null); else if (werkzeug !== 'draht') nimm(werkzeug); else if (cursor) { cursor = null; bitte(); } else gross(false); }
      return;
    }
    const ziel = e.target; if (!(box.contains(ziel) || ziel === document.body) || document.querySelector('#suche:not([hidden])')) return;
    const c = e.key.toLowerCase();
    if (e.ctrlKey || e.metaKey) { if (c === 'z') { e.preventDefault(); e.shiftKey ? zeit(vor, zurueck) : zeit(zurueck, vor); } else if (c === 'y') { e.preventDefault(); zeit(vor, zurueck); } return; }
    if (e.altKey) return;
    const richtung = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].indexOf(e.key);
    if (richtung >= 0) {
      if (ziel.tagName === 'INPUT' || (ziel !== cv && ziel !== document.body)) return;
      e.preventDefault(); const [dx, dy] = DREH[richtung];
      if (!cursor) { const p = teile.length ? enden(teile[0])[0] : welt(B / 2, H / 2).map(Math.round); cursor = [...p]; }
      const nach = [cursor[0] + dx, cursor[1] + dy]; if (Math.max(...nach.map(Math.abs)) > 40) return;
      if (e.shiftKey) { if (werkzeug === 'radierer') loesche(anKante(kante(cursor, nach))); else if (werkzeug === 'draht') legeLeitung([cursor, nach]); else { const t = setzeTeil(werkzeug, cursor, richtung, 1); if (t) waehle(t); } }
      cursor = nach; const [x, y] = bs(cursor); if (x < 20) OX += 30 - x; if (x > B - 20) OX -= x - B + 30; if (y < 20) OY += 30 - y; if (y > H - 20) OY -= y - H + 30; bitte(); return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && (ziel === cv || ziel === document.body)) {
      e.preventDefault();
      if (e.key === ' ' && gewaehlt && ['schalter', 'wechsel'].includes(gewaehlt.art)) return schalte(gewaehlt);
      if (!cursor) return;
      const da = teile.filter((t) => enden(t).some((p) => p[0] === cursor[0] && p[1] === cursor[1])).sort((a, b) => (a.art === 'draht') - (b.art === 'draht'));
      if (da.length) waehle(da[(da.indexOf(gewaehlt) + 1) % da.length]);
      return;
    }
    if ((e.key === 'Delete' || e.key === 'Backspace') && gewaehlt) { e.preventDefault(); return loesche(gewaehlt); }
    if (c === 'r' && gewaehlt) return drehe(gewaehlt);
    if (c === 'u' && gewaehlt) return umpole(gewaehlt);
    if ((c === '+' || c === '-') && gewaehlt && REIHEN[gewaehlt.art] && !gewaehlt.defekt) { merke(); return setzeWert(REIHEN[gewaehlt.art].indexOf(gewaehlt.wert) + (c === '+' ? 1 : -1)); }
    if ((c === ',' || c === '.') && cursor && sonden) return aendere(() => { sonden[c === ',' ? 'rot' : 'schwarz'] = [...cursor]; });
    const w = WERKZEUGE.find((x) => x[2].toLowerCase() === c); if (w && !e.repeat) { if (w[0] === 'voltmeter') nimm(w[0]); else { werkzeug = w[0]; if (w[0] !== 'draht') waehle(null); leiste(); } bitte(); }
  }
  addEventListener('keydown', taste, true);

  /* ---------- Start und Ende ---------- */
  const ro = new ResizeObserver(() => mass()), io = new IntersectionObserver((l) => { sichtbar = l.at(-1).isIntersecting; if (sichtbar) wecke(); });
  ro.observe(flaeche); io.observe(cv);
  const fenster = () => mass(), sicht = () => { if (!document.hidden) wecke(); }, hell = () => { farben(); symbole(); zeichne(); };
  addEventListener('resize', fenster); document.addEventListener('visibilitychange', sicht); document.addEventListener('gs-darstellung', hell); addEventListener('pagehide', sichere);
  let alt = null;
  try { const roh = JSON.parse(localStorage.getItem(SCHLUESSEL)); if (roh?.v === 1) { alt = pruefe(roh); plan = roh.plan !== false; elektronen = roh.elektronen === true; } } catch { /* unlesbar */ }
  farben(); symbole();
  if (alt?.teile.length) { teile = alt.teile; sonden = alt.sonden; sage('Hier ist deine letzte Schaltung.'); } else { teile = beispiel('einfach').teile; bsp = 'einfach'; sage(BEISPIELE[0].text, 9000); }
  erg = loese(teile, mem, 0); leiste(); auftragNeu(); meldungNeu(); mass(); wecke(); document.fonts?.ready.then(() => { symbole(); zeichne(); });

  return () => {
    weg = true; cancelAnimationFrame(uhr); clearTimeout(speicherUhr); sichere(); zug?.el?.remove();
    ro.disconnect(); io.disconnect(); document.documentElement.classList.remove('sk-offen');
    removeEventListener('keydown', taste, true); removeEventListener('resize', fenster); removeEventListener('pointermove', zugWeg); removeEventListener('pointerup', zugEnde); removeEventListener('pointercancel', zugEnde); removeEventListener('pagehide', sichere);
    document.removeEventListener('visibilitychange', sicht); document.removeEventListener('gs-darstellung', hell);
    stil.remove(); box.remove();
  };
};
