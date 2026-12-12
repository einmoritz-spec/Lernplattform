// Trainer: Grafisches Aufleiten – vom Graphen von f auf Eigenschaften der Stammfunktion F schließen

import { Polynom } from '../../core/polynom.js';
import { Bruch } from '../../core/bruch.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, mengeTex, pruefeMenge } from '../gemeinsam.js';

export const titel = 'Grafisches Aufleiten';
export const stufen = ['leicht', 'mittel', 'schwer'];

const stamm = (p) => new Polynom([0, ...p.k.map((c, i) => c.div(i + 1))]);

export function neueAufgabe(stufe) {
  const doppelt = stufe === 'schwer' && Math.random() < 0.4;
  const k = wahl([1, -1, 0.5, -0.5]);
  let p, q;
  do { p = zufall(-4, 2); q = doppelt ? p : p + zufall(2, 5); } while (q > 4);
  const f = new Polynom([p * q, -(p + q), 1]).mal(Bruch.ausDezimal(k));
  const F = stamm(f), C = -F.wert((p + q) / 2);
  const ex = doppelt ? [] : [p, q].map((x) => new Bruch(x));
  const wp = [Bruch.ausDezimal((p + q) / 2)];
  // Art der Extremstellen: Vorzeichenwechsel von f
  const art = (x) => (f.wert(x - 0.01) > 0 ? 'hoch' : 'tief');
  const fertig = [], gez = new Set();
  const S = {
    ex: () => ({
      id: 'ex', titel: 'Extremstellen von F',
      frage: 'An welchen Stellen hat \\(F\\) Extremstellen? Lies am Graphen von \\(f = F\'\\) ab.',
      eingabe: { art: 'menge', v: 'x' },
      pruefe: (w) => pruefeMenge(w, ex, () => (doppelt && !w.keine ? 'f berührt die x-Achse nur – kein Vorzeichenwechsel, also kein Extremum (Sattelpunkt).' : null)),
      tipps: ['Extremstellen von \\(F\\): Nullstellen von \\(f\\) mit Vorzeichenwechsel.'],
      loesung: doppelt ? 'keine – \\(f\\) wechselt das Vorzeichen nicht' : mengeTex(ex), loesungWert: true, zusammenfassung: () => (doppelt ? 'keine Extremstellen (Sattelstelle)' : mengeTex(ex)),
    }),
    art: () => ({
      id: 'art', titel: 'Hoch- oder Tiefpunkt?',
      frage: 'Wechselt \\(f\\) von + nach − (Hochpunkt) oder von − nach + (Tiefpunkt)?',
      eingabe: { art: 'reihen', reihen: ex.map((x) => ({ label: `\\(x = ${x.tex()}\\)`, optionen: [{ id: 'hoch', text: 'Hochpunkt' }, { id: 'tief', text: 'Tiefpunkt' }] })) },
      pruefe: (w) => (ex.every((x, i) => w[i] === art(x.wert)) ? { ok: true, wert: w } : { ok: false, hinweis: '\\(f > 0\\) heißt: \\(F\\) steigt. Steigt \\(F\\) erst und fällt dann, ist dort ein Hochpunkt.' }),
      tipps: ['Wo \\(f\\) oberhalb der x-Achse liegt, steigt \\(F\\).'],
      loesung: ex.map((x) => `\\(x = ${x.tex()}\\): ${art(x.wert) === 'hoch' ? 'Hochpunkt' : 'Tiefpunkt'}`).join(', '), loesungWert: Object.fromEntries(ex.map((x, i) => [i, art(x.wert)])),
      zusammenfassung: () => ex.map((x) => `\\(x = ${x.tex()}\\): ${art(x.wert) === 'hoch' ? 'HP' : 'TP'}`).join(', '),
    }),
    wp: () => ({
      id: 'wp', titel: 'Wendestellen von F',
      frage: 'Wo hat \\(F\\) eine Wendestelle?',
      eingabe: { art: 'menge', v: 'x' },
      pruefe: (w) => pruefeMenge(w, wp),
      tipps: ['Wendestellen von \\(F\\) = Extremstellen von \\(f\\) (dort ist \\(F\'\' = f\' = 0\\)).'],
      loesung: mengeTex(wp), loesungWert: true, zusammenfassung: () => mengeTex(wp),
    }),
    mono: () => ({
      id: 'mono', titel: 'Monotonie von F',
      frage: `Wie verhält sich \\(F\\) im Intervall \\(x > ${q}\\)?`,
      eingabe: { art: 'auswahl', optionen: [{ id: 'steigt', text: '\\(F\\) steigt' }, { id: 'faellt', text: '\\(F\\) fällt' }] },
      pruefe: (w) => (w === (f.wert(q + 1) > 0 ? 'steigt' : 'faellt') ? { ok: true, wert: w } : { ok: false, hinweis: 'Liegt \\(f\\) dort über oder unter der x-Achse?' }),
      tipps: ['\\(f > 0 \\Rightarrow F\\) steigt.'],
      loesung: f.wert(q + 1) > 0 ? '\\(f > 0\\), also steigt \\(F\\)' : '\\(f < 0\\), also fällt \\(F\\)', loesungWert: f.wert(q + 1) > 0 ? 'steigt' : 'faellt',
      zusammenfassung: (w) => `für \\(x > ${q}\\) ${w === 'steigt' ? 'steigt' : 'fällt'} \\(F\\)`,
    }),
  };
  const reihe = stufe === 'leicht' ? ['ex', 'art'] : stufe === 'mittel' ? ['ex', 'art', 'wp'] : doppelt ? ['ex', 'wp', 'mono'] : ['ex', 'art', 'wp', 'mono'];
  const bild = () => ({
    funktionen: [{ f: (x) => f.wert(x), farbe: FARBEN[0] }, ...(fertig.length && fertig.every((x) => gez.has(x)) && reihe.every((x) => gez.has(x)) ? [{ f: (x) => F.wert(x) + C, farbe: FARBEN[1], gestrichelt: true }] : [])],
    kreuze: gez.has('ex') ? ex.map((x) => ({ x: x.wert, y: 0 })) : [],
  });
  return {
    text: 'Abgebildet ist der Graph von \\(f\\). \\(F\\) ist eine Stammfunktion von \\(f\\) (also \\(F\' = f\\)).', tex: null,
    grafik: { ...bild(), mitte: { x: (p + q) / 2, y: 0 }, einheiten: { x: 12, y: 10 } }, werte: { f, ex, wp, doppelt, art, p, q },
    nachSchritt: (sid) => { gez.add(sid); return bild(); },
    naechster() { const id = reihe.find((x) => !fertig.includes(x)); if (!id) return null; fertig.push(id); return S[id](); },
  };
}

export { nichtNull };
