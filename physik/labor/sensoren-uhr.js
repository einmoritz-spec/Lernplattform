// Stoppuhr mit Runden und Auslösung durch Klatschen; damit die Schallgeschwindigkeit messen
import { icon, $, $$, de, lies, leinwand, linie, schrift, teilung, seg, setzeSeg, knopf, chips, setzeChip, setze, zahlfeld, aufgaben } from './sensoren-ui.js';
import { audio, mikrofon, bloecke, MIKRO_FEHLER } from './sensoren-geraet.js';
import { ausloeser, uhrzeit, schallEcho, schallZwei, schallTheorie } from './sensoren-mathe.js';

const BEISPIELE = {
  hand: { name: 'Stoppen von Hand', art: 'hand', text: 'Start, Runde, Stopp. Beim Messen von Hand bist du auf etwa 0,2 s genau.' },
  klatsch: { name: 'Mit Klatschen stoppen', art: 'klang', weg: 'echo', s: 17, sperre: 0.3, text: 'Ein Klatschen startet, das nächste stoppt. Die Sperrzeit verhindert, dass der Nachhall sofort stoppt.' },
  halle: { name: 'Echo in der Turnhalle', art: 'klang', weg: 'echo', s: 17, sperre: 0.05, text: 'Klatsch 17 m vor einer glatten Wand. Der Schall läuft hin und zurück, also 34 m.' },
  hof: { name: 'Echo auf dem Hof', art: 'klang', weg: 'echo', s: 50, sperre: 0.15, text: '50 m vor einer Hauswand: Das Echo kommt nach knapp 0,3 s und ist deutlich zu hören.' },
  zwei: { name: 'Zwei Geräte', art: 'klang', weg: 'zwei', s: 5, sperre: 0.3, text: 'Die genaueste Methode: Die Reaktionszeit spielt keine Rolle.' },
};
const C_BSP = 343; // m/s bei 20 °C
const N = 2000; // Punkte je Sekunde im Bild nach dem Knall

