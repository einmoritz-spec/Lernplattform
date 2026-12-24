// Trainer: Parabeln – Scheitelpunkt, Streckfaktor, Scheitelpunktform, quadratische Ergänzung

import { Bruch } from '../../core/bruch.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, zahlWert, termGleich, T } from '../gemeinsam.js';

export const titel = 'Parabeln';
export const stufen = ['leicht', 'mittel', 'schwer'];

const B = (z, n = 1) => new Bruch(z, n);
const zg = (e, b) => { const v = zahlWert(e); return Number.isFinite(v) && Math.abs(v - b.wert) < 1e-6; };
const sTex = (a, d, e) => `${a.eq(1) ? '' : a.eq(-1) ? '-' : a.tex()}(x ${d.wert < 0 ? '+' : '-'} ${d.abs().tex()})^2 ${e.wert < 0 ? '-' : '+'} ${e.abs().tex()}`.replace('(x - 0)', 'x').replace(/ \+ 0$/, '');
const sText = (a, d, e) => `(${a.text().replace('−', '-')})*(x-(${d.text().replace('−', '-')}))^2+(${e.text().replace('−', '-')})`;
const nTex = (a, b, c) => {
  const g = [[a, 'x^2'], [b, 'x'], [c, '']].filter(([k]) => !k.null);
  return g.map(([k, v], i) => `${i ? (k.wert < 0 ? ' - ' : ' + ') : k.wert < 0 ? '-' : ''}${v && k.abs().eq(1) ? '' : k.abs().tex()}${v}`).join('');
};

