// Optische Bank: Lichtquellen und Körper frei aufbauen, echte Strahlverfolgung mit Brechung, Totalreflexion, Teilreflexen und Dispersion
import { icon, de, $, $$ } from '../../gemeinsam/nawi/js/kern.js';
import { STOFFE, brechzahl, farbeVon, istKoerper, istQuelle, dreh, lokal, welt, flaechen, enthaelt, linsenMasse, prismaEcken, brennweite, verfolge, winkelDiff } from './optik-rechnen.js';
import { BEISPIELE, AUFTRAEGE, rahmen } from './optik-beispiele.js';

const NAMEN = { laser: 'Laser', buendel: 'Bündel', punkt: 'Punktlicht', sammel: 'Sammellinse', zerstreu: 'Zerstreuungslinse', prisma: 'Prisma', halbkreis: 'Halbkreis', rechteck: 'Quader', kreis: 'Kugel', leiter: 'Lichtleiter', spiegel: 'Spiegel', hohl: 'Hohlspiegel', woelb: 'Wölbspiegel', schirm: 'Schirm', blende: 'Blende' };
const KURZ = { zerstreu: 'Zerstreuung' };
const NEU = {
  laser: { farbe: 'weiss', nm: 589 }, buendel: { farbe: 'gruen', nm: 589, breite: 12, anz: 7 }, punkt: { farbe: 'licht', nm: 589, oeff: 60, anz: 11 },
  sammel: { r: 30, h: 11, stoff: 'kron' }, zerstreu: { r: 30, h: 11, stoff: 'kron' }, prisma: { s: 18, g: 60, stoff: 'flint' }, halbkreis: { r: 12, stoff: 'kron' },
  rechteck: { l: 24, d: 12, stoff: 'kron' }, kreis: { r: 11, stoff: 'wasser' }, leiter: { l: 60, d: 6, bieg: 90, stoff: 'kron' },
  spiegel: { l: 20 }, hohl: { r: 46, h: 14 }, woelb: { r: 36, h: 14 }, schirm: { l: 24 }, blende: { l: 30, o: 5 },
};
// Regler je Art: [Feld, Name, min, max, Schritt, Einheit]
const REGLER = {
  buendel: [['breite', 'Breite', 2, 50, 1, 'cm'], ['anz', 'Strahlen', 2, 25, 1, '']], punkt: [['oeff', 'Öffnungswinkel', 10, 360, 5, '°'], ['anz', 'Strahlen', 3, 48, 1, '']],
  sammel: [['r', 'Krümmungsradius', 12, 90, 1, 'cm'], ['h', 'Halbe Höhe', 4, 22, 0.5, 'cm']], zerstreu: [['r', 'Krümmungsradius', 12, 90, 1, 'cm'], ['h', 'Halbe Höhe', 4, 22, 0.5, 'cm']],
  prisma: [['g', 'Winkel an der Spitze', 20, 100, 1, '°'], ['s', 'Seitenlänge', 8, 40, 1, 'cm']], halbkreis: [['r', 'Radius', 5, 30, 1, 'cm']], kreis: [['r', 'Radius', 4, 30, 1, 'cm']],
  rechteck: [['l', 'Länge', 4, 70, 1, 'cm'], ['d', 'Breite', 3, 40, 1, 'cm']], leiter: [['bieg', 'Biegung', 0, 270, 5, '°'], ['d', 'Dicke', 2, 14, 0.5, 'cm'], ['l', 'Länge', 20, 140, 5, 'cm']],
  spiegel: [['l', 'Länge', 4, 60, 1, 'cm']], hohl: [['r', 'Radius', 20, 100, 1, 'cm'], ['h', 'Halbe Höhe', 4, 30, 1, 'cm']], woelb: [['r', 'Radius', 16, 100, 1, 'cm'], ['h', 'Halbe Höhe', 4, 30, 1, 'cm']],
  schirm: [['l', 'Länge', 6, 70, 1, 'cm']], blende: [['o', 'Öffnung', 0, 20, 0.5, 'cm'], ['l', 'Länge', 8, 60, 1, 'cm']],
};
const glas = '<path fill="currentColor" fill-opacity=".14" ';
const ZEICHEN = {
  laser: '<rect x="2" y="9" width="9" height="6" rx="1.5"/><path d="M14 12h8"/>', buendel: '<path d="M4 6h16M4 12h16M4 18h16M17 3.5 20.5 6 17 8.500"/>', punkt: '<circle cx="6" cy="12" r="2" fill="currentColor"/><path d="m10 10 11-6M11 12h11M10 14l11 6"/>',
  sammel: `${glas}d="M12 2.500c5 5 5 14 0 19-5-5-5-14 0-19z"/>`, zerstreu: `${glas}d="M7 3h10c-4 5-4 13 0 18H7c4-5 4-13 0-18z"/>`, prisma: `${glas}d="M12 4 21 19.500H3z"/>`,
  halbkreis: `${glas}d="M3 8h18a9 9 0 0 1-18 0z"/>`, rechteck: `${glas}d="M3 7h18v10H3z"/>`, kreis: `${glas}d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z"/>`,
  leiter: `${glas}d="M3 19a9 11 0 0 1 18 0h-5a4 6 0 0 0-8 0z"/>`, spiegel: '<path d="M10 3v18"/><path d="m10 7 5-4M10 13l5-4M10 19l5-4"/>',
  hohl: '<path d="M8 3q10 9 0 18"/><path d="m11.500 7 4-2M13 12h4.500M11.500 17l4 2"/>', woelb: '<path d="M14 3Q4 12 14 21"/><path d="m12 5.500 5-2M9 12h6M12 18.500l5 2"/>',
  schirm: '<rect x="10" y="3" width="4" height="18" rx="1"/>', blende: '<path d="M12 3v6M12 15v6" stroke-width="3.500"/>',
};
const bild = (t) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ZEICHEN[t]}</svg>`;

const CSS = `
.opt{--opt-rand:var(--linie-stark);position:relative;margin-top:14px;display:grid;grid-template-columns:minmax(0,1fr);gap:10px;font-size:15px;line-height:1.4}
.opt button{font:inherit;cursor:pointer}
.opt-wahl{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px}
.opt-wahl::-webkit-scrollbar{display:none}
.opt-wahl button{flex:none;min-height:40px;padding:0 14px;border-radius:12px;border:1px solid var(--linie);background:var(--flaeche);color:var(--text);font-weight:650;font-size:14px}
.opt-wahl button[aria-pressed=true]{background:var(--text);border-color:var(--text);color:var(--flaeche)}
.opt-haupt{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}
.opt-buehne{position:relative;height:460px;border-radius:18px;overflow:hidden;background:#090d18;color:#dbe4f5;user-select:none;-webkit-user-select:none}
.opt-buehne canvas.opt-cv{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline-offset:-3px}
.opt-buehne canvas.opt-cv:focus-visible{outline:2px solid #8ab4ff}
.opt-oben{position:absolute;top:8px;right:8px;display:flex;gap:6px}
.opt-oben button{display:grid;place-items:center;width:40px;height:40px;padding:0;border:0;border-radius:12px;background:rgba(150,170,215,.14);color:#dbe4f5}
.opt-oben button:hover{background:rgba(150,170,215,.28)}
.opt-oben button:disabled{opacity:.35}
.opt-schirm{position:absolute;left:10px;right:10px;bottom:10px;max-width:420px;padding:7px 10px 9px;border-radius:12px;background:rgba(20,27,45,.92);border:1px solid rgba(150,170,215,.22);pointer-events:none}
.opt-schirm div{display:flex;justify-content:space-between;font-size:12px;font-weight:600;color:#9fb0d0;margin-bottom:5px;font-variant-numeric:tabular-nums}
.opt-schirm canvas{display:block;width:100%;height:26px;border-radius:5px;background:#04060c}
.opt-meldung{position:absolute;left:50%;top:10px;transform:translateX(-50%);display:flex;align-items:center;gap:12px;min-height:40px;padding:4px 4px 4px 14px;border-radius:12px;background:#dcfce7;color:#14532d;font-weight:700;white-space:nowrap}
.opt-meldung span{padding-right:10px}.opt-meldung button{min-height:36px;border:0;border-radius:9px;padding:0 12px;background:#14532d;color:#fff;font-weight:650;font-size:14px}
.opt [hidden]{display:none!important}
.opt-pult{height:184px;overflow:auto;overscroll-behavior:contain;padding:10px 12px 12px;border-radius:18px;border:1px solid var(--linie);background:var(--flaeche)}
.opt-satz{margin:0 0 8px;font-size:14px;color:var(--text)}
.opt-h{margin:12px 0 6px;font-size:12.5px;font-weight:700;color:var(--grau)}
.opt-teile{display:grid;grid-auto-flow:column;grid-auto-columns:76px;gap:6px;overflow-x:auto;padding-bottom:4px}
.opt-teile button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;height:62px;padding:2px;border:0;border-radius:12px;background:var(--hell);color:var(--text);font-size:11.5px!important;font-weight:600}
.opt-teile .ic{width:26px;height:26px}
.opt-schalter{display:flex;flex-wrap:wrap;gap:0 18px}
.opt-schalter label{display:flex;align-items:center;gap:8px;min-height:40px;font-size:14px;font-weight:600;cursor:pointer}
.opt-schalter input{width:19px;height:19px;margin:0;accent-color:var(--fach)}
.opt-auftraege{display:flex;flex-wrap:wrap;gap:6px}
.opt-auftraege button{min-height:40px;padding:0 12px;border-radius:11px;border:1px solid var(--opt-rand);background:none;color:var(--text);font-size:14px!important;font-weight:600;display:flex;align-items:center;gap:6px}
.opt-auftraege button[aria-pressed=true]{border-color:var(--fach);background:color-mix(in srgb,var(--fach) 12%,var(--flaeche))}
.opt-auftraege .ic{width:16px;height:16px;color:var(--z-gruen)}
.opt-kopf{display:flex;align-items:center;gap:4px;position:sticky;top:-10px;margin:-10px -12px 6px;padding:8px 10px 6px 14px;background:var(--flaeche);z-index:1}
.opt-kopf b{flex:1;min-width:0;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.opt-kopf button{display:grid;place-items:center;flex:none;width:40px;height:40px;padding:0;border:0;border-radius:11px;background:var(--hell);color:var(--text)}
.opt-r{display:block;margin:0 0 6px}
.opt-r>span{display:flex;justify-content:space-between;gap:10px;font-size:13.5px;font-weight:600}
.opt-r b{font-variant-numeric:tabular-nums;white-space:nowrap}
.opt-r input{display:block;width:100%;height:32px;margin:0;accent-color:var(--fach)}
.opt-r input.opt-spektrum{-webkit-appearance:none;appearance:none;background:none}
.opt-spektrum::-webkit-slider-runnable-track{height:12px;border-radius:6px;background:var(--opt-bunt)}
.opt-spektrum::-moz-range-track{height:12px;border-radius:6px;background:var(--opt-bunt)}
.opt-spektrum::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;margin-top:-6px;border-radius:50%;background:var(--flaeche);border:3px solid var(--text)}
.opt-spektrum::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:var(--flaeche);border:3px solid var(--text)}
.opt-stufen{display:flex;flex-wrap:wrap;gap:4px;margin:2px 0 10px}
.opt-stufen button{display:flex;align-items:center;gap:6px;min-height:40px;padding:0 11px;border:0;border-radius:10px;background:var(--hell);color:var(--text);font-size:13.5px!important;font-weight:600}
.opt-stufen button[aria-pressed=true]{background:var(--text);color:var(--flaeche)}
.opt-stufen i{width:12px;height:12px;border-radius:50%}
.opt-werte{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 14px;margin:4px 0 8px;font-variant-numeric:tabular-nums}
.opt-werte span{font-size:12.5px;color:var(--grau)}
.opt-werte b{display:block;font-size:17px;color:var(--text)}
.opt-klein{margin:4px 0;font-size:13px;color:var(--grau)}
.opt.opt-voll{margin:0;position:fixed;inset:0;z-index:1500;padding:8px;background:var(--flaeche);grid-template-rows:auto minmax(0,1fr);overflow:hidden}
.opt-voll .opt-haupt{min-height:0;grid-template-rows:minmax(0,1fr) auto}
.opt-voll .opt-buehne{height:auto!important;min-height:0}
.opt-voll .opt-pult{height:168px}
@media (max-width:599px){.opt-pult .opt-stufen{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-bottom:6px}.opt-stufen button{flex:none}}
html.opt-offen{overflow:hidden}
@media (min-width:900px){
  .opt-haupt{grid-template-columns:minmax(0,1fr) 292px}
  .opt-pult{height:0;min-height:100%;padding:14px 14px 16px}
  .opt-kopf{top:-14px;margin:-14px -14px 8px;padding-top:12px}
  .opt-kopf{flex-wrap:wrap}
  .opt-kopf b{flex-basis:100%}
  .opt-teile{grid-auto-flow:row;grid-template-columns:repeat(3,minmax(0,1fr));overflow:visible}
  .opt-voll .opt-haupt{grid-template-columns:minmax(0,1fr) 320px;grid-template-rows:minmax(0,1fr)}
  .opt-voll .opt-pult{height:auto;min-height:0}
  .opt-werte b{font-size:19px}
}`;

const klemm = (v, a, b) => Math.max(a, Math.min(b, v));
const rgba = (c, a) => `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${a})`;
const FARBKNOEPFE = [['weiss', 'Weiß', '#fff'], ['rot', 'Rot', '#ff2a20'], ['gruen', 'Grün', '#22e045'], ['blau', 'Blau', '#3b62ff'], ['licht', 'Eine Farbe', 'conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)']];

export default (el) => {
  const stil = document.createElement('style'); stil.textContent = CSS; document.head.append(stil);
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const box = document.createElement('div'); box.className = 'opt';
  box.innerHTML = `<div class="opt-wahl" role="group" aria-label="Beispiele">${BEISPIELE.map((b) => `<button type="button" data-b="${b.id}">${b.name}</button>`).join('')}</div>
  <div class="opt-haupt"><div class="opt-buehne">
    <canvas class="opt-cv" tabindex="0" role="application" aria-label="Optische Bank. W wählt das nächste Teil, Pfeiltasten verschieben, Komma und Punkt drehen, Entfernen löscht, Plus und Minus zoomen."></canvas>
    <div class="opt-oben">
      <button type="button" data-a="zurueck" aria-label="Rückgängig" title="Rückgängig">${icon('<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>')}</button>
      <button type="button" data-a="passen" aria-label="Alles zeigen" title="Alles zeigen">${icon('<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>')}</button>
      <button type="button" data-a="gross" aria-label="Vollbild" title="Vollbild">${icon('gross')}</button>
    </div>
    <div class="opt-meldung" role="status" hidden><span>Geschafft.</span><button type="button" data-a="naechster">Nächster Auftrag</button></div>
    <div class="opt-schirm" hidden><div><span>Auf dem Schirm</span><span class="opt-breite"></span></div><canvas></canvas></div>
  </div><div class="opt-pult"></div></div>`;
  el.append(box);

  const cv = $('.opt-cv', box), ctx = cv.getContext('2d'), buehne = $('.opt-buehne', box), pult = $('.opt-pult', box);
  const lage = () => document.createElement('canvas'), ebene = lage(), schein = lage();
  const ec = ebene.getContext('2d'), sc = schein.getContext('2d');
  let teile = [], R = null, wahl = null, mess = null, marken = false, nr = 1, beispiel = null, auftrag = null, satz = '', verlauf = [];
  let B = 0, H = 0, dpr = 1, k = 8, cx = 50, cy = 32, hoch = false, frei = false, sicht = [0, 0, 100, 64];
  const an = { pulse: !ruhig, reflex: true, winkel: true };
  const geschafft = new Set();
  let neu = true, ebeneNeu = true, T = 0, uhr = 0, vorher = 0, sichtbar = true, weg = false;

  /* ---------- Blickfeld ---------- */
  const zuB = (x, y) => (hoch ? [B / 2 - (y - cy) * k, H / 2 + (x - cx) * k] : [B / 2 + (x - cx) * k, H / 2 + (y - cy) * k]);
  const zuW = (X, Y) => (hoch ? [cx + (Y - H / 2) / k, cy - (X - B / 2) / k] : [cx + (X - B / 2) / k, cy + (Y - H / 2) / k]);
  const richtung = (dx, dy) => (hoch ? [-dy, dx] : [dx, dy]);
  const welttrafo = (g) => (hoch ? g.setTransform(0, k * dpr, -k * dpr, 0, (B / 2 + cy * k) * dpr, (H / 2 - cx * k) * dpr) : g.setTransform(k * dpr, 0, 0, k * dpr, (B / 2 - cx * k) * dpr, (H / 2 - cy * k) * dpr));
  const schirmtrafo = (g) => g.setTransform(dpr, 0, 0, dpr, 0, 0);
  function passen() {
    if (!B) return;
    const [x0, y0, x1, y1] = sicht, w = x1 - x0, h = y1 - y0, unten = teile.some((e) => e.typ === 'schirm') ? 62 : 0;
    const quer = Math.min(B / w, (H - unten) / h), steil = Math.min(B / h, (H - unten) / w);
    hoch = steil > quer * 1.12; k = Math.max(1.5, hoch ? steil : quer); frei = false;
    cx = (x0 + x1) / 2; cy = (y0 + y1) / 2;
    if (hoch) cx += unten / 2 / k; else cy += unten / 2 / k;
    ebeneNeu = true;
  }
  const zoom = (f, X = B / 2, Y = H / 2) => {
    const [x, y] = zuW(X, Y); k = klemm(k * f, 2, 60);
    const [x2, y2] = zuW(X, Y); cx += x - x2; cy += y - y2; frei = true; ebeneNeu = true;
  };
  function mass() {
    if (!box.classList.contains('opt-voll')) {
      const oben = buehne.getBoundingClientRect().top + scrollY, breit = matchMedia('(min-width:900px)').matches;
      const h = breit ? klemm(innerHeight - oben - 24, 480, 640) : klemm(innerHeight - oben - 184 - 14, 300, 680);
      buehne.style.height = `${Math.round(h)}px`;
    }
    const b = buehne.clientWidth, h = buehne.clientHeight; if (!b || !h) return;
    dpr = Math.min(2, devicePixelRatio || 1);
    if (b === B && h === H && cv.width === Math.round(b * dpr)) return;
    B = b; H = h;
    for (const c of [cv, ebene]) { c.width = Math.round(B * dpr); c.height = Math.round(H * dpr); }
    schein.width = Math.max(1, Math.round(B / 5)); schein.height = Math.max(1, Math.round(H / 5));
    if (!frei) passen();
    ebeneNeu = true; neu = true;
  }

  /* ---------- Aufbau und Zustand ---------- */
  const mitId = (t) => t.map((e) => ({ n: 1.5, ...structuredClone(e), id: `t${nr++}` }));
  const stand = () => JSON.stringify({ teile, wahl });
  const merken = (s = stand()) => { if (verlauf.at(-1) !== s) verlauf.push(s); if (verlauf.length > 80) verlauf.shift(); $('[data-a=zurueck]', box).disabled = false; };
  const geaendert = () => { neu = true; };
  const teil = () => teile.find((e) => e.id === wahl);
  function lade(v, alsAuftrag) {
    beispiel = alsAuftrag ? null : v.id; auftrag = alsAuftrag ? v.id : null;
    teile = mitId(v.teile); satz = v.text; sicht = v.sicht; wahl = v.wahl != null ? teile[v.wahl].id : null; mess = null; verlauf = [];
    an.reflex = v.teilreflexe ?? true;
    if (v.mess) { const e = teile[v.mess.teil]; mess = { el: e.id, fl: v.mess.fl, x: v.mess.x, y: v.mess.y, vorgabe: true }; }
    marken = !!v.marken;
    $('[data-a=zurueck]', box).disabled = true; $('.opt-meldung', box).hidden = true;
    for (const b of $$('[data-b]', box)) b.setAttribute('aria-pressed', b.dataset.b === beispiel);
    passen(); geaendert(); pultNeu();
  }
  function zurueck() {
    const s = verlauf.pop(); if (!s) return;
    ({ teile, wahl } = JSON.parse(s)); mess = null; $('[data-a=zurueck]', box).disabled = !verlauf.length; geaendert(); pultNeu();
  }
  // Neues Teil dorthin, wo noch Platz ist: nahe der Mitte, Quellen am Anfang des Lichtwegs
  function freierPlatz(e) {
    const kasten = (t) => {
      if (istQuelle(t)) { const q = t.typ === 'buendel' ? t.breite / 2 + 1 : 3; return [t.x - 6, t.y - q, t.x + 2, t.y + q]; }
      const [a, b, c, d] = rahmen([t]); return [a + 4, b + 4, c - 4, d - 4];
    };
    const belegt = teile.map(kasten), [a, b, c, d] = kasten({ ...e, x: 0, y: 0 });
    const ziel = istQuelle(e) ? (hoch ? [0.5, 0.14] : [0.14, 0.45]) : [0.5, 0.45];
    let best = null, wert = 1e9;
    for (let i = 1; i < 10; i++) for (let j = 1; j < 10; j++) {
      const [x, y] = zuW((B * i) / 10, (H * j) / 10);
      const eng = belegt.reduce((s, r) => s + Math.max(0, Math.min(x + c, r[2]) - Math.max(x + a, r[0]) + 1) * Math.max(0, Math.min(y + d, r[3]) - Math.max(y + b, r[1]) + 1), 0);
      const v = eng * 10 + Math.hypot((i / 10 - ziel[0]) * B, (j / 10 - ziel[1]) * H) / k;
      if (v < wert) { wert = v; best = [x, y]; }
    }
    return best;
  }
  function dazu(typ) {
    merken();
    const e = { id: `t${nr++}`, typ, x: 0, y: 0, w: 0, n: 1.5, ...NEU[typ] };
    [e.x, e.y] = freierPlatz(e).map((v) => Math.round(v * 2) / 2);
    teile.push(e); wahl = e.id; mess = null; geaendert(); pultNeu();
  }
  function loeschen() { if (!teil()) return; merken(); teile = teile.filter((e) => e.id !== wahl); wahl = null; geaendert(); pultNeu(); }
  function kopieren() { const e = teil(); if (!e) return; merken(); const n = { ...e, id: `t${nr++}`, x: e.x + 4, y: e.y + 6, fest: false }; teile.push(n); wahl = n.id; geaendert(); pultNeu(); }
  function drehen(d) { const e = teil(); if (!e) return; merken(); e.w = Math.round(winkelDiff(e.w + d, 0) * 2) / 2; geaendert(); pultWerte(); }
  function waehle(id) { wahl = id; if (id) mess = null; pultNeu(); ebeneNeu = true; pult.scrollTop = 0; }

  /* ---------- Messpunkt ---------- */
  function messKnick() {
    if (!mess || !R) return null;
    const e = teile.find((t) => t.id === mess.el); if (!e) return null;
    let best = null, wert = 1e9;
    for (const n of R.knicke) {
      if (n.el !== mess.el || n.fl !== mess.fl) continue;
      const [x, y] = lokal(e, n.x, n.y), v = Math.hypot(x - mess.x, y - mess.y) + Math.abs(R.farben[n.f].nm - 560) / 900 + (1 - n.I) * 0.8 + (mess.q && n.q !== mess.q ? 3 : 0);
      if (v < wert) { wert = v; best = n; }
    }
    if (best) { [mess.x, mess.y] = lokal(e, best.x, best.y); mess.q = best.q; }
    return best;
  }
  function knickBei(X, Y, r = 16) {
    let best = null, wert = r;
    for (const n of R?.knicke || []) {
      const [a, b] = zuB(n.x, n.y), d = Math.hypot(a - X, b - Y) + (1 - n.I) * 4 + Math.abs(R.farben[n.f].nm - 560) / 200;
      if (d < wert) { wert = d; best = n; }
    }
    return best;
  }

  /* ---------- Pult ---------- */
  const wert = (v, einheit) => `${de(v, 1)}${einheit ? (einheit === '°' ? '°' : ` ${einheit}`) : ''}`;
  const regler = (f, name, min, max, schritt, v, einheit, kl = '') => `<label class="opt-r"><span>${name}<b data-z="${f}">${wert(v, einheit)}</b></span><input type="range" class="${kl}" data-f="${f}" data-e="${einheit}" min="${min}" max="${max}" step="${schritt}" value="${v}" aria-label="${name}"></label>`;
  function pultNeu() {
    const e = teil();
    if (mess && !mess.vorgabe && !e) return messPult();
    if (!e) {
      const a = AUFTRAEGE.find((x) => x.id === auftrag);
      pult.innerHTML = `<p class="opt-satz">${a ? `<b>${a.name}.</b> ` : ''}${satz}</p>
        <div class="opt-teile">${Object.keys(NAMEN).map((t) => `<button type="button" data-neu="${t}" aria-label="${NAMEN[t]} hinzufügen">${bild(t)}<span>${KURZ[t] || NAMEN[t]}</span></button>`).join('')}</div>
        <div class="opt-h">Ansicht</div>
        <div class="opt-schalter">${[['pulse', 'Lichtpulse'], ['reflex', 'Teilreflexe'], ['winkel', 'Lot und Winkel']].map(([s, n]) => `<label><input type="checkbox" data-s="${s}"${an[s] ? ' checked' : ''}>${n}</label>`).join('')}</div>
        <p class="opt-klein">Tipp auf eine Stelle, an der ein Strahl knickt, um dort zu messen.</p>
        <div class="opt-h">Probier das</div>
        <div class="opt-auftraege">${AUFTRAEGE.map((x) => `<button type="button" data-auf="${x.id}" aria-pressed="${x.id === auftrag}">${geschafft.has(x.id) ? icon('ok') : ''}${x.name}</button>`).join('')}</div>`;
      return;
    }
    let h = `<div class="opt-kopf"><b>${NAMEN[e.typ]}</b>
      <button type="button" data-d="-5" aria-label="5 Grad nach links drehen" title="Drehen">${icon('nochmal')}</button>
      <button type="button" data-d="5" aria-label="5 Grad nach rechts drehen" title="Drehen">${icon('<path d="M21 12a9 9 0 1 1-9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>')}</button>
      <button type="button" data-a="kopie" aria-label="Verdoppeln" title="Verdoppeln">${icon('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>')}</button>
      <button type="button" data-a="weg" aria-label="Löschen" title="Löschen">${icon('<path d="M4 7h16M10 4h4M6 7l1 13h10l1-13"/>')}</button>
      <button type="button" data-a="fertig" aria-label="Schließen" title="Schließen">${icon('zu')}</button></div>`;
    if (istQuelle(e)) {
      h += `<div class="opt-stufen" role="group" aria-label="Farbe">${FARBKNOEPFE.map(([f, n, c]) => `<button type="button" data-farbe="${f}" aria-pressed="${e.farbe === f}"><i style="background:${c}"></i>${n}</button>`).join('')}</div>`;
      if (e.farbe === 'licht') h += regler('nm', 'Wellenlänge', 400, 700, 1, e.nm, 'nm', 'opt-spektrum');
    }
    for (const [f, n, a, b, s, ein] of REGLER[e.typ] || []) h += regler(f, n, a, b, s, e[f], ein);
    h += regler('w', 'Drehung', -180, 180, 0.5, e.w, '°');
    if (istKoerper(e)) {
      h += `<div class="opt-h">Stoff</div><div class="opt-stufen" role="group" aria-label="Stoff">${Object.entries(STOFFE).map(([s, x]) => `<button type="button" data-stoff="${s}" aria-pressed="${e.stoff === s}">${x.name}</button>`).join('')}</div>`;
      h += regler('n', 'Brechzahl n', 1, 2.6, 0.01, +brechzahl(e, 589).toFixed(2), '') + '<p class="opt-klein opt-disp"></p>';
    }
    if (['sammel', 'zerstreu', 'hohl', 'woelb'].includes(e.typ)) h += '<p class="opt-klein opt-brenn"></p>';
    pult.innerHTML = h; pultWerte();
    const sp = $('.opt-spektrum', pult);
    if (sp) sp.style.setProperty('--opt-bunt', `linear-gradient(90deg,${Array.from({ length: 13 }, (_, i) => rgba(farbeVon(400 + i * 25), 1)).join(',')})`);
  }
  function pultWerte() {
    const e = teil(); if (!e) return;
    for (const i of $$('[data-f]', pult)) {
      const f = i.dataset.f, v = f === 'n' ? +brechzahl(e, 589).toFixed(3) : f === 'w' ? Math.round(e.w) : e[f];
      i.value = v; $(`[data-z="${f}"]`, pult).textContent = f === 'n' ? v.toFixed(3).replace('.', ',') : wert(v, i.dataset.e);
    }
    const d = $('.opt-disp', pult);
    if (d) d.textContent = e.stoff === 'eigen' ? 'Eigene Brechzahl, für alle Farben gleich.' : `n bei Rot ${brechzahl(e, 656).toFixed(3).replace('.', ',')}, bei Blau ${brechzahl(e, 486).toFixed(3).replace('.', ',')}${brechzahl(e, 589) > 1 ? `. Grenzwinkel gegen Luft ${de((Math.asin(1 / brechzahl(e, 589)) * 180) / Math.PI, 1)}°.` : ''}`;
    const br = $('.opt-brenn', pult);
    if (br) { const { f } = brennweite(e); br.textContent = Math.abs(f) > 2000 || !Number.isFinite(f) ? 'Keine Brechkraft.' : `Brennweite für achsnahe Strahlen: ${de(f, 1)} cm${f < 0 ? ' (zerstreuend)' : ''}`; }
    $$('[data-farbe]', pult).forEach((b) => b.setAttribute('aria-pressed', e.farbe === b.dataset.farbe));
    $$('[data-stoff]', pult).forEach((b) => b.setAttribute('aria-pressed', e.stoff === b.dataset.stoff));
  }
  function messPult() {
    pult.innerHTML = `<div class="opt-kopf"><b>Messpunkt</b><button type="button" data-a="fertig" aria-label="Schließen" title="Schließen">${icon('zu')}</button></div><div class="opt-mess"></div><p class="opt-satz">${satz}</p>`;
    messWerte();
  }
  const grad = (c) => `${de((Math.acos(klemm(c, -1, 1)) * 180) / Math.PI, 1)}°`;
  function messWerte() {
    const m = $('.opt-mess', pult); if (!m) return;
    const n = messKnick();
    if (!n) { m.innerHTML = '<p class="opt-klein">Hier trifft gerade kein Licht auf.</p>'; return; }
    const nm = Math.round(R.farben[n.f].nm), q = teile.find((t) => t.id === n.q), w = [['Einfallswinkel α', grad(n.cosi)]];
    if (n.spiegel) w.push(['Reflexionswinkel', grad(n.cosi)]);
    else {
      w.push(n.total ? ['Brechungswinkel β', 'keiner'] : ['Brechungswinkel β', grad(-(n.bx * n.nx + n.by * n.ny))]);
      w.push(['n vorher', n.n1.toFixed(3).replace('.', ',')], ['n nachher', n.n2.toFixed(3).replace('.', ',')]);
      w.push(['Zurückgeworfen', `${de(n.R * 100, 1)} %`], n.n1 > n.n2 ? ['Grenzwinkel', grad(Math.sqrt(1 - (n.n2 / n.n1) ** 2))] : ['Gebrochen', `${de((1 - n.R) * 100, 1)} %`]);
    }
    const html = `<div class="opt-werte">${w.map(([a, b]) => `<span>${a}<b>${b}</b></span>`).join('')}</div><p class="opt-klein">${n.total ? 'Totalreflexion: Alles Licht bleibt im dichteren Stoff. ' : ''}${q?.farbe === 'weiss' ? `Werte für den Anteil mit ${nm} nm.` : `Wellenlänge ${nm} nm.`}</p>`;
    if (m.innerHTML !== html) m.innerHTML = html;
  }

  /* ---------- Rechnen ---------- */
  function rechne() {
    R = verfolge(teile, { teilreflexe: an.reflex }); neu = false; ebeneNeu = true;
    if (mess && !wahl) messWerte();
    schirmbild();
    const a = AUFTRAEGE.find((x) => x.id === auftrag);
    if (a && !zieh && a.geloest(R, teile) && !geschafft.has(a.id)) {
      geschafft.add(a.id); $('.opt-meldung', box).hidden = false;
      $('.opt-meldung button', box).hidden = AUFTRAEGE.every((x) => geschafft.has(x.id));
      $(`[data-auf="${a.id}"]`, pult)?.insertAdjacentHTML('afterbegin', icon('ok'));
    }
  }
  function schirmbild() {
    const feld = $('.opt-schirm', box);
    const s = teile.find((e) => e.id === wahl && e.typ === 'schirm' && R.treffer.has(e.id)) || teile.find((e) => e.typ === 'schirm' && R.treffer.has(e.id));
    const h = s ? R.treffer.get(s.id).filter((t) => t.I > 0.012) : [];
    feld.hidden = !h.length; if (!h.length) return;
    let a = Math.min(...h.map((t) => t.u)), b = Math.max(...h.map((t) => t.u));
    const breite = Math.max(4, (b - a) * 1.25), mitte = (a + b) / 2; a = mitte - breite / 2; b = mitte + breite / 2;
    const c = $('canvas', feld), w = Math.round(c.clientWidth * dpr) || 600; c.width = w; c.height = 1;
    const sum = new Float32Array(w * 3), sig = Math.max(0.09, breite / 60), reich = Math.ceil((sig * 3 * w) / breite);
    for (const t of h) {
      const f = R.farben[t.f].teil, m = ((t.u - a) / breite) * w;
      for (let i = Math.max(0, Math.floor(m - reich)); i < Math.min(w, m + reich); i++) {
        const g = Math.exp(-0.5 * ((((i + 0.5 - m) / w) * breite) / sig) ** 2) * t.I;
        for (let j = 0; j < 3; j++) sum[i * 3 + j] += f[j] * g;
      }
    }
    let top = 1e-9; for (const v of sum) top = Math.max(top, v);
    const g = c.getContext('2d'), img = g.createImageData(w, 1);
    for (let i = 0; i < w; i++) {
      const m = Math.max(sum[i * 3], sum[i * 3 + 1], sum[i * 3 + 2]), hell = m > 1e-9 ? (m / top) ** 0.4 / m : 0;
      for (let j = 0; j < 3; j++) img.data[i * 4 + j] = sum[i * 3 + j] * hell * 255;
      img.data[i * 4 + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    $('.opt-breite', feld).textContent = `Ausschnitt ${de(breite, 1)} cm`;
  }

  /* ---------- Zeichnen ---------- */
  function pfad(g, e) {
    g.beginPath();
    const P = (x, y) => welt(e, x, y);
    if (e.typ === 'prisma') prismaEcken(e).forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...P(...p)));
    else if (e.typ === 'rechteck' || (e.typ === 'leiter' && e.bieg < 1)) [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](...P((a * e.l) / 2, (b * e.d) / 2)));
    else if (e.typ === 'kreis') g.arc(e.x, e.y, e.r, 0, 7);
    else if (e.typ === 'halbkreis') g.arc(e.x, e.y, e.r, (e.w * Math.PI) / 180, ((e.w + 180) * Math.PI) / 180);
    else if (e.typ === 'leiter') {
      const [a, b] = flaechen(e), bog = (f, r) => g.arc(f.m[0], f.m[1], f.r, ((f.mitte - r * f.halb) * Math.PI) / 180, ((f.mitte + r * f.halb) * Math.PI) / 180, r < 0);
      bog(a, 1); bog(b, -1);
    } else {
      const { mitte, pfeil, halbwinkel } = linsenMasse(e), s = e.typ === 'sammel', fl = flaechen(e), rand = s ? mitte / 2 - pfeil : mitte / 2 + pfeil, w = (halbwinkel * Math.PI) / 180;
      const [l, r] = fl, m = (f) => (f.mitte * Math.PI) / 180;
      g.moveTo(...P(-rand, -e.h)); g.lineTo(...P(rand, -e.h));
      if (s) { g.arc(r.m[0], r.m[1], r.r, m(r) - w, m(r) + w); g.lineTo(...P(-rand, e.h)); g.arc(l.m[0], l.m[1], l.r, m(l) - w, m(l) + w); }
      else { g.arc(r.m[0], r.m[1], r.r, m(r) + w, m(r) - w, true); g.lineTo(...P(rand, e.h)); g.lineTo(...P(-rand, e.h)); g.arc(l.m[0], l.m[1], l.r, m(l) + w, m(l) - w, true); }
    }
    g.closePath();
  }
  const TON = { kron: [130, 180, 255], flint: [165, 160, 255], wasser: [70, 190, 235], diamant: [190, 235, 255], eigen: [130, 215, 190] };
  function koerperMalen(g, fuellen) {
    for (const e of teile.filter(istKoerper)) {
      const t = TON[e.stoff], dicht = klemm((brechzahl(e, 589) - 1) / 1.4, 0, 1);
      pfad(g, e);
      if (fuellen) { g.fillStyle = `rgba(${t},${0.06 + 0.13 * dicht})`; g.fill(); }
      else { g.strokeStyle = `rgba(${t},.2)`; g.lineWidth = 6 / k; g.stroke(); g.strokeStyle = `rgba(${t},.85)`; g.lineWidth = 1.4 / k; g.stroke(); }
    }
  }
  const linie = (g, a, b) => { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); };
  function geraetMalen(g) {
    g.lineCap = 'round';
    for (const e of teile) {
      const P = (x, y) => welt(e, x, y);
      if (e.typ === 'spiegel' || e.typ === 'hohl' || e.typ === 'woelb') {
        const [f] = flaechen(e);
        // Punkte auf der Spiegelfläche mit Richtung zur Rückseite
        const punkte = Array.from({ length: 41 }, (_, i) => {
          if (f.s) { const q = i / 40; return [f.a[0] + (f.b[0] - f.a[0]) * q, f.a[1] + (f.b[1] - f.a[1]) * q, ...dreh(1, 0, e.w)]; }
          const w = ((f.mitte - f.halb + (f.halb * i) / 20) * Math.PI) / 180, s = e.typ === 'hohl' ? 1 : -1;
          return [f.m[0] + f.r * Math.cos(w), f.m[1] + f.r * Math.sin(w), s * Math.cos(w), s * Math.sin(w)];
        });
        const lang = punkte.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - punkte[i][0], p[1] - punkte[i][1]), 0), schritt = Math.max(2, Math.round(40 / (lang / 1.6)));
        g.strokeStyle = '#5b6885'; g.lineWidth = 1.3 / k;
        const d = 9 / k;
        for (let i = 1; i < 40; i += schritt) { const [x, y, a, b] = punkte[i]; linie(g, [x, y], [x + (a - b) * d * 0.7, y + (b + a) * d * 0.7]); }
        g.beginPath(); punkte.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.strokeStyle = '#d5e2ff'; g.lineWidth = 3 / k; g.stroke();
      } else if (e.typ === 'blende') {
        for (const f of flaechen(e)) { g.strokeStyle = '#6c7896'; g.lineWidth = 6 / k; linie(g, f.a, f.b); g.strokeStyle = '#aab6d2'; g.lineWidth = 1.5 / k; linie(g, f.a, f.b); }
      } else if (e.typ === 'schirm') {
        g.strokeStyle = '#566179'; g.lineWidth = 7 / k; linie(g, P(0, -e.l / 2), P(0, e.l / 2));
        const hits = R.treffer.get(e.id) || [], je = new Map();
        for (const h of hits) je.set(h.f, (je.get(h.f) || 0) + 1);
        g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'butt';
        for (const h of hits) {
          if (h.I < 0.012) continue;
          const c = R.farben[h.f], weiss = c.teil !== c.rgb, a = klemm(h.I ** 0.45 * (weiss ? 5 / Math.min(5, Math.max(1, je.get(h.f))) : 1), 0, 1);
          g.strokeStyle = rgba(weiss ? c.teil.map((v) => Math.min(1, v * 5)) : c.rgb, a); g.lineWidth = 8 / k; linie(g, P(0, h.u - 0.2), P(0, h.u + 0.2));
        }
        g.restore();
      } else if (e.typ === 'laser' || e.typ === 'buendel') {
        const h = e.typ === 'laser' ? 1.5 : e.breite / 2 + 0.8, l = e.typ === 'laser' ? 6 : 2.6;
        g.fillStyle = '#2b3550'; g.strokeStyle = '#8796bb'; g.lineWidth = 1.4 / k;
        g.beginPath(); [[-l, -h], [0, -h], [0, h], [-l, h]].forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](...P(a, b))); g.closePath(); g.lineJoin = 'round'; g.fill(); g.stroke();
        const q = e.farbe === 'weiss' ? [1, 1, 1] : e.farbe === 'licht' ? farbeVon(e.nm) : R.farben.find((c) => c.quelle === e.id)?.rgb || [1, 1, 1];
        g.strokeStyle = rgba(q, 1); g.lineWidth = 3 / k; linie(g, P(0, e.typ === 'laser' ? -0.7 : -h + 0.6), P(0, e.typ === 'laser' ? 0.7 : h - 0.6));
      } else if (e.typ === 'punkt') {
        const q = e.farbe === 'weiss' ? [1, 1, 1] : R.farben.find((c) => c.quelle === e.id)?.rgb || [1, 1, 1];
        g.fillStyle = rgba(q, 0.22); g.beginPath(); g.arc(e.x, e.y, 2.2, 0, 7); g.fill(); g.fillStyle = rgba(q, 1); g.beginPath(); g.arc(e.x, e.y, 0.9, 0, 7); g.fill();
      }
    }
  }
  const strahlDicke = () => klemm(k * 0.24, 1.5, 2.6);
  function strahlenMalen() {
    schirmtrafo(ec); ec.clearRect(0, 0, B, H); welttrafo(ec);
    ec.globalCompositeOperation = 'lighter'; ec.lineCap = 'butt';
    const gruppen = new Map();
    for (const s of R.segs) {
      const stufe = Math.ceil(klemm(s.I, 0, 1) ** 0.5 * 12);
      const key = s.f * 16 + stufe; if (!gruppen.has(key)) gruppen.set(key, []); gruppen.get(key).push(s);
    }
    ec.lineWidth = strahlDicke() / k;
    for (const [key, l] of gruppen) {
      const c = R.farben[Math.floor(key / 16)], a = (key % 16) / 12, weiss = c.teil !== c.rgb;
      ec.strokeStyle = rgba(weiss ? c.teil.map((v) => Math.min(1, v * 6)) : c.rgb, a * (weiss ? 1 : 0.95));
      ec.beginPath(); for (const s of l) { ec.moveTo(s.x1, s.y1); ec.lineTo(s.x2, s.y2); } ec.stroke();
    }
    ec.globalCompositeOperation = 'source-over';
    sc.clearRect(0, 0, schein.width, schein.height); sc.imageSmoothingEnabled = true; sc.drawImage(ebene, 0, 0, schein.width, schein.height);
  }
  const marke = (g, t, X, Y, farbe = '#dbe4f5') => {
    g.font = '700 12.5px Inter, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const w = g.measureText(t).width + 10; X = klemm(X, w / 2 + 2, B - w / 2 - 2); Y = klemm(Y, 12, H - 12);
    g.fillStyle = 'rgba(9,13,24,.82)'; g.beginPath(); g.roundRect(X - w / 2, Y - 10, w, 20, 6); g.fill(); g.fillStyle = farbe; g.fillText(t, X, Y + 0.5);
  };
  function winkelMalen(g) {
    const n = !wahl && messKnick(); if (!n) return;
    const [X, Y] = zuB(n.x, n.y), N = richtung(n.nx, n.ny), win = (v) => Math.atan2(v[1], v[0]);
    if (X < 0 || X > B || Y < 0 || Y > H) return;
    g.save(); g.setLineDash([5, 5]); g.strokeStyle = '#aab8da'; g.lineWidth = 1.2; linie(g, [X - N[0] * 74, Y - N[1] * 74], [X + N[0] * 74, Y + N[1] * 74]); g.restore();
    const bogen = (von, nach, r, farbe, text, weiter = 0) => {
      const a = win(von), d = Math.atan2(Math.sin(win(nach) - a), Math.cos(win(nach) - a));
      g.strokeStyle = farbe; g.lineWidth = 2.2; g.beginPath(); g.arc(X, Y, r, a, a + d, d < 0); g.stroke();
      const m = a + d / 2 + (Math.abs(d) < 0.35 ? Math.sign(d || 1) * 0.25 : 0);
      marke(g, text, X + Math.cos(m) * (r + 21 + weiter), Y + Math.sin(m) * (r + 21 + weiter), farbe);
    };
    const ein = richtung(-n.dx, -n.dy);
    bogen(N, ein, 30, '#ffd166', `α ${grad(n.cosi)}`);
    if (n.spiegel || n.total) bogen(N, richtung(n.rx, n.ry), 40, '#ff9fb2', grad(n.cosi));
    else bogen([-N[0], -N[1]], richtung(n.bx, n.by), 34, '#6ee7a8', `β ${grad(-(n.bx * n.nx + n.by * n.ny))}`);
    g.fillStyle = '#fff'; g.beginPath(); g.arc(X, Y, 3.5, 0, 7); g.fill();
  }
  function brennpunkte(g) {
    const e = teil() || null, optisch = (t) => ['sammel', 'zerstreu', 'hohl', 'woelb'].includes(t.typ);
    const liste = e ? [e].filter(optisch) : marken ? teile.filter(optisch) : [];
    for (const l of liste) {
      const linsen = l.typ === 'sammel' || l.typ === 'zerstreu';
      const farbig = linsen && beispiel === 'farbfehler' ? [[656, '#ff6b60', 'F rot'], [486, '#6c9cff', 'F blau']] : [[589, '#ffd166', 'F']];
      farbig.forEach(([nm, farbe, name], i) => {
        const { s } = brennweite(l, nm); if (!Number.isFinite(s) || Math.abs(s) > 300) return;
        const v = linsen ? linsenMasse(l).mitte / 2 : 0, orte = linsen ? (e ? [v + s, -v - s] : [v + s]) : [-s];
        g.save(); g.setLineDash([3, 6]); g.strokeStyle = 'rgba(170,185,220,.4)'; g.lineWidth = 1;
        if (!i) linie(g, zuB(...welt(l, Math.min(...orte, 0) - 6, 0)), zuB(...welt(l, Math.max(...orte, 0) + 6, 0))); g.restore();
        for (const o of orte) {
          const [X, Y] = zuB(...welt(l, o, 0));
          if (X < 0 || X > B || Y < 0 || Y > H) continue;
          g.strokeStyle = farbe; g.lineWidth = 2; g.beginPath(); g.arc(X, Y, 4.5, 0, 7); g.stroke();
          const quer = richtung(...dreh(0, 1, l.w)), seite = farbig.length > 1 && !i ? 1 : farbig.length > 1 ? -1 : 1;
          marke(g, name, X + quer[0] * 20 * seite, Y + quer[1] * 20 * seite, farbe);
        }
      });
    }
  }
  function regenbogenMarke(g) {
    if (beispiel !== 'regenbogen' || wahl) return;
    const tropfen = teile.find((e) => e.typ === 'kreis'); if (!tropfen) return;
    const aus = R.knicke.filter((n) => n.k === 2 && n.n2 === 1 && !n.total && n.el === tropfen.id);
    if (!aus.length) return;
    const n = aus.reduce((a, b) => (Math.abs(R.farben[b.f].nm - 560) < Math.abs(R.farben[a.f].nm - 560) ? b : a));
    const q = teile.find((e) => e.id === n.q); if (!q) return;
    const [ix, iy] = dreh(-1, 0, q.w), winkel = (Math.acos(klemm(n.bx * ix + n.by * iy, -1, 1)) * 180) / Math.PI;
    const [X, Y] = zuB(n.x, n.y), a = Math.atan2(...richtung(ix, iy).reverse()), b = Math.atan2(...richtung(n.bx, n.by).reverse()), d = Math.atan2(Math.sin(b - a), Math.cos(b - a));
    g.save(); g.setLineDash([4, 5]); g.strokeStyle = '#aab8da'; g.lineWidth = 1.2; linie(g, [X, Y], [X + Math.cos(a) * 110, Y + Math.sin(a) * 110]); g.restore();
    g.strokeStyle = '#ffd166'; g.lineWidth = 2; g.beginPath(); g.arc(X, Y, 64, a, a + d, d < 0); g.stroke();
    marke(g, `${de(winkel, 1)}°`, X + Math.cos(a + d / 2) * 90, Y + Math.sin(a + d / 2) * 90, '#ffd166');
  }
  const griff = (e) => {
    const [X, Y] = zuB(e.x, e.y), [dx, dy] = richtung(...dreh(...(istQuelle(e) ? [1, 0] : [0, -1]), e.w));
    let r = 0;
    if (istQuelle(e)) r = Math.max(52, (e.typ === 'buendel' ? 3 : 5) * k);
    else {
      const m = e.typ === 'kreis' || e.typ === 'halbkreis' ? e.r : e.typ === 'prisma' ? prismaEcken(e)[0][1] * -1 : e.typ === 'sammel' || e.typ === 'zerstreu' || e.typ === 'hohl' || e.typ === 'woelb' ? e.h : e.typ === 'rechteck' || e.typ === 'leiter' ? e.d / 2 : e.typ === 'punkt' ? 0 : e.l / 2;
      r = m * k + 34;
    }
    // Griff muss erreichbar bleiben
    for (; r > 30 && (X + dx * r < 22 || X + dx * r > B - 22 || Y + dy * r < 22 || Y + dy * r > H - 22); r -= 6);
    return [X + dx * r, Y + dy * r, X, Y];
  };
  function auswahlMalen(g) {
    const e = teil(); if (!e) return;
    const [hx, hy, X, Y] = griff(e);
    g.save(); g.strokeStyle = '#8ab4ff'; g.lineWidth = 1.6; g.setLineDash([4, 4]);
    if (istKoerper(e)) { welttrafo(g); pfad(g, e); g.lineWidth = 1.8 / k; g.setLineDash([5 / k, 4 / k]); g.stroke(); schirmtrafo(g); }
    else { g.beginPath(); g.arc(X, Y, 20, 0, 7); g.stroke(); }
    g.lineWidth = 1.2; g.setLineDash([2, 4]); linie(g, [X, Y], [hx, hy]); g.setLineDash([]);
    g.fillStyle = '#8ab4ff'; g.beginPath(); g.arc(hx, hy, 13, 0, 7); g.fill();
    g.strokeStyle = '#0a1020'; g.lineWidth = 2; g.beginPath(); g.arc(hx, hy, 6, -0.6, 4.3); g.stroke(); linie(g, [hx + 5, hy - 7], [hx + 5.5, hy - 3]); linie(g, [hx + 5.5, hy - 3], [hx + 1.5, hy - 3]);
    g.beginPath(); g.arc(X, Y, 3.5, 0, 7); g.fillStyle = '#8ab4ff'; g.fill();
    g.restore();
    if (zieh?.art === 'dreh') marke(g, `${de(e.w, 1)}°`, hx, hy - 28);
  }
  function pulseMalen() {
    // Gleichzeitig gestartete Pulse: in Stoffen mit n sind sie n-mal langsamer
    const P = 11, je = new Map();
    for (const s of R.segs) {
      if (s.I < 0.06) continue;
      const dx = s.x2 - s.x1, dy = s.y2 - s.y1, len = Math.hypot(dx, dy); if (len < 0.01) continue;
      for (let m = Math.ceil((s.s - T) / P); ; m++) {
        const u = (T + m * P - s.s) / s.n; if (u > len || u > 220) break;
        let l = je.get(s.f); if (!l) je.set(s.f, (l = []));
        l.push([s.x1 + (dx * u) / len, s.y1 + (dy * u) / len, dx / len, dy / len, s.q, s.I]);
      }
    }
    welttrafo(ctx); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
    const breit = new Map(teile.filter(istQuelle).map((q) => [q.id, q.typ === 'buendel' ? Math.min(2.6, q.breite / (q.anz - 1)) * 0.82 : q.typ === 'punkt' ? 1.9 : 0]));
    for (const [f, l] of je) {
      const c = R.farben[f], weiss = c.teil !== c.rgb;
      ctx.strokeStyle = rgba(weiss ? c.teil.map((v) => Math.min(1, v * 5)) : c.rgb.map((v) => v * 0.45 + 0.55), 0.9);
      ctx.lineWidth = (strahlDicke() * (breit.get(c.quelle) ? 1 : 1.9)) / k;
      ctx.beginPath();
      for (const [x, y, ux, uy, q] of l) {
        const b = breit.get(q) / 2;
        if (b) { ctx.moveTo(x - uy * b, y + ux * b); ctx.lineTo(x + uy * b, y - ux * b); } else { ctx.moveTo(x - ux * 0.45, y - uy * 0.45); ctx.lineTo(x + ux * 0.45, y + uy * 0.45); }
      }
      ctx.stroke();
    }
    ctx.restore();
  }
  // Grund mit Raster und Körperflächen und alles Ruhende darüber werden nur bei Änderungen neu gezeichnet
  const grund = lage(), decke = lage(), gc = grund.getContext('2d'), dc = decke.getContext('2d');
  function ruhendes() {
    for (const c of [grund, decke]) if (c.width !== cv.width || c.height !== cv.height) { c.width = cv.width; c.height = cv.height; }
    schirmtrafo(gc); gc.fillStyle = '#090d18'; gc.fillRect(0, 0, B, H);
    const ecken = [zuW(0, 0), zuW(B, H)], xs = ecken.map((p) => p[0]), ys = ecken.map((p) => p[1]);
    welttrafo(gc); gc.strokeStyle = 'rgba(140,165,220,.09)'; gc.lineWidth = 1 / k; gc.beginPath();
    for (let x = Math.ceil(Math.min(...xs) / 10) * 10; x <= Math.max(...xs); x += 10) { gc.moveTo(x, Math.min(...ys)); gc.lineTo(x, Math.max(...ys)); }
    for (let y = Math.ceil(Math.min(...ys) / 10) * 10; y <= Math.max(...ys); y += 10) { gc.moveTo(Math.min(...xs), y); gc.lineTo(Math.max(...xs), y); }
    gc.stroke(); koerperMalen(gc, true);
    // Maßstab
    schirmtrafo(gc); gc.strokeStyle = '#7e8cae'; gc.lineWidth = 1.5;
    linie(gc, [14, 22], [14 + 10 * k, 22]); linie(gc, [14, 18], [14, 26]); linie(gc, [14 + 10 * k, 18], [14 + 10 * k, 26]);
    gc.fillStyle = '#7e8cae'; gc.font = '600 11.5px Inter, system-ui, sans-serif'; gc.textAlign = 'center'; gc.fillText('10 cm', 14 + 5 * k, 38);
    strahlenMalen();
    schirmtrafo(dc); dc.clearRect(0, 0, B, H); welttrafo(dc); koerperMalen(dc, false); geraetMalen(dc);
    schirmtrafo(dc); brennpunkte(dc); regenbogenMarke(dc); if (an.winkel) winkelMalen(dc); auswahlMalen(dc);
    ebeneNeu = false;
  }
  function malen() {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(grund, 0, 0);
    ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = true;
    ctx.globalAlpha = 0.65; ctx.drawImage(schein, 0, 0, cv.width, cv.height); ctx.globalAlpha = 1;
    ctx.drawImage(ebene, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    if (an.pulse) pulseMalen();
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(decke, 0, 0);
  }
  function takt(z) {
    if (weg) return;
    uhr = requestAnimationFrame(takt);
    const dt = Math.min(0.05, (z - vorher) / 1000 || 0); vorher = z;
    if (!sichtbar || document.hidden || !B) return;
    const anders = neu || ebeneNeu;
    if (neu) rechne();
    if (ebeneNeu) ruhendes();
    if (an.pulse) T += dt * 15;
    if (anders || an.pulse) malen();
  }

  /* ---------- Zeiger ---------- */
  let zieh = null; const finger = new Map();
  const ort = (ev) => { const r = cv.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; };
  function abstandZu(e, X, Y) {
    const [x, y] = zuW(X, Y);
    if (istQuelle(e)) { const [a, b] = lokal(e, x, y), h = e.typ === 'buendel' ? e.breite / 2 + 1 : 1.5, l = e.typ === 'laser' ? 6 : e.typ === 'buendel' ? 3 : 1; return Math.hypot(Math.max(0, -l - a, a - (e.typ === 'punkt' ? 1 : 0)), Math.max(0, Math.abs(b) - h)) * k; }
    if (istKoerper(e) && enthaelt(e, x, y)) return 8;
    let d = 1e9;
    for (const f of flaechen(e)) {
      if (f.s) { const ux = f.b[0] - f.a[0], uy = f.b[1] - f.a[1], q = klemm(((x - f.a[0]) * ux + (y - f.a[1]) * uy) / (ux * ux + uy * uy || 1), 0, 1); d = Math.min(d, Math.hypot(x - f.a[0] - ux * q, y - f.a[1] - uy * q)); }
      else { const w = (Math.atan2(y - f.m[1], x - f.m[0]) * 180) / Math.PI, m = ((f.mitte + klemm(winkelDiff(w, f.mitte), -f.halb, f.halb)) * Math.PI) / 180; d = Math.min(d, Math.hypot(x - f.m[0] - f.r * Math.cos(m), y - f.m[1] - f.r * Math.sin(m))); }
    }
    return d * k;
  }
  function teilBei(X, Y) {
    let best = null, wert = 22;
    for (let i = teile.length - 1; i >= 0; i--) { const d = abstandZu(teile[i], X, Y) + (teile[i].id === wahl ? -3 : 0); if (d < wert) { wert = d; best = teile[i]; } }
    return best;
  }
  function runter(ev) {
    if (ev.button > 0) return;
    const [X, Y] = ort(ev);
    cv.setPointerCapture(ev.pointerId); finger.set(ev.pointerId, [X, Y]); cv.focus({ preventScroll: true });
    if (finger.size === 2) { const [a, b] = [...finger.values()]; if (zieh?.vor && zieh.bewegt) merken(zieh.vor); zieh = { art: 'zoom', d: Math.hypot(a[0] - b[0], a[1] - b[1]), m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }; return; }
    const g = teil() && griff(teil());
    const kn = knickBei(X, Y);
    if (g && Math.hypot(g[0] - X, g[1] - Y) < 24) zieh = { art: 'dreh', e: teil(), vor: stand(), X, Y };
    else {
      const e = teilBei(X, Y), [x, y] = zuW(X, Y);
      zieh = e ? { art: 'teil', e, dx: e.x - x, dy: e.y - y, vor: stand(), X, Y, kn: e.id === wahl ? null : kn } : { art: 'blick', X, Y, x, y, kn };
    }
  }
  function bewegt(ev) {
    const [X, Y] = ort(ev);
    if (!finger.has(ev.pointerId)) { if (ev.pointerType === 'mouse') cv.style.cursor = knickBei(X, Y, 10) ? 'crosshair' : teilBei(X, Y) ? 'move' : 'grab'; return; }
    finger.set(ev.pointerId, [X, Y]);
    if (!zieh) return;
    if (zieh.art === 'zoom') {
      if (finger.size < 2) return;
      const [a, b] = [...finger.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const [x, y] = zuW(...zieh.m); zoom(d / (zieh.d || d), ...zieh.m); const [x2, y2] = zuW(...m); cx += x - x2; cy += y - y2; zieh.d = d; zieh.m = m; return;
    }
    if (!zieh.bewegt && Math.hypot(X - zieh.X, Y - zieh.Y) < 5) return;
    zieh.bewegt = true;
    const [x, y] = zuW(X, Y), e = zieh.e;
    if (zieh.art === 'blick') { cx += zieh.x - x; cy += zieh.y - y; frei = true; ebeneNeu = true; return; }
    if (zieh.art === 'teil') {
      e.x = Math.round((x + zieh.dx) * 4) / 4; e.y = Math.round((y + zieh.dy) * 4) / 4;
    } else {
      const basis = istQuelle(e) ? 0 : -90;
      let w = (Math.atan2(y - e.y, x - e.x) * 180) / Math.PI - basis;
      w = Math.round(winkelDiff(w, 0) * 2) / 2;
      const rast = Math.round(w / 45) * 45; if (Math.abs(w - rast) < 2.5 && !istQuelle(e)) w = rast;
      e.w = w;
    }
    geaendert(); if (e.id === wahl) pultWerte();
  }
  function hoch_(ev) {
    finger.delete(ev.pointerId);
    const z = zieh; if (!z) return;
    if (z.art === 'zoom') { if (!finger.size) zieh = null; return; }
    zieh = null;
    if (ev.type === 'pointerup' && !z.bewegt) {
      if (z.kn) { const e = teile.find((t) => t.id === z.kn.el), [x, y] = lokal(e, z.kn.x, z.kn.y); wahl = null; mess = { el: e.id, fl: z.kn.fl, x, y, q: z.kn.q }; an.winkel = true; pultNeu(); ebeneNeu = true; }
      else if (z.e) waehle(z.e.id);
      else if (z.art === 'blick' && (wahl || mess)) { mess = null; waehle(null); }
    } else if (z.bewegt && z.vor) { merken(z.vor); if (z.e && z.e.id !== wahl) waehle(z.e.id); neu = true; }
    ebeneNeu = true;
  }
  cv.addEventListener('pointerdown', runter); cv.addEventListener('pointermove', bewegt); cv.addEventListener('pointerup', hoch_); cv.addEventListener('pointercancel', hoch_);
  cv.addEventListener('wheel', (ev) => { ev.preventDefault(); zoom(Math.exp(-ev.deltaY * (ev.ctrlKey ? 0.01 : 0.0015)), ...ort(ev)); }, { passive: false });

  /* ---------- Tasten und Knöpfe ---------- */
  cv.addEventListener('keydown', (ev) => {
    const t = ev.key, e = teil();
    if ((ev.ctrlKey || ev.metaKey) && t.toLowerCase() === 'z') { ev.preventDefault(); return zurueck(); }
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (t === 'w' || t === 'W') { if (teile.length) waehle(teile[(teile.indexOf(e) + (t === 'W' ? teile.length - 1 : 1) + teile.length) % teile.length].id); }
    else if (t.startsWith('Arrow') && e) {
      merken(); const s = ev.shiftKey ? 5 : 0.5, [a, b] = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[t];
      e.x += (hoch ? b : a) * s; e.y += (hoch ? -a : b) * s; geaendert();
    } else if ((t === ',' || t === '.' || t === ';' || t === ':') && e) drehen((t === ',' || t === ';' ? -1 : 1) * (ev.shiftKey ? 10 : 1));
    else if ((t === 'Delete' || t === 'Backspace') && e) loeschen();
    else if (t === '+') zoom(1.2); else if (t === '-') zoom(1 / 1.2); else if (t === '0') passen();
    else return;
    ev.preventDefault();
  });
  box.addEventListener('click', (ev) => {
    const b = ev.target.closest('button'); if (!b) return;
    const d = b.dataset, e = teil();
    if (d.b) lade(BEISPIELE.find((x) => x.id === d.b));
    else if (d.auf) lade(AUFTRAEGE.find((x) => x.id === d.auf), true);
    else if (d.neu) dazu(d.neu);
    else if (d.d) drehen(+d.d);
    else if (d.farbe && e) { merken(); e.farbe = d.farbe; geaendert(); pultNeu(); }
    else if (d.stoff && e) { merken(); if (d.stoff === 'eigen') e.n = +brechzahl(e, 589).toFixed(2); e.stoff = d.stoff; geaendert(); pultWerte(); }
    else if (d.a === 'zurueck') zurueck();
    else if (d.a === 'passen') { if (!beispiel && !auftrag) sicht = rahmen(teile); passen(); }
    else if (d.a === 'gross') gross(!box.classList.contains('opt-voll'));
    else if (d.a === 'kopie') kopieren();
    else if (d.a === 'weg') loeschen();
    else if (d.a === 'fertig') { mess = null; waehle(null); }
    else if (d.a === 'naechster') { const i = AUFTRAEGE.findIndex((x) => x.id === auftrag); lade([...AUFTRAEGE.slice(i + 1), ...AUFTRAEGE].find((x) => !geschafft.has(x.id)) || AUFTRAEGE[0], true); }
  });
  let griffStand = null;
  box.addEventListener('input', (ev) => {
    const d = ev.target.dataset;
    if (d.s) { an[d.s] = ev.target.checked; if (d.s === 'reflex') neu = true; ebeneNeu = true; return; }
    const e = teil(); if (!d.f || !e) return;
    griffStand ??= stand();
    const v = +ev.target.value;
    if (d.f === 'n') { e.stoff = 'eigen'; e.n = v; } else e[d.f] = v;
    geaendert(); pultWerte();
  });
  box.addEventListener('change', () => { if (griffStand) { merken(griffStand); griffStand = null; } });

  /* ---------- Vollbild, Umgebung ---------- */
  function gross(x) {
    box.classList.toggle('opt-voll', x); document.documentElement.classList.toggle('opt-offen', x);
    const b = $('[data-a=gross]', box); b.innerHTML = icon(x ? 'zu' : 'gross'); b.title = x ? 'Vollbild beenden' : 'Vollbild'; b.setAttribute('aria-label', b.title);
    frei = false; B = 0; mass(); if (!x) box.scrollIntoView({ block: 'nearest' });
  }
  const esc = (ev) => {
    if (ev.key !== 'Escape' || document.querySelector('.overlay:not([hidden])')) return;
    if (wahl || mess) { mess = null; waehle(null); } else if (box.classList.contains('opt-voll')) gross(false); else return;
    ev.preventDefault(); ev.stopImmediatePropagation();
  };
  const fenster = () => mass(), dunkel = () => { ebeneNeu = true; };
  addEventListener('keydown', esc, true); addEventListener('resize', fenster); document.addEventListener('gs-darstellung', dunkel);
  const ro = new ResizeObserver(() => mass()); ro.observe(buehne);
  const io = new IntersectionObserver((l) => { sichtbar = l.at(-1).isIntersecting; }); io.observe(buehne);
  lade(BEISPIELE[0]); mass(); uhr = requestAnimationFrame(takt);
  document.fonts?.ready.then(() => { ebeneNeu = true; });

  return () => {
    weg = true; cancelAnimationFrame(uhr); ro.disconnect(); io.disconnect();
    removeEventListener('keydown', esc, true); removeEventListener('resize', fenster); document.removeEventListener('gs-darstellung', dunkel);
    document.documentElement.classList.remove('opt-offen'); stil.remove(); box.remove();
  };
};
