// Trainer: Lineare Funktionen – Steigung ablesen, Geradengleichung, Schnittpunkt
// Drei Module teilen sich diese Datei: steigung.js, geradengleichung.js, schnittpunkt.js

import { Bruch } from '../../core/bruch.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, zahlWert, termGleich, T } from '../gemeinsam.js';

const B = (z, n = 1) => new Bruch(z, n);
const zg = (e, b) => { const v = zahlWert(e); return Number.isFinite(v) && Math.abs(v - b.wert) < 1e-6; };
export const gTex = (m, n, name = 'f') => {
  const mT = m.eq(1) ? '' : m.eq(-1) ? '-' : m.tex();
  const nT = n.null ? '' : ` ${n.wert < 0 ? '-' : '+'} ${n.abs().tex()}`;
  return `${name}(x) = ${m.null ? n.tex() : `${mT}x${nT}`}`;
};
const gText = (m, n) => `(${m.text().replace('−', '-')})*x+(${n.text().replace('−', '-')})`;
const pT = (x, y, name = 'P') => `${name}\\left(${T(x)} \\mid ${T(y)}\\right)`;

function steigungsBild(m, n, x1, schritt) {
  // Steigungsdreieck ab (x1 | f(x1)) mit Δx = schritt
  const y1 = m.mul(x1).add(n).wert, x2 = x1 + schritt, y2 = m.mul(x2).add(n).wert;
  return {
    polygone: [{ punkte: [[x1, y1], [x2, y1], [x2, y2]], farbe: FARBEN[1], fuellen: true, breite: 2 }],
    texte: [{ x: (x1 + x2) / 2, y: y1 - (y2 > y1 ? 0.45 : -0.45), text: `${schritt}`, farbe: FARBEN[1], size: 13 }, { x: x2 + 0.45, y: (y1 + y2) / 2, text: `${String(+(y2 - y1).toFixed(2)).replace('.', ',')}`, farbe: FARBEN[1], size: 13 }],
  };
}

const mSchritt = (m, tipp, weg = '') => ({
  id: 'm', titel: 'Steigung', _soll: [m.wert],
  frage: 'Wie groß ist die Steigung \\(m\\)?',
  eingabe: { art: 'felder', felder: [{ name: 'm', label: 'm =', vorschau: false }] },
  pruefe: (w) => {
    if (zg(w.m, m)) return { ok: true };
    const v = zahlWert(w.m);
    if (Math.abs(v + m.wert) < 1e-6) return { ok: false, hinweis: 'Vorzeichen: Fällt die Gerade von links nach rechts, ist \\(m\\) negativ.' };
    if (!m.null && Math.abs(v - 1 / m.wert) < 1e-6) return { ok: false, hinweis: '\\(m = \\frac{\\Delta y}{\\Delta x}\\) – hoch durch rüber, nicht umgekehrt.' };
    return { ok: false, hinweis: tipp };
  },
  tipps: ['\\(m = \\frac{\\Delta y}{\\Delta x}\\): Wie viele Kästchen hoch/runter pro Kästchen nach rechts?', tipp],
  loesung: `\\(m = ${weg}${T(m)}\\)`, loesungWert: true, zusammenfassung: () => `\\(m = ${T(m)}\\)`,
});
const nSchritt = (n, tipp, weg = '') => ({
  id: 'n', titel: 'y-Achsenabschnitt', _soll: [n.wert],
  frage: 'Wo schneidet die Gerade die y-Achse?',
  eingabe: { art: 'felder', felder: [{ name: 'n', label: 'n =', vorschau: false }] },
  pruefe: (w) => (zg(w.n, n) ? { ok: true } : { ok: false, hinweis: tipp }),
  tipps: [tipp],
  loesung: `\\(${weg ? `${weg} \\Rightarrow ` : ''}n = ${T(n)}\\)`, loesungWert: true, zusammenfassung: () => `\\(n = ${T(n)}\\)`,
});
const fSchritt = (m, n) => ({
  id: 'f', titel: 'Funktionsgleichung', _antwort: { f: gText(m, n) },
  frage: 'Gib die Funktionsgleichung an.',
  eingabe: { art: 'felder', felder: [{ name: 'f', label: 'f(x) =', breit: true }] },
  pruefe: (w) => (termGleich(w.f, gText(m, n)) ? { ok: true } : { ok: false, hinweis: '\\(f(x) = m \\cdot x + n\\)' }),
  tipps: ['\\(f(x) = m \\cdot x + n\\)'],
  loesung: `\\(${gTex(m, n)}\\)`, loesungWert: true, zusammenfassung: () => `\\(${gTex(m, n)}\\)`,
});

