// Neigung: Wasserwaage, Winkelmesser und Haftreibungszahl an der schiefen Ebene
import { icon, $, $$, de, leinwand, linie, schrift, pfeil, seg, setzeSeg, knopf, chips, setzeChip, setze, aufgaben } from './sensoren-ui.js';
import { bewegung, SENSOR_FEHLER } from './sensoren-geraet.js';
import { G, neigung, mu, reibwinkel, rutschBeschleunigung, mittelStreu } from './sensoren-mathe.js';

// typische Werte für Haft- und Gleitreibung; Oberflächen streuen stark
const STOFFE = {
  holz: { name: 'Holz auf Holz', haft: 0.5, gleit: 0.3, farbe: '--z-braun' },
  gummi: { name: 'Gummi auf Holz', haft: 0.8, gleit: 0.65, farbe: '--z-nacht' },
  stahl: { name: 'Stahl auf Stahl', haft: 0.15, gleit: 0.1, farbe: '--z-metall' },
  eis: { name: 'Stahl auf Eis', haft: 0.03, gleit: 0.015, farbe: '--z-wasser' },
  teflon: { name: 'Teflon auf Stahl', haft: 0.05, gleit: 0.04, farbe: '--grau' },
  raetsel: { name: 'Unbekannt', haft: 0.62, gleit: 0.45, farbe: '--z-violett' },
};