export const arten = [
  { id: 'ablesen', titel: 'Scheitel ablesen, Streckfaktor' },
  { id: 'berechnen', titel: 'Scheitel berechnen' },
  { id: 'nullstellen', titel: 'Mit Anzahl der Nullstellen' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (!art) art = { leicht: 'ablesen', mittel: 'berechnen', schwer: 'nullstellen' }[stufe];
  const ablesen = art === 'ablesen';
  // ablesen: Graph gegeben; berechnen: Scheitel aus der Normalform; nullstellen: dazu die Anzahl
  let a, d;
  if (ablesen) {
    a = stufe === 'leicht' ? B(wahl([1, -1])) : stufe === 'mittel' ? B(wahl([2, -2, 1, -1]), wahl([1, 2])) : B(...wahl([[3, 1], [-3, 1], [1, 2], [-1, 2], [3, 2], [-3, 2]]));
    d = B(nichtNull(-4, 4));
  } else if (art === 'berechnen') {
    a = stufe === 'schwer' ? B(wahl([2, -2, 3, -1, -3])) : B(1);
    d = stufe === 'mittel' ? B(wahl([-7, -5, -3, -1, 1, 3, 5, 7]), 2) : B(nichtNull(-4, 4));
  } else {
    a = stufe === 'leicht' ? B(wahl([1, -1, 2, -2])) : stufe === 'mittel' ? B(wahl([1, -1])) : B(...wahl([[2, 1], [-2, 1], [3, 1], [-3, 1], [1, 2], [-1, 2]]));
    d = B(nichtNull(-4, 4));
  }
  let e = B(zufall(-5, 5));
  if (art === 'berechnen' && stufe === 'mittel') e = B(4 * zufall(-6, 6) - 1, 4);
  const linsForm = art === 'nullstellen' && stufe === 'leicht'; // Scheitelpunktform schon gegeben
  // Normalform
  const b = a.mul(d).mul(-2), c = a.mul(d).mul(d).add(e);
  const fertig = [], gez = new Set();
  const nst = a.wert * e.wert < 0 ? 2 : e.null ? 1 : 0;
  const S = {
    s: () => ({
      id: 's', titel: 'Scheitelpunkt',
      frage: ablesen || linsForm ? 'Lies den Scheitelpunkt ab.' : a.eq(1) ? 'Bestimme den Scheitelpunkt mit quadratischer Ergänzung.' : 'Bestimme den Scheitelpunkt (Faktor ausklammern, dann quadratisch ergänzen).',
      eingabe: { art: 'felder', kompakt: true, felder: [{ name: 'x', label: 'S\\left(\\right.', nach: '\\mid', vorschau: false }, { name: 'y', nach: '\\left.\\right)', vorschau: false }] },
      pruefe: (w) => {
        if (zg(w.x, d) && zg(w.y, e)) return { ok: true };
        if (zg(w.x, d.neg()) && zg(w.y, e)) return { ok: false, hinweis: '\\((x - d)^2\\): Das Vorzeichen in der Klammer ist umgekehrt.' };
        if (zg(w.x, d)) return { ok: false, hinweis: 'Die x-Koordinate stimmt. Setze sie ein, um y zu bestimmen.' };
        return { ok: false, hinweis: ablesen ? 'Der Scheitelpunkt ist der höchste bzw. tiefste Punkt.' : linsForm ? 'In \\(a(x - x_S)^2 + y_S\\) steht der Scheitel direkt, beachte das Vorzeichen.' : 'Nutze \\(x_S = -\\frac{b}{2a}\\) und setze \\(x_S\\) in \\(f\\) ein.' };
      },
      tipps: ablesen ? ['Suche den höchsten bzw. tiefsten Punkt der Parabel.'] : linsForm ? ['Vergleiche mit \\(a(x - x_S)^2 + y_S\\).'] : a.eq(1)
        ? [`Halbiere die Zahl vor \\(x\\) und quadriere: \\(${T(b.div(2).mul(b.div(2)))}\\) ergänzen und wieder abziehen.`, `\\(x_S = -\\frac{p}{2}\\), dann \\(y_S = f(x_S)\\).`]
        : [`Klammere \\(${T(a)}\\) aus den \\(x\\)-Gliedern aus: \\(${T(a)}\\left(x^2 ${b.div(a).wert < 0 ? '-' : '+'} ${b.div(a).abs().tex()}x\\right)${c.null ? '' : ` ${c.wert < 0 ? '-' : '+'} ${c.abs().tex()}`}\\)`, 'Dann in der Klammer quadratisch ergänzen.'],
      loesung: `\\(S\\left(${T(d)} \\mid ${T(e)}\\right)\\)`, loesungWert: true, zusammenfassung: () => `\\(S\\left(${T(d)} \\mid ${T(e)}\\right)\\)`,
    }),
    a: () => ({
      id: 'a', titel: 'Streckfaktor',
      frage: 'Wie groß ist der Streckfaktor \\(a\\)? Gehe vom Scheitel 1 nach rechts.',
      eingabe: { art: 'felder', felder: [{ name: 'a', label: 'a =', vorschau: false }] },
      pruefe: (w) => (zg(w.a, a) ? { ok: true } : zg(w.a, a.neg()) ? { ok: false, hinweis: 'Nach unten geöffnet heißt \\(a < 0\\).' } : { ok: false, hinweis: 'Um wie viel geht es vom Scheitel aus 1 nach rechts hoch oder runter?' }),
      tipps: ['Vom Scheitel 1 nach rechts: Die Höhendifferenz ist \\(a\\).', 'Nach oben geht es positiv, nach unten negativ.'],
      loesung: `\\(a = ${T(a)}\\)`, loesungWert: true, zusammenfassung: () => `\\(a = ${T(a)}\\)`,
    }),
    form: () => ({
      id: 'form', titel: 'Scheitelpunktform',
      frage: 'Gib die Funktionsgleichung in Scheitelpunktform an.',
      eingabe: { art: 'felder', felder: [{ name: 'f', label: 'f(x) =', breit: true }] },
      pruefe: (w) => {
        if (!termGleich(w.f, sText(a, d, e))) return { ok: false, hinweis: '\\(f(x) = a(x - x_S)^2 + y_S\\)' };
        if (!/\(/.test(w.f)) return { ok: false, hinweis: 'Gleichwertig – aber gesucht ist die Scheitelpunktform mit Klammer.' };
        return { ok: true };
      },
      tipps: ['\\(f(x) = a(x - x_S)^2 + y_S\\)'],
      loesung: `\\(f(x) = ${sTex(a, d, e)}\\)`, loesungWert: true, zusammenfassung: () => `\\(f(x) = ${sTex(a, d, e)}\\)`,
    }),
    nst: () => ({
      id: 'nst', titel: 'Anzahl der Nullstellen',
      frage: 'Wie viele Nullstellen hat die Parabel? (Öffnung und Lage des Scheitels genügen.)',
      eingabe: { art: 'auswahl', optionen: [{ id: '0', text: 'keine' }, { id: '1', text: 'eine' }, { id: '2', text: 'zwei' }] },
      pruefe: (w) => (+w === nst ? { ok: true, wert: w } : { ok: false, hinweis: 'Liegt der Scheitel über oder unter der x-Achse – und wohin ist die Parabel geöffnet?' }),
      tipps: ['Nach oben geöffnet und Scheitel unter der x-Achse → zwei Nullstellen.'],
      loesung: ['keine', 'eine', 'zwei'][nst], loesungWert: String(nst), zusammenfassung: () => `${['keine', 'eine', 'zwei'][nst]} Nullstelle${nst === 1 ? '' : 'n'}`,
    }),
  };
  const reihe = ablesen ? ['s', 'a', 'form'] : art === 'berechnen' ? ['s', 'form'] : linsForm ? ['s', 'nst'] : ['s', 'form', 'nst'];
  const zeigeGraph = () => ablesen || gez.has(linsForm ? 'nst' : 'form');
  const bild = () => ({ funktionen: zeigeGraph() ? [{ f: (x) => a.wert * (x - d.wert) ** 2 + e.wert, farbe: FARBEN[0] }] : [], punkte: gez.has('s') ? [{ x: d.wert, y: e.wert, farbe: FARBEN[1], label: 'S' }] : [] });
  return {
    text: ablesen ? 'Bestimme die Funktionsgleichung der Parabel.' : linsForm ? 'Wie viele Nullstellen hat die Funktion?' : art === 'nullstellen' ? 'Bestimme Scheitelpunktform und Anzahl der Nullstellen.' : 'Bringe die Funktion in Scheitelpunktform.',
    tex: ablesen ? null : linsForm ? `f(x) = ${sTex(a, d, e)}` : `f(x) = ${nTex(a, b, c)}`,
    grafik: { ...bild(), mitte: { x: 0, y: 0 }, einheiten: { x: 14, y: 14 } }, werte: { a, d, e, b, c, nst },
    nachSchritt: (sid) => { gez.add(sid); return bild(); },
    naechster() { const id = reihe.find((x) => !fertig.includes(x)); if (!id) return null; fertig.push(id); return S[id](); },
  };
}