function ablauf(reihe, S, rest) {
  const fertig = [];
  return { ...rest, naechster() { const id = reihe.find((x) => !fertig.includes(x)); if (!id) return null; fertig.push(id); return S[id](); } };
}

// ---------- Steigung ablesen ----------
export function steigungAufgabe(stufe) {
  const q = stufe === 'leicht' ? 1 : wahl([2, 3]);
  let p; do p = nichtNull(-3 * q, 3 * q); while (stufe !== 'leicht' && p % q === 0);
  const m = B(p, q);
  let k; do k = zufall(-3 * q, 3 * q); while (stufe === 'schwer' && k % q === 0);
  const n = stufe === 'schwer' ? B(k, q) : B(zufall(-4, 4));
  // zwei Gitterpunkte auf der Geraden
  let x1 = null;
  for (const x of [-1, -2, 1, -3, 2, -4, 3, -5, 4, -6, 0]) { const y = m.mul(x).add(n), y2 = m.mul(x + q).add(n); if (y.n === 1 && Math.abs(y.wert) <= 6 && Math.abs(y2.wert) <= 6) { x1 = x; break; } }
  if (x1 === null || (stufe !== 'schwer' && x1 === 0 && false)) return steigungAufgabe(stufe);
  const y1 = m.mul(x1).add(n), x2 = x1 + q, y2 = m.mul(x2).add(n);
  const punkte = [{ x: x1, y: y1.wert, farbe: FARBEN[5], label: 'P' }, { x: x2, y: y2.wert, farbe: FARBEN[5], label: 'Q' }];
  const gez = new Set();
  const bild = () => ({
    funktionen: [{ f: (x) => m.wert * x + n.wert, farbe: FARBEN[0] }],
    punkte: stufe !== 'leicht' ? punkte : [],
    ...(gez.has('m') ? steigungsBild(m, n, x1, q) : { polygone: [], texte: [] }),
  });
  const reihe = stufe === 'schwer' ? ['m', 'n', 'f'] : ['n', 'm', 'f'];
  const S = {
    m: () => mSchritt(m, stufe === 'leicht' ? 'Vom y-Achsenabschnitt aus 1 nach rechts und zählen, wie weit es hoch oder runter geht.' : `Von \\(P\\) nach \\(Q\\): \\(\\Delta x = ${q}\\), \\(\\Delta y = ${T(y2.sub(y1))}\\).`),
    n: () => (stufe === 'schwer'
      ? { ...nSchritt(n, `Setze \\(${pT(x1, y1)}\\) in \\(y = ${T(m)}x + n\\) ein.`), frage: 'Der y-Achsenabschnitt ist nicht genau ablesbar. Berechne ihn mit einem Punkt.' }
      : nSchritt(n, 'Lies den Schnittpunkt mit der y-Achse ab (\\(x = 0\\)).')),
    f: () => fSchritt(m, n),
  };
  return ablauf(reihe, S, {
    text: stufe === 'leicht' ? 'Lies die Funktionsgleichung der Geraden ab.' : 'Bestimme die Funktionsgleichung der Geraden. \\(P\\) und \\(Q\\) liegen auf Gitterpunkten.',
    tex: null, werte: { m, n, x1, y1, x2, y2 },
    grafik: { ...bild(), mitte: { x: 0, y: 0 }, einheiten: { x: 14, y: 14 } },
    nachSchritt: (sid) => { gez.add(sid); return bild(); },
  });
}

