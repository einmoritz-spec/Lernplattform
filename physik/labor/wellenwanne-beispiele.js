// Wellenwanne: die fertigen Beispiele. Geometrie in „längs, quer“ (cm), damit sie hoch und quer passen.
import { C, strich, flaeche, brechwinkel, spaltMinima } from './wellenwanne-physik.js';

const rad = (g) => (g * Math.PI) / 180;

const wand = (f, b, a1, q1, a2, q2, dick = 0.2) => { const [x1, y1] = b.xy(a1, q1), [x2, y2] = b.xy(a2, q2); strich(f.wand, f.nx, f.ny, x1, y1, x2, y2, dick); };
const flach = (f, b, drin) => flaeche(f.flach, f.nx, f.ny, (x, y) => { const [a, q] = b.aq(x, y); return drin(a, q); });
// Wand quer zur Laufrichtung mit Öffnungen [[von, bis], …]
function sperre(f, b, a, offen, q1 = -1, q2 = b.Lq + 1) {
  let q = q1;
  for (const [von, bis] of [...offen].sort((x, y) => x[0] - y[0])) { if (von - 0.2 > q) wand(f, b, a, q, a, von - 0.2); q = bis + 0.2; }
  if (q2 > q) wand(f, b, a, q, a, q2);
}

const spalt = (id, titel, weite, aufgabe) => ({
  id, titel, lam: 1.5, daempf: 0.15,
  regler: { name: 'Spaltbreite b', min: 0.4, max: 8, schritt: 0.1, wert: weite, einheit: 'cm' },
  baue(f, b, w) {
    sperre(f, b, 8, [[b.Lq / 2 - w / 2, b.Lq / 2 + w / 2]]);
    return { quellen: [b.gerade(1.5)], sonden: [] };
  },
  theorie(b, w, lam) {
    const m = b.P(8, b.Lq / 2), l = [];
    for (const al of spaltMinima(w, lam)) for (const s of [-1, 1]) l.push({ art: 'linie', p: [[m.x, m.y], b.xy(8 + 30 * Math.cos(al), b.Lq / 2 + s * 30 * Math.sin(al))], strich: true });
    const winkel = spaltMinima(w, lam)[0];
    return { teile: l, text: winkel === undefined ? 'b < λ: keine Ruhestreifen, die Welle läuft in alle Richtungen.' : `Erster Ruhestreifen bei sin α = λ : b, also α = ${Math.round((winkel * 180) / Math.PI)}° (weit weg).` };
  },
  aufgabe,
});

