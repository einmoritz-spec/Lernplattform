// Bewegung: Beschleunigung und Drehrate aufzeichnen, mit Marken auswerten, als CSV sichern, Pendel und freier Fall
import { icon, $, $$, de, lies, leinwand, linie, schrift, pfeil, teilung, seg, setzeSeg, knopf, chips, setzeChip, setze, zahlfeld, aufgaben } from './sensoren-ui.js';
import { bewegung, SENSOR_FEHLER } from './sensoren-geraet.js';
import { G, betrag, pendel, gAusPendel, laengeAusPendel, freierFall, kennzahlen, csv, beispielBewegung } from './sensoren-mathe.js';

const BEISPIELE = {
  pendel: { name: 'Fadenpendel', text: 'Das Handy hängt 60 cm unter dem Aufhängepunkt. Der Betrag wird zweimal je Schwingung groß, die Drehrate nur einmal.', marken: [0, 10] },
  fall: { name: 'Freier Fall', text: 'Das Handy fällt auf ein Kissen. Während des Falls zeigt der Sensor fast null: Er spürt die Erdanziehung nicht, weil er mitfällt.', marken: [1.2, 3] },
  aufzug: { name: 'Aufzug', text: 'Beim Anfahren nach oben zeigt der Sensor mehr als 9,81 m/s², beim Bremsen weniger. So fühlst du dich auch.', marken: [2.6, 4.4] },
  feder: { name: 'Federschwingung', text: 'Das Handy wippt an einem Gummiband. Die Periode bleibt gleich, auch wenn der Ausschlag kleiner wird.', marken: [0, 12] },
  gehen: { name: 'Schritte', text: 'Beim Gehen kannst du jeden Schritt zählen.', marken: [2, 7] },
};
const MAX = 60;