// ---------- Geradengleichung aufstellen ----------
export function geradenAufgabe(stufe) {
  const gez = new Set();
  let m, n, text, tex, S, reihe, punkte;
  if (stufe === 'leicht') {
    m = B(nichtNull(-4, 4), wahl([1, 1, 2])); const x1 = nichtNull(-3, 3) * (m.n), y1 = B(zufall(-5, 5));
    n = y1.sub(m.mul(x1));
    text = 'Bestimme die Gleichung der Geraden mit der Steigung \\(m\\) durch den Punkt \\(P\\).';
    tex = [`m = ${T(m)}`, pT(x1, y1)];
    punkte = [{ x: x1, y: y1.wert, farbe: FARBEN[5], label: 'P' }];
    const einsetzen = `${T(y1)} = ${T(m)} \\cdot ${x1 < 0 ? `(${x1})` : x1} + n`;
    S = { n: () => nSchritt(n, `\\(${einsetzen}\\) nach \\(n\\) umstellen.`, einsetzen), f: () => fSchritt(m, n) };
    S.n = ((alt) => () => ({ ...alt(), frage: 'Setze den Punkt in \\(y = mx + n\\) ein und bestimme \\(n\\).' }))(S.n);
    reihe = ['n', 'f'];
  } else if (stufe === 'mittel') {
    let x1, x2, y1, y2;
    do { x1 = zufall(-5, 3); x2 = x1 + zufall(1, 5); y1 = zufall(-5, 5); y2 = zufall(-5, 5); } while (y1 === y2);
    m = B(y2 - y1, x2 - x1); n = B(y1).sub(m.mul(x1));
    text = 'Bestimme die Gleichung der Geraden durch die Punkte \\(P\\) und \\(Q\\).';
    tex = [pT(x1, y1), pT(x2, y2, 'Q')];
    punkte = [{ x: x1, y: y1, farbe: FARBEN[5], label: 'P' }, { x: x2, y: y2, farbe: FARBEN[5], label: 'Q' }];
    S = {
      m: () => ({ ...mSchritt(m, `\\(m = \\frac{${y2} - ${y1 < 0 ? `(${y1})` : y1}}{${x2} - ${x1 < 0 ? `(${x1})` : x1}}\\)`), frage: 'Berechne die Steigung aus den beiden Punkten.', loesung: `\\(m = \\frac{${y2} - ${y1 < 0 ? `(${y1})` : y1}}{${x2} - ${x1 < 0 ? `(${x1})` : x1}} = ${T(m)}\\)` }),
      n: () => ({ ...nSchritt(n, `Setze \\(P\\) ein: \\(${y1} = ${T(m)} \\cdot ${x1 < 0 ? `(${x1})` : x1} + n\\)`, `${y1} = ${T(m)} \\cdot ${x1 < 0 ? `(${x1})` : x1} + n`), frage: 'Setze einen Punkt ein und bestimme \\(n\\).' }),
      f: () => fSchritt(m, n),
    };
    reihe = ['m', 'n', 'f'];
  } else {
    const m0 = B(nichtNull(-3, 3), wahl([1, 2])), n0 = B(zufall(-3, 3));
    const senkrecht = Math.random() < 0.5;
    m = senkrecht ? B(-1).div(m0) : m0;
    const x1 = nichtNull(-3, 3) * m.n, y1 = B(zufall(-4, 4));
    n = y1.sub(m.mul(x1));
    if (Math.abs(n.wert) > 7) return geradenAufgabe(stufe);
    text = `Die Gerade \\(h\\) verläuft ${senkrecht ? 'senkrecht' : 'parallel'} zu \\(g\\) durch den Punkt \\(P\\). Bestimme ihre Gleichung.`;
    tex = [gTex(m0, n0, 'g'), pT(x1, y1)];
    punkte = [{ x: x1, y: y1.wert, farbe: FARBEN[5], label: 'P' }];
    S = {
      m: () => ({
        ...mSchritt(m, senkrecht ? '\\(m_h = -\\frac{1}{m_g}\\)' : 'Parallele Geraden haben dieselbe Steigung.'),
        frage: 'Welche Steigung hat \\(h\\)?',
        pruefe: (w) => {
          if (zg(w.m, m)) return { ok: true };
          const v = zahlWert(w.m);
          if (senkrecht && Math.abs(v - m0.wert) < 1e-6) return { ok: false, hinweis: 'Das ist die Steigung von \\(g\\). Senkrecht: \\(m_h = -\\frac{1}{m_g}\\).' };
          if (senkrecht && Math.abs(v - 1 / m0.wert) < 1e-6) return { ok: false, hinweis: 'Kehrwert stimmt, aber das Vorzeichen muss sich auch umdrehen.' };
          return { ok: false, hinweis: senkrecht ? '\\(m_g \\cdot m_h = -1\\)' : 'Parallel: gleiche Steigung.' };
        },
      }),
      n: () => ({ ...nSchritt(n, `\\(${T(y1)} = ${T(m)} \\cdot ${x1 < 0 ? `(${x1})` : x1} + n\\)`, `${T(y1)} = ${T(m)} \\cdot ${x1 < 0 ? `(${x1})` : x1} + n`), frage: 'Setze \\(P\\) ein und bestimme \\(n\\).' }),
      f: () => ({ ...fSchritt(m, n), loesung: `\\(${gTex(m, n, 'h')}\\)`, zusammenfassung: () => `\\(${gTex(m, n, 'h')}\\)`, eingabe: { art: 'felder', felder: [{ name: 'f', label: 'h(x) =', breit: true }] } }),
    };
    reihe = ['m', 'n', 'f'];
    const g0 = { f: (x) => m0.wert * x + n0.wert, farbe: FARBEN[2] };
    const bild = () => ({ funktionen: [g0, ...(gez.has('f') ? [{ f: (x) => m.wert * x + n.wert, farbe: FARBEN[0] }] : [])], punkte });
    return ablauf(reihe, S, { text, tex, werte: { m, n }, grafik: { ...bild(), mitte: { x: 0, y: 0 }, einheiten: { x: 14, y: 14 } }, nachSchritt: (sid) => { gez.add(sid); return bild(); } });
  }
  const bild = () => ({ funktionen: gez.has('f') ? [{ f: (x) => m.wert * x + n.wert, farbe: FARBEN[0] }] : [], punkte });
  return ablauf(reihe, S, { text, tex, werte: { m, n }, grafik: { ...bild(), mitte: { x: 0, y: 0 }, einheiten: { x: 14, y: 14 } }, nachSchritt: (sid) => { gez.add(sid); return bild(); } });
}