export const BEISPIELE = [
  {
    id: 'tropfen', titel: 'Tropfen', lam: 1.5, daempf: 0.35, regen: true, werkzeug: 'tropfen',
    baue() { return { quellen: [], sonden: [] }; },
    aufgabe: { text: 'Setz einen Messpunkt, dann tippe ein Stück daneben. Wie schnell kommt die Welle an?', art: 'laufzeit' },
  },
  spalt('schmal', 'Spalt schmal', 0.8, { text: 'Mach den Spalt so breit, dass seitlich Ruhestreifen entstehen.', pruefe: (z) => z.wert / z.lam > 1.6 && 'Ab b > λ gibt es Richtungen, in denen sich die Teilwellen auslöschen.' }),
  spalt('breit', 'Spalt breit', 5, { text: 'Mach aus dem breiten Strahl wieder fast eine Kreiswelle.', pruefe: (z) => z.wert < z.lam && 'Ist der Spalt schmaler als die Wellenlänge, wirkt er wie eine einzelne Quelle.' }),
  {
    id: 'doppelspalt', titel: 'Doppelspalt', lam: 1.5, daempf: 0.15,
    regler: { name: 'Spaltabstand d', min: 2, max: 9, schritt: 0.1, wert: 4.5, einheit: 'cm' },
    baue(f, b, d) {
      const m = b.Lq / 2;
      sperre(f, b, 7, [[m - d / 2 - 0.5, m - d / 2 + 0.5], [m + d / 2 - 0.5, m + d / 2 + 0.5]]);
      return { quellen: [b.gerade(1.5)], sonden: [b.P(b.La * 0.68, m)] };
    },
    paar: (b, d) => ({ a: b.P(7, b.Lq / 2 - d / 2), b: b.P(7, b.Lq / 2 + d / 2), ab: 7 }),
    aufgabe: { text: 'Schieb den Messpunkt auf einen Ruhestreifen.', pruefe: (z) => z.gang !== null && Math.abs((Math.abs(z.gang) % 1) - 0.5) < 0.15 && z.sonde && z.sonde.a < 0.11 && z.laengs(z.sonde) > 9 && 'Dort ist der Weg von einem Spalt um eine halbe Wellenlänge länger: Berg trifft Tal.' },
  },
  {
    id: 'zwei', titel: 'Zwei Erreger', lam: 1.5, daempf: 0.2,
    regler: { name: 'Abstand d', min: 1, max: 9, schritt: 0.1, wert: 4, einheit: 'cm' },
    baue(f, b, d) { const m = b.Lq / 2, a = b.La * 0.22; return { quellen: [b.punkt(a, m - d / 2), b.punkt(a, m + d / 2)], sonden: [b.P(b.La * 0.62, m)] }; },
    paar: (b, d) => ({ a: b.P(b.La * 0.22, b.Lq / 2 - d / 2), b: b.P(b.La * 0.22, b.Lq / 2 + d / 2), ab: -9 }),
    aufgabe: { text: 'Lösche die Schwingung am Messpunkt, ohne ihn zu bewegen. Beide Erreger laufen weiter.', pruefe: (z) => z.fest && z.punktquellen >= 2 && z.sonde && z.sonde.a < 0.06 && 'Am Messpunkt kommen Berg und Tal gleichzeitig an. Die Energie ist nicht weg, sie läuft woanders hin.' },
  },
  {
    id: 'wand', titel: 'Schräge Wand', lam: 1.3, daempf: 0.2,
    regler: { name: 'Einfallswinkel', min: 20, max: 60, schritt: 1, wert: 45, einheit: '°' },
    baue(f, b, th) {
      const a0 = b.La * 0.62, q0 = b.Lq * 0.34, s = Math.sin(rad(th)), c = Math.cos(rad(th)), r = 8;
      wand(f, b, a0 - r * s, q0 - r * c, a0 + r * s, q0 + r * c, 0.3);
      return { quellen: [b.gerade(1.5, q0 - 3, q0 + 3)], sonden: [b.P(a0 - 8 * 0.5, q0 + 8 * 0.866)] };
    },
    theorie(b, th) {
      const a0 = b.La * 0.62, q0 = b.Lq * 0.34, c = Math.cos(rad(2 * th)), s = Math.sin(rad(2 * th)), n = [-Math.cos(rad(th)), Math.sin(rad(th))];
      return {
        teile: [{ art: 'pfeil', p: [b.xy(2, q0), b.xy(a0, q0)] }, { art: 'pfeil', p: [b.xy(a0, q0), b.xy(a0 - 9 * c, q0 + 9 * s)] }, { art: 'linie', p: [b.xy(a0, q0), b.xy(a0 + 6 * n[0], q0 + 6 * n[1])], strich: true },
          { art: 'text', p: b.xy(a0 + 3.4 * Math.cos(rad(180 - th / 2)), q0 + 3.4 * Math.sin(rad(th / 2))), t: `${th}°` }, { art: 'text', p: b.xy(a0 + 3.4 * Math.cos(rad(180 - th * 1.5)), q0 + 3.4 * Math.sin(rad(th * 1.5))), t: `${th}°` }],
        text: `Einfallswinkel = Reflexionswinkel = ${th}°, gemessen zum Lot.`,
      };
    },
    aufgabe: { text: 'Dreh die Wand, bis der reflektierte Strahl den Messpunkt trifft.', pruefe: (z) => z.fest && Math.abs(z.wert - 30) <= 3 && z.sonde && z.sonde.a > 0.2 && 'Bei 30° Einfall knickt der Strahl um 120° ab. Einfallswinkel gleich Reflexionswinkel.' },
  },
  {
    id: 'flach', titel: 'Flaches Wasser', lam: 2, daempf: 0.15,
    varianten: [['kante', 'Kante'], ['linse', 'Linse']],
    regler: { name: 'Einfallswinkel α', min: 0, max: 60, schritt: 1, wert: 40, einheit: '°', nur: 'kante' },
    baue(f, b, al, vari) {
      if (vari === 'linse') { const a = 9, m = b.Lq / 2, h = 6.5; flach(f, b, (x, q) => Math.abs(q - m) < h && Math.abs(x - a) < 2 * (1 - ((q - m) / h) ** 2)); }
      else { const t = Math.tan(rad(al)); flach(f, b, (a, q) => a > b.La * 0.42 + (q - b.Lq / 2) * t); }
      return { quellen: [b.gerade(1.5)], sonden: [] };
    },
    theorie(b, al, lam, vari, verh) {
      if (vari === 'linse') { const fw = 6.5 ** 2 / (2 * 4 * (1 / verh - 1)), F = b.xy(9 + fw, b.Lq / 2); return { teile: [{ art: 'punkt', p: F, t: 'F' }], text: `Dünne Linse gerechnet: Brennweite etwa ${String(Math.round(fw * 10) / 10).replace('.', ',')} cm.` }; }
      const a0 = b.La * 0.42, q0 = b.Lq / 2, c = Math.cos(rad(al)), s = Math.sin(rad(al)), be = brechwinkel(al, verh), n = [c, -s], t = [s, c];
      const d2 = [n[0] * Math.cos(rad(be)) + t[0] * Math.sin(rad(be)), n[1] * Math.cos(rad(be)) + t[1] * Math.sin(rad(be))];
      return {
        teile: [{ art: 'pfeil', p: [b.xy(a0 - 8, q0), b.xy(a0, q0)] }, { art: 'pfeil', p: [b.xy(a0, q0), b.xy(a0 + 8 * d2[0], q0 + 8 * d2[1])] },
          { art: 'linie', p: [b.xy(a0 - 5 * n[0], q0 - 5 * n[1]), b.xy(a0 + 5 * n[0], q0 + 5 * n[1])], strich: true },
          { art: 'text', p: b.xy(a0 - 4 * Math.cos(rad(al / 2)), q0 + 4 * Math.sin(rad(al / 2)) + 0.5), t: `α ${al}°` }, { art: 'text', p: b.xy(a0 + 6 * Math.cos(rad(al - be / 2)), q0 - 6 * Math.sin(rad(al - be / 2)) - 0.7), t: `β ${Math.round(be)}°` }],
        text: `sin α : sin β = c₁ : c₂ = ${String(Math.round((1 / verh) * 100) / 100).replace('.', ',')}`,
      };
    },
    aufgabe: {
      kante: { text: 'Stell α so ein, dass die Welle im flachen Teil unter β = 30° weiterläuft.', pruefe: (z) => Math.abs(brechwinkel(z.wert, z.verh) - 30) < 0.8 && 'Gebrochen wird zum Lot hin, weil die Welle im Flachen langsamer ist.' },
      linse: { text: 'Such mit dem Messpunkt die Stelle, an der die Linse die Welle bündelt.', pruefe: (z) => z.sonde && z.sonde.a > 0.82 && z.laengs(z.sonde) > 12 && 'In der Mitte ist der Weg durchs Flache am längsten. So wird die Front gekrümmt und läuft zusammen.' },
    },
  },
  {
    id: 'spiegel', titel: 'Hohlspiegel', lam: 1.2, daempf: 0.2,
    regler: { name: 'Brennweite f', min: 4, max: 11, schritt: 0.5, wert: 7, einheit: 'cm' },
    baue(f, b, fw) {
      const m = b.Lq / 2, h = Math.min(8.5, b.Lq * 0.44), a = (q) => b.La - 2 - (q - m) ** 2 / (4 * fw);
      for (let q = m - h; q < m + h - 0.01; q += 0.5) wand(f, b, a(q), q, a(Math.min(m + h, q + 0.5)), Math.min(m + h, q + 0.5), 0.3);
      return { quellen: [b.gerade(1.2, -4, b.Lq + 4, { takt: true })], sonden: [] };
    },
    theorie(b, fw) { return { teile: [{ art: 'punkt', p: b.xy(b.La - 2 - fw, b.Lq / 2), t: 'F' }], text: 'Parabel: Alle Wege von der geraden Front über den Spiegel zu F sind gleich lang.' }; },
    aufgabe: { text: 'Setz den Messpunkt in den Brennpunkt.', pruefe: (z) => z.sonde && Math.abs(z.laengs(z.sonde) - (z.La - 2 - z.wert)) < 1 && Math.abs(z.quer(z.sonde) - z.Lq / 2) < 1 && z.sonde.a > 0.3 && 'Hier treffen alle Teile der gespiegelten Front gleichzeitig ein.' },
  },
  {
    id: 'hafen', titel: 'Hafen', lam: 2, daempf: 0.35,
    regler: { name: 'Einfahrt', min: 1, max: 8, schritt: 0.2, wert: 4, einheit: 'cm' },
    baue(f, b, w) {
      const a = b.La * 0.42, e = b.La - 3, m = b.Lq * 0.4;
      sperre(f, b, a, [[m - w / 2, m + w / 2]]);
      wand(f, b, e, 1.5, e, b.Lq - 1.5, 0.35); wand(f, b, a, 1.5, e, 1.5); wand(f, b, a, b.Lq - 1.5, e, b.Lq - 1.5);
      wand(f, b, e, b.Lq * 0.68, e - 4, b.Lq * 0.68, 0.3);
      return { quellen: [b.gerade(1.5)], sonden: [b.P(b.La * 0.76, m)] };
    },
    aufgabe: { text: 'Mal Wände, bis das Boot am Messpunkt fast ruhig liegt.', pruefe: (z) => z.fest && z.gemalt && z.sonde && z.vorher > 0.08 && z.sonde.a < z.vorher * 0.3 && 'So schützt eine Mole: Wo die Welle nur durch Beugung hinkommt, bleibt wenig übrig.' },
  },
  {
    id: 'doppler', titel: 'Doppler', lam: 1.6, daempf: 0.25,
    regler: { name: 'Tempo der Quelle', min: 0, max: 1.5, schritt: 0.05, wert: 0.5, einheit: '· c', live: true },
    baue(f, b, v) {
      const m = b.Lq / 2;
      return { quellen: [b.punkt(3, m, { v, richtung: b.quer ? 0 : 90, bahn: b.La - 11, fahrt: true })], sonden: [b.P(b.La - 6.5, m - 1.5), b.P(1.6, m - 1.5)] };
    },
    theorie(b, v, lam) {
      const fq = C / lam, z = (x) => String(Math.round(x * 10) / 10).replace('.', ',');
      if (v > 1) return { teile: [], kegel: Math.asin(1 / v), text: `Kegel mit sin μ = c : v, also μ = ${Math.round((Math.asin(1 / v) * 180) / Math.PI)}°.` };
      return { teile: [], text: v ? `Vorn f' = f : (1 − v/c) = ${v < 0.999 ? z(fq / (1 - v)) : '∞'} Hz, hinten f' = f : (1 + v/c) = ${z(fq / (1 + v))} Hz.` : 'Ruhende Quelle: vorn und hinten dieselbe Frequenz.' };
    },
    aufgabe: { text: 'Lass die Quelle schneller fahren als ihre Wellen.', pruefe: (z) => z.wert > 1.05 && 'Die Quelle überholt ihre eigenen Wellen. Die Fronten bilden einen Kegel, wie beim Überschallknall.' },
  },
];