export default function (el, ctx) {
  const F = ctx.F;
  const S = { bsp: 'pendel', d: beispielBewegung('pendel'), a: 0, b: 10, sicht: 'a', quelle: 'auto', ziel: 'g', L: 1, sensor: null, nimmt: false, live: null, lauf: !ctx.ruhig, t: 0 };
  el.innerHTML = `
  <div class="sn-haupt">
    <div class="sn-kopf"><span class="sn-quelle"></span><span class="sn-platz"></span>${knopf('sensor', '', 'haupt')}${ctx.vollKnopf()}</div>
    <p class="sn-meldung" role="status" hidden></p>
    <canvas class="sn-bild" role="img" aria-label="Was das Handy im Beispiel macht"></canvas>
    <canvas class="sn-kurven" tabindex="0" role="application" aria-label="Messkurven. Ziehe die Marken A und B. Pfeiltasten verschieben B, mit Umschalttaste A."></canvas>
    <div class="sn-werte"></div>
    <div class="sn-aktion">${knopf('los', '', 'haupt sn-breit')}${knopf('alles', `${icon('<path d="M4 5v14M20 5v14M8 12h8M8 12l3-3M8 12l3 3M16 12l-3-3M16 12l-3 3"/>')}<span>Alles</span>`, 'leise', 'title="Marken auf die ganze Aufnahme"')}${knopf('csv', `${icon('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>')}<span>CSV</span>`)}${seg('sicht', { a: 'Beschleunigung', r: 'Drehrate' }, 'a')}</div>
  </div>
  ${chips(BEISPIELE, 'pendel')}
  <p class="sn-erkl"></p>
  <div class="sn-zwei">
    <div class="sn-karte">
      <h3>Pendelversuch</h3>
      <p class="sn-klein">Zwischen den Marken A und B wird die Periode bestimmt. Häng das Handy gut gesichert an zwei Fäden und lass es nur wenig schwingen.</p>
      <div class="sn-ergebnis" data-o="pendel"></div>
      <div class="sn-reihe">${seg('ziel', { g: 'g bestimmen', l: 'Länge bestimmen' }, 'g')}<span data-o="lfeld">${zahlfeld('L', 'Länge bis zur Mitte des Handys', '1,00', 'm')}</span></div>
      <details><summary>Welches Signal? ${icon('runter')}</summary>${seg('quelle', { auto: 'Automatisch', dreh: 'Drehrate', betrag: 'Betrag' }, 'auto')}<p class="sn-klein">Die Drehrate wechselt mit jeder halben Schwingung die Richtung und wiederholt sich nach genau einer Periode T. Der Betrag der Beschleunigung ist in der Mitte groß, egal in welche Richtung das Pendel schwingt. Er wiederholt sich schon nach T/2.</p></details>
    </div>
    <div class="sn-karte sn-aufgaben"></div>
  </div>
  <p class="sn-tasten">Leertaste Aufnahme oder Abspielen, ← → Marke B, mit Umschalttaste Marke A.</p>`;

  const cv = $('.sn-kurven', el), male = leinwand(cv), cvB = $('.sn-bild', el), maleB = leinwand(cvB), meldung = $('.sn-meldung', el);
  const o = Object.fromEntries($$('[data-o]', el).map((x) => [x.dataset.o, x]));
  const loesen = aufgaben($('.sn-aufgaben', el), [
    { id: 'fall', text: 'Miss im Beispiel „Freier Fall“ mit den Marken, wie lange das Handy fällt.', nach: 'Etwa 0,45 s. Mit h = g·t²/2 ist das rund 1 m Höhe.' },
    { id: 'fuenf', text: 'Fadenpendel: Setze die Marken so, dass genau 5 Schwingungen dazwischen liegen.', nach: 'Viele Perioden auf einmal messen macht den Fehler kleiner.' },
    { id: 'g', text: 'Bestimme aus dem Beispielpendel die Fallbeschleunigung. Trag dafür seine Länge ein.', nach: 'g = 4π²·L/T². Die Korrektur für die Auslenkung ist schon eingerechnet.' },
    { id: 'ruhig', text: 'Mit Sensor: Leg das Handy 3 s ganz ruhig hin.', nach: 'Auch in Ruhe zeigt der Sensor etwa 9,81 m/s²: die Kraft, mit der der Tisch dagegenhält.' },
  ]);
  let weg = false, fragt = false, dreh = null, ab = 0, erg = null, fall = null, neu = true, ruhigSeit = null, zug = null;
  const sag = (t) => { meldung.textContent = t || ''; meldung.hidden = !t; };
  const ende = () => S.d.t.at(-1) || 0;
  const leer = () => ({ t: [], ax: [], ay: [], az: [], rx: [], ry: [], rz: [] });

  function werteAus() {
    const d = S.d, a = betrag(d);
    const von = Math.min(S.a, S.b), bis = Math.max(S.a, S.b);
    const teil = leer(); for (let i = 0; i < d.t.length; i++) if (d.t[i] >= von && d.t[i] <= bis) for (const k in teil) teil[k].push(d[k][i]);
    if (!teil.rx.some(Number.isFinite)) teil.rx = teil.ry = teil.rz = [];
    erg = pendel(teil, S.bsp && S.bsp !== 'pendel' ? 'betrag' : S.quelle); fall = freierFall(teil.t, betrag(teil));
    const k = S.live ? null : kennzahlen(d.t, a, von, bis);
    setze($('.sn-werte', el), S.live ? `<span>Betrag jetzt<b class="sn-gruen">${a.length ? de(a.at(-1), 2) : '–'} m/s²</b></span><span>Aufnahme<b>${S.nimmt ? `${de(ende() - ab, 1)} s` : 'läuft noch nicht'}</b></span>`
      : k ? `<span>Δt von A bis B<b>${de(bis - von, 2)} s</b></span><span>Mittel |a|<b class="sn-gruen">${de(k.mittel, 2)} m/s²</b></span><span>größter<b>${de(k.max, 2)}</b></span><span>kleinster<b>${de(k.min, 2)}</b></span>${fall ? `<span>fast null für<b>${de(fall.dauer, 2)} s · h ≈ ${de(fall.hoehe, 2)} m</b></span>` : ''}` : '');
    let h;
    if (S.live) h = '<p>Nimm zuerst auf und drücke dann Stopp.</p>';
    else if (!erg) h = '<p>Zwischen den Marken ist keine regelmäßige Schwingung zu erkennen.</p>';
    else if (S.bsp && S.bsp !== 'pendel') h = `<p class="sn-gross-wert">Periode im Signal: <b>${de(erg.periodeSignal, 2)} s</b></p><p class="sn-klein">Das sind ${de(1 / erg.periodeSignal, 2)} ${S.bsp === 'gehen' ? 'Schritte' : 'Schwingungen'} je Sekunde. g und Länge lassen sich nur aus einem Pendel bestimmen.</p>`;
    else {
      const T = erg.T, grad = (erg.winkel * 180) / Math.PI;
      h = `<p class="sn-gross-wert">T = <b>${de(T, 3)} s</b></p><p class="sn-klein">${erg.signal === 'dreh' ? `Aus der Drehrate. Auslenkung etwa ${de(grad, 0)}°, das ist eingerechnet.` : `Aus dem Betrag: Er wiederholt sich alle ${de(erg.periodeSignal, 3)} s, also ist T doppelt so groß. Das gilt nur für ein Pendel.`}</p>`;
      if (S.ziel === 'g') { const g = gAusPendel(S.L, T, erg.winkel); h += `<p class="sn-gross-wert">g = <b class="sn-gruen">${de(g, 2)} m/s²</b></p><p class="sn-klein">g = 4π² · L / T² mit L = ${de(S.L, 3)} m</p>`; if (S.bsp === 'pendel' && !S.sensor && Math.abs(g - G) < 0.12) loesen('g'); }
      else h += `<p class="sn-gross-wert">L = <b>${de(laengeAusPendel(T, erg.winkel), 3)} m</b></p><p class="sn-klein">L = g · T² / (4π²) mit g = 9,81 m/s²</p>`;
    }
    setze(o.pendel, h);
    if (!S.live && S.bsp === 'fall' && Math.abs(bis - von - 0.45) < 0.06 && von > 1.6 && bis < 2.45) loesen('fall');
    if (!S.live && S.bsp === 'pendel' && erg && Math.abs(bis - von - 5 * 1.5597) < 0.16) loesen('fuenf');
  }
  function knoepfe() {
    setze($('.sn-quelle', el), S.sensor ? `<i class="sn-punkt an"></i>${S.nimmt ? 'Aufnahme' : S.live ? 'Sensor, live' : 'Deine Aufnahme'}` : S.bsp ? `<i class="sn-punkt"></i>Beispiel: ${BEISPIELE[S.bsp].name}` : '<i class="sn-punkt"></i>Deine Aufnahme');
    setze($('[data-a="sensor"]', el), S.sensor ? `${icon('zu')}<span>Sensor aus</span>` : `${icon('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>')}<span>Sensor</span>`);
    setze($('[data-a="los"]', el), S.sensor ? (S.nimmt ? `${icon('<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>')}<span>Stopp</span>` : `${icon('<circle cx="12" cy="12" r="7" fill="currentColor"/>')}<span>${S.live ? 'Aufnehmen' : 'Neu aufnehmen'}</span>`) : S.lauf ? `${icon('pause')}<span>Pause</span>` : `${icon('play')}<span>Abspielen</span>`);
    $('[data-a="csv"]', el).disabled = !!S.live || !S.d.t.length; $('[data-a="alles"]', el).disabled = !!S.live;
    cvB.hidden = !S.bsp || !!S.sensor;
    $('.sn-erkl', el).textContent = S.sensor ? '' : BEISPIELE[S.bsp]?.text || '';
    setzeChip(el, S.sensor ? '' : S.bsp); o.lfeld.hidden = S.ziel !== 'g';
    neu = true;
  }
  function beispiel(k) {
    sensorZu(); S.bsp = k; S.d = beispielBewegung(k); [S.a, S.b] = BEISPIELE[k].marken; S.t = 0; S.lauf = !ctx.ruhig; S.live = null; sag(''); knoepfe();
  }
  async function sensor() {
    if (S.sensor) { sensorZu(); return S.d.t.length && !S.live ? knoepfe() : beispiel('pendel'); }
    if (fragt) return; fragt = true; sag('');
    let t0 = null;
    const puffer = leer();
    const s = await bewegung((m) => {
      t0 ??= m.t;
      if (!S.live && !S.nimmt) return;
      const d = S.d;
      d.t.push(m.t - t0); for (const k of ['ax', 'ay', 'az', 'rx', 'ry', 'rz']) d[k].push(Number.isFinite(m[k]) ? m[k] : 0);
      if (!S.nimmt) while (d.t.length && d.t.at(-1) - d.t[0] > 8) for (const k in puffer) d[k].shift();
      else if (d.t.at(-1) - ab >= MAX) stopp();
      neu = true;
    });
    fragt = false;
    if (weg) { s.zu?.(); return; }
    if (s.fehler) { sag(SENSOR_FEHLER[s.fehler]); return; }
    S.sensor = s; S.bsp = ''; S.live = true; S.d = leer(); knoepfe();
  }
  function sensorZu() { S.sensor?.zu(); S.sensor = null; if (S.nimmt) stopp(); if (S.live) { S.live = null; S.d = leer(); } }
  function aufnehmen() { S.live = true; S.nimmt = true; S.d = leer(); ab = 0; knoepfe(); }
  function stopp() {
    S.nimmt = false; S.live = null;
    const t0 = S.d.t[0] || 0; S.d.t = S.d.t.map((t) => t - t0);
    S.a = 0; S.b = ende(); knoepfe();
  }
  const los = () => { if (S.sensor) S.nimmt ? stopp() : aufnehmen(); else { S.lauf = !S.lauf; knoepfe(); } };
  function sichern() {
    const url = URL.createObjectURL(new Blob(['﻿' + csv(S.d)], { type: 'text/csv;charset=utf-8' })), a = document.createElement('a');
    a.href = url; a.download = 'beschleunigung.csv'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  el.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const s = b.closest('[data-seg]');
    if (b.dataset.bsp) return beispiel(b.dataset.bsp);
    if (s) { S[s.dataset.seg] = b.dataset.k; setzeSeg(el, s.dataset.seg, b.dataset.k); return knoepfe(); }
    const a = b.dataset.a;
    if (a === 'sensor') sensor();
    if (a === 'los') los();
    if (a === 'csv') sichern();
    if (a === 'alles') { S.a = 0; S.b = ende(); neu = true; }
  });
  el.addEventListener('input', (e) => { if (e.target.dataset.zahl === 'L') { const v = lies(e.target.value); if (v > 0 && v < 100) { S.L = v; neu = true; } } });
  el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.dataset.zahl) e.target.blur(); });

  // Marken ziehen. Rand und Maße wie beim Zeichnen
  const links = 10, rechts = 10;
  const zeit = (e) => { const r = cv.getBoundingClientRect(); return Math.min(ende(), Math.max(0, ((e.clientX - r.left - links) / (r.width - links - rechts)) * ende())); };
  cv.addEventListener('pointerdown', (e) => {
    if (S.live) return; cv.setPointerCapture(e.pointerId); const t = zeit(e), nah = ende() * 0.05;
    if (Math.min(Math.abs(t - S.a), Math.abs(t - S.b)) < nah) zug = Math.abs(t - S.a) < Math.abs(t - S.b) ? 'a' : 'b';
    else { S.a = S.b = t; zug = 'b'; }
    neu = true;
  });
  cv.addEventListener('pointermove', (e) => { if (zug) { S[zug] = zeit(e); neu = true; } });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { if (zug && Math.abs(S.b - S.a) < ende() * 0.008) { S.a = 0; S.b = ende(); neu = true; } zug = null; });

  function bild() {
    if (cvB.hidden) return;
    const { x, b, h } = maleB(), t = S.t, i = Math.min(S.d.t.length - 1, Math.round(t * S.d.hz)), m = b / 2;
    const handy = (cx, cy, w = 0, qu = false) => { x.save(); x.translate(cx, cy); x.rotate(w); x.beginPath(); x.roundRect(qu ? -19 : -10, qu ? -6 : -17, qu ? 38 : 20, qu ? 12 : 34, 4); x.fillStyle = F.text; x.fill(); x.fillStyle = F.grund; x.fillRect(qu ? -15 : -7, qu ? -3.500 : -13, qu ? 30 : 14, qu ? 7 : 26); x.restore(); };
    const a = Math.hypot(S.d.ax[i], S.d.ay[i], S.d.az[i]);
    if (S.bsp === 'pendel') {
      const T = 1.5597, w = ((14 * Math.PI) / 180) * Math.cos((2 * Math.PI * t) / T), L = h - 34, px = m + Math.sin(w) * L, py = 8 + Math.cos(w) * L;
      linie(x, m - 36, 8, m + 36, 8, F.metall, 5); linie(x, m, 8, m, h - 6, F.linie, 1, [3, 4]); linie(x, m, 8, px, py, F.grau, 1.5); handy(px, py, -w);
    } else if (S.bsp === 'fall') {
      const fallZeit = t - 1.8, y = fallZeit < 0 ? 20 : Math.min(h - 26, 20 + (h - 46) * (fallZeit / 0.45) ** 2);
      x.beginPath(); x.roundRect(m - 46, h - 18, 92, 16, 8); x.fillStyle = F.linie; x.fill(); handy(m, y, 0, true);
    } else if (S.bsp === 'aufzug') {
      const hub = t < 2 ? 0 : t < 11.5 ? Math.min(1, (t - 2) / 9.5) : 1, ky = h - 56 - hub * (h - 62);
      linie(x, m - 38, 2, m - 38, h - 2, F.linie, 2); linie(x, m + 38, 2, m + 38, h - 2, F.linie, 2); linie(x, m, 0, m, ky, F.grau, 1.5);
      x.strokeStyle = F.text; x.lineWidth = 2; x.strokeRect(m - 32, ky, 64, 52); handy(m, ky + 34);
      if (Math.abs(S.d.az[i] - G) > 0.3) { const auf = S.d.az[i] > G; pfeil(x, m + 58, ky + 26 + (auf ? 18 : -18), m + 58, ky + 26 + (auf ? -18 : 18), F.gruen); schrift(x, 'a', m + 70, ky + 26, { farbe: F.gruen, fett: true, gr: 13 }); }
    } else if (S.bsp === 'feder') {
      const y = h / 2 + 10 - 22 * Math.exp(-t / 14) * Math.cos(2 * Math.PI * 1.25 * t + Math.PI);
      x.strokeStyle = F.grau; x.lineWidth = 1.5; x.beginPath(); x.moveTo(m, 6); for (let k = 1; k < 16; k++) x.lineTo(m + (k % 2 ? 9 : -9), 6 + (k / 16) * (y - 24)); x.lineTo(m, y - 17); x.stroke(); linie(x, m - 30, 6, m + 30, 6, F.metall, 5); handy(m, y);
    } else {
      const p = 2 * Math.PI * 1.8 * t, px = ((t * 34) % (b + 60)) - 30, kopf = h - 66 - Math.sin(p) * 3, s = Math.sin(p / 2) * 16;
      linie(x, 0, h - 8, b, h - 8, F.linie, 2);
      x.beginPath(); x.arc(px, kopf, 8, 0, 7); x.fillStyle = F.grau; x.fill();
      linie(x, px, kopf + 8, px, kopf + 34, F.grau, 4); linie(x, px, kopf + 34, px - s, h - 10, F.grau, 4); linie(x, px, kopf + 34, px + s, h - 10, F.grau, 4); linie(x, px, kopf + 16, px + s * 0.7, kopf + 30, F.grau, 3); handy(px + s * 0.7 + 3, kopf + 32, 0);
    }
    schrift(x, `${de(a, 1)} m/s²`, b - 12, 16, { farbe: F.gruen, fett: true, gr: 15, aus: 'right' });
    schrift(x, `t = ${de(t, 1)} s`, 12, 16, { farbe: F.grau, aus: 'left' });
  }

  function kurven() {
    const { x, b, h } = male(), d = S.d, n = d.t.length;
    const w = b - links - rechts, achse = 18;
    const t0 = S.live ? Math.max(S.nimmt ? 0 : (d.t[0] || 0), 0) : 0, t1 = S.live ? Math.max(t0 + 8, d.t.at(-1) || 0) : ende() || 1;
    const X = (t) => links + ((t - t0) / (t1 - t0)) * w;
    const spuren = S.sicht === 'a'
      ? [['|a|, Betrag', betrag(d), F.gruen, 2.4, G], ['ax, quer', d.ax, F.gruen, 1], ['ay, längs', d.ay, F.gruen, 1], ['az, aus dem Bildschirm', d.az, F.gruen, 1]]
      : [['Drehrate α', d.rx, F.blau, 1], ['Drehrate β', d.ry, F.blau, 1], ['Drehrate γ', d.rz, F.blau, 1]];
    const teile = spuren.reduce((s, q) => s + q[3], 0);
    let oben = 2;
    const sch = teilung(t1 - t0, Math.max(3, w / 70));
    for (let t = Math.ceil(t0 / sch) * sch; t <= t1 + 1e-9; t += sch) { linie(x, X(t), 0, X(t), h - achse, F.fein, 1); if (X(t) < b - 24) schrift(x, `${de(t)}`, X(t), h - 8, { farbe: F.grau, gr: 11 }); }
    schrift(x, 's', b - 2, h - 8, { farbe: F.grau, gr: 11, aus: 'right' });
    for (const [name, v, farbe, anteil, ruhe] of spuren) {
      const hh = ((h - achse - 2) * anteil) / teile;
      let lo = ruhe ?? Infinity, hi = ruhe ?? -Infinity; for (const q of v) { if (q < lo) lo = q; if (q > hi) hi = q; }
      if (lo > hi) lo = hi = 0; const min = S.sicht === 'a' ? 2 : 20; if (hi - lo < min) { const m = (hi + lo) / 2; lo = m - min / 2; hi = m + min / 2; }
      const Y = (q) => oben + 17 + (1 - (q - lo) / (hi - lo)) * (hh - 22);
      linie(x, 0, oben + hh, b, oben + hh, F.fein, 1);
      const nl = ruhe ?? 0;
      if (nl >= lo && nl <= hi) { linie(x, links, Y(nl), b - rechts, Y(nl), F.linie, 1, [4, 4]); schrift(x, ruhe ? '9,81' : '0', b - rechts - 6, Y(nl) - 7, { farbe: F.grau, gr: 10, aus: 'right', grund: F.karte }); }
      x.strokeStyle = farbe; x.lineWidth = anteil > 1 ? 2 : 1.6; x.lineJoin = 'round'; x.beginPath();
      let an = false;
      for (let i = 0; i < n; i++) { const px = X(d.t[i]), py = Y(v[i]); if (d.t[i] < t0) continue; if (an) x.lineTo(px, py); else x.moveTo(px, py); an = true; }
      x.stroke();
      schrift(x, name, links + 8, oben + 9, { farbe: F.text, gr: 11, fett: true, aus: 'left', grund: F.karte });
      schrift(x, `${de(lo, 1)} bis ${de(hi, 1)}${S.sicht === 'a' ? ' m/s²' : ' °/s'}`, b - rechts - 6, oben + 9, { farbe: F.grau, gr: 10, aus: 'right', grund: F.karte });
      oben += hh;
    }
    if (!n) schrift(x, S.nimmt ? 'Warte auf Messwerte' : 'Keine Messwerte', b / 2, h / 2, { farbe: F.grau, gr: 14 });
    if (!S.live && n) {
      x.save(); x.globalAlpha = 0.06; x.fillStyle = F.text; x.fillRect(links, 0, X(Math.min(S.a, S.b)) - links, h - achse); x.fillRect(X(Math.max(S.a, S.b)), 0, links + w - X(Math.max(S.a, S.b)), h - achse); x.restore();
      for (const [m, t] of [['A', S.a], ['B', S.b]]) { const px = Math.min(links + w, Math.max(links, X(t))); linie(x, px, 0, px, h - achse, F.text, 1.5); x.beginPath(); x.arc(px, h - achse - 11, 11, 0, 7); x.fillStyle = F.text; x.fill(); schrift(x, m, px, h - achse - 10.500, { farbe: F.karte, gr: 12, fett: true }); }
      if (!S.sensor && S.bsp) linie(x, X(S.t), 0, X(S.t), h - achse, F.orange, 1.500);
    }
  }

  knoepfe();
  return {
    takt(t, dt, hell) {
      if (S.sensor) {
        const a = S.d.t.length ? Math.hypot(S.d.ax.at(-1), S.d.ay.at(-1), S.d.az.at(-1)) : 0;
        if (a > 9.55 && a < 10.1) { ruhigSeit ??= t; if (t - ruhigSeit > 3) loesen('ruhig'); } else ruhigSeit = null;
      } else if (S.lauf && ende()) S.t = (S.t + dt) % ende();
      if (neu || hell || zug) { werteAus(); neu = false; }
      kurven(); bild();
    },
    taste(e) {
      if (e.key === ' ') { if (!e.repeat) los(); return true; }
      if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !S.live) { const k = e.shiftKey ? 'a' : 'b'; S[k] = Math.min(ende(), Math.max(0, S[k] + (e.key === 'ArrowRight' ? 0.05 : -0.05))); neu = true; return true; }
      return false;
    },
    weg() { weg = true; S.sensor?.zu(); S.sensor = null; },
  };
}