export default function (el, ctx) {
  const F = ctx.F;
  const S = { bsp: 'hand', art: 'hand', weg: 'echo', laeuft: false, t0: 0, stand: 0, runden: [], mic: null, schwelle: 0.3, sperre: 0.3, s: 17, dtB: NaN, dtA: NaN, temp: 20, blind: false, demo: false };
  el.innerHTML = `
  <div class="sn-haupt">
    <div class="sn-kopf"><span class="sn-quelle"></span><span class="sn-platz"></span>${knopf('mikro', '', 'haupt')}${ctx.vollKnopf()}</div>
    <p class="sn-meldung" role="status" hidden></p>
    <div class="sn-mitte">${seg('art', { hand: 'Von Hand', klang: 'Mit Klatschen' }, 'hand')}</div>
    <div class="sn-uhr" role="timer" aria-live="off">0:00,00</div>
    <div class="sn-klang" hidden>
      <canvas class="sn-hoer" role="img" aria-label="Lautstärke jetzt und die Schwelle. Ziehe, um die Schwelle zu verstellen."></canvas>
      <div class="sn-regler-zeile">
        <label><span>Schwelle <b data-o="schwelle"></b></span><input type="range" data-r="schwelle" min="0.03" max="0.95" step="0.01" value="0.3"></label>
        <label><span>Sperrzeit <b data-o="sperre"></b></span><input type="range" data-r="sperre" min="0.03" max="1" step="0.01" value="0.3"></label>
      </div>
      <canvas class="sn-knall" role="img" aria-label="Die erste Sekunde nach dem Start. Tippe auf das Echo, um seine Zeit zu messen."></canvas>
    </div>
    <div class="sn-tasten-gross">
      <button type="button" class="sn-rund leise" data-a="runde"></button>
      <button type="button" class="sn-rund haupt" data-a="los"></button>
      <button type="button" class="sn-rund leise" data-a="knall">${icon('<path d="M7 12 4 8M10 9 9 3M14 9l2-5M17 12l4-3"/><path d="M8 21c-2-2-3-5-2-8l4 2 1-4c2 0 3 1 3 3l3 1c1 3-1 6-3 7z"/>')}<span>Klatschen</span></button>
    </div>
    <label class="sn-schalter sn-blind"><input type="checkbox" data-h="blind"><span>Blind stoppen: Zeit nach 3 s verdecken</span></label>
    <ol class="sn-runden"></ol>
  </div>
  ${chips(BEISPIELE, 'hand')}
  <p class="sn-erkl"></p>
  <div class="sn-zwei">
    <div class="sn-karte sn-schall">
      <h3>Schallgeschwindigkeit</h3>
      ${seg('weg', { echo: 'Echo', zwei: 'Zwei Geräte' }, 'echo')}
      <p class="sn-klein" data-o="anleitung"></p>
      <div class="sn-reihe">${zahlfeld('s', 'Abstand', '17', 'm')}<span data-o="fa">${zahlfeld('dtA', 'Zeit hier', '', 's')}</span><span data-o="fb">${zahlfeld('dtB', 'Zeit am anderen Gerät', '', 's')}</span>${zahlfeld('temp', 'Lufttemperatur', '20', '°C')}</div>
      <div class="sn-ergebnis" data-o="schall"></div>
    </div>
    <div class="sn-karte sn-aufgaben"></div>
  </div>
  <p class="sn-tasten">Leertaste Start und Stopp, Eingabe Runde, R zurück auf null, K Klatschen im Beispiel.</p>`;

  const uhrEl = $('.sn-uhr', el), meldung = $('.sn-meldung', el), cvH = $('.sn-hoer', el), maleH = leinwand(cvH), cvK = $('.sn-knall', el), maleK = leinwand(cvK);
  const o = Object.fromEntries($$('[data-o]', el).map((x) => [x.dataset.o, x]));
  const loesen = aufgaben($('.sn-aufgaben', el), [
    { id: 'blind', text: 'Stoppe blind bei 10,00 s, höchstens 0,20 s daneben. Die Anzeige verschwindet nach 3 s.', nach: 'Ein gutes Zeitgefühl.' },
    { id: 'klatsch', text: 'Miss zwischen zweimal Klatschen mit dem Mikrofon eine Zeit.', nach: 'Ohne Reaktionszeit, auf Tausendstel genau.' },
    { id: 'echo', text: 'Miss am Echo eine Schallgeschwindigkeit zwischen 330 und 355 m/s (im Beispiel oder draußen).', nach: 'Trocken, 20 °C: rund 343 m/s.' },
  ]);
  const det = ausloeser(48000);
  let weg = false, fragt = false, verlauf = [], knall = null, marke = null, ring = [], pegelJetzt = 0, sichtbarBlind = true;
  const sag = (t) => { meldung.textContent = t || ''; meldung.hidden = !t; };
  const uhrJetzt = (zeitstempel) => (zeitstempel ?? performance.now()) / 1000;
  // Mit Mikrofon zählt die Audio-Uhr, sonst die Uhr des Browsers
  const jetzt = () => (S.mic && S.art === 'klang' ? S.mic.a.currentTime : uhrJetzt());
  const zeit = () => (S.laeuft ? jetzt() - S.t0 : S.stand);
  const sperreBis = { t: -1e9 };

  function los(t = jetzt()) {
    // Das mitlaufende Beispiel beim Öffnen: Start beginnt von vorn
    if (S.demo) { S.demo = false; S.laeuft = false; S.stand = 0; S.runden = []; liste(); }
    if (!S.laeuft) { if (!S.stand) S.blind3 = S.blind && S.art === 'hand'; S.t0 = t - S.stand; S.laeuft = true; }
    else { S.stand = t - S.t0; S.laeuft = false; if (S.blind3 && Math.abs(S.stand - 10) <= 0.2) loesen('blind'); S.blind3 = false; }
    knoepfe();
  }
  function runde(t = jetzt()) { if (!S.laeuft) return; const s = t - S.t0; if (S.demo) return; S.runden.push(s); liste(); }
  function nullen() { S.demo = false; S.laeuft = false; S.stand = 0; S.runden = []; knall = null; marke = null; det.set(S.schwelle, S.sperre); sperreBis.t = -1e9; liste(); knoepfe(); }
  function liste() {
    const d = S.runden.map((r, i) => r - (S.runden[i - 1] || 0)), min = Math.min(...d), max = Math.max(...d);
    setze($('.sn-runden', el), d.map((x, i) => `<li class="${d.length > 2 ? (x === min ? 'schnell' : x === max ? 'langsam' : '') : ''}"><span>Runde ${i + 1}</span><b>${uhrzeit(x)}</b><span>${uhrzeit(S.runden[i])}</span></li>`).reverse().join(''));
  }
  // Ein Knall: startet oder stoppt die Uhr. Danach ist für die Sperrzeit Ruhe
  function treffer(t, echt) {
    if (t - sperreBis.t < S.sperre) return;
    sperreBis.t = t;
    if (!S.laeuft) { S.stand = 0; S.runden = []; liste(); knall = { t0: t, werte: [], fertig: false, bsp: !echt }; marke = null; los(t); }
    else { los(t); S.gemessen = echt; uebernimm(S.stand); if (echt) loesen('klatsch'); }
  }
  function uebernimm(dt) { S.dtA = dt; const e = $('[data-zahl="dtA"]', el); e.value = de(dt, 3).replace('\u202f', ''); schall(); }
  function schall() {
    const c = S.weg === 'echo' ? schallEcho(S.s, S.dtA) : schallZwei(S.s, S.dtA, S.dtB), th = schallTheorie(S.temp);
    let h = `<p class="sn-klein">Erwartet bei ${de(S.temp, 1)} °C: ${de(th, 0)} m/s</p>`;
    if (S.weg === 'echo' && Number.isFinite(c) && (c < 200 || c > 500)) h = `<p class="sn-klein">Die Zeit von ${de(S.dtA, 3)} s passt nicht zu einem Echo über 2 · ${de(S.s, 2)} m. Erwartet wären etwa ${de((2 * S.s) / th, 3)} s.</p>`;
    else if (Number.isFinite(c) && c > 0) {
      const ab = ((c - th) / th) * 100;
      h = `<p class="sn-gross-wert">c = <b class="sn-blau">${de(c, 0)} m/s</b></p><p class="sn-klein">c = ${S.weg === 'echo' ? `2 · ${de(S.s, 2)} m / ${de(S.dtA, 3)} s` : `2 · ${de(S.s, 2)} m / |${de(S.dtA, 3)} s − ${de(S.dtB, 3)} s|`}. Erwartet ${de(th, 0)} m/s${Math.abs(ab) < 100 ? `, Abweichung ${de(Math.abs(ab), 1)} %` : ''}.</p>`;
      if (S.weg === 'echo' && c >= 330 && c <= 355 && S.gemessen) loesen('echo');
    }
    setze(o.schall, h);
  }
  function knoepfe() {
    const k = S.art === 'klang';
    $('.sn-klang', el).hidden = !k; $('[data-a="mikro"]', el).hidden = !k; $('[data-a="knall"]', el).hidden = !k || !!S.mic;
    setze($('.sn-quelle', el), S.demo ? '<i class="sn-punkt"></i>Beispiel: läuft mit' : !k ? '<i class="sn-punkt an"></i>Stoppuhr' : S.mic ? '<i class="sn-punkt an"></i>Mikrofon hört zu' : '<i class="sn-punkt"></i>Beispiel: Klatschen mit dem Knopf');
    setze($('[data-a="mikro"]', el), S.mic ? `${icon('zu')}<span>Mikrofon aus</span>` : `${icon('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>')}<span>Mikrofon</span>`);
    $('.sn-blind', el).hidden = k;
    setze($('[data-a="los"]', el), S.laeuft && !S.demo ? `${icon('pause')}<span>Stopp</span>` : `${icon('play')}<span>${S.stand && !S.demo ? 'Weiter' : 'Start'}</span>`);
    setze($('[data-a="runde"]', el), S.laeuft || !S.stand ? `${icon('flagge')}<span>Runde</span>` : `${icon('nochmal')}<span>Null</span>`);
    $('[data-a="runde"]', el).disabled = !S.laeuft && !S.stand;
    o.schwelle.textContent = de(S.schwelle, 2); o.sperre.textContent = `${de(S.sperre, 2)} s`;
    o.anleitung.textContent = S.weg === 'echo' ? 'Stell dich weit vor eine glatte Wand und klatsche einmal scharf. Unten siehst du den Knall und kurz danach das Echo: Tippe darauf.' : 'Zwei Geräte im Abstand, beide „Mit Klatschen“. Person am ersten Gerät klatscht (beide starten), dann Person am zweiten (beide stoppen). Trag beide Zeiten ein.';
    o.fb.hidden = S.weg !== 'zwei';
    $('.sn-erkl', el).textContent = BEISPIELE[S.bsp]?.text || '';
    setzeChip(el, S.bsp); setzeSeg(el, 'art', S.art); setzeSeg(el, 'weg', S.weg);
    schall();
  }
  function beispiel(k) {
    const b = BEISPIELE[k]; S.bsp = k; S.art = b.art; if (b.art === 'hand') { micZu(); } else { S.weg = b.weg; S.s = b.s; S.sperre = b.sperre; $('[data-r="sperre"]', el).value = b.sperre; const e = $('[data-zahl="s"]', el); e.value = de(b.s); }
    S.dtA = S.dtB = NaN; S.gemessen = false; for (const n of ['dtA', 'dtB']) $(`[data-zahl="${n}"]`, el).value = '';
    nullen();
    if (b.art === 'klang' && !S.mic && b.weg === 'echo' && k !== 'klatsch') vorfuehren();
  }
  // Beispiel: Knall und Echo berechnet
  function vorfuehren() {
    const dt = (2 * S.s) / C_BSP, werte = [];
    for (let i = 0; i < N; i++) { const t = i / N, puls = (ab, a) => (t >= ab ? a * Math.exp(-(t - ab) / 0.012) : 0); werte.push(Math.min(1, puls(0.002, 0.92) + puls(0.002 + dt, Math.max(0.16, 0.5 - S.s / 200)) + 0.012 + 0.01 * Math.abs(Math.sin(i * 12.9)))); }
    knall = { t0: 0, werte, fertig: true, bsp: true }; marke = null;
  }
  async function mikro() {
    if (S.mic) { micZu(); return knoepfe(); }
    if (fragt) return; fragt = true; sag('');
    const m = await mikrofon(); fragt = false;
    if (weg || document.hidden) { m.zu?.(); return; }
    if (m.fehler) { sag(MIKRO_FEHLER[m.fehler]); return; }
    nullen(); S.mic = m; ring = [];
    const d = ausloeser(m.sr, S.schwelle, S.sperre);
    await bloecke(m, (x, t0) => {
      if (S.mic !== m) return;
      d.set(S.schwelle, S.sperre);
      for (const t of d.block(x, t0)) treffer(t, true);
      // nur die Hüllkurve, nur kurz im Speicher zum Zeichnen
      const n = 24;
      for (let i = 0; i < x.length; i += n) { let h = 0; for (let j = i; j < Math.min(x.length, i + n); j++) h = Math.max(h, Math.abs(x[j])); const t = t0 + i / m.sr; ring.push([t, h]); if (knall && !knall.fertig && t >= knall.t0 - 0.004) { const k = Math.floor((t - knall.t0 + 0.002) * N); if (k >= 0 && k < N) knall.werte[k] = Math.max(knall.werte[k] || 0, h); else if (k >= N) knall.fertig = true; } pegelJetzt = Math.max(h, pegelJetzt * 0.97); }
      while (ring.length && ring[0][0] < t0 - 3) ring.shift();
    });
    knoepfe();
  }
  function micZu() { if (!S.mic) return; if (S.laeuft && S.art === 'klang') { S.stand = zeit(); S.laeuft = false; } S.mic.zu(); S.mic = null; pegelJetzt = 0; ring = []; }
  // Im Beispiel ohne Mikrofon
  function klatschen() { if (S.art !== 'klang' || S.mic) return; const t = uhrJetzt(); verlauf.push(t); if (!S.laeuft) { treffer(t, false); vorfuehren(); knoepfe(); } else treffer(t, false); }

  el.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const s = b.closest('[data-seg]');
    if (b.dataset.bsp) return beispiel(b.dataset.bsp);
    if (s) {
      if (s.dataset.seg === 'art') { S.art = b.dataset.k; if (S.art === 'hand') micZu(); S.bsp = S.art === 'hand' ? 'hand' : 'klatsch'; nullen(); }
      else { S.weg = b.dataset.k; S.bsp = ''; knoepfe(); }
      return;
    }
    const a = b.dataset.a;
    if (a === 'mikro') mikro();
    // Start und Stopp werden schon beim Drücken gezählt; hier nur für die Tastatur
    if (a === 'los' && e.detail === 0) los();
    if (a === 'runde' && e.detail === 0) rundeOderNull();
    if (a === 'knall') klatschen();
  });
  const rundeOderNull = (t) => (S.laeuft ? runde(t) : nullen());
  el.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('[data-a]'); if (!b || b.disabled || e.button) return;
    const t = S.mic && S.art === 'klang' ? S.mic.a.currentTime : uhrJetzt(e.timeStamp);
    if (b.dataset.a === 'los') los(t);
    if (b.dataset.a === 'runde') rundeOderNull(t);
  });
  el.addEventListener('input', (e) => {
    const r = e.target.dataset.r, z = e.target.dataset.zahl;
    if (r) { S[r] = +e.target.value; o.schwelle.textContent = de(S.schwelle, 2); o.sperre.textContent = `${de(S.sperre, 2)} s`; }
    if (z) { const v = lies(e.target.value); S[z] = Number.isFinite(v) ? v : z === 'temp' ? 20 : NaN; if (z !== 's' && z !== 'temp') S.gemessen = false; schall(); }
  });
  el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.dataset.zahl) e.target.blur(); });
  el.addEventListener('change', (e) => { if (e.target.dataset.h === 'blind') { S.blind = e.target.checked; if (S.demo || !S.laeuft) nullen(); } });
  let zieht = false;
  const schwelleVon = (e) => { const r = cvH.getBoundingClientRect(); S.schwelle = Math.round(Math.min(0.95, Math.max(0.03, 1 - (e.clientY - r.top) / r.height)) * 100) / 100; $('[data-r="schwelle"]', el).value = S.schwelle; o.schwelle.textContent = de(S.schwelle, 2); };
  cvH.addEventListener('pointerdown', (e) => { zieht = true; cvH.setPointerCapture(e.pointerId); schwelleVon(e); });
  cvH.addEventListener('pointermove', (e) => { if (zieht) schwelleVon(e); });
  for (const n of ['pointerup', 'pointercancel']) cvH.addEventListener(n, () => { zieht = false; });
  const echoBei = (e) => {
    if (!knall?.werte.length) return;
    const r = cvK.getBoundingClientRect(), t = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    // auf den Anfang des Ausschlags in der Nähe einrasten
    const i = Math.round(t * N), a = Math.max(24, i - 50), b = Math.min(N - 1, i + 50); let max = 0; for (let k = a; k <= b; k++) max = Math.max(max, knall.werte[k] || 0);
    let k = i; if (max > 0.08) for (k = a; k < b; k++) if ((knall.werte[k] || 0) >= max * 0.5) break;
    let erst = 0; while (erst < N - 1 && (knall.werte[erst] || 0) < 0.12) erst++;
    marke = k / N; S.weg = 'echo'; S.gemessen = true; uebernimm((k - erst) / N); knoepfe();
  };
  cvK.addEventListener('click', echoBei);

  function hoer(t) {
    const { x, b, h } = maleH(), Y = (v) => h - 4 - v * (h - 8);
    const n = Math.floor(b / 4);
    if (S.mic) { const jetztT = S.mic.a.currentTime, je = 3 / n; const max = new Float32Array(n); for (const [tt, v] of ring) { const i = n - 1 - Math.floor((jetztT - tt) / je); if (i >= 0 && i < n) max[i] = Math.max(max[i], v); } for (let i = 0; i < n; i++) linie(x, i * 4 + 2, h - 3, i * 4 + 2, Y(max[i]), max[i] >= S.schwelle ? F.orange : F.tuerkis, 2.5); }
    else for (let i = 0; i < n; i++) { const tt = t - ((n - 1 - i) * 3) / n; let v = 0.03 + 0.025 * Math.abs(Math.sin(Math.floor(tt * (n / 3)) * 7.7)); for (const k of verlauf) if (tt >= k && tt - k < 0.3) v = Math.max(v, 0.85 * Math.exp(-(tt - k) / 0.05)); linie(x, i * 4 + 2, h - 3, i * 4 + 2, Y(v), v >= S.schwelle ? F.orange : F.tuerkis, 2.5); }
    verlauf = verlauf.filter((k) => t - k < 4);
    linie(x, 0, Y(S.schwelle), b, Y(S.schwelle), F.orange, 1.5, [5, 5]);
    schrift(x, 'Schwelle, zum Ziehen', 8, Y(S.schwelle) + (S.schwelle > 0.8 ? 10 : -9), { farbe: F.orange, gr: 11, fett: true, aus: 'left', grund: F.karte });
  }
  function knallBild() {
    const { x, b, h } = maleK(), u = h - 18;
    for (let t = 0.2; t < 1; t += 0.2) { linie(x, t * b, 0, t * b, u, F.fein, 1); schrift(x, `${de(t, 1)} s`, t * b, h - 8, { farbe: F.grau, gr: 11 }); }
    linie(x, 0, u, b, u, F.linie, 1);
    if (!knall) { schrift(x, 'Hier erscheint die Sekunde nach dem Knall', b / 2, u / 2, { farbe: F.grau }); return; }
    x.strokeStyle = F.blau; x.lineWidth = 1; x.beginPath();
    const je = N / Math.max(1, Math.floor(b));
    for (let px = 0; px < b; px++) { let v = 0; for (let i = Math.floor(px * je); i < (px + 1) * je; i++) v = Math.max(v, knall.werte[i] || 0); v = Math.sqrt(v); x.moveTo(px + 0.5, u); x.lineTo(px + 0.5, u - v * (u - 18)); }
    x.stroke();
    schrift(x, knall.bsp ? 'Beispiel: Knall und Echo, berechnet' : marke === null ? 'Tippe auf das Echo' : 'Nach dem Knall', b - 8, 11, { farbe: F.grau, gr: 11, aus: 'right', grund: F.karte });
    if (marke !== null) { linie(x, marke * b, 0, marke * b, u, F.text, 1.5); schrift(x, `Δt = ${de(S.dtA, 3)} s`, Math.min(b - 46, Math.max(46, marke * b)), 30, { fett: true, farbe: F.text, grund: F.karte }); }
    else if (knall.bsp) schrift(x, 'Tippe auf den zweiten Ausschlag', b / 2, 30, { farbe: F.text, fett: true, grund: F.karte });
  }

  knoepfe(); liste();
  // fertiger Anfang: die Uhr läuft gleich
  if (!ctx.ruhig) { los(); S.demo = true; knoepfe(); }
  return {
    takt(t) {
      const z = zeit();
      const blind = S.laeuft && S.blind3 && z > 3;
      uhrEl.textContent = blind ? '?:??,??' : uhrzeit(z);
      uhrEl.classList.toggle('laeuft', S.laeuft);
      if (S.art === 'klang') { hoer(t); knallBild(); }
    },
    taste(e) {
      if (e.key === ' ') { if (!e.repeat) los(); return true; }
      if (e.key === 'Enter') { runde(); return true; }
      if (e.code === 'KeyR') { nullen(); return true; }
      if (e.code === 'KeyK' && S.art === 'klang') { if (!e.repeat) klatschen(); return true; }
      return false;
    },
    pause() { micZu(); knoepfe(); },
    weg() { weg = true; micZu(); },
  };
}