export default function (el, ctx) {
  const F = ctx.F;
  const S = { modus: 'ebene', stoff: 'holz', sensor: null, v: [0, 0, 9.81], null: { flach: [0, 0], kante: 0 }, halten: false, sim: { winkel: 0, weg: 0, tempo: 0, rutscht: false, grenze: 0.5, auto: !ctx.ruhig }, x: 0.12, y: -0.08, kante: 7, reihe: {} };
  el.innerHTML = `
  <div class="sn-haupt">
    <div class="sn-kopf"><span class="sn-quelle"></span><span class="sn-platz"></span>${knopf('sensor', '', 'haupt')}${ctx.vollKnopf()}</div>
    <p class="sn-meldung" role="status" hidden></p>
    <div class="sn-mitte">${seg('modus', { ebene: 'Schiefe Ebene', libelle: 'Libelle', winkel: 'Winkel' }, 'ebene')}</div>
    <canvas class="sn-neig" tabindex="0" role="application"></canvas>
    <div class="sn-regler-zeile"><label class="sn-kipp"><span>Neigen</span><input type="range" data-r="kipp" min="0" max="60" step="0.1" value="0"></label></div>
    <div class="sn-aktion"></div>
  </div>
  <div class="sn-stoffe">${chips(STOFFE, 'holz')}</div>
  <p class="sn-erkl"></p>
  <div class="sn-zwei">
    <div class="sn-karte sn-messung"></div>
    <div class="sn-karte sn-aufgaben"></div>
  </div>
  <p class="sn-tasten">↑ ↓ neigen, Leertaste „Rutscht“ oder zurücklegen, N nullen, H halten.</p>`;

  const cv = $('.sn-neig', el), male = leinwand(cv), meldung = $('.sn-meldung', el), kipp = $('[data-r="kipp"]', el);
  const loesen = aufgaben($('.sn-aufgaben', el), [
    { id: 'drei', text: 'Miss den Rutschwinkel für ein Material dreimal.', nach: 'Der Mittelwert ist verlässlicher als eine einzelne Messung.' },
    { id: 'raetsel', text: 'Bestimme μ für das unbekannte Material. Miss zweimal und triff 0,62 auf 0,04.', nach: 'Gut gemessen.' },
    { id: 'eins', text: 'Stelle den Winkel ein, bei dem tan α = 1 ist, auf ein halbes Grad genau.', nach: 'Bei 45°. Haftreibungszahlen über 1 brauchen also mehr als 45°.' },
    { id: 'mitte', text: 'Bringe die Blase der Libelle 2 s lang in die Mitte.' },
  ]);
  let weg = false, fragt = false, neu = true, mitteSeit = null, zieh = null, flackern = 0;
  const sag = (t) => { meldung.textContent = t || ''; meldung.hidden = !t; };
  const zufall = () => STOFFE[S.stoff].haft * (1 + (Math.random() - 0.5) * 0.06);
  S.sim.grenze = zufall();

  const lage = () => neigung(...S.v);
  // Winkel der schiefen Ebene: Gesamtneigung des Handys (abzüglich Nullstellung) oder der gezogene Winkel
  const rampe = () => (S.sensor ? Math.max(0, lage().gesamt - (S.null.rampe || 0)) : S.sim.winkel);
  function zurueck() { Object.assign(S.sim, { winkel: 0, weg: 0, tempo: 0, rutscht: false, auto: false, grenze: zufall() }); kipp.value = 0; neu = true; }
  function merke(w) { const l = (S.reihe[S.stoff] ||= []); l.push(Math.round(w * 10) / 10); if (l.length > 6) l.shift(); if (l.length >= 3) loesen('drei'); if (S.stoff === 'raetsel' && l.length >= 2 && Math.abs(mittelStreu(l.map(mu)).m - 0.62) <= 0.04) loesen('raetsel'); neu = true; }
  function stelle(w) {
    if (S.sim.rutscht) return;
    S.sim.winkel = Math.min(60, Math.max(0, w)); kipp.value = S.sim.winkel; neu = true;
    if (mu(S.sim.winkel) > S.sim.grenze) { S.sim.rutscht = true; if (!S.sim.auto) merke(reibwinkel(S.sim.grenze)); }
  }
  function knoepfe() {
    const e = S.modus === 'ebene';
    setze($('.sn-quelle', el), S.sensor ? '<i class="sn-punkt an"></i>Lagesensor' : '<i class="sn-punkt"></i>Beispiel: zum Ziehen');
    setze($('[data-a="sensor"]', el), S.sensor ? `${icon('zu')}<span>Sensor aus</span>` : `${icon('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>')}<span>Sensor</span>`);
    const akt = S.sensor ? `${e ? knopf('rutscht', `${icon('flagge')}<span>Rutscht</span>`, 'haupt sn-breit') : knopf('halten', `${icon(S.halten ? 'play' : 'pause')}<span>${S.halten ? 'Weiter' : 'Halten'}</span>`, 'haupt sn-breit', `aria-pressed="${S.halten}"`)}${knopf('null', '<span>Nullen</span>')}${S.null.rampe || S.null.kante || S.null.flach[0] || S.null.flach[1] ? knopf('nullweg', '<span>Zurücksetzen</span>', 'still') : ''}`
      : e ? knopf('rutscht', `${icon('nochmal')}<span>Klotz zurücklegen</span>`, 'haupt sn-breit') : knopf('gerade', '<span>Waagerecht stellen</span>', 'leise sn-breit');
    setze($('.sn-aktion', el), akt);
    $('.sn-regler-zeile', el).hidden = !e || !!S.sensor;
    $('.sn-stoffe', el).hidden = !e; $('.sn-messung', el).hidden = !e;
    $('.sn-erkl', el).textContent = e ? (S.sensor ? 'Leg das Handy auf ein Brett, darauf oder daneben deinen Körper. Kippe langsam und drücke „Rutscht“, sobald er sich bewegt.' : 'Kippe das Brett, bis der Klotz rutscht. Der Winkel dabei verrät die Haftreibungszahl: μ = tan α.') : S.modus === 'libelle' ? 'Die Blase wandert immer zur höheren Seite.' : 'Stell das Handy hochkant auf eine Kante. Der Winkel wird gegen die Waagerechte gemessen.';
    cv.setAttribute('aria-label', e ? 'Schiefe Ebene mit Klotz und Kräften. Ziehe das Brett, um es zu neigen.' : S.modus === 'libelle' ? 'Libelle' : 'Winkelmesser');
    cv.style.touchAction = S.sensor ? 'auto' : 'none';
    neu = true;
  }
  async function sensor() {
    if (S.sensor) { sensorZu(); return knoepfe(); }
    if (fragt) return; fragt = true; sag('');
    let erst = true;
    const s = await bewegung((m) => {
      if (S.halten) return;
      // glätten, sonst zittert die Anzeige
      const k = erst ? 1 : 0.15; erst = false; S.v = [m.ax, m.ay, m.az].map((v, i) => S.v[i] + (v - S.v[i]) * k);
      neu = true;
    });
    fragt = false;
    if (weg) { s.zu?.(); return; }
    if (s.fehler) { sag(SENSOR_FEHLER[s.fehler]); return; }
    S.sensor = s; S.null = { flach: [0, 0], kante: 0, rampe: 0 }; knoepfe();
  }
  function sensorZu() { S.sensor?.zu(); S.sensor = null; S.halten = false; }
  // Werte für Libelle und Winkel, in Bildschirmrichtung gedreht
  function anzeigeLage() {
    if (!S.sensor) return { x: S.x, y: S.y, kante: S.kante };
    const l = lage(), w = ((screen.orientation?.angle || 0) * Math.PI) / 180;
    const x = l.ux * Math.cos(w) - l.uy * Math.sin(w), y = l.ux * Math.sin(w) + l.uy * Math.cos(w);
    const ganz = Math.atan2(x, y) * 180 / Math.PI;
    return { x: x - S.null.flach[0], y: y - S.null.flach[1], kante: ((((ganz - S.null.kante + 45) % 90) + 90) % 90) - 45, flachliegend: Math.abs(l.uz) > 0.9 };
  }
  function nullen() {
    const vor = { ...S.null }; S.null = { flach: [0, 0], kante: 0, rampe: 0 };
    const a = anzeigeLage(), l = lage();
    S.null = vor;
    if (S.modus === 'libelle') S.null.flach = [a.x, a.y]; else if (S.modus === 'winkel') S.null.kante = a.kante; else S.null.rampe = l.gesamt;
    knoepfe();
  }
  const rutscht = () => { if (S.sensor) merke(rampe()); else zurueck(); };

  el.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.closest('[data-seg]')) { S.modus = b.dataset.k; S.halten = false; setzeSeg(el, 'modus', S.modus); return knoepfe(); }
    if (b.dataset.bsp) { S.stoff = b.dataset.bsp; setzeChip(el, S.stoff); zurueck(); return; }
    const a = b.dataset.a;
    if (a === 'sensor') sensor();
    if (a === 'rutscht') rutscht();
    if (a === 'null') nullen();
    if (a === 'nullweg') { S.null = { flach: [0, 0], kante: 0, rampe: 0 }; knoepfe(); }
    if (a === 'halten') { S.halten = !S.halten; knoepfe(); }
    if (a === 'gerade') { S.x = S.y = 0; S.kante = 0; neu = true; }
    if (a === 'leeren') { delete S.reihe[S.stoff]; neu = true; }
  });
  el.addEventListener('input', (e) => { if (e.target.dataset.r === 'kipp') { S.sim.auto = false; stelle(+e.target.value); } });

  // Im Beispiel: Brett anheben, Blase schieben, Gerät drehen
  const punkt = (e) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, b: r.width, h: r.height }; };
  function ziehe(e) {
    const p = punkt(e);
    if (S.modus === 'ebene') stelle((Math.atan2(Math.max(0, p.h - 92 - p.y), Math.max(20, p.x - 28)) * 180) / Math.PI);
    else if (S.modus === 'libelle') {
      const R = Math.min(p.b, p.h) / 2 - 16; let x = (p.x - p.b / 2) / R, y = -(p.y - p.h / 2) / R;
      const r = Math.hypot(x, y); if (r > 1) { x /= r; y /= r; } S.x = x * 0.26; S.y = y * 0.26; neu = true;
    } else { S.kante = Math.round(Math.max(-45, Math.min(45, (Math.atan2(p.y - p.h / 2, Math.abs(p.x - p.b / 2)) * 180) / Math.PI * (p.x > p.b / 2 ? 1 : -1))) * 10) / 10; neu = true; }
  }
  cv.addEventListener('pointerdown', (e) => { if (S.sensor) return; zieh = true; S.sim.auto = false; cv.setPointerCapture(e.pointerId); ziehe(e); });
  cv.addEventListener('pointermove', (e) => { if (zieh) ziehe(e); });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { zieh = false; });

  function ebene(x, b, h) {
    const s = STOFFE[S.stoff], w = rampe(), r = (w * Math.PI) / 180, u = h - 92, x0 = 28;
    const L = Math.min(b - 56, (u - 66) / Math.max(0.35, Math.sin(r)), 620);
    const ex = x0 + Math.cos(r) * L, ey = u - Math.sin(r) * L;
    linie(x, 8, u, b - 8, u, F.linie, 2);
    // Winkelbogen
    x.beginPath(); x.arc(x0, u, 56, -r, 0); x.strokeStyle = F.text; x.lineWidth = 1.5; x.stroke();
    schrift(x, 'α', x0 + 68, u - Math.max(9, 34 * Math.sin(r / 2) * 2), { farbe: F.text, fett: true, gr: 14 });
    linie(x, x0, u, ex, ey, F.braun, 9);
    // Klotz: s entlang des Bretts
    const bk = Math.min(78, L * 0.22), hk = bk * 0.62, start = L * 0.68, pos = Math.max(bk / 2, start - S.sim.weg);
    const n = [-Math.sin(r), -Math.cos(r)], t = [Math.cos(r), -Math.sin(r)];
    const cx = x0 + t[0] * pos + n[0] * (hk / 2 + 5), cy = u + t[1] * pos + n[1] * (hk / 2 + 5);
    x.save(); x.translate(cx, cy); x.rotate(-r); x.beginPath(); x.roundRect(-bk / 2, -hk / 2, bk, hk, 6); x.fillStyle = getComputedStyle(cv).getPropertyValue(s.farbe).trim() || F.grau; x.globalAlpha = 0.45; x.fill(); x.globalAlpha = 1; x.strokeStyle = F.text; x.lineWidth = 1.5; x.stroke(); x.restore();
    // Kräfte: Gewichtskraft zerlegt, Reibung
    const lg = Math.min(100, h * 0.28), hang = lg * Math.sin(r), norm = lg * Math.cos(r);
    const kraft = (i, px, py, aus = 'left') => { const dx = aus === 'right' ? -7 : 0; schrift(x, 'F', px + dx, py, { farbe: F.rot, fett: true, aus, gr: 14 }); schrift(x, i, px + (aus === 'right' ? dx : 9), py + 4, { farbe: F.rot, fett: true, aus: 'left', gr: 10 }); };
    const reib = S.sim.rutscht ? s.gleit * norm : Math.min(hang, s.haft * norm);
    linie(x, cx - t[0] * hang, cy - t[1] * hang, cx, cy + lg, F.rot, 1, [3, 3]); linie(x, cx - n[0] * norm, cy - n[1] * norm, cx, cy + lg, F.rot, 1, [3, 3]);
    pfeil(x, cx, cy, cx, cy + lg, F.rot, 3); kraft('G', cx + 9, cy + lg - 5);
    pfeil(x, cx, cy, cx - t[0] * hang, cy - t[1] * hang, F.rot, 2.5); if (hang > 14) kraft('H', cx - t[0] * hang - 5, cy - t[1] * hang + 5, 'right');
    pfeil(x, cx, cy, cx + n[0] * norm, cy + n[1] * norm, F.rot, 2.5); kraft('N', cx + n[0] * norm - 6, cy + n[1] * norm, 'right');
    if (!S.sensor) { pfeil(x, cx, cy, cx + t[0] * reib, cy + t[1] * reib, F.rot, 2.5); if (reib > 14) kraft('R', cx + t[0] * reib + 6, cy + t[1] * reib - 8); }
    if (!S.sensor) { x.beginPath(); x.arc(ex, ey, 14, 0, 7); x.fillStyle = F.karte; x.fill(); x.strokeStyle = F.fach; x.lineWidth = 2.5; x.stroke(); linie(x, ex, ey - 6, ex, ey + 6, F.fach, 2); linie(x, ex - 4, ey - 3, ex, ey - 7, F.fach, 2); linie(x, ex + 4, ey - 3, ex, ey - 7, F.fach, 2); linie(x, ex - 4, ey + 3, ex, ey + 7, F.fach, 2); linie(x, ex + 4, ey + 3, ex, ey + 7, F.fach, 2); }
    schrift(x, `α = ${de(w, 1)}°`, 14, 22, { gr: 24, fett: true, farbe: F.text, aus: 'left' });
    schrift(x, `tan α = ${de(mu(w), 2)}`, 14, 48, { gr: 15, farbe: F.grau, aus: 'left' });
    const status = S.sensor ? '' : S.sim.rutscht ? `Er rutscht. a = ${de(rutschBeschleunigung(w, s.gleit), 1)} m/s²` : w < 0.5 ? 'Zieh das Brett nach oben' : 'Er haftet';
    if (status) schrift(x, status, 14, 74, { gr: 14, fett: true, aus: 'left', farbe: S.sim.rutscht ? F.gruen : F.grau });
    else schrift(x, 'Winkel deines Handys', 14, 74, { gr: 13, farbe: F.grau, aus: 'left' });
  }
  function libelle(x, b, h) {
    const a = anzeigeLage(), R = Math.min(b, h) / 2 - 16, cx = b / 2, cy = h / 2;
    const nx = (Math.asin(Math.max(-1, Math.min(1, a.x))) * 180) / Math.PI, ny = (Math.asin(Math.max(-1, Math.min(1, a.y))) * 180) / Math.PI;
    const ges = Math.hypot(nx, ny), gerade = ges < 0.6;
    x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fillStyle = F.grund; x.fill(); x.strokeStyle = gerade ? F.gruen : F.linie; x.lineWidth = gerade ? 4 : 2; x.stroke();
    linie(x, cx - R, cy, cx + R, cy, F.linie, 1); linie(x, cx, cy - R, cx, cy + R, F.linie, 1);
    // Rand = 15°, Ringe bei 5° und 10°
    for (const g of [5, 10]) { x.beginPath(); x.arc(cx, cy, (R * g) / 15, 0, 7); x.strokeStyle = F.linie; x.lineWidth = 1; x.stroke(); schrift(x, `${g}°`, cx + (R * g) / 15 - 3, cy - 9, { farbe: F.grau, gr: 10, aus: 'right' }); }
    let dx = nx / 15, dy = ny / 15; const d = Math.hypot(dx, dy); const br = R * 0.13; if (d > 1 - br / R) { dx *= (1 - br / R) / d; dy *= (1 - br / R) / d; }
    x.beginPath(); x.arc(cx + dx * R, cy - dy * R, br, 0, 7); x.fillStyle = F.tuerkis; x.globalAlpha = 0.5; x.fill(); x.globalAlpha = 1; x.strokeStyle = gerade ? F.gruen : F.tuerkis; x.lineWidth = 2.5; x.stroke();
    x.beginPath(); x.arc(cx, cy, br + 4, 0, 7); x.strokeStyle = F.text; x.lineWidth = 1.5; x.stroke();
    schrift(x, `${de(ges, 1)}°`, 14, 22, { gr: 26, fett: true, farbe: gerade ? F.gruen : F.text, aus: 'left' });
    schrift(x, `quer ${de(nx, 1)}°   längs ${de(ny, 1)}°`, b / 2, h - 7, { gr: 12, farbe: F.grau, grund: F.karte });
    if (S.sensor && !a.flachliegend) schrift(x, 'Leg das Handy flach hin', b / 2, 14, { farbe: F.orange, fett: true, grund: F.karte });
    return ges;
  }
  function winkel(x, b, h) {
    const a = anzeigeLage(), w = a.kante, r = (w * Math.PI) / 180, cx = b / 2, cy = h / 2, R = Math.min(b / 2 - 14, h / 2 - 12);
    const gerade = Math.abs(w) < 0.5;
    for (let g = 0; g < 360; g += 5) { const q = (g * Math.PI) / 180, l = g % 45 === 0 ? 14 : g % 15 === 0 ? 10 : 5; linie(x, cx + Math.cos(q) * R, cy + Math.sin(q) * R, cx + Math.cos(q) * (R - l), cy + Math.sin(q) * (R - l), g % 45 === 0 ? F.grau : F.linie, 1.5); }
    linie(x, cx - R + 18, cy, cx + R - 18, cy, F.linie, 1.5, [5, 6]);
    // die wirkliche Waagerechte, vom Gerät aus gesehen
    linie(x, cx - Math.cos(r) * (R - 18), cy - Math.sin(r) * (R - 18), cx + Math.cos(r) * (R - 18), cy + Math.sin(r) * (R - 18), gerade ? F.gruen : F.tuerkis, 4);
    if (!gerade) { x.beginPath(); x.arc(cx, cy, R * 0.55, Math.min(0, r), Math.max(0, r)); x.strokeStyle = F.text; x.lineWidth = 2; x.stroke(); }
    schrift(x, `${de(Math.abs(w), 1)}°`, cx, cy - R * 0.3, { gr: Math.min(52, R * 0.36), fett: true, farbe: gerade ? F.gruen : F.text, grund: F.karte });
    schrift(x, `Steigung ${de(Math.abs(mu(w)) * 100, 1)} %`, cx, cy + R * 0.34, { gr: 14, farbe: F.grau, grund: F.karte });
    if (a.flachliegend) schrift(x, 'Stell das Handy auf eine Kante', b / 2, 14, { farbe: F.orange, fett: true, grund: F.karte });
  }
  function messung() {
    const l = S.reihe[S.stoff] || [], s = STOFFE[S.stoff], st = mittelStreu(l.map(mu));
    setze($('.sn-messung', el), `<div class="sn-zeile"><h3>Messreihe: ${s.name}</h3>${l.length ? knopf('leeren', 'Löschen', 'still') : ''}</div>${st ? `<table class="sn-tab-mess"><tr><th>Nr.</th><th>α</th><th>μ = tan α</th></tr>${l.map((w, i) => `<tr><td>${i + 1}</td><td>${de(w, 1)}°</td><td>${de(mu(w), 2)}</td></tr>`).join('')}</table><p class="sn-gross-wert">μ = <b>${de(st.m, 2)}</b>${st.n > 1 ? ` ± ${de(st.s, 2)}` : ''}</p>${s.name === 'Unbekannt' || S.sensor || st.n < 2 ? '' : `<p class="sn-klein">Tabellenwert etwa ${de(s.haft, 2)}. Oberflächen streuen stark.</p>`}` : '<p class="sn-klein">Noch keine Messung. Im Grenzfall ist die Hangabtriebskraft so groß wie die größte Haftreibung: m·g·sin α = μ·m·g·cos α. Die Masse kürzt sich heraus.</p>'}`);
  }

  knoepfe(); stelle(S.sim.auto ? 0 : 20);
  return {
    takt(t, dt, hell) {
      const m = S.sim;
      if (!S.sensor && S.modus === 'ebene') {
        // Vorführung beim Öffnen: langsam kippen, rutschen lassen, von vorn
        if (m.auto && !m.rutscht) stelle(m.winkel + dt * 7);
        if (m.rutscht) {
          m.tempo += rutschBeschleunigung(m.winkel, STOFFE[S.stoff].gleit) * dt; m.weg += m.tempo * dt * 90; neu = true;
          if (m.weg > 700 && m.auto) { flackern += dt; if (flackern > 0.8) { flackern = 0; const auto = true; zurueck(); m.auto = auto; } }
        }
      }
      if (hell) neu = true;
      const { x, b, h } = male();
      if (S.modus === 'ebene') { ebene(x, b, h); if (Math.abs(rampe() - 45) <= 0.5 && (S.sensor || !m.auto)) loesen('eins'); }
      else if (S.modus === 'libelle') { const g = libelle(x, b, h); if (g < 0.8 && (S.sensor || !zieh)) { mitteSeit ??= t; if (t - mitteSeit > 2 && (S.sensor || S.x !== 0)) loesen('mitte'); } else mitteSeit = null; }
      else winkel(x, b, h);
      if (neu) { neu = false; if (S.modus === 'ebene') messung(); }
    },
    taste(e) {
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { if (S.sensor) return false; const d = (e.key === 'ArrowUp' ? 1 : -1) * (e.shiftKey ? 5 : 0.5); if (S.modus === 'ebene') { S.sim.auto = false; stelle(S.sim.winkel + d); } else if (S.modus === 'libelle') { S.y = Math.max(-0.26, Math.min(0.26, S.y + d / 57.3)); neu = true; } else { S.kante = Math.max(-45, Math.min(45, S.kante + d)); neu = true; } return true; }
      if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !S.sensor && S.modus !== 'ebene') { const d = (e.key === 'ArrowRight' ? 1 : -1) * (e.shiftKey ? 5 : 0.5); if (S.modus === 'libelle') S.x = Math.max(-0.26, Math.min(0.26, S.x + d / 57.3)); else S.kante = Math.max(-45, Math.min(45, S.kante + d)); neu = true; return true; }
      if (e.key === ' ') { if (!e.repeat) { if (S.modus === 'ebene') rutscht(); else if (S.sensor) { S.halten = !S.halten; knoepfe(); } } return true; }
      if (e.code === 'KeyN' && S.sensor) { nullen(); return true; }
      if (e.code === 'KeyH' && S.sensor) { S.halten = !S.halten; knoepfe(); return true; }
      return false;
    },
    weg() { weg = true; sensorZu(); },
  };
}
