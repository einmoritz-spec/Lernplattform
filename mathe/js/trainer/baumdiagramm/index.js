// Trainer: Baumdiagramm und Pfadregeln (Urne mit und ohne Zurücklegen)

import { Bruch } from '../../core/bruch.js';
import { FARBEN } from '../../ui/grafik.js';
import { zufall } from '../gemeinsam.js';
import { zahlTeil, teilAufgabe } from '../potenzen/gemeinsam.js';

export const titel = 'Baumdiagramm';
export const stufen = ['leicht', 'mittel', 'schwer'];

const B = (z, n) => new Bruch(z, n);
const txt = (b) => (b.n === 1 ? `${b.z}` : `${b.z}/${b.n}`);

export function neueAufgabe(stufe) {
  const r = zufall(2, 6), b = zufall(2, 6), N = r + b;
  const mit = stufe === 'leicht';
  const p1 = { r: B(r, N), b: B(b, N) };
  const p2 = mit ? { rr: B(r, N), rb: B(b, N), br: B(r, N), bb: B(b, N) } : { rr: B(r - 1, N - 1), rb: B(b, N - 1), br: B(r, N - 1), bb: B(b - 1, N - 1) };
  const pfad = { rr: p1.r.mul(p2.rr), rb: p1.r.mul(p2.rb), br: p1.b.mul(p2.br), bb: p1.b.mul(p2.bb) };
  const genauEine = pfad.rb.add(pfad.br), mindEine = B(1, 1).sub(pfad.bb), gleich = pfad.rr.add(pfad.bb);
  const loes = (x) => `${x.tex()} \\approx ${x.wert.toFixed(3).replace('.', '{,}')}`;
  const teile = [
    zahlTeil({ titel: 'Zweimal rot', frage: 'Wie wahrscheinlich ist es, zweimal Rot zu ziehen?', tex: 'P(rr)', soll: pfad.rr.wert, tol: 6e-4, tipps: ['1. Pfadregel: entlang des Pfades multiplizieren.', `\\(${p1.r.tex()} \\cdot ${p2.rr.tex()}\\)`], loesung: `${p1.r.tex()} \\cdot ${p2.rr.tex()} = ${loes(pfad.rr)}`, falsch: mit ? [] : [{ wert: p1.r.mul(p1.r).wert, hinweis: 'Ohne Zurücklegen: Beim zweiten Zug ist eine rote Kugel weniger drin.' }] }),
    zahlTeil({ titel: 'Genau eine rote', frage: 'Wie wahrscheinlich ist genau eine rote Kugel?', tex: 'P', soll: genauEine.wert, tol: 6e-4, tipps: ['Zwei Pfade: rot–blau und blau–rot. 2. Pfadregel: Pfade addieren.'], loesung: `${pfad.rb.tex()} + ${pfad.br.tex()} = ${loes(genauEine)}`, falsch: [{ wert: pfad.rb.wert, hinweis: 'Es gibt zwei passende Pfade: rot–blau und blau–rot.' }] }),
    zahlTeil({ titel: 'Mindestens eine rote', frage: 'Wie wahrscheinlich ist mindestens eine rote Kugel?', tex: 'P', soll: mindEine.wert, tol: 6e-4, tipps: ['Gegenereignis: keine rote, also zweimal blau.', `\\(1 - P(bb)\\)`], loesung: `1 - ${pfad.bb.tex()} = ${loes(mindEine)}`, falsch: [{ wert: genauEine.wert, hinweis: '„Mindestens eine“ schließt auch zweimal Rot ein.' }] }),
  ];
  if (stufe === 'schwer') teile.push(zahlTeil({ titel: 'Gleiche Farbe', frage: 'Wie wahrscheinlich sind beide Kugeln gleichfarbig?', tex: 'P', soll: gleich.wert, tol: 6e-4, tipps: ['Pfade rr und bb addieren.'], loesung: `${pfad.rr.tex()} + ${pfad.bb.tex()} = ${loes(gleich)}` }));
  const A = teilAufgabe(`In einer Urne liegen ${r} rote und ${b} blaue Kugeln. Es werden nacheinander zwei Kugeln ${mit ? 'mit' : 'ohne'} Zurücklegen gezogen.`, teile);

  // Baumdiagramm
  const gez = new Set();
  const K = { w: [0, 0], r: [4, 3], b: [4, -3], rr: [9, 4.5], rb: [9, 1.5], br: [9, -1.5], bb: [9, -4.5] };
  const farbe = (k) => (k.endsWith('r') ? FARBEN[1] : FARBEN[0]);
  const bild = () => {
    const zweiteSichtbar = mit || gez.size > 0 || stufe === 'mittel';
    const polygone = [], texte = [];
    const kante = (a, z, wkt, sichtbar) => {
      polygone.push({ punkte: [K[a], K[z]], farbe: '#94a3b8', fuellen: false, breite: 1.8 });
      const m = [(K[a][0] + K[z][0]) / 2, (K[a][1] + K[z][1]) / 2 + 0.55];
      texte.push({ x: m[0], y: m[1], text: sichtbar ? txt(wkt) : '?', farbe: sichtbar ? '#334155' : '#e11d48', size: 13 });
    };
    kante('w', 'r', p1.r, true); kante('w', 'b', p1.b, true);
    for (const k of ['rr', 'rb', 'br', 'bb']) kante(k[0], k, p2[k], zweiteSichtbar || stufe !== 'schwer');
    for (const k of ['r', 'b']) texte.push({ x: K[k][0], y: K[k][1], text: k === 'r' ? 'rot' : 'blau', farbe: farbe(k), size: 13 });
    for (const k of ['rr', 'rb', 'br', 'bb']) texte.push({ x: K[k][0] + 0.9, y: K[k][1], text: k.replace(/r/g, 'R').replace(/b/g, 'B'), farbe: '#0f172a', size: 13 });
    if (gez.size) for (const k of ['rr', 'rb', 'br', 'bb']) texte.push({ x: K[k][0] + 3, y: K[k][1], text: txt(pfad[k]), farbe: '#475569', size: 12 });
    return { polygone, texte, raster: false, funktionen: [] };
  };
  return {
    ...A,
    grafik: { ...bild(), mitte: { x: 6.3, y: 0 }, einheiten: { x: 16.5, y: 11 } },
    nachSchritt: (sid) => { gez.add(sid); const x = bild(); return { polygone: x.polygone, texte: x.texte }; },
    werte: { ...A.werte, r, b, pfad },
  };
}