// ---------- Schnittpunkt zweier Geraden ----------
export function schnittAufgabe(stufe) {
  const gez = new Set();
  const parallel = stufe === 'schwer' && Math.random() < 0.3;
  let m1, m2, n1, n2, xs, ys;
  for (;;) {
    const q = stufe === 'leicht' ? 1 : wahl([1, 2]);
    m1 = B(nichtNull(-3, 3), q); m2 = parallel ? m1 : B(nichtNull(-3, 3), stufe === 'leicht' ? 1 : wahl([1, 2]));
    if (!parallel && m1.eq(m2)) continue;
    xs = B(nichtNull(-4, 4)); ys = B(zufall(-4, 4));
    if (stufe === 'schwer' && !parallel) xs = B(zufall(-7, 7), 2);
    n1 = ys.sub(m1.mul(xs)); n2 = parallel ? n1.add(nichtNull(-3, 3)) : ys.sub(m2.mul(xs));
    if (Math.abs(n1.wert) > 9 || Math.abs(n2.wert) > 9) continue;
    break;
  }
  const S = {
    art: () => ({
      id: 'art', titel: 'Gibt es einen Schnittpunkt?', _soll: parallel ? 'nein' : 'ja',
      frage: 'Vergleiche die Steigungen.',
      eingabe: { art: 'auswahl', optionen: [{ id: 'ja', text: 'ja, genau einen' }, { id: 'nein', text: 'nein, die Geraden sind parallel' }] },
      pruefe: (w) => (w === (parallel ? 'nein' : 'ja') ? { ok: true, wert: w } : { ok: false, hinweis: parallel ? 'Gleiche Steigung, verschiedener y-Achsenabschnitt – parallel.' : 'Verschiedene Steigungen – die Geraden schneiden sich.' }),
      tipps: ['Gleiche Steigung bedeutet parallel.'],
      loesung: parallel ? 'nein – parallel, kein Schnittpunkt' : 'ja', loesungWert: parallel ? 'nein' : 'ja',
      zusammenfassung: (w) => (w === 'nein' ? 'parallel – kein Schnittpunkt' : 'verschiedene Steigungen'),
    }),
    x: () => ({
      id: 'x', titel: 'Gleichsetzen', _soll: [xs.wert],
      frage: 'Setze \\(f(x) = g(x)\\) und löse nach \\(x\\).',
      eingabe: { art: 'felder', felder: [{ name: 'x', label: 'x =', vorschau: false }] },
      pruefe: (w) => (zg(w.x, xs) ? { ok: true } : { ok: false, hinweis: `\\(${gTex(m1, n1).replace('f(x) = ', '')} = ${gTex(m2, n2).replace('f(x) = ', '')}\\) – \\(x\\)-Terme auf eine Seite.` }),
      tipps: ['Beide Terme gleichsetzen.', `\\(${gTex(m1.sub(m2), B(0)).replace('f(x) = ', '')} = ${T(n2.sub(n1))}\\)`],
      loesung: `\\(${gTex(m1, n1).replace('f(x) = ', '')} = ${gTex(m2, n2).replace('f(x) = ', '')} \\Rightarrow x = ${T(xs)}\\)`, loesungWert: true, zusammenfassung: () => `\\(x = ${T(xs)}\\)`,
    }),
    y: () => ({
      id: 'y', titel: 'y-Koordinate', _soll: [ys.wert],
      frage: 'Setze \\(x\\) in eine der beiden Gleichungen ein.',
      eingabe: { art: 'felder', felder: [{ name: 'y', label: 'y =', vorschau: false }] },
      pruefe: (w) => (zg(w.y, ys) ? { ok: true } : { ok: false, hinweis: `\\(f(${T(xs)})\\) ausrechnen.` }),
      tipps: [`\\(f(${T(xs)}) = ${T(m1)} \\cdot ${xs.wert < 0 ? `(${T(xs)})` : T(xs)}${n1.null ? '' : ` ${n1.wert < 0 ? '-' : '+'} ${T(n1.abs())}`}\\)`],
      loesung: `\\(y = f(${T(xs)}) = ${T(ys)}\\), also \\(${pT(xs, ys, 'S')}\\)`, loesungWert: true, zusammenfassung: () => `\\(${pT(xs, ys, 'S')}\\)`,
    }),
  };
  const reihe = (c) => (stufe === 'schwer' ? (c.antworten.art === 'nein' ? ['art'] : c.antworten.art ? ['art', 'x', 'y'] : ['art']) : ['x', 'y']);
  const fertig = [];
  // Schnittpunkt bzw. Parallelität würden im Bild sofort sichtbar: Geraden erst nach dem letzten Schritt zeigen
  const bild = () => ({
    funktionen: gez.has(parallel ? 'art' : 'y') ? [{ f: (x) => m1.wert * x + n1.wert, farbe: FARBEN[0] }, { f: (x) => m2.wert * x + n2.wert, farbe: FARBEN[1] }] : [],
    punkte: gez.has('y') ? [{ x: xs.wert, y: ys.wert, farbe: FARBEN[5], label: 'S' }] : [],
  });
  return {
    text: 'Berechne den Schnittpunkt der beiden Geraden.', tex: [gTex(m1, n1, 'f'), gTex(m2, n2, 'g')],
    werte: { m1, m2, n1, n2, xs, ys, parallel },
    grafik: { ...bild(), mitte: { x: 0, y: 0 }, einheiten: { x: 14, y: 14 } },
    nachSchritt: (sid) => { gez.add(sid); return bild(); },
    naechster(c) { const id = reihe(c).find((x) => !fertig.includes(x)); if (!id) return null; fertig.push(id); return S[id](); },
  };
}
