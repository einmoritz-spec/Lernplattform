// Planeten-Sandkasten: Himmelskörper mit echter Gravitation aufziehen, verfolgen, messen.
import { $, $$, de, icon, flash } from '../../gemeinsam/nawi/js/kern.js';
import * as P from './planeten-physik.js';
import { FARBE, farbeVon, radiusBild, himmel, koerperMalen, pfeil, schrift, spur } from './planeten-zeichnen.js';

const MASSEN = [['neuMond', 'Mond', P.MOND], ['neuErde', 'Erde', P.ERDE], ['neuJupiter', 'Jupiter', P.JUPITER], ['neuStern', 'Stern', P.SONNE]];
const AUFGABEN = {
  innen: 'Tippe die Erde an, wähle Folgen und warte, bis Mars am Himmel umkehrt.',
  erdmond: 'Setz einen zweiten Mond auf eine Kreisbahn um die Erde.',
  jupiter: 'Lass zwei Himmelskörper zusammenstoßen und sieh, wohin der Impuls geht.',
  komet: 'Gib dem Kometen so viel Schwung, dass er nie wiederkommt. Tippe ihn an und zieh am blauen Pfeil.',
  swingby: 'Schick selbst einen Körper an Jupiter vorbei, sodass er das Sonnensystem verlässt.',
  doppel: 'Setz eine zweite Erde auf eine Bahn um beide Sterne, die hält.',
  acht: 'Stoß einen Stern so an, dass die Acht zerfällt. Sie hält mehr aus, als man denkt.',
  trojaner: 'Setz selbst einen Mond vor oder hinter Jupiter aus, der dort bleibt.',
};

const I = {
  ebenen: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  mitte: '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
  hand: '<path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
};

const CSS = `
.pl { display: flex; flex-direction: column; gap: 12px; margin-top: 16px; }
.pl button { font: inherit; cursor: pointer; }
.pl [hidden] { display: none !important; }
.pl-chips { display: flex; gap: 8px; overflow-x: auto; padding: 2px; margin: -2px; scrollbar-width: none; }
.pl-chips::-webkit-scrollbar { display: none; }
.pl-chips button { flex: none; min-height: 40px; padding: 0 15px; border: 1px solid var(--linie-stark); border-radius: 12px; background: var(--flaeche); color: var(--text); font-size: 14px; font-weight: 650; }
.pl-chips button[aria-pressed="true"] { background: var(--text); border-color: var(--text); color: var(--flaeche); }
.pl-box { display: flex; flex-direction: column; border: 1px solid var(--linie-stark); border-radius: 18px; overflow: hidden; background: var(--flaeche); }
.pl-voll { position: fixed; inset: 0; z-index: 1500; border: 0; border-radius: 0; }
.pl-buehne { position: relative; overflow: hidden; background: ${FARBE.himmel}; color: ${FARBE.text}; }
.pl-voll .pl-buehne { flex: 1; min-height: 0; }
.pl-buehne > canvas { position: absolute; inset: 0; width: 100%; height: 100%; touch-action: none; cursor: crosshair; user-select: none; -webkit-user-select: none; }
.pl-buehne > canvas:focus-visible { outline: 2px solid #7ea6ff; outline-offset: -3px; }
.pl-glas { background: rgba(20, 27, 45, .88); border: 1px solid rgba(148, 163, 184, .22); border-radius: 12px; color: ${FARBE.text}; }
.pl-zeit { position: absolute; left: 12px; top: 10px; right: 160px; pointer-events: none; line-height: 1.3; text-shadow: 0 0 6px ${FARBE.himmel}, 0 0 3px ${FARBE.himmel}; font-variant-numeric: tabular-nums; }
.pl-zeit b { display: block; font-size: 17px; }
.pl-zeit span { display: block; font-size: 12.5px; color: #a9b4ca; }
.pl-oben { position: absolute; right: 8px; top: 8px; display: flex; gap: 6px; }
.pl-buehne .pl-rund { display: grid; place-items: center; width: 42px; height: 42px; padding: 0; color: ${FARBE.text}; }
.pl-rund .ic { width: 20px; height: 20px; }
.pl-buehne .pl-rund[aria-expanded="true"], .pl-buehne .pl-rund:hover { background: #2b3756; }
.pl-menue { position: absolute; right: 8px; top: 56px; z-index: 3; display: grid; padding: 6px; min-width: 210px; }
.pl-menue label { display: flex; align-items: center; gap: 10px; min-height: 40px; padding: 0 10px; font-size: 14px; font-weight: 600; cursor: pointer; }
.pl-menue input { width: 18px; height: 18px; margin: 0; accent-color: #7ea6ff; }
.pl-zoom { position: absolute; right: 8px; bottom: 76px; display: grid; gap: 6px; }
.pl-neu { position: absolute; left: 50%; bottom: 10px; transform: translateX(-50%); display: flex; gap: 2px; padding: 3px; white-space: nowrap; }
.pl-neu button { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; min-width: 66px; height: 50px; padding: 0 8px; border: 0; border-radius: 9px; background: none; color: #b8c2d6; font-size: 12px; font-weight: 650; }
.pl-neu button i { display: block; border-radius: 50%; }
.pl-neu button > span { display: grid; place-items: center; height: 18px; }
.pl-neu button[aria-checked="true"] { background: #2b3756; color: #fff; }
.pl-hinweis { position: absolute; left: 50%; bottom: 74px; transform: translateX(-50%); width: max-content; max-width: calc(100% - 24px); padding: 7px 13px; font-size: 13px; font-weight: 600; text-align: center; pointer-events: none; transition: opacity .3s; }
.pl-hinweis.weg { opacity: 0; }
.pl-karte { position: absolute; z-index: 2; left: 10px; top: 58px; width: 274px; max-height: calc(100% - 136px); overflow: auto; padding: 12px; font-size: 13px; scrollbar-width: thin; }
.pl-karte header { display: flex; align-items: center; gap: 9px; margin: -4px -4px 6px 0; }
.pl-karte header i { flex: none; width: 13px; height: 13px; border-radius: 50%; }
.pl-karte header b { flex: 1; font-size: 16px; }
.pl-karte header button { width: 40px; height: 40px; display: grid; place-items: center; padding: 0; border: 0; background: none; color: #b8c2d6; }
.pl-karte dl { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 12px; margin: 0 0 10px; }
.pl-karte dt { color: #8d9ab3; font-size: 12px; }
.pl-karte dd { margin: 0; font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; }
.pl-karte canvas { display: block; width: 100%; height: 54px; margin: 0 0 8px; }
.pl-karte .pl-knoepfe { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.pl-karte .pl-knoepfe button, .pl-karte .pl-massen button { min-height: 40px; padding: 0 8px; border: 1px solid rgba(148, 163, 184, .3); border-radius: 10px; background: none; color: ${FARBE.text}; font-size: 13px; font-weight: 650; }
.pl-karte .pl-massen { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; margin-bottom: 8px; }
.pl-karte button[aria-pressed="true"] { background: ${FARBE.text}; color: #0f172a; }
.pl-karte .pl-knoepfe [data-a="weg"] { color: #fda4af; }
.pl-leiste { display: flex; align-items: center; gap: 8px; padding: 10px 12px; }
.pl-leiste .knopf { flex: none; min-width: 44px; min-height: 42px; justify-content: center; }
.pl-leiste .knopf[data-a="lauf"] { min-width: 96px; }
.pl-tempo { flex: 1; min-width: 0; }
.pl-tempo span { display: flex; justify-content: space-between; gap: 6px; font-size: 13px; font-weight: 600; white-space: nowrap; }
.pl-tempo b { font-variant-numeric: tabular-nums; overflow: hidden; text-overflow: ellipsis; }
.pl-tempo input { display: block; width: 100%; height: 26px; margin: 0; accent-color: var(--fach); }
.pl-leiste .knopf[aria-pressed="true"] { background: var(--text); color: var(--flaeche); }
.pl-satz { margin: 0; font-size: 15px; color: var(--grau); }
.pl-unten { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 24px 36px; padding-top: 8px; }
.pl-unten h2 { margin: 0 0 8px; font-size: 16px; }
.pl-auftrag { margin: 0 0 8px; font-size: 16px; line-height: 1.5; }
.pl-fertig { display: flex; align-items: center; gap: 7px; color: var(--z-gruen); font-weight: 700; }
.pl-balken { display: grid; grid-template-columns: max-content minmax(60px, 1fr) max-content; gap: 8px 12px; align-items: center; font-size: 13.5px; font-variant-numeric: tabular-nums; }
.pl-balken i { position: relative; display: block; height: 10px; border-radius: 5px; background: var(--hell); overflow: hidden; }
.pl-balken i::after { content: ''; position: absolute; left: 50%; top: 0; bottom: 0; width: 1px; background: var(--linie-stark); }
.pl-balken em { position: absolute; top: 0; bottom: 0; }
.pl-balken b { text-align: right; font-weight: 650; }
.pl-klein { margin: 10px 0 0; font-size: 13px; line-height: 1.5; color: var(--grau); }
@media (max-width: 640px) {
  .pl-karte { left: 6px; right: 6px; top: auto; bottom: 6px; width: auto; max-height: 64%; padding: 8px 10px 10px; background: rgba(20, 27, 45, .97); }
  .pl-karte header { margin-bottom: 0; }
  .pl-karte dl { margin-bottom: 6px; }
  .pl-karte .pl-massen { margin-bottom: 6px; }
  .pl-karte dl { grid-template-columns: repeat(4, auto); gap: 6px 8px; justify-content: space-between; }
  .pl-karte dd { font-size: 13px; }
  .pl-karte .pl-knoepfe { grid-template-columns: repeat(4, 1fr); }
  .pl-karte canvas { height: 34px; margin-bottom: 6px; }
  .pl-zoom { display: none; }
  .pl-leiste { padding: 8px; gap: 6px; }
  .pl-leiste .knopf { padding: 0 10px; }
  .pl-leiste .knopf[data-a="lauf"] { min-width: 44px; }
  .pl-leiste .knopf[data-a="lauf"] span { display: none; }
  .pl-mit .pl-neu, .pl-mit .pl-hinweis { display: none; }
}
@media (max-height: 520px) and (orientation: landscape) { .pl-voll .pl-karte { top: 52px; bottom: 6px; max-height: none; } }
`;

const zahl = (n, st = 3) => { // drei gültige Stellen
  if (!n) return '0';
  const a = Math.abs(n), s = Math.max(0, Math.min(8, st - 1 - Math.floor(Math.log10(a))));
  return a >= 1e6 || a < 1e-4 ? wiss(n) : de(n, s);
};
const HOCH = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const wiss = (n) => { if (!n) return '0'; let e = Math.floor(Math.log10(Math.abs(n))), m = n / 10 ** e; if (Math.abs(m) >= 9.95) { m /= 10; e++; } return `${de(m, 1)} · 10${e < 0 ? '⁻' : ''}${[...String(Math.abs(e))].map((z) => HOCH[z]).join('')}`; };
const strecke = (d) => (d < 0.05 ? `${zahl(d * P.AE_KM)} km` : `${zahl(d)} AE`);
const dauer = (t) => (!isFinite(t) ? 'entkommt' : t < 2 ? `${zahl(t * 24)} Stunden` : t < 700 ? `${zahl(t)} Tage` : `${zahl(t / 365.25)} Jahre`);
const masse = (m) => { if (m < 0.001) return 'fast null'; const s = m >= 3000, z = zahl(s ? m / P.SONNE : m, s ? 2 : 3); return `${z} ${s ? 'Sonnenmasse' : 'Erdmasse'}${z === '1' ? '' : 'n'}`; };
const physRadius = (m) => (m < 30 ? 4.26e-5 * m ** 0.3 : m < 4000 ? 4.67e-4 : 4.65e-3 * (m / P.SONNE) ** 0.8);

export default (el) => {
  const stil = document.createElement('style'); stil.textContent = CSS; document.head.append(stil);
  const wurzel = document.createElement('div'); wurzel.className = 'pl';
  wurzel.innerHTML = `
    <div class="pl-chips" role="group" aria-label="Beispiele">${P.BEISPIELE.map((s) => `<button type="button" data-b="${s.id}">${s.name}</button>`).join('')}</div>
    <div class="pl-box">
      <div class="pl-buehne">
        <canvas tabindex="0" role="application" aria-label="Sternenhimmel. Ziehen startet einen neuen Körper, Antippen wählt einen aus. Tasten: Leertaste Start und Pause, A neuen Körper aufziehen, B nächster Körper, Plus und Minus zoomen, Pfeile schieben."></canvas>
        <div class="pl-zeit"><b></b><span></span></div>
        <div class="pl-oben">
          <button type="button" class="pl-glas pl-rund" data-a="menue" aria-label="Ansicht" title="Ansicht" aria-expanded="false">${icon(I.ebenen)}</button>
          <button type="button" class="pl-glas pl-rund" data-a="mitte" aria-label="Alles zeigen" title="Alles zeigen (0)">${icon(I.mitte)}</button>
          <button type="button" class="pl-glas pl-rund" data-a="gross" aria-label="Vollbild" title="Vollbild">${icon('gross')}</button>
        </div>
        <div class="pl-menue pl-glas" hidden>${[['spuren', 'Spuren'], ['namen', 'Namen'], ['sp', 'Schwerpunkt'], ['flaechen', 'Flächen nach Kepler'], ['lagrange', 'Lagrange-Punkte']].map(([k, n]) => `<label><input type="checkbox" data-o="${k}">${n}</label>`).join('')}</div>
        <div class="pl-zoom"><button type="button" class="pl-glas pl-rund" data-a="naeher" aria-label="Näher">${icon(I.plus)}</button><button type="button" class="pl-glas pl-rund" data-a="weiter" aria-label="Weiter weg">${icon(I.minus)}</button></div>
        <div class="pl-hinweis pl-glas">Auf den Himmel drücken, wie eine Schleuder ziehen, loslassen</div>
        <div class="pl-neu pl-glas" role="radiogroup" aria-label="Masse des neuen Körpers">${MASSEN.map(([s, n, m], i) => `<button type="button" role="radio" data-m="${i}" title="Taste ${i + 1}"><span><i style="width:${[7, 11, 15, 18][i]}px;height:${[7, 11, 15, 18][i]}px;background:${farbeVon({ stil: s })}"></i></span>${n}</button>`).join('')}</div>
        <div class="pl-karte pl-glas" hidden></div>
      </div>
      <div class="pl-leiste">
        <button type="button" class="knopf haupt" data-a="lauf"></button>
        <button type="button" class="knopf leise" data-a="neu" aria-label="Beispiel von vorn" title="Von vorn (R)">${icon('nochmal')}</button>
        <label class="pl-tempo"><span>Zeit<b></b></span><input type="range" min="-100" max="100" step="1" aria-label="Zeittempo"></label>
        <button type="button" class="knopf leise" data-a="hand" aria-pressed="false" aria-label="Mit einem Finger schieben" title="Schieben statt Aufziehen">${icon(I.hand)}</button>
      </div>
    </div>
    <p class="pl-satz"></p>
    <div class="pl-unten">
      <section><h2>Probier das</h2><p class="pl-auftrag"></p><p class="pl-fertig" hidden>${icon('ok')}Geschafft</p></section>
      <section><h2>Energie</h2><div class="pl-balken"></div><p class="pl-klein pl-drift"></p></section>
      <p class="pl-klein" style="grid-column: 1 / -1; margin: 0">Abstände, Massen, Tempo und Zeiten sind echt. Die Körper sind stark vergrößert gezeichnet, ein Zusammenstoß zählt erst, wenn sie sich wirklich nahe kommen. Alle Bahnen liegen in einer Ebene.</p>
    </div>`;
  el.append(wurzel);

  const box = $('.pl-box', wurzel), buehne = $('.pl-buehne', wurzel), cv = $('.pl-buehne > canvas', wurzel), c = cv.getContext('2d');
  const karte = $('.pl-karte', wurzel), menue = $('.pl-menue', wurzel), regler = $('.pl-tempo input', wurzel);
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let sz, B = [], t = 0, laeuft = !ruhig, tempo = 10, naechsteId = 1;
  let W = 0, H = 0, D = 1, k = 100, k0 = 100, cam = { x: 0, y: 0 }, sterne = null;
  let folge = null, drehe = null, wahl = null, neuM = 1, hand = false;
  const opt = { spuren: true, namen: true, sp: false, flaechen: false, lagrange: false };
  let E0 = 0, waerme = 0, rest = 0, gebremst = false, blitze = [];
  let ziel = null; // laufendes Aufziehen
  let fl = null;   // Kepler-Flächen
  let verlauf = [], geloest = new Set(), eingriff = false, merk = {};
  let sichtbar = true, neuZeichnen = true, ende = false;

  const nach = (id) => B.find((b) => b.id === id);

  /* ---------- Bezugssystem ---------- */
  function system() {
    if (drehe) {
      const a = nach(drehe[0]), b = nach(drehe[1]);
      if (a && b) { const s = P.schwerpunkt([a, b]); return { x: s.x, y: s.y, w: Math.atan2(b.y - a.y, b.x - a.x) }; }
      drehe = null;
    }
    const f = folge && nach(folge);
    if (f) return { x: f.x, y: f.y, w: 0 };
    const s = P.schwerpunkt(B); return { x: s.x, y: s.y, w: 0 };
  }
  const inSystem = (S, x, y) => { const dx = x - S.x, dy = y - S.y; if (!S.w) return [dx, dy]; const co = Math.cos(S.w), si = Math.sin(S.w); return [co * dx + si * dy, co * dy - si * dx]; };
  const ausSystem = (S, x, y) => { const co = Math.cos(S.w), si = Math.sin(S.w); return [S.x + co * x - si * y, S.y + si * x + co * y]; };
  const mitteY = () => H / 2 - 8;
  const px = (fx, fy) => [W / 2 + (fx - cam.x) * k, mitteY() - (fy - cam.y) * k];
  const vonPx = (sx, sy) => [(sx - W / 2) / k + cam.x, (mitteY() - sy) / k + cam.y];
  const ort = (S, b) => px(...inSystem(S, b.x, b.y));

  function spurenWeg() { for (const b of B) b.spur = []; neuZeichnen = true; }

  /* ---------- Aufbau ---------- */
  function rahmen() {
    let [hw, hh] = sz.halb || [sz.rahmen, sz.rahmen];
    if (hochkant()) [hw, hh] = [hh, hw];
    return Math.max(10, Math.min((W - 28) / (2 * hw), (H - 130) / (2 * hh)));
  }
  // lange Bahnen stehen auf einem schmalen Bildschirm aufrecht
  const hochkant = () => !!sz.halb && H - 130 > (W - 28) * 1.1;
  const stossRadius = (b) => Math.max(physRadius(b.m), ((radiusBild(b) * 0.7) / (300 / sz.rahmen)) * (sz.stoss || 1));
  function setze(b) { b.id = naechsteId++; b.spur = []; b.rs = stossRadius(b); return b; }
  function lade(id) {
    sz = P.BEISPIELE.find((s) => s.id === id);
    const jd = (Date.now() - Date.UTC(2000, 0, 1, 12)) / 864e5;
    B = sz.bauen(jd).map(setze);
    if (hochkant()) for (const b of B) { [b.x, b.y] = [-b.y, b.x]; [b.vx, b.vy] = [-b.vy, b.vx]; }
    t = 0; rest = 0; waerme = 0; blitze = []; ziel = null; verlauf = []; eingriff = false; merk = {}; fl = null;
    tempo = sz.tempo; folge = drehe = wahl = null;
    const n = (name) => B.find((b) => b.name === name);
    if (sz.frame) folge = n(sz.frame).id;
    if (sz.drehe) drehe = sz.drehe.map((x) => n(x).id);
    Object.assign(opt, { sp: !!sz.sp, flaechen: !!sz.flaechen, lagrange: !!sz.lagrange });
    if (sz.wahl && W > 640) wahl = n(sz.wahl).id;
    ansichtZurueck();
    P.beschleunige(B); neueBasis(); vorlauf();
    for (const x of $$('[data-b]', wurzel)) x.setAttribute('aria-pressed', x.dataset.b === id);
    for (const x of $$('[data-o]', wurzel)) x.checked = opt[x.dataset.o];
    $('.pl-satz', wurzel).textContent = sz.text;
    $('.pl-auftrag', wurzel).textContent = AUFGABEN[id];
    $('.pl-fertig', wurzel).hidden = !geloest.has(id);
    karteBauen(); tempoZeigen(); knopfLauf(); neuZeichnen = true;
  }
  function ansichtZurueck() {
    k = k0 = rahmen();
    let m = sz.mitte || [0, 0]; if (hochkant()) m = [-m[1], m[0]];
    cam = { x: m[0], y: m[1] };
    if (W <= 640 && wahl) cam.y -= (H * 0.2) / k;
    spurenWeg();
  }
  function allesZeigen() {
    // alle gebundenen Körper ins Bild holen
    const S = system(); let x1 = Infinity, x2 = -Infinity, y1 = Infinity, y2 = -Infinity;
    for (const b of B) { const [x, y] = inSystem(S, b.x, b.y); if (Math.hypot(x, y) > sz.rahmen * 12) continue; x1 = Math.min(x1, x); x2 = Math.max(x2, x); y1 = Math.min(y1, y); y2 = Math.max(y2, y); }
    if (!isFinite(x1)) return;
    if (!eingriff && !folge) { ansichtZurueck(); return; }
    const r = Math.max(Math.abs(x1), x2, Math.abs(y1), y2, sz.rahmen * 0.25) * 1.12;
    k = Math.min((W - 30) / 2, (H - 130) / 2) / r; cam = { x: 0, y: 0 }; neuZeichnen = true;
  }
  function neueBasis() { E0 = P.energie(B).summe; waerme = 0; }
  // Nach Eingriffen: Schwerpunkt ändert sich, die Ansicht soll aber nicht springen
  function ohneSprung(tun) {
    const vor = system(); tun(); const nachher = system();
    const dx = nachher.x - vor.x, dy = nachher.y - vor.y;
    if (!folge && !drehe) { cam.x -= dx; cam.y -= dy; for (const b of B) for (const p of b.spur) { p[0] -= dx; p[1] -= dy; } }
    P.beschleunige(B); neueBasis(); neuZeichnen = true;
  }

  /* ---------- Rechnen ---------- */
  function rechne(sek) {
    rest += tempo * sek; gebremst = false;
    let n = 0; const beginn = performance.now();
    while (rest > 0) {
      const h = P.schritt(B); t += h; rest -= h; n++;
      const treffer = P.verschmelze(B);
      if (treffer.length) stoesse(treffer);
      spurMerken();
      if (fl) flaecheSchritt(h);
      if (n % 64 === 0 && (performance.now() - beginn > 11 || n > 8000)) { rest = 0; gebremst = true; break; }
    }
  }
  function spurMerken() {
    if (!opt.spuren) return;
    const S = system(), eng = (2.5 / k) ** 2;
    for (const b of B) {
      const [x, y] = inSystem(S, b.x, b.y), s = b.spur, l = s[s.length - 1];
      if (l && (x - l[0]) ** 2 + (y - l[1]) ** 2 < eng) continue;
      s.push([x, y, t]);
      if (s.length > 1400) s.splice(0, 100);
      while (s.length > 2 && t - s[0][2] > (b.dauer || Infinity)) s.shift();
    }
  }
  function spurDauer() {
    // etwas weniger als ein Umlauf, damit sich die Spur nicht selbst übermalt
    for (const b of B) {
      const z = P.zentrum(B, b), el = z && P.bahn(b, z);
      let T = el?.gebunden ? el.T * 0.9 : Infinity;
      if (drehe) T = el?.gebunden ? el.T * 4 : Infinity;
      else if (folge && z?.k?.id !== folge && b.id !== folge) T = sz.id === 'innen' ? Math.min(800, isFinite(T) ? T * 1.2 + 150 : 365) : Math.max(isFinite(T) ? T : 0, 800);
      if (sz.id === 'acht' && !eingriff) T = 330;
      b.dauer = T;
    }
  }
  function stoesse(liste) {
    for (const s of liste) {
      waerme += s.waerme;
      blitze.push({ id: s.bleibt.id, seit: performance.now() });
      flash(`${s.weg.name} und ${s.bleibt.name} sind verschmolzen`);
      if (wahl === s.weg.id) wahl = s.bleibt.id;
      if (folge === s.weg.id) folge = s.bleibt.id;
      if (drehe?.includes(s.weg.id)) { drehe = null; spurenWeg(); }
      if (fl && (fl.id === s.weg.id || fl.um === s.weg.id)) fl = null;
      s.bleibt.rs = Math.max(s.bleibt.rs, stossRadius(s.bleibt));
      merk.stoss = true;
    }
    karteBauen();
  }

  /* ---------- Kepler: Flächen in gleichen Zeiten ---------- */
  function flaechenPflegen() {
    if (!opt.flaechen || drehe) { fl = null; return; }
    const b = nach(wahl) || B.find((x) => x.name === sz.flaechen) || [...B].sort((p, q) => p.m - q.m)[0];
    const z = b && P.zentrum(B, b), el = z && z.k && P.bahn(b, z);
    if (!el || !el.gebunden) { fl = null; return; }
    if (fl && fl.id === b.id && fl.um === z.k.id && Math.abs(el.T - fl.T) / fl.T < 0.08) return;
    const p = [b.x - z.k.x, b.y - z.k.y];
    fl = { id: b.id, um: z.k.id, T: el.T, dt: el.T / 12, seit: 0, p, jetzt: { p: [p], A: 0 }, fertig: [] };
  }
  function flaecheSchritt(h) {
    const b = nach(fl.id), z = nach(fl.um); if (!b || !z) { fl = null; return; }
    const neu = [b.x - z.x, b.y - z.y];
    const dazu = (q) => {
      fl.jetzt.A += Math.abs(fl.p[0] * q[1] - fl.p[1] * q[0]) / 2; fl.p = q;
      const s = fl.jetzt.p, l = s[s.length - 1];
      if ((q[0] - l[0]) ** 2 + (q[1] - l[1]) ** 2 > (3 / k) ** 2) s.push(q);
    };
    if (fl.seit + h >= fl.dt) {
      const a = (fl.dt - fl.seit) / h, m = [fl.p[0] + (neu[0] - fl.p[0]) * a, fl.p[1] + (neu[1] - fl.p[1]) * a];
      dazu(m); fl.jetzt.p.push(m);
      fl.fertig.push(fl.jetzt); if (fl.fertig.length > 11) fl.fertig.shift();
      fl.jetzt = { p: [m], A: 0 }; fl.seit += h - fl.dt; dazu(neu);
    } else { fl.seit += h; dazu(neu); }
  }

  /* ---------- Vorgeschichte: Spuren und Fächer sind sofort da ---------- */
  // rechnet mit einer Kopie rückwärts (Tempo umgedreht) und stellt danach alles wieder her
  function vorlauf() {
    if (eingriff || !opt.spuren) return;
    const echt = B, jetzt = t;
    spurDauer(); flaechenPflegen();
    const dauern = echt.map((b) => (isFinite(b.dauer) && b.stil !== 'sonde' ? Math.min(b.dauer, 30000) : 0)); // die Sonde ist gerade erst gestartet
    const faecher = fl ? fl.dt * 11 : 0, ziel_ = Math.max(faecher, ...dauern);
    B = echt.map((b) => ({ ...b, vx: -b.vx, vy: -b.vy, spur: [] }));
    P.beschleunige(B);
    const eng = (2.5 / k) ** 2;
    let zurueck = 0, halt = null;
    for (let n = 0; n < 40000 && zurueck < ziel_; n++) {
      zurueck += P.schritt(B);
      const S = system();
      B.forEach((b, i) => {
        if (zurueck > dauern[i]) return;
        const [x, y] = inSystem(S, b.x, b.y), l = b.spur[b.spur.length - 1];
        if (!l || (x - l[0]) ** 2 + (y - l[1]) ** 2 >= eng) b.spur.push([x, y, jetzt - zurueck]);
      });
      if (faecher && !halt && zurueck >= faecher) halt = { t: zurueck, B: B.map((b) => ({ ...b, vx: -b.vx, vy: -b.vy })) };
    }
    echt.forEach((b, i) => { b.spur = B[i].spur.reverse().slice(-1400); });
    if (halt) {
      B = halt.B; P.beschleunige(B); fl = null; flaechenPflegen();
      let vor = 0;
      while (fl && vor < halt.t) { const h = P.schritt(B); vor += h; flaecheSchritt(h); }
    }
    B = echt; t = jetzt;
  }

  /* ---------- Neuer Stoß ---------- */
  function zielStart(sx, sy) {
    const [s, , m] = MASSEN[neuM], S = system();
    const [x, y] = ausSystem(S, ...vonPx(sx, sy));
    const neu = P.koerper({ x, y, m, stil: s, name: MASSEN[neuM][1], id: -1 });
    neu.rs = stossRadius(neu);
    const z = P.zentrum(B, neu);
    ziel = { neu, z, p: [sx, sy], finger: [sx, sy], rast: false, ...zielMass(neu) };
  }
  // Pixel Zug → Tempo: eine Kreisbahn in 150 Pixel Abstand braucht 110 Pixel Zug
  function zielMass(neu) { const M = B.reduce((a, b) => a + b.m, neu.m); return { jePx: Math.sqrt((P.G * M * k) / 150) / 110 }; }
  function kreisZiele() {
    const { neu, z, jePx } = ziel; if (!z) return [];
    const S = system(), dx = neu.x - z.x, dy = neu.y - z.y, r = Math.hypot(dx, dy), v = P.kreisTempo(z.m + neu.m, r);
    return [1, -1].map((dreh) => {
      const vx = (-dy / r) * v * dreh, vy = (dx / r) * v * dreh;
      const co = Math.cos(S.w), si = Math.sin(S.w), fx = co * vx + si * vy, fy = co * vy - si * vx;
      return { vx, vy, p: [ziel.p[0] - fx / jePx, ziel.p[1] + fy / jePx] };
    });
  }
  function zielZu(sx, sy) {
    ziel.finger = [sx, sy];
    const { neu, z, jePx } = ziel, S = system();
    if (ziel.griff) { // an der Pfeilspitze: Tempo direkt setzen
      const [fx, fy] = [(sx - ziel.p[0]) * ziel.jePx, (ziel.p[1] - sy) * ziel.jePx];
      const co = Math.cos(S.w), si = Math.sin(S.w);
      neu.vx = (z?.vx || 0) + co * fx - si * fy; neu.vy = (z?.vy || 0) + si * fx + co * fy;
    } else {
      const fx = (ziel.p[0] - sx) * jePx, fy = (sy - ziel.p[1]) * jePx, co = Math.cos(S.w), si = Math.sin(S.w);
      neu.vx = (z?.vx || 0) + co * fx - si * fy; neu.vy = (z?.vy || 0) + si * fx + co * fy;
      const kr = kreisZiele().find((q) => Math.hypot(sx - q.p[0], sy - q.p[1]) < 15);
      if (kr) { neu.vx = z.vx + kr.vx; neu.vy = z.vy + kr.vy; }
      ziel.rast = !!kr;
    }
    ziel.vor = null; neuZeichnen = true;
  }
  function abschuss() {
    const { neu, griff } = ziel; ziel = null;
    eingriff = true; merk.stups = true;
    if (griff) {
      const b = nach(griff); if (!b) return;
      ohneSprung(() => { b.vx = neu.vx; b.vy = neu.vy; });
      b.spur = []; fl = null; verlauf = [];
    } else {
      if (B.length >= 30) { flash('Mehr als 30 Körper gehen nicht. Lösch erst einen.'); return; }
      const nr = 1 + B.filter((b) => b.eigen).length;
      const b = { ...neu, name: `${neu.name} ${nr}`, eigen: true, seit: t };
      setze(b);
      const z = P.zentrum(B, b); if (z) { const el = P.bahn(b, z); b.startGebunden = el.gebunden; }
      ohneSprung(() => B.push(b));
      $('.pl-hinweis', wurzel).classList.add('weg'); merk.gestartet = true;
    }
    spurDauer();
  }
  function griffPunkt(S) {
    // Spitze des Tempo-Pfeils des gewählten Körpers
    const b = nach(wahl); if (!b) return null;
    const z = bezug(b), ux = b.vx - (z?.vx || 0), uy = b.vy - (z?.vy || 0), v = Math.hypot(ux, uy);
    const vk = z ? P.kreisTempo(z.m + b.m, Math.hypot(b.x - z.x, b.y - z.y)) : v || 1;
    const l = Math.max(30, Math.min(150, (64 * v) / vk));
    const co = Math.cos(S.w), si = Math.sin(S.w), fx = co * ux + si * uy, fy = co * uy - si * ux;
    const p = ort(S, b), q = [p[0] + (v ? fx / v : 1) * l, p[1] - (v ? fy / v : 0) * l];
    return { b, z, p, q, jePx: (v || vk) / l };
  }

  /* ---------- Zeichnen ---------- */
  function zeichne() {
    neuZeichnen = false;
    if (!W) return;
    c.setTransform(D, 0, 0, D, 0, 0);
    c.drawImage(sterne, 0, 0, W, H);
    const S = system(), F = (x, y) => px(x, y);

    // Kepler-Fächer
    if (fl) {
      const z = nach(fl.um);
      if (z) {
        const fleck = (s, a) => { if (s.p.length < 2) return; c.beginPath(); c.moveTo(...ort(S, z)); for (const q of s.p) c.lineTo(...px(...inSystem(S, z.x + q[0], z.y + q[1]))); c.closePath(); c.fillStyle = `rgba(250,204,80,${a})`; c.fill(); c.strokeStyle = 'rgba(250,204,80,.4)'; c.lineWidth = 1; c.stroke(); };
        const n = fl.fertig.length;
        fl.fertig.forEach((s, i) => fleck(s, (n - i) % 2 ? 0.1 : 0.24));
        fleck(fl.jetzt, 0.36);
      }
    }
    if (opt.spuren) for (const b of B) spur(c, b.spur, F, farbeVon(b), ort(S, b));

    if (opt.lagrange) lagrange(S);
    if (opt.sp && B.length > 1) {
      const s = P.schwerpunkt(B), [x, y] = px(...inSystem(S, s.x, s.y));
      c.strokeStyle = '#fff'; c.lineWidth = 1.4; c.beginPath(); c.arc(x, y, 5, 0, 7); c.moveTo(x - 9, y); c.lineTo(x + 9, y); c.moveTo(x, y - 9); c.lineTo(x, y + 9); c.stroke();
    }

    const sterneHier = B.filter((b) => b.m > 4000).map((b) => ({ b, p: ort(S, b) }));
    const belegt = [];
    for (const b of [...B].sort((p, q) => q.m - p.m)) {
      const [x, y] = ort(S, b), r = radiusBild(b);
      if (x < -80 || y < -80 || x > W + 80 || y > H + 80) { randPfeil(x, y, b); continue; }
      let licht = null, nah = Infinity;
      for (const s of sterneHier) if (s.b !== b) { const d = Math.hypot(s.b.x - b.x, s.b.y - b.y); if (d < nah) { nah = d; licht = { x: s.p[0], y: s.p[1], d }; } }
      koerperMalen(c, b, x, y, r, licht);
      if (b.id === wahl) { c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.setLineDash([3, 4]); c.beginPath(); c.arc(x, y, r + 6, 0, 7); c.stroke(); c.setLineDash([]); }
    }
    if (opt.sp && sz.id === 'erdmond') { const s = P.schwerpunkt(B), [x, y] = px(...inSystem(S, s.x, s.y)); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 2, 0, 7); c.fill(); }
    if (opt.namen) for (const b of [...B].sort((p, q) => q.m - p.m)) {
      if (b.stil === 'asteroid') continue;
      const [x, y] = ort(S, b), yy = y + radiusBild(b) + 11;
      if (x < 0 || x > W || yy < 0 || yy > H || belegt.some(([a, o]) => Math.abs(a - x) < 52 && Math.abs(o - yy) < 14)) continue;
      belegt.push([x, yy]); schrift(c, b.name, x, yy, { farbe: b.id === wahl ? '#fff' : '#b8c2d6' });
    }

    blitze = blitze.filter((q) => performance.now() - q.seit < 900);
    for (const q of blitze) {
      const b = nach(q.id); if (!b) continue; const a = (performance.now() - q.seit) / 900, [x, y] = ort(S, b);
      c.strokeStyle = `rgba(255,236,190,${1 - a})`; c.lineWidth = 3 * (1 - a) + 0.5; c.beginPath(); c.arc(x, y, radiusBild(b) + 4 + a * 46, 0, 7); c.stroke();
    }

    if (nach(wahl) && !ziel) vektoren(S);
    if (ziel) zielMalen(S);
    massstab();
    if (document.activeElement === cv && ziel?.taste) schrift(c, ziel.taste === 'ort' ? 'Pfeiltasten: Ort, Enter: weiter' : 'Pfeiltasten: ziehen, Enter: loslassen', W / 2, 66, { gr: 13 });
  }
  function randPfeil(x, y, b) {
    if (b.stil === 'asteroid') return;
    const cx = W / 2, cy = mitteY(), a = Math.atan2(y - cy, x - cx), f = Math.min((W / 2 - 20) / Math.abs(Math.cos(a) || 1e-9), (mitteY() - 70) / Math.abs(Math.sin(a) || 1e-9));
    const ex = cx + Math.cos(a) * f, ey = cy + Math.sin(a) * f;
    pfeil(c, ex - Math.cos(a) * 12, ey - Math.sin(a) * 12, ex, ey, farbeVon(b), 2);
  }
  function vektoren(S) {
    const g = griffPunkt(S), { b, z, p, q } = g;
    // Kraft: Summe aller Anziehungen, dazu die einzelnen, wenn mehrere spürbar ziehen
    const teile = B.filter((o) => o !== b && !(o.m < 0.001 && b.m < 0.001)).map((o) => { const dx = o.x - b.x, dy = o.y - b.y, r = Math.hypot(dx, dy), a = (P.G * o.m) / (r * r); return { o, x: (a * dx) / r, y: (a * dy) / r, a }; });
    const gx = teile.reduce((s, q2) => s + q2.x, 0), gy = teile.reduce((s, q2) => s + q2.y, 0), ga = Math.hypot(gx, gy), max = Math.max(ga, ...teile.map((q2) => q2.a));
    const zeig = (x, y) => { const co = Math.cos(S.w), si = Math.sin(S.w); return [p[0] + ((co * x + si * y) / max) * 56, p[1] - ((co * y - si * x) / max) * 56]; };
    const gross = teile.filter((q2) => q2.a > 0.08 * max);
    if (gross.length > 1) { c.globalAlpha = 0.5; for (const q2 of gross) pfeil(c, ...p, ...zeig(q2.x, q2.y), FARBE.kraft, 1.5); c.globalAlpha = 1; }
    if (ga) { const e = zeig(gx, gy); pfeil(c, ...p, ...e, FARBE.kraft, 3); schrift(c, 'F', e[0] + 10, e[1] + 4, { farbe: FARBE.kraft, fett: true }); }
    pfeil(c, ...p, ...q, FARBE.tempo, 3);
    c.strokeStyle = FARBE.tempo; c.lineWidth = 1.5; c.beginPath(); c.arc(...q, 11, 0, 7); c.stroke();
    schrift(c, 'v', q[0] + 18, q[1] - 6, { farbe: FARBE.tempo, fett: true });
  }
  function zielMalen(S) {
    const { neu, z } = ziel;
    ziel.vor ||= P.vorschau(B, neu);
    const v = ziel.vor, p = ziel.griff ? ort(S, nach(ziel.griff)) : ziel.p;
    // gestrichelte Bahn; in der mitdrehenden Ansicht dreht jeder Punkt mit seiner Zeit zurück
    let om = 0, mx = 0, my = 0;
    if (drehe) { const a = nach(drehe[0]), b = nach(drehe[1]), dx = b.x - a.x, dy = b.y - a.y; om = (dx * (b.vy - a.vy) - dy * (b.vx - a.vx)) / (dx * dx + dy * dy); ({ x: mx, y: my } = S); }
    c.strokeStyle = '#e8edf6'; c.lineWidth = 1.8; c.setLineDash([5, 6]); c.beginPath();
    v.zug.forEach(([x, y, tt], i) => {
      if (om) { const co = Math.cos(om * tt), si = Math.sin(om * tt), dx = x - mx, dy = y - my; x = mx + co * dx + si * dy; y = my + co * dy - si * dx; }
      const q = px(...inSystem(S, x, y)); if (i) c.lineTo(...q); else c.moveTo(...q);
    });
    c.stroke(); c.setLineDash([]);
    if (v.ende === 'stoss') { const q = v.zug[v.zug.length - 1], e = px(...inSystem(S, q[0], q[1])); if (!om) { c.strokeStyle = FARBE.kraft; c.lineWidth = 2.5; c.beginPath(); c.moveTo(e[0] - 6, e[1] - 6); c.lineTo(e[0] + 6, e[1] + 6); c.moveTo(e[0] + 6, e[1] - 6); c.lineTo(e[0] - 6, e[1] + 6); c.stroke(); } }
    const ux = neu.vx - (z?.vx || 0), uy = neu.vy - (z?.vy || 0), tv = Math.hypot(ux, uy);
    if (!ziel.griff) {
      for (const q of kreisZiele()) { c.strokeStyle = 'rgba(232,237,246,.55)'; c.lineWidth = 1.5; c.beginPath(); c.arc(...q.p, ziel.rast ? 9 : 7, 0, 7); c.stroke(); c.fillStyle = 'rgba(232,237,246,.55)'; c.beginPath(); c.arc(...q.p, 2, 0, 7); c.fill(); }
      c.strokeStyle = 'rgba(232,237,246,.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(...p); c.lineTo(...ziel.finger); c.stroke();
      koerperMalen(c, neu, p[0], p[1], radiusBild(neu), null);
      pfeil(c, p[0], p[1], 2 * p[0] - ziel.finger[0], 2 * p[1] - ziel.finger[1], FARBE.tempo, 3);
    } else { pfeil(c, ...p, ...ziel.finger, FARBE.tempo, 3); c.strokeStyle = FARBE.tempo; c.beginPath(); c.arc(...ziel.finger, 11, 0, 7); c.stroke(); }
    const was = v.ende === 'stoss' ? `trifft ${v.wo.name}` : !v.el ? '' : !v.el.gebunden ? 'entkommt' : v.el.e < 0.03 ? 'Kreisbahn' : 'Ellipse';
    const oben = ziel.finger[1] > p[1], ty = Math.max(70, Math.min(H - 80, p[1] + (oben ? -1 : 1) * (radiusBild(neu) + 22))), tx = Math.max(80, Math.min(W - 80, p[0]));
    schrift(c, `${zahl(tv * P.KMS)} km/s${was ? ` · ${was}` : ''}`, tx, ty, { gr: 14, fett: true });
  }
  function lagrange(S) {
    const a = drehe ? nach(drehe[0]) : [...B].sort((p, q) => q.m - p.m)[0];
    const b = drehe ? nach(drehe[1]) : B.filter((o) => o !== a).sort((p, q) => q.m - p.m)[0];
    if (!a || !b || b.m > 0.04 * a.m) return;
    const dx = b.x - a.x, dy = b.y - a.y, h = Math.cbrt(b.m / (3 * a.m)), co = 0.5, si = Math.sqrt(3) / 2;
    const punkte = [['L1', a.x + dx * (1 - h), a.y + dy * (1 - h)], ['L2', a.x + dx * (1 + h), a.y + dy * (1 + h)], ['L3', a.x - dx, a.y - dy], ['L4', a.x + co * dx - si * dy, a.y + si * dx + co * dy], ['L5', a.x + co * dx + si * dy, a.y - si * dx + co * dy]];
    const A = ort(S, a), Bp = ort(S, b);
    c.strokeStyle = FARBE.fein; c.lineWidth = 1;
    for (const q of punkte.slice(3)) { const e = px(...inSystem(S, q[1], q[2])); c.beginPath(); c.moveTo(...A); c.lineTo(...e); c.lineTo(...Bp); c.stroke(); }
    c.beginPath(); c.moveTo(...A); c.lineTo(...Bp); c.stroke();
    for (const [n, x, y] of punkte) { const [u, v] = px(...inSystem(S, x, y)); if ((n === 'L1' || n === 'L2') && Math.hypot(u - Bp[0], v - Bp[1]) < 34) continue; c.strokeStyle = '#8d9ab3'; c.beginPath(); c.moveTo(u - 4, v); c.lineTo(u + 4, v); c.moveTo(u, v - 4); c.lineTo(u, v + 4); c.stroke(); schrift(c, n, u + 12, v - 9, { farbe: '#8d9ab3', gr: 11 }); }
  }
  function massstab() {
    const max = 90 / k; let wert, name;
    if (max < 0.04) { const km = max * P.AE_KM, e = 10 ** Math.floor(Math.log10(km)), r = [5, 2, 1].find((q) => q * e <= km) * e; wert = r / P.AE_KM; name = `${de(r)} km`; }
    else { const e = 10 ** Math.floor(Math.log10(max)), r = [5, 2, 1].find((q) => q * e <= max) * e; wert = r; name = `${de(r, 3)} AE`; }
    const x = 14, y = H > 0 && W <= 640 ? H - 72 : H - 18, l = wert * k;
    c.strokeStyle = '#8d9ab3'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, y - 4); c.lineTo(x, y + 4); c.moveTo(x, y); c.lineTo(x + l, y); c.moveTo(x + l, y - 4); c.lineTo(x + l, y + 4); c.stroke();
    schrift(c, name, x, y - 12, { farbe: '#a9b4ca', gr: 11.5, aus: 'left' });
  }

  /* ---------- Karte zum gewählten Körper ---------- */
  // worauf sich Tempo und Abstand beziehen (beim Swing-by immer auf die Sonne, sonst springt die Kurve)
  function bezug(b) {
    const s = sz.bezug && B.find((o) => o.name === sz.bezug);
    return s && s !== b && b.m < 30 ? { x: s.x, y: s.y, vx: s.vx, vy: s.vy, m: s.m, k: s } : P.zentrum(B, b);
  }
  function karteBauen() {
    const b = nach(wahl);
    karte.hidden = !b; box.classList.toggle('pl-mit', !!b);
    if (!b) { wahl = null; return; }
    karte.innerHTML = `<header><i style="background:${farbeVon(b)}"></i><b></b><button type="button" data-a="zu" aria-label="Schließen">${icon('zu')}</button></header>
      <dl><div><dt>Masse</dt><dd data-w="m"></dd></div><div><dt>Tempo</dt><dd data-w="v"></dd></div><div><dt data-w="an">Abstand</dt><dd data-w="r"></dd></div><div><dt>Umlaufzeit</dt><dd data-w="T"></dd></div></dl>
      <canvas aria-label="Tempo im Zeitverlauf"></canvas>
      <div class="pl-massen" role="group" aria-label="Masse ändern">${MASSEN.map(([, n, m], i) => `<button type="button" data-km="${i}" aria-pressed="${Math.abs(b.m / m - 1) < 0.01}">${n}</button>`).join('')}</div>
      <div class="pl-knoepfe"><button type="button" data-a="folge" aria-pressed="${folge === b.id}">Folgen</button><button type="button" data-a="drehe" aria-pressed="${drehe?.[1] === b.id}">Mitdrehen</button><button type="button" data-a="kreis">Kreisbahn</button><button type="button" data-a="weg">Löschen</button></div>`;
    $('header b', karte).textContent = b.name;
    verlauf = verlauf.filter((q) => q[2] === b.id);
    karteWerte();
  }
  function karteWerte() {
    const b = nach(wahl); if (!b || karte.hidden) return;
    const z = bezug(b), el = z && P.bahn(b, z);
    const set = (w, x) => { const e = $(`[data-w="${w}"]`, karte); if (e.textContent !== x) e.textContent = x; };
    set('m', masse(b.m));
    const mitte = P.schwerpunkt(B);
    set('v', `${zahl((el ? el.v : Math.hypot(b.vx - mitte.vx, b.vy - mitte.vy)) * P.KMS)} km/s`);
    const chef = !el && B.every((o) => o === b || o.m < b.m / 3);
    set('an', el ? `Abstand ${z.k ? `zu ${z.k.name}` : 'zur Mitte'}` : 'Abstand');
    set('r', el ? strecke(el.r) : chef ? 'in der Mitte' : 'wechselt');
    set('T', el ? dauer(el.T) : 'keine feste');
    $('[data-a="drehe"]', karte).disabled = !z?.k;
    $('[data-a="kreis"]', karte).disabled = !z;
    const cvs = $('canvas', karte); cvs.hidden = verlauf.every((q) => q[1] * P.KMS < 0.1);
    const w = cvs.clientWidth, h = cvs.clientHeight; if (!w) return;
    if (cvs.width !== Math.round(w * D)) { cvs.width = Math.round(w * D); cvs.height = Math.round(h * D); }
    const g = cvs.getContext('2d'); g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, w, h);
    if (verlauf.length < 2) return;
    const vs = verlauf.map((q) => q[1]), lo = Math.min(...vs), hi = Math.max(...vs), sp = Math.max(hi - lo, hi * 0.04), mi = (hi + lo) / 2;
    const t0 = verlauf[0][0], tl = Math.max(t - t0, 1e-9);
    g.strokeStyle = FARBE.tempo; g.lineWidth = 1.8; g.beginPath();
    verlauf.forEach(([tt, v], i) => { const x = ((tt - t0) / tl) * (w - 2) + 1, y = h / 2 - ((v - mi) / sp) * (h - 26) + 3; if (i) g.lineTo(x, y); else g.moveTo(x, y); });
    g.stroke();
    g.fillStyle = '#8d9ab3'; g.font = '550 11px Inter, sans-serif'; g.textBaseline = 'top'; g.textAlign = 'left'; g.fillText('Tempo im Verlauf', 0, 0);
    g.textAlign = 'right'; g.fillText(hi - lo < hi * 0.005 ? 'bleibt gleich' : `${zahl(lo * P.KMS)} bis ${zahl(hi * P.KMS)} km/s`, w, 0);
  }
  function verlaufMerken() {
    const b = nach(wahl); if (!b) return;
    const z = bezug(b); const v = Math.hypot(b.vx - (z?.vx || 0), b.vy - (z?.vy || 0));
    if (verlauf.length && (verlauf[0][2] !== b.id || t < verlauf[verlauf.length - 1][0])) verlauf = [];
    verlauf.push([t, v, b.id]); if (verlauf.length > 900) verlauf.shift();
  }

  /* ---------- Anzeige neben der Fläche ---------- */
  function anzeige() {
    const z = $('.pl-zeit b', wurzel);
    z.textContent = sz.id === 'innen' ? new Date(Date.now() + t * 864e5).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }) : t < 700 ? `Tag ${de(Math.floor(t))}` : `${de(t / 365.25, 1)} Jahre`;
    const zeilen = [];
    if (drehe) zeilen.push('Ansicht dreht mit'); else if (folge && nach(folge)) zeilen.push(`Kamera folgt ${nach(folge).name}`);
    if (gebremst) zeilen.push('so schnell geht es nicht, Zeit gebremst');
    if (!laeuft) zeilen.push('angehalten');
    if (fl && fl.fertig.length) zeilen.push(`jeder Fächer: ${dauer(fl.dt)}, ${fl.fertig.slice(-3).map((s) => zahl(s.A)).join(' | ')} AE²`);
    $('.pl-zeit span', wurzel).textContent = zeilen.join(' · ');
    const e = P.energie(B), max = Math.max(e.kin, Math.abs(e.lage), Math.abs(waerme), 1e-30);
    const reihe = (n, w, f) => { const a = Math.min(50, (Math.abs(w) / max) * 50); return `<span>${n}</span><i><em style="${w < 0 ? `right:50%` : 'left:50%'};width:${a}%;background:var(${f})"></em></i><b>${wiss(w * P.JOULE)} J</b>`; };
    $('.pl-balken', wurzel).innerHTML = reihe('Bewegung', e.kin, '--z-blau') + reihe('Lage', e.lage, '--z-violett') + (waerme ? reihe('Wärme', waerme, '--z-orange') : '') + reihe('Summe', e.summe + waerme, '--text');
    const ab = E0 ? Math.abs((e.summe + waerme - E0) / E0) * 100 : 0;
    $('.pl-drift', wurzel).textContent = `Die Summe bleibt erhalten. Abweichung durch das Rechnen: ${ab < 0.0001 ? 'unter 0,0001' : zahl(ab, 2)} %.`;
  }

  /* ---------- Aufträge ---------- */
  function pruefe() {
    if (geloest.has(sz.id)) return;
    let ok = false;
    const n = (name) => B.find((b) => b.name === name), eigene = B.filter((b) => b.eigen);
    if (sz.id === 'innen') {
      const e = n('Erde'), m = n('Mars');
      if (e && m && folge === e.id) {
        const w = Math.atan2(m.y - e.y, m.x - e.x);
        if (merk.w !== undefined) { const d = Math.atan2(Math.sin(w - merk.w), Math.cos(w - merk.w)); merk.rueck = d < 0 ? (merk.rueck || 0) - d : 0; if (merk.rueck > 0.04) ok = true; }
        merk.w = w;
      } else merk.w = undefined;
    } else if (sz.id === 'erdmond') {
      const e = n('Erde');
      ok = !!e && eigene.some((b) => { if (b.m > 0.1) return false; const z = P.zentrum(B, b); if (z?.k !== e) return false; const el = P.bahn(b, z); return el.gebunden && el.e < 0.1 && t - b.seit > el.T * 0.8; });
    } else if (sz.id === 'jupiter') ok = !!merk.stoss;
    else if (sz.id === 'komet') { const b = n('Komet'), s = n('Sonne'); ok = !!(merk.stups && b && s && !P.bahn(b, s).gebunden); }
    else if (sz.id === 'swingby') {
      const j = n('Jupiter'), s = n('Sonne');
      if (j && s) for (const b of eigene) {
        if (Math.hypot(b.x - j.x, b.y - j.y) < 0.6) b.beiJupiter = true;
        if (b.startGebunden && b.beiJupiter && Math.hypot(b.x - j.x, b.y - j.y) > 1 && !P.bahn(b, s).gebunden) ok = true;
      }
    } else if (sz.id === 'doppel') ok = eigene.some((b) => { if (b.m > 30) return false; const z = P.zentrum(B, b); if (!z?.paar) return false; const el = P.bahn(b, z); return el.gebunden && el.nah > 1.8 && t - b.seit > el.T; });
    else if (sz.id === 'acht') { const s = P.schwerpunkt(B); ok = eingriff && (B.length < 3 || B.some((b) => b.name.startsWith('Stern ') && !b.eigen && Math.hypot(b.x - s.x, b.y - s.y) > 3.5)); }
    else if (sz.id === 'trojaner') {
      const j = n('Jupiter'), s = n('Sonne');
      if (j && s) for (const b of eigene) {
        if (b.m > 2) continue;
        let w = Math.atan2(b.y - s.y, b.x - s.x) - Math.atan2(j.y - s.y, j.x - s.x); w = Math.abs(Math.atan2(Math.sin(w), Math.cos(w))) * 180 / Math.PI;
        const r = Math.hypot(b.x - s.x, b.y - s.y);
        if (w > 30 && w < 110 && Math.abs(r - 5.2) < 0.4) { b.troja ??= t; if (t - b.troja > 4333) ok = true; } else b.troja = undefined;
      }
    }
    if (ok) { geloest.add(sz.id); $('.pl-fertig', wurzel).hidden = false; flash('Geschafft'); }
  }
  // was weit davongeflogen ist, verschwindet
  function aufraeumen() {
    const s = P.schwerpunkt(B);
    const fort = B.filter((b) => b.id !== wahl && b.id !== folge && !drehe?.includes(b.id) && Math.hypot(b.x - s.x, b.y - s.y) > sz.rahmen * 60);
    if (fort.length) ohneSprung(() => { B = B.filter((b) => !fort.includes(b)); });
  }

  /* ---------- Bedienung ---------- */
  const tempoZeigen = () => {
    regler.value = Math.round((Math.log(tempo / sz.tempo) / Math.log(40)) * 100);
    $('.pl-tempo b', wurzel).textContent = tempo < 1 ? `${zahl(tempo * 24, 2)} Stunden je s` : tempo < 500 ? `${zahl(tempo, 2)} Tage je s` : `${zahl(tempo / 365.25, 2)} Jahre je s`;
  };
  const knopfLauf = () => { $('[data-a="lauf"]', wurzel).innerHTML = laeuft ? `${icon('pause')}<span>Pause</span>` : `${icon('play')}<span>Start</span>`; neuZeichnen = true; };
  const lauf = () => { laeuft = !laeuft; rest = 0; knopfLauf(); anzeige(); };
  const zoome = (f, sx = W / 2, sy = mitteY()) => {
    const neu = Math.max(k0 / 60, Math.min(k0 * 80, k * f)), [x, y] = vonPx(sx, sy);
    k = neu; cam.x = x - (sx - W / 2) / k; cam.y = y - (mitteY() - sy) / k; neuZeichnen = true;
  };
  const schiebe = (dx, dy) => { cam.x -= dx / k; cam.y += dy / k; neuZeichnen = true; };
  function waehle(id) {
    wahl = id; verlauf = []; karteBauen(); neuZeichnen = true;
    const b = nach(id); if (!b) return;
    // am Handy nicht hinter der Karte verschwinden
    if (W <= 640) { const [, y] = ort(system(), b); if (y > H - karte.offsetHeight - 40) schiebe(0, (H - karte.offsetHeight) / 2 - y); }
  }
  function kameraAuf(id) { folge = id; drehe = null; cam = { x: 0, y: 0 }; if (id && W <= 640 && wahl) cam.y = -(H * 0.2) / k; fl = null; spurenWeg(); spurDauer(); vorlauf(); }
  function menueZu() { menue.hidden = true; $('[data-a="menue"]', wurzel).setAttribute('aria-expanded', false); }
  function voll(an) {
    box.classList.toggle('pl-voll', an); document.documentElement.classList.toggle('sim-offen', an);
    const x = $('[data-a="gross"]', wurzel); x.innerHTML = icon(an ? 'zu' : 'gross'); x.title = an ? 'Vollbild beenden' : 'Vollbild'; x.setAttribute('aria-label', x.title);
    mass(); if (!an) box.scrollIntoView({ block: 'nearest' });
  }
  function aktion(a) {
    const b = nach(wahl);
    if (a === 'lauf') lauf();
    else if (a === 'neu') { lade(sz.id); }
    else if (a === 'gross') voll(!box.classList.contains('pl-voll'));
    else if (a === 'menue') { menue.hidden = !menue.hidden; $('[data-a="menue"]', wurzel).setAttribute('aria-expanded', !menue.hidden); }
    else if (a === 'mitte') { allesZeigen(); }
    else if (a === 'naeher') zoome(1.4); else if (a === 'weiter') zoome(1 / 1.4);
    else if (a === 'hand') { hand = !hand; $('[data-a="hand"]', wurzel).setAttribute('aria-pressed', hand); cv.style.cursor = hand ? 'grab' : 'crosshair'; flash(hand ? 'Ziehen schiebt jetzt die Ansicht' : 'Ziehen startet wieder neue Körper'); }
    else if (a === 'zu') { waehle(null); cv.focus({ preventScroll: true }); }
    else if (!b) return;
    else if (a === 'folge') { kameraAuf(folge === b.id ? null : b.id); karteBauen(); }
    else if (a === 'drehe') {
      const z = P.zentrum(B, b);
      if (drehe?.[1] === b.id) drehe = null; else if (z?.k) { drehe = [z.k.id, b.id]; folge = null; }
      cam = { x: 0, y: 0 }; if (W <= 640) cam.y = -(H * 0.2) / k; fl = null; spurenWeg(); spurDauer(); vorlauf(); karteBauen();
    } else if (a === 'kreis') {
      const z = bezug(b); if (!z) return;
      const el = P.bahn(b, z), v = P.kreisTempo(z.m + b.m, el.r);
      eingriff = true; merk.stups = true;
      ohneSprung(() => { b.vx = z.vx - ((b.y - z.y) / el.r) * v * el.dreh; b.vy = z.vy + ((b.x - z.x) / el.r) * v * el.dreh; });
      b.spur = []; verlauf = []; fl = null; spurDauer();
    } else if (a === 'weg') {
      eingriff = true;
      if (folge === b.id) kameraAuf(null);
      if (drehe?.includes(b.id)) { drehe = null; spurenWeg(); }
      ohneSprung(() => B.splice(B.indexOf(b), 1)); fl = null; waehle(null); spurDauer(); cv.focus({ preventScroll: true });
    }
    neuZeichnen = true;
  }
  wurzel.addEventListener('click', (e) => {
    const x = e.target.closest('button'); if (!x) return;
    if (x.dataset.b) { lade(x.dataset.b); x.scrollIntoView({ block: 'nearest', inline: 'nearest' }); if (!ruhig && !laeuft) lauf(); return; }
    if (x.dataset.m) { waehleMasse(+x.dataset.m); return; }
    if (x.dataset.km) { const b = nach(wahl); if (b) { eingriff = true; const [s, , m] = MASSEN[x.dataset.km]; ohneSprung(() => { b.m = m; if (b.eigen) b.stil = s; else if (m > 4000 && b.stil !== 'rot' && b.stil !== 'blau') b.stil = 'sonne'; else if (m <= 4000 && ['sonne', 'rot', 'blau'].includes(b.stil)) b.stil = s; b.rs = stossRadius(b); }); fl = null; spurDauer(); karteBauen(); } return; }
    if (x.dataset.a) aktion(x.dataset.a);
  });
  function waehleMasse(i) { neuM = i; for (const x of $$('[data-m]', wurzel)) x.setAttribute('aria-checked', +x.dataset.m === i); }
  wurzel.addEventListener('change', (e) => { const o = e.target.dataset.o; if (!o) return; opt[o] = e.target.checked; if (o === 'spuren') spurenWeg(); if (o === 'flaechen') { fl = null; flaechenPflegen(); } neuZeichnen = true; });
  regler.addEventListener('input', () => { tempo = sz.tempo * 40 ** (regler.value / 100); tempoZeigen(); });

  /* Finger und Maus auf dem Himmel */
  const finger = new Map(); let geste = null, leer = false;
  const stelle = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function treffer(x, y) {
    const S = system(); let best = null, d = Infinity;
    for (const b of B) { const [u, v] = ort(S, b), q = Math.hypot(u - x, v - y) - radiusBild(b) * 0.5; if (q < d) { d = q; best = b; } }
    return d < 18 ? best : null;
  }
  cv.addEventListener('pointerdown', (e) => {
    const [x, y] = stelle(e);
    cv.setPointerCapture(e.pointerId); finger.set(e.pointerId, [x, y]); menueZu();
    cv.focus({ preventScroll: true });
    if (finger.size === 2) { ziel = null; geste = { art: 'zwei' }; neuZeichnen = true; return; }
    if (finger.size > 2) return;
    if (ziel?.taste) ziel = null;
    const g = wahl && griffPunkt(system()), b = treffer(x, y);
    if (g && Math.hypot(x - g.q[0], y - g.q[1]) < 24) geste = { art: 'griff', g };
    else if (e.button > 0 || hand || leer) geste = { art: 'schieben', von: [x, y], b };
    else geste = { art: b ? 'koerper' : 'leer', von: [x, y], b };
  });
  cv.addEventListener('pointermove', (e) => {
    if (!finger.has(e.pointerId)) return;
    const [x, y] = stelle(e), alt = finger.get(e.pointerId);
    if (geste?.art === 'zwei' && finger.size >= 2) {
      const [a0, b0] = [...finger.values()].slice(0, 2);
      finger.set(e.pointerId, [x, y]);
      const [a1, b1] = [...finger.values()].slice(0, 2);
      const m0 = [(a0[0] + b0[0]) / 2, (a0[1] + b0[1]) / 2], m1 = [(a1[0] + b1[0]) / 2, (a1[1] + b1[1]) / 2];
      schiebe(m1[0] - m0[0], m1[1] - m0[1]);
      zoome(Math.hypot(a1[0] - b1[0], a1[1] - b1[1]) / (Math.hypot(a0[0] - b0[0], a0[1] - b0[1]) || 1), ...m1);
      return;
    }
    finger.set(e.pointerId, [x, y]);
    if (!geste) return;
    const weit = geste.von && Math.hypot(x - geste.von[0], y - geste.von[1]) > 9;
    if (geste.art === 'leer' && weit) { zielStart(...geste.von); geste.art = 'zielen'; }
    if (geste.art === 'koerper' && weit) { geste.art = 'schieben'; }
    if (geste.art === 'griff') {
      if (!ziel) { const { b, z, p, jePx } = geste.g; ziel = { griff: b.id, neu: { ...b }, z, p, finger: [x, y], jePx }; }
      zielZu(x, y);
    } else if (geste.art === 'zielen' && ziel) zielZu(x, y);
    else if (geste.art === 'schieben') { schiebe(x - alt[0], y - alt[1]); geste.bewegt = true; }
  });
  const los = (e) => {
    if (!finger.delete(e.pointerId)) return;
    if (geste?.art === 'zwei') { if (!finger.size) geste = null; return; }
    const g = geste; geste = null; if (!g) return;
    const ab = e.type === 'pointercancel';
    if (ziel && (g.art === 'zielen' || g.art === 'griff')) {
      // zurück zum Startpunkt gezogen heißt: doch nicht
      if (!ab && (ziel.griff || Math.hypot(ziel.finger[0] - ziel.p[0], ziel.finger[1] - ziel.p[1]) > 10)) abschuss(); else ziel = null;
    } else if (!ab && (g.art === 'koerper' || (g.art === 'schieben' && !g.bewegt && g.b))) waehle(g.b.id);
    else if (!ab && g.art === 'leer') { if (wahl) waehle(null); else $('.pl-hinweis', wurzel).classList.remove('weg'); }
    neuZeichnen = true;
  };
  cv.addEventListener('pointerup', los); cv.addEventListener('pointercancel', los);
  cv.addEventListener('contextmenu', (e) => e.preventDefault());
  cv.addEventListener('wheel', (e) => { e.preventDefault(); zoome(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)), ...stelle(e)); }, { passive: false });

  /* Tastatur */
  function taste(e) {
    if (e.key === 'Escape') {
      const offen = ziel ? () => { ziel = null; geste = null; } : !menue.hidden ? menueZu : wahl && wurzel.contains(document.activeElement) ? () => waehle(null) : box.classList.contains('pl-voll') ? () => voll(false) : wahl ? () => waehle(null) : null;
      if (offen) { e.preventDefault(); e.stopImmediatePropagation(); offen(); neuZeichnen = true; }
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey || !$('#suche')?.hidden) return;
    const ziel_ = e.target;
    if (ziel_ !== document.body && !wurzel.contains(ziel_)) return;
    if (ziel_.matches?.('input[type=range]') && e.key.startsWith('Arrow')) return;
    if (ziel_.matches?.('button, input[type=checkbox]') && (e.key === ' ' || e.key === 'Enter')) return;
    const pf = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    const key = e.key.toLowerCase();
    if (ziel?.taste) {
      const weit = e.shiftKey ? 3 : 12;
      if (pf) {
        if (ziel.taste === 'ort') { const x = ziel.p[0] + pf[0] * weit, y = ziel.p[1] + pf[1] * weit; zielStart(x, y); ziel.taste = 'ort'; zielZu(x, y); }
        else zielZu(ziel.finger[0] + pf[0] * weit, ziel.finger[1] + pf[1] * weit);
      } else if (e.key === 'Enter') {
        if (ziel.taste === 'ort') {
          ziel.taste = 'tempo';
          const kr = kreisZiele(); if (kr.length) zielZu(...kr[0].p); else zielZu(ziel.p[0], ziel.p[1] + 80);
        } else abschuss();
      } else return;
    } else if (key === ' ') lauf();
    else if (pf) schiebe(-pf[0] * 50, -pf[1] * 50);
    else if (key === '+' || key === '=') zoome(1.3);
    else if (key === '-') zoome(1 / 1.3);
    else if (key === '0') allesZeigen();
    else if (/^[1-4]$/.test(key)) waehleMasse(key - 1);
    else if (key === 'a') { const x = Math.round(W * 0.72), y = Math.round(mitteY()); cv.focus({ preventScroll: true }); waehle(null); zielStart(x, y); ziel.taste = 'ort'; zielZu(x, y); }
    else if (key === 'b') { const l = [...B].sort((p, q) => p.id - q.id); waehle(l[(l.findIndex((b) => b.id === wahl) + (e.shiftKey ? l.length - 1 : 1)) % l.length]?.id); }
    else if (key === 'v' && wahl) aktion('folge');
    else if ((e.key === 'Delete' || e.key === 'Backspace') && wahl) aktion('weg');
    else if (key === 'r') aktion('neu');
    else return;
    e.preventDefault(); e.stopPropagation(); neuZeichnen = true;
  }
  addEventListener('keydown', taste, true);

  /* ---------- Größe, Takt ---------- */
  function mass() {
    const istVoll = box.classList.contains('pl-voll');
    if (!istVoll) {
      // Die Fläche füllt den ersten Bildschirm, die Leiste darunter bleibt sichtbar
      const oben = buehne.getBoundingClientRect().top + scrollY, leiste = $('.pl-leiste', wurzel).offsetHeight;
      buehne.style.height = `${Math.round(Math.max(320, Math.min(720, innerHeight - oben - leiste - 10)))}px`;
    } else buehne.style.height = '';
    const b = buehne.clientWidth, h = buehne.clientHeight; if (!b || !h) return;
    const d = Math.min(2, devicePixelRatio || 1);
    if (b === W && h === H && d === D) return;
    const alt = W ? rahmen() : 0;
    W = b; H = h; D = d; cv.width = Math.round(b * d); cv.height = Math.round(h * d); sterne = himmel(b, h, d);
    if (alt) { const f = rahmen() / alt; k *= f; k0 *= f; }
    neuZeichnen = true;
  }
  let uhr = 0, vorher = performance.now(), langsam = 0;
  function takt(jetzt) {
    if (ende) return;
    uhr = requestAnimationFrame(takt);
    const sek = Math.max(0, Math.min(0.05, (jetzt - vorher) / 1000)); vorher = jetzt;
    if (!sichtbar || document.hidden) return;
    const rennt = laeuft && !ziel && geste?.art !== 'griff';
    if (rennt) { rechne(sek); verlaufMerken(); if (ziel) ziel.vor = null; }
    if (jetzt - langsam > 180) {
      langsam = jetzt;
      if (rennt) { spurDauer(); flaechenPflegen(); pruefe(); aufraeumen(); }
      karteWerte(); anzeige();
    }
    if (rennt || neuZeichnen || blitze.length) zeichne();
  }

  const ro = new ResizeObserver(() => mass()); ro.observe(wurzel);
  const io = new IntersectionObserver((l) => { sichtbar = l.at(-1).isIntersecting; neuZeichnen = true; }); io.observe(buehne);
  const groesse = () => mass(), dunkel = () => { neuZeichnen = true; };
  addEventListener('resize', groesse); document.addEventListener('gs-darstellung', dunkel);

  waehleMasse(1); knopfLauf();
  // erst die Größe, dann das Beispiel (der Zoom hängt an der Fläche)
  sz = P.BEISPIELE[0]; mass(); lade('innen'); anzeige();
  uhr = requestAnimationFrame(takt);
  setTimeout(() => $('.pl-hinweis', wurzel)?.classList.add('weg'), 9000);
  document.fonts?.ready.then(() => { neuZeichnen = true; });

  return () => {
    ende = true; cancelAnimationFrame(uhr); ro.disconnect(); io.disconnect();
    removeEventListener('keydown', taste, true); removeEventListener('resize', groesse); document.removeEventListener('gs-darstellung', dunkel);
    document.documentElement.classList.remove('sim-offen'); stil.remove(); wurzel.remove();
  };
};
