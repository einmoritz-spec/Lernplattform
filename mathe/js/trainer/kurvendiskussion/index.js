// Trainer: Komplette Kurvendiskussion ganzrationaler Funktionen

import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';
import { Kurve } from '../../core/kurve.js';
import { einlesen } from '../../core/ausdruck.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, nichtNull, T, zahlGleich, zahlWert, termGleich, mengeTex, pruefeMenge, pruefePunkte, punktTex } from '../gemeinsam.js';
import { loesePolynom, pq } from '../../core/loesen.js';

export const titel = 'Kurvendiskussion';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'komplett', titel: 'Komplette Kurvendiskussion' },
  { id: 'extrema', titel: 'Hoch- und Tiefpunkte' },
  { id: 'wende', titel: 'Wendepunkte' },
  { id: 'monotonie', titel: 'Monotonie' },
  { id: 'symmetrie', titel: 'Symmetrie, Verhalten, Achsenschnittpunkte' },
  { id: 'efunktion', titel: 'e-Funktionen: (ax + b)·e^(kx)' },
];
const REIHEN = {
  komplett: ['sym', 'unendlich', 'y', 'ns', 'abl', 'hp', 'tp', 'wp', 'mono'],
  extrema: ['abl', 'hp', 'tp'],
  wende: ['abl', 'wp'],
  monotonie: ['abl', 'mono'],
  symmetrie: ['sym', 'unendlich', 'y', 'ns'],
};
const TEXTE = {
  komplett: 'Untersuche die Funktion.',
  extrema: 'Bestimme die Hoch- und Tiefpunkte des Graphen von \\(f\\).',
  wende: 'Bestimme die Wendepunkte des Graphen von \\(f\\).',
  monotonie: 'Untersuche, wo der Graph von \\(f\\) steigt und wo er fällt.',
  symmetrie: 'Untersuche Symmetrie, Verhalten im Unendlichen und die Schnittpunkte mit den Achsen.',
};

const lin = (r) => new Polynom([Bruch.von(r).neg(), 1]);
const X = new Polynom([0, 1]);

function erzeuge(stufe) {
  if (stufe === 'schwer' && Math.random() < 0.5) {
    // gerade Funktion 4. Grades: Extrema bei 0 und ±e
    const e = wahl([1, 2, 3]);
    const a = wahl({ 1: [new Bruch(1), new Bruch(-1), new Bruch(1, 2), new Bruch(-1, 2), new Bruch(2), new Bruch(1, 4)], 2: [new Bruch(1, 4), new Bruch(-1, 4), new Bruch(1, 2), new Bruch(-1, 2), new Bruch(1, 8), new Bruch(-1, 8), new Bruch(3, 16)], 3: [new Bruch(1, 16), new Bruch(-1, 16), new Bruch(1, 18), new Bruch(-1, 18), new Bruch(1, 9), new Bruch(1, 27)] }[e]);
    const c = wahl([new Bruch(0), new Bruch(0), a.mul(e ** 4), new Bruch(nichtNull(-3, 3))]);
    return new Polynom([c, 0, a.mul(-2 * e * e), 0, a]);
  }
  // kubisch: a·xᵐ(x − r)ⁿ, eventuell verschoben
  const [m, n] = wahl([[1, 2], [2, 1]]);
  const r = wahl([3, -3, 6, -6]);
  const a = stufe === 'leicht' ? (Math.abs(r) === 3 ? wahl([new Bruch(1), new Bruch(-1), new Bruch(1, 3), new Bruch(-1, 3), new Bruch(1, 2), new Bruch(-1, 2), new Bruch(2), new Bruch(-2), new Bruch(1, 4), new Bruch(-1, 4), new Bruch(3, 4), new Bruch(-3, 4), new Bruch(3, 2), new Bruch(-3, 2)]) : wahl([new Bruch(1, 16), new Bruch(-1, 16), new Bruch(1, 8), new Bruch(-1, 8), new Bruch(1, 4), new Bruch(-1, 4)])) : wahl([new Bruch(1, 3), new Bruch(-1, 3), new Bruch(1, 9), new Bruch(1, 2), new Bruch(-1, 2), new Bruch(1)]);
  const s = stufe === 'leicht' ? 0 : wahl([0, nichtNull(-2, 2)]);
  const xs = new Polynom([-s, 1]);   // (x − s)
  let p = xs.hoch(m).mal(new Polynom([-s - r, 1]).hoch(n)).mal(a);
  // Werte im sichtbaren Rahmen halten
  const kurve = new Kurve(einlesen(p.toString()));
  const ex = kurve.extrema({ xMin: -20, xMax: 20 });
  if (ex.some((q) => Math.abs(q.y) > 12)) p = p.mal(new Bruch(1, 4));
  return p;
}

const ABL_REGEL = 'Potenzregel: \\((x^n)\' = n \\cdot x^{n-1}\\), Faktoren bleiben stehen, eine Zahl ohne \\(x\\) fällt weg. \\(f\'\'\\) ist die Ableitung von \\(f\'\\).';

const pkt = (z) => ({ x: z.x, y: z.y, xTex: z.xTex, yTex: z.yTex });

// Eingegebene Stelle gehört zur anderen Art (Hoch- statt Tiefpunkt)?
function keineStelle(w, kandidaten, abl) {
  if (w.keine) return null;
  const x = w.punkte.map((q) => zahlWert(q.x)).find((v) => Number.isFinite(v) && !kandidaten.some((k) => Math.abs(k - v) < 1e-6));
  return x === undefined ? null : { ok: false, hinweis: `Bei \\(x = ${String(+x.toFixed(3)).replace('.', '{,}')}\\) ist \\(${abl}(x) \\neq 0\\) – dort liegt kein solcher Punkt.` };
}

function artFalsch(w, andere, name) {
  if (w.keine) return null;
  const x = w.punkte.map((q) => zahlWert(q.x));
  const treffer = andere.find((q) => x.some((v) => Math.abs(v - q.x) < 1e-6));
  return treffer ? { ok: false, hinweis: `Bei \\(x = ${treffer.xTex}\\) ist \\(f''(x) ${name === 'Tiefpunkt' ? '> 0' : '< 0'}\\) – das ist ein ${name}.` } : null;
}

// Eingegebene Stelle gehört zur anderen Punktart (z. B. Extremstelle bei Wendepunkten)?
function wendeStatt(w, andere, name) {
  if (w.keine) return null;
  const x = w.punkte.map((q) => zahlWert(q.x));
  const t = andere.find((q) => x.some((v) => Math.abs(v - q.x) < 1e-6));
  if (!t) return null;
  return name === 'Wendepunkt'
    ? { ok: false, hinweis: `Bei \\(x = ${t.xTex}\\) liegt ein Wendepunkt (\\(f''(x) = 0\\)), kein Extrempunkt. Extremstellen erkennst du an \\(f'(x) = 0\\).` }
    : { ok: false, hinweis: `Bei \\(x = ${t.xTex}\\) ist \\(f'(x) = 0\\) – das ist ein Extrempunkt. Wendestellen findest du mit \\(f''(x) = 0\\).` };
}

// Richtiges x, aber y falsch eingesetzt (in f' oder f'' statt in f)?
function yFalsch(w, soll, d1, d2) {
  if (w.keine) return null;
  for (const q of w.punkte) {
    const x = zahlWert(q.x), y = zahlWert(q.y);
    const s = soll.find((t) => Math.abs(t.x - x) < 1e-6);
    if (!s || !Number.isFinite(y) || Math.abs(y - s.y) < 0.006) continue;
    if (Math.abs(s.y) > 1e-9 && Math.abs(y) < 1e-9) return { ok: false, hinweis: 'Der \\(y\\)-Wert ist nicht \\(f\'(x) = 0\\): Setze \\(x\\) in \\(f\\) ein, nicht in die Ableitung.' };
    if (Math.abs(y - d1.wert(s.x)) < 1e-6 || Math.abs(y - d2.wert(s.x)) < 1e-6) return { ok: false, hinweis: 'Für \\(y\\) brauchst du \\(f(x)\\), nicht eine Ableitung.' };
  }
  return null;
}

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(['komplett', 'extrema', 'extrema', 'wende', 'monotonie', 'symmetrie', 'efunktion']);
  if (art === 'efunktion') return eFunktion(stufe);
  if (!REIHEN[art]) art = 'komplett';
  const p = erzeuge(stufe);
  const k = new Kurve(einlesen(p.toString()));
  const ber = { xMin: -30, xMax: 30 };
  const ns = loesePolynom(p).loesungen;
  const ex = k.extrema(ber);
  const hp = ex.filter((q) => q.art === 'HP').map(pkt), tp = ex.filter((q) => q.art === 'TP').map(pkt);
  const wp = k.wendepunkte(ber).map(pkt);
  const d1 = p.ableitung(), d2 = d1.ableitung();
  const gerade = p.k.every((c, i) => i % 2 === 0 || c.null), ungerade = p.k.every((c, i) => i % 2 === 1 || c.null);
  const sym = gerade ? 'achse' : ungerade ? 'punkt' : 'keine';
  const lc = p.leit.vz, grad = p.grad;
  const plus = lc > 0 ? 'plus' : 'minus';
  const minus = (grad % 2 === 0) === (lc > 0) ? 'plus' : 'minus';
  const f0 = p.koef(0);
  const xe = ex.map((q) => q.x).sort((u, v) => u - v);
  const intervalle = xe.length ? [[-Infinity, xe[0]], ...xe.slice(1).map((x, i) => [xe[i], x]), [xe[xe.length - 1], Infinity]] : [[-Infinity, Infinity]];
  const steigt = intervalle.map(([a, b]) => d1.wert(Number.isFinite(a) && Number.isFinite(b) ? (a + b) / 2 : Number.isFinite(a) ? a + 1 : Number.isFinite(b) ? b - 1 : 0) > 0);
  const exTex = (x) => ex.find((q) => Math.abs(q.x - x) < 1e-12)?.xTex ?? T(x);
  const intervallTex = ([a, b]) => (!Number.isFinite(a) && !Number.isFinite(b) ? '\\text{überall}' : !Number.isFinite(a) ? `x < ${exTex(b)}` : !Number.isFinite(b) ? `x > ${exTex(a)}` : `${exTex(a)} < x < ${exTex(b)}`);

  const fertig = [];
  const geloest = new Set();
  const S = {
    sym: () => ({
      id: 'sym', titel: 'Symmetrie',
      frage: 'Ist der Graph symmetrisch?',
      eingabe: { art: 'auswahl', optionen: [
        { id: 'achse', text: 'achsensymmetrisch zur y-Achse' },
        { id: 'punkt', text: 'punktsymmetrisch zum Ursprung' },
        { id: 'keine', text: 'keine dieser Symmetrien' },
      ] },
      pruefe: (v) => {
        if (v === sym) return { ok: true };
        if (v === 'punkt' && !f0.null && sym !== 'punkt') return { ok: false, hinweis: 'Die Zahl ohne \\(x\\) ist ein Summand mit \\(x^0\\) – die 0 ist gerade. Für Punktsymmetrie dürfen nur ungerade Exponenten vorkommen.' };
        if (v === 'keine' && sym !== 'keine') return { ok: false, hinweis: `Hier kommen nur ${sym === 'achse' ? 'gerade' : 'ungerade'} Exponenten vor – das ist eine Symmetrie. Die Zahl ohne \\(x\\) zählt als \\(x^0\\), also gerade.` };
        if (sym === 'keine') return { ok: false, hinweis: 'Es kommen gerade und ungerade Exponenten gemeinsam vor (die Zahl ohne \\(x\\) zählt als \\(x^0\\), gerade). Dann gibt es keine dieser Symmetrien.' };
        return { ok: false, hinweis: sym === 'achse' ? 'Nur gerade Exponenten (\\(f(-x) = f(x)\\)) bedeuten Spiegelung an der \\(y\\)-Achse. Punktsymmetrie hieße nur ungerade Exponenten.' : 'Nur ungerade Exponenten (\\(f(-x) = -f(x)\\)) bedeuten Drehung um den Ursprung. Achsensymmetrie hieße nur gerade Exponenten.' };
      },
      tipps: ['Betrachte die Exponenten aller Summanden. Nur gerade → Spiegelung an der \\(y\\)-Achse, nur ungerade → Drehung um den Ursprung.',
        `In \\(f\\) kommen die Exponenten ${p.k.map((c, i) => (c.null ? null : i)).filter((i) => i !== null).reverse().join(', ')} vor (die Zahl ohne \\(x\\) ist \\(x^0\\)). Sind sie alle gerade, alle ungerade oder gemischt?`],
      loesung: { achse: 'achsensymmetrisch zur y-Achse (nur gerade Exponenten)', punkt: 'punktsymmetrisch zum Ursprung (nur ungerade Exponenten)', keine: 'keine (gerade und ungerade Exponenten gemischt)' }[sym],
      loesungWert: sym,
      zusammenfassung: () => ({ achse: 'achsensymmetrisch zur y-Achse', punkt: 'punktsymmetrisch zum Ursprung', keine: 'keine Symmetrie zur y-Achse oder zum Ursprung' }[sym]),
    }),
    unendlich: () => ({
      id: 'unendlich', titel: 'Verhalten im Unendlichen',
      frage: 'Wohin gehen die Funktionswerte?',
      eingabe: { art: 'reihen', reihen: [
        { label: '\\(x \\to +\\infty\\)', optionen: [{ id: 'plus', text: '\\(f(x) \\to +\\infty\\)' }, { id: 'minus', text: '\\(f(x) \\to -\\infty\\)' }] },
        { label: '\\(x \\to -\\infty\\)', optionen: [{ id: 'plus', text: '\\(f(x) \\to +\\infty\\)' }, { id: 'minus', text: '\\(f(x) \\to -\\infty\\)' }] },
      ] },
      pruefe: (w) => {
        if (w[0] === plus && w[1] === minus) return { ok: true };
        const um = (r) => (r === 'plus' ? 'minus' : 'plus');
        if (w[0] === um(plus) && w[1] === um(minus)) return { ok: false, hinweis: `Alles umgekehrt: Die Zahl vor \\(x^{${grad}}\\) ist \\(${T(p.leit)}\\), also ${lc > 0 ? 'positiv' : 'negativ'}. Für \\(x \\to +\\infty\\) hat \\(f\\) dann dasselbe Vorzeichen.` };
        if (grad % 2 === 1 && w[0] === w[1]) return { ok: false, hinweis: 'Der Grad ist ungerade: Links und rechts gehen die Funktionswerte in entgegengesetzte Richtungen.' };
        if (grad % 2 === 0 && w[0] !== w[1]) return { ok: false, hinweis: `Der Grad ist gerade: Links und rechts gehen die Funktionswerte in dieselbe Richtung (\\((-x)^{${grad}} = x^{${grad}}\\)).` };
        return w[0] === plus ? { ok: false, hinweis: `Für \\(x \\to -\\infty\\): Der Grad ist ${grad % 2 ? 'ungerade' : 'gerade'} – ${grad % 2 ? 'das Vorzeichen dreht sich um' : 'das Vorzeichen bleibt'}.` }
          : { ok: false, hinweis: `Entscheidend ist das Glied mit der höchsten Potenz: \\(${T(p.leit)}x^{${grad}}\\) – für \\(x \\to +\\infty\\) bestimmt das Vorzeichen der Zahl davor die Richtung.` };
      },
      tipps: [`Nur \\(${T(p.leit)}x^{${grad}}\\) zählt für große \\(|x|\\).`,
        `Setze im höchsten Glied \\(${T(p.leit)}x^{${grad}}\\) gedanklich \\(x = 100\\) und \\(x = -100\\) ein: Welches Vorzeichen hat das Ergebnis jeweils?`],
      loesung: `\\(x \\to +\\infty: f(x) \\to ${plus === 'plus' ? '+' : '-'}\\infty;\\quad x \\to -\\infty: f(x) \\to ${minus === 'plus' ? '+' : '-'}\\infty\\)`,
      loesungWert: true,
      zusammenfassung: () => `\\(x \\to +\\infty: f(x) \\to ${plus === 'plus' ? '+' : '-'}\\infty;\\quad x \\to -\\infty: f(x) \\to ${minus === 'plus' ? '+' : '-'}\\infty\\)`,
    }),
    y: () => ({
      id: 'y', titel: 'Schnittpunkt mit der y-Achse',
      frage: 'Berechne \\(f(0)\\).',
      eingabe: { art: 'felder', felder: [{ name: 'y', label: 'f(0) =' }] },
      pruefe: (w) => {
        if (zahlGleich(w.y, f0)) return { ok: true };
        if (!p.koef(1).null && zahlGleich(w.y, p.koef(1))) return { ok: false, hinweis: 'Das ist die Zahl vor \\(x\\) – bei \\(x = 0\\) fällt dieses Glied weg. Übrig bleibt die Zahl ohne \\(x\\).' };
        if (zahlGleich(w.y, p.wert(1))) return { ok: false, hinweis: 'Du hast \\(x = 1\\) eingesetzt (alle Koeffizienten addiert). Gesucht ist \\(f(0)\\).' };
        if (f0.null && zahlGleich(w.y, 1)) return { ok: false, hinweis: '\\(0^n = 0\\) für jedes \\(n \\geq 1\\), nicht 1. Alle Glieder mit \\(x\\) werden 0.' };
        return { ok: false, hinweis: 'Setze \\(x = 0\\) ein – alle Glieder mit \\(x\\) fallen weg. Nur die Zahl ohne \\(x\\) bleibt übrig.' };
      },
      tipps: ['Setze \\(x = 0\\) ein – alle Glieder mit \\(x\\) fallen weg. Nur die Zahl ohne \\(x\\) bleibt übrig.', `Setze in \\(f(x) = ${p.tex()}\\) überall \\(x = 0\\) ein: Welche Summanden bleiben, welche werden 0?`],
      loesung: `\\(S_y(0 \\mid ${T(f0)})\\)`, loesungWert: true, zusammenfassung: () => `\\(S_y(0 \\mid ${T(f0)})\\)`,
    }),
    ns: () => ({
      id: 'ns', titel: 'Nullstellen',
      frage: 'Löse \\(f(x) = 0\\).',
      eingabe: { art: 'menge', v: 'x' },
      pruefe: (w) => pruefeMenge(w, ns, (werte) => {
        const v = werte.map(zahlWert).filter(Number.isFinite);
        const richtig = v.length === ns.length && ns.every((z) => v.some((x) => Math.abs(x - z.wert) < 1e-9));
        if (richtig) return null;
        if (ns.some((z) => Math.abs(z.wert) < 1e-12) && v.length && !v.some((x) => Math.abs(x) < 1e-12)) return 'Wenn du \\(x\\) ausklammerst, liefert der Faktor \\(x\\) selbst die Nullstelle \\(x = 0\\) – die gehört dazu.';
        if (gerade && grad === 4) {
          const zl = pq(p.normiert().koef(2), p.normiert().koef(0)).loesungen.map((z) => z.wert);
          if (v.length && v.every((x) => zl.some((z) => Math.abs(x - z) < 1e-9)) && zl.some((z) => z > 0)) return 'Das sind die \\(z\\)-Werte aus der Substitution. Für \\(x\\) musst du \\(x = \\pm\\sqrt{z}\\) bilden.';
        }
        return null;
      }),
      tipps: [p.koef(0).null ? 'Klammere \\(x\\) (oder \\(x^2\\)) aus und nutze den Satz vom Nullprodukt.' : 'Nur gerade Potenzen? Dann Substitution \\(z = x^2\\).',
        (() => {
          const m = p.k.findIndex((c) => !c.null);
          if (m > 0) return `Die kleinste Potenz ist \\(${m === 1 ? 'x' : `x^{${m}}`}\\): Klammere sie aus. In der Klammer bleibt eine Gleichung vom Grad ${grad - m}; setze beide Faktoren gleich 0.`;
          if (gerade && grad === 4) return 'Hier kommen nur \\(x^4\\), \\(x^2\\) und eine Zahl vor: Setze \\(z = x^2\\), löse die quadratische Gleichung in \\(z\\) und ziehe dann die Wurzel (beide Vorzeichen).';
          return 'Rate eine ganzzahlige Nullstelle (Teiler der Zahl ohne \\(x\\)) und dividiere durch \\((x - x_0)\\).';
        })(), 'Doppelte Nullstellen nur einmal angeben.'],
      loesung: mengeTex(ns), loesungWert: true, zusammenfassung: () => `Nullstellen: ${mengeTex(ns)}`,
    }),
    abl: () => ({
      id: 'abl', titel: 'Ableitungen',
      frage: 'Bilde die erste und zweite Ableitung.',
      eingabe: { art: 'felder', felder: [{ name: 'a1', label: "f'(x) =", breit: true }, { name: 'a2', label: "f''(x) =", breit: true }] },
      pruefe: (w) => {
        const o1 = termGleich(w.a1, d1.toString()), o2 = termGleich(w.a2, d2.toString());
        if (o1 && o2) return { ok: true };
        if (!o1) {
          if (termGleich(w.a1, p.toString())) return { ok: false, hinweis: 'Das ist noch \\(f(x)\\) selbst. Leite jeden Summanden ab.' };
          if (termGleich(w.a1, d2.toString())) return { ok: false, hinweis: 'Das ist schon \\(f\'\'\\). Für \\(f\'\\) wird nur einmal abgeleitet.' };
          return { ok: false, hinweis: ABL_REGEL };
        }
        if (termGleich(w.a2, d1.toString())) return { ok: false, hinweis: 'Das ist noch \\(f\'\\). \\(f\'\'\\) ist die Ableitung von \\(f\'\\).' };
        if (termGleich(w.a2, d2.ableitung().toString())) return { ok: false, hinweis: 'Du hast einmal zu oft abgeleitet – das wäre \\(f\'\'\'\\).' };
        return { ok: false, hinweis: ABL_REGEL };
      },
      tipps: [ABL_REGEL,
        `Zum Beispiel: Das höchste Glied \\(${T(p.leit)}x^{${grad}}\\) wird zu \\(${T(d1.leit)}${grad === 2 ? 'x' : `x^{${grad - 1}}`}\\).`],
      loesung: `\\(f'(x) = ${d1.tex()},\\quad f''(x) = ${d2.tex()}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(f'(x) = ${d1.tex()},\\quad f''(x) = ${d2.tex()}\\)`,
    }),
    hp: () => ({
      id: 'hp', titel: 'Hochpunkte',
      frage: 'Notwendig: \\(f\'(x) = 0\\). Hinreichend: \\(f\'\'(x) < 0\\). Gib alle Hochpunkte an.',
      eingabe: { art: 'punkte', name: 'H', start: Math.max(1, hp.length) },
      pruefe: (w) => wendeStatt(w, wp, 'Wendepunkt') || keineStelle(w, ex.map((q) => q.x), "f'") || artFalsch(w, tp, 'Tiefpunkt') || yFalsch(w, hp, d1, d2) || pruefePunkte(w, hp, 'Hochpunkt'),
      tipps: ['Löse \\(f\'(x) = 0\\) für die Kandidaten, prüfe sie mit \\(f\'\'\\) (negativ → Hochpunkt) und berechne \\(y = f(x)\\).', `\\(f'(x) = 0\\) liefert \\(x \\in \\{${ex.map((q) => q.xTex).join(';\\ ')}\\}\\). Setze jeden Kandidaten in \\(f''(x) = ${d2.tex()}\\) ein: negativ → Hochpunkt.`],
      loesung: hp.length ? `\\(${hp.map((q, i) => punktTex(hp.length > 1 ? `H_{${i + 1}}` : 'H', q)).join(',\\; ')}\\)` : 'kein Hochpunkt', loesungWert: true,
      zusammenfassung: () => (hp.length ? `\\(${hp.map((q, i) => punktTex(hp.length > 1 ? `H_{${i + 1}}` : 'H', q)).join(',\\; ')}\\)` : 'kein Hochpunkt'),
    }),
    tp: () => ({
      id: 'tp', titel: 'Tiefpunkte',
      frage: 'Hinreichend: \\(f\'\'(x) > 0\\). Gib alle Tiefpunkte an.',
      eingabe: { art: 'punkte', name: 'T', start: Math.max(1, tp.length) },
      pruefe: (w) => wendeStatt(w, wp, 'Wendepunkt') || keineStelle(w, ex.map((q) => q.x), "f'") || artFalsch(w, hp, 'Hochpunkt') || yFalsch(w, tp, d1, d2) || pruefePunkte(w, tp, 'Tiefpunkt'),
      tipps: ['Die übrigen Kandidaten mit \\(f\'\'(x) > 0\\).', `Kandidaten sind die Lösungen von \\(f'(x) = 0\\), also \\(x \\in \\{${ex.map((q) => q.xTex).join(';\\ ')}\\}\\). Setze sie in \\(f''(x) = ${d2.tex()}\\) ein: positiv → Tiefpunkt; dann \\(y = f(x)\\).`],
      loesung: tp.length ? `\\(${tp.map((q, i) => punktTex(tp.length > 1 ? `T_{${i + 1}}` : 'T', q)).join(',\\; ')}\\)` : 'kein Tiefpunkt', loesungWert: true,
      zusammenfassung: () => (tp.length ? `\\(${tp.map((q, i) => punktTex(tp.length > 1 ? `T_{${i + 1}}` : 'T', q)).join(',\\; ')}\\)` : 'kein Tiefpunkt'),
    }),
    wp: () => ({
      id: 'wp', titel: 'Wendepunkte',
      frage: 'Notwendig: \\(f\'\'(x) = 0\\). Hinreichend: Vorzeichenwechsel von \\(f\'\'\\) (oder \\(f\'\'\'(x) \\neq 0\\)).',
      eingabe: { art: 'punkte', name: 'W', start: Math.max(1, wp.length) },
      pruefe: (w) => wendeStatt(w, ex, 'Extrempunkt') || keineStelle(w, wp.map((q) => q.x), "f''") || yFalsch(w, wp, d1, d2) || pruefePunkte(w, wp, 'Wendepunkt'),
      tipps: ['Löse \\(f\'\'(x) = 0\\), prüfe, ob \\(f\'\'\\) dort das Vorzeichen wechselt (oder \\(f\'\'\'(x) \\neq 0\\)), und berechne \\(y = f(x)\\). Wendestellen findest du nicht über \\(f\'(x) = 0\\).',
        `Löse \\(f''(x) = ${d2.tex()} = 0\\). Die Wurzeln darfst du stehen lassen, z. B. √3 oder 2/√3.`],
      loesung: wp.length ? `\\(${wp.map((q, i) => punktTex(wp.length > 1 ? `W_{${i + 1}}` : 'W', q)).join(',\\; ')}\\)` : 'kein Wendepunkt', loesungWert: true,
      zusammenfassung: () => (wp.length ? `\\(${wp.map((q, i) => punktTex(wp.length > 1 ? `W_{${i + 1}}` : 'W', q)).join(',\\; ')}\\)` : 'kein Wendepunkt'),
    }),
    mono: () => ({
      id: 'mono', titel: 'Monotonie',
      frage: 'Wo steigt, wo fällt der Graph?',
      eingabe: { art: 'reihen', reihen: intervalle.map((iv) => ({ label: `\\(${intervallTex(iv)}\\)`, optionen: [{ id: 'steigt', text: 'steigt' }, { id: 'faellt', text: 'fällt' }] })) },
      pruefe: (w) => {
        const falsch = intervalle.findIndex((_, i) => (w[i] === 'steigt') !== steigt[i]);
        if (falsch < 0) return { ok: true };
        if (intervalle.every((_, i) => (w[i] === 'steigt') !== steigt[i])) return { ok: false, hinweis: 'Alles vertauscht: Positives \\(f\'\\) heißt steigend, negatives fallend. Links von einem Hochpunkt steigt der Graph.' };
        const nachbar = [falsch - 1, falsch + 1].find((j) => j >= 0 && j < intervalle.length && w[j] === w[falsch] && steigt[j] !== steigt[falsch]);
        if (nachbar !== undefined) return { ok: false, hinweis: 'An einer Extremstelle wechselt der Graph von steigend zu fallend oder umgekehrt – zwei Nachbarintervalle haben nie dasselbe Verhalten.' };
        return { ok: false, hinweis: `Prüfe \\(${intervallTex(intervalle[falsch])}\\): Setze eine Zahl aus dem Intervall in \\(f'\\) ein – positiv heißt steigend.` };
      },
      tipps: ['Zwischen den Extremstellen ändert sich das Monotonieverhalten.',
        (() => {
          const t = intervalle.map(([a, b]) => (Number.isFinite(a) && Number.isFinite(b) ? (a + b) / 2 : Number.isFinite(a) ? a + 1 : Number.isFinite(b) ? b - 1 : 0))[0];
          return `Wähle in jedem Intervall eine Testzahl, z. B. \\(x = ${T(Math.round(t * 4) / 4)}\\) im ersten, und setze sie in \\(f'(x) = ${d1.tex()}\\) ein. Positiv → steigt, negativ → fällt.`;
        })()],
      loesung: intervalle.map((iv, i) => `\\(${intervallTex(iv)}\\): ${steigt[i] ? 'steigt' : 'fällt'}`).join(' · '), loesungWert: true,
      zusammenfassung: () => intervalle.map((iv, i) => `\\(${intervallTex(iv)}\\): ${steigt[i] ? 'steigt' : 'fällt'}`).join(' · '),
    }),
  };
  const reihe = REIHEN[art];

  // Grafik füllt sich mit jedem Schritt
  const nachSchritt = (id) => {
    geloest.add(id);
    const punkte = [];
    if (geloest.has('y')) punkte.push({ x: 0, y: f0.wert, farbe: '#0f172a', label: 'Sᵧ' });
    if (geloest.has('hp')) hp.forEach((q, i) => punkte.push({ x: q.x, y: q.y, farbe: FARBEN[0], label: hp.length > 1 ? `H${'₁₂₃'[i]}` : 'H' }));
    if (geloest.has('tp')) tp.forEach((q, i) => punkte.push({ x: q.x, y: q.y, farbe: FARBEN[0], label: tp.length > 1 ? `T${'₁₂₃'[i]}` : 'T' }));
    if (geloest.has('wp')) wp.forEach((q, i) => punkte.push({ x: q.x, y: q.y, farbe: '#7c3aed', label: wp.length > 1 ? `W${'₁₂₃'[i]}` : 'W' }));
    return {
      punkte,
      kreuze: geloest.has('ns') ? ns.map((z) => ({ x: z.wert, y: 0 })) : [],
      funktionen: geloest.has(reihe[reihe.length - 1]) ? [{ f: (x) => p.wert(x), farbe: FARBEN[0] }] : [],
    };
  };

  // Ausschnitt um alle Merkmale
  const xs = [...ns.map((z) => z.wert), ...ex.map((q) => q.x), 0];
  const ys = [...ex.map((q) => q.y), f0.wert, 0];
  const mitte = { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 };
  const einheiten = { x: Math.max(8, (Math.max(...xs) - Math.min(...xs)) * 1.6), y: Math.max(7, (Math.max(...ys) - Math.min(...ys)) * 1.5) };

  return {
    text: TEXTE[art], tex: `f(x) = ${p.tex()}`, art, poly: p, loes: { ns, hp, tp, wp, d1, d2, sym, plus, minus, f0, steigt },
    grafik: { funktionen: [], mitte, einheiten },
    nachSchritt,
    naechster() {
      const n = reihe.find((x) => !fertig.includes(x));
      if (!n) return null;
      fertig.push(n);
      return S[n]();
    },
  };
}

// ---------- e-Funktionen f(x) = (ax + b)·e^(kx) ----------

const E_REIHEN = { leicht: ['abl', 'hp', 'tp'], mittel: ['ns', 'abl', 'hp', 'tp', 'wp'], schwer: ['y', 'ns', 'unendlich', 'abl', 'hp', 'tp', 'wp'] };
const eHoch = (m) => (m === 1 ? 'e' : `e^${m}`);
// c·e^m als TeX (c ganz oder Bruch, m ganz)
function eTex(c, m) {
  if (m === 0) return T(c);
  const z = Math.abs(c.z), v = c.wert < 0 ? '-' : '';
  if (m > 0) return `${c.ganz ? (z === 1 ? v : T(c)) : T(c)}${eHoch(m)}`;
  return `${v}\\frac{${z}}{${c.n === 1 ? '' : c.n}${eHoch(-m)}}`;
}
// (u·x + v)·e^(kx)
function eTerm(u, v, k) {
  const kt = k === 1 ? 'x' : k === -1 ? '-x' : `${k < 0 ? '-' : ''}0{,}5x`;
  const lin = new Polynom([v, u]).tex();
  const vorne = v.null ? (u.eq(1) ? 'x' : u.eq(-1) ? '-x' : lin) : u.null ? T(v) : `(${lin})`;
  return { tex: `${vorne} \\cdot e^{${kt}}`, str: `((${u.toString()})*x+(${v.toString()}))*e^((${k})*x)`, wert: (x) => (u.wert * x + v.wert) * Math.exp(k * x) };
}

function eFunktion(stufe) {
  const k = stufe === 'schwer' ? wahl([1, -1, 0.5, -0.5]) : wahl([1, -1]);
  let a, n;
  do {
    a = wahl(stufe === 'leicht' ? [1, -1] : [1, -1, 2, -2]);
    n = stufe === 'leicht' ? wahl([-2, -1, 0, 1, 2]) : nichtNull(-3, 3);
  } while (!Number.isInteger(k * n) || k * n > 2 || k * n < -2);
  const A = new Bruch(a), B = new Bruch(-a * n), K = k === 1 || k === -1 ? new Bruch(k) : new Bruch(k * 2, 2);
  const f = eTerm(A, B, k);
  const u1 = K.mul(A), v1 = K.mul(B).add(A);
  const u2 = K.mul(u1), v2 = K.mul(v1).add(u1);
  const d1 = eTerm(u1, v1, k), d2 = eTerm(u2, v2, k);
  for (const d of [d1, d2]) d.toString = () => d.str;
  const inv = new Bruch(1).div(K);
  const xE = new Bruch(n).sub(inv), xW = new Bruch(n).sub(inv.mul(2));
  const cE = A.mul(inv).neg(), cW = cE.mul(2);
  const punkt = (x, c, m) => ({ x: x.wert, y: c.wert * Math.exp(m), xTex: T(x), yTex: eTex(c, m) });
  const E = punkt(xE, cE, k * n - 1), W = punkt(xW, cW, k * n - 2);
  const istHoch = k * a < 0;
  const hp = istHoch ? [E] : [], tp = istHoch ? [] : [E], wp = [W];
  const f0 = B, ns = [new Bruch(n)];
  const vz = (s) => (s > 0 ? 'plus' : 'minus');
  const plus = k > 0 ? vz(a) : 'null', minus = k < 0 ? vz(-a) : 'null';
  const grenz = { plus: '+\\infty', minus: '-\\infty', null: '0' };
  const kTex = k === 1 ? '' : k === -1 ? '-' : `${k < 0 ? '-' : ''}0{,}5`;
  const reihe = E_REIHEN[stufe] || E_REIHEN.mittel;
  const klammerE = 'Der Faktor \\(e^{kx}\\) ist immer positiv. Null wird nur der andere Faktor.';
  const fertig = [], geloest = new Set();

  const extremSchritt = (art) => {
    const liste = art === 'hp' ? hp : tp, name = art === 'hp' ? 'Hochpunkt' : 'Tiefpunkt', zeichen = art === 'hp' ? '<' : '>';
    const loesung = liste.length
      ? `\\(f'(x) = 0 \\Rightarrow x = ${T(xE)}\\), \\(f''(${T(xE)}) ${zeichen} 0\\), also \\(${punktTex(art === 'hp' ? 'H' : 'T', E)}\\)`
      : `kein ${name}: An der einzigen Stelle mit \\(f'(x) = 0\\) ist \\(f''(x) ${art === 'hp' ? '>' : '<'} 0\\).`;
    return {
      id: art, titel: art === 'hp' ? 'Hochpunkte' : 'Tiefpunkte',
      frage: `${art === 'hp' ? 'Notwendig: \\(f\'(x) = 0\\). Hinreichend: \\(f\'\'(x) < 0\\)' : 'Hinreichend: \\(f\'\'(x) > 0\\)'}. Gib alle ${name}e an. Den y-Wert exakt mit \\(e\\) oder auf zwei Nachkommastellen.`,
      eingabe: { art: 'punkte', name: art === 'hp' ? 'H' : 'T', start: 1 },
      pruefe: (w) => wendeStatt(w, [W].map((q) => ({ ...q })), 'Wendepunkt') || keineStelle(w, [E.x], "f'") || (liste.length ? null : artFalsch(w, [E], art === 'hp' ? 'Tiefpunkt' : 'Hochpunkt')) || yFalsch(w, liste, d1, d2) || pruefePunkte(w, liste, name),
      tipps: [klammerE, `\\(f'(x) = 0\\) heißt \\(${new Polynom([v1, u1]).tex()} = 0\\). Prüfe die Stelle mit \\(f''\\) und setze sie dann in \\(f\\) ein.`],
      loesung, loesungWert: true, zusammenfassung: () => (liste.length ? `\\(${punktTex(art === 'hp' ? 'H' : 'T', E)}\\)` : `kein ${name}`),
    };
  };

  const S = {
    y: () => ({
      id: 'y', titel: 'Schnittpunkt mit der y-Achse', frage: 'Berechne \\(f(0)\\).',
      eingabe: { art: 'felder', felder: [{ name: 'y', label: 'f(0) =' }] },
      pruefe: (w) => (zahlGleich(w.y, f0) ? { ok: true } : { ok: false, hinweis: zahlGleich(w.y, 0) && !f0.null ? '\\(e^0 = 1\\), nicht 0.' : 'Setze \\(x = 0\\) ein. Es gilt \\(e^0 = 1\\).' }),
      tipps: ['Setze \\(x = 0\\) ein.', '\\(e^0 = 1\\): Es bleibt die Zahl aus der Klammer.'],
      loesung: `\\(f(0) = ${f0.abs().eq(1) ? (f0.wert < 0 ? '-' : '') : `${T(f0)} \\cdot `}e^0 = ${T(f0)}\\)`, loesungWert: true, zusammenfassung: () => `\\(S_y(0 \\mid ${T(f0)})\\)`,
    }),
    ns: () => ({
      id: 'ns', titel: 'Nullstellen', frage: 'Löse \\(f(x) = 0\\).',
      eingabe: { art: 'menge', v: 'x' },
      pruefe: (w) => pruefeMenge(w, ns, (werte) => (werte.length > 1 && werte.map(zahlWert).some((v) => Math.abs(v - n) < 1e-9) ? '\\(e^{kx}\\) wird nie 0. Es gibt nur die Nullstelle aus dem linearen Faktor.' : null)),
      tipps: [klammerE, `Löse \\(${new Polynom([B, A]).tex()} = 0\\).`],
      loesung: `\\(e^{${kTex}x} > 0\\), also \\(${new Polynom([B, A]).tex()} = 0 \\Rightarrow x = ${n}\\)`, loesungWert: true, zusammenfassung: () => `Nullstelle: \\(x = ${n}\\)`,
    }),
    unendlich: () => {
      const optionen = [{ id: 'plus', text: '\\(f(x) \\to +\\infty\\)' }, { id: 'minus', text: '\\(f(x) \\to -\\infty\\)' }, { id: 'null', text: '\\(f(x) \\to 0\\)' }];
      const loesung = `\\(x \\to +\\infty: f(x) \\to ${grenz[plus]};\\quad x \\to -\\infty: f(x) \\to ${grenz[minus]}\\)`;
      return {
        id: 'unendlich', titel: 'Verhalten im Unendlichen', frage: 'Wohin gehen die Funktionswerte?',
        eingabe: { art: 'reihen', reihen: [{ label: '\\(x \\to +\\infty\\)', optionen }, { label: '\\(x \\to -\\infty\\)', optionen }] },
        pruefe: (w) => (w[0] === plus && w[1] === minus ? { ok: true } : { ok: false, hinweis: (k > 0 ? w[1] !== minus : w[0] !== plus) ? `Für \\(x \\to ${k > 0 ? '-' : '+'}\\infty\\) geht \\(e^{${kTex}x}\\) gegen 0. Die e-Funktion ist stärker als der lineare Faktor.` : `Für \\(x \\to ${k > 0 ? '+' : '-'}\\infty\\) wächst \\(e^{${kTex}x}\\) unbegrenzt. Das Vorzeichen kommt vom linearen Faktor.` }),
        tipps: ['Die e-Funktion wächst oder fällt schneller als jede Potenz von \\(x\\).', `Überlege zuerst, wohin \\(e^{${kTex}x}\\) auf jeder Seite geht.`],
        loesung, loesungWert: true, zusammenfassung: () => loesung,
      };
    },
    abl: () => ({
      id: 'abl', titel: 'Ableitungen', frage: 'Bilde die erste und zweite Ableitung.',
      eingabe: { art: 'felder', felder: [{ name: 'a1', label: "f'(x) =", breit: true }, { name: 'a2', label: "f''(x) =", breit: true }] },
      pruefe: (w) => {
        if (!termGleich(w.a1, d1.str)) {
          const ohneProdukt = termGleich(w.a1, `(${A})*e^((${k})*x)`) || termGleich(w.a1, `(${u1})*e^((${k})*x)`);
          const ohneKette = k !== 1 && termGleich(w.a1, `((${A})*x+(${B.add(A)}))*e^((${k})*x)`);
          return { ok: false, hinweis: ohneProdukt ? 'Produktregel: \\((u \\cdot v)\' = u\' \\cdot v + u \\cdot v\'\\). Beide Summanden gehören dazu.' : ohneKette ? `Kettenregel: Die Ableitung von \\(e^{${kTex}x}\\) ist \\(${kTex} \\cdot e^{${kTex}x}\\).` : 'Produktregel mit \\(u\\) = linearer Faktor und \\(v\\) = e-Term. Klammere danach den e-Term aus.' };
        }
        if (!termGleich(w.a2, d2.str)) return { ok: false, hinweis: '\\(f\'\\) hat dieselbe Form wie \\(f\\). Leite noch einmal mit Produkt- und Kettenregel ab.' };
        return { ok: true };
      },
      tipps: ['Produktregel und Kettenregel.', `\\((e^{${kTex}x})' = ${kTex} e^{${kTex}x}\\). Klammere den e-Term aus.`.replace("= - e", '= -e')],
      loesung: `\\(f'(x) = ${d1.tex},\\quad f''(x) = ${d2.tex}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(f'(x) = ${d1.tex},\\quad f''(x) = ${d2.tex}\\)`,
    }),
    hp: () => extremSchritt('hp'),
    tp: () => extremSchritt('tp'),
    wp: () => ({
      id: 'wp', titel: 'Wendepunkte', frage: 'Notwendig: \\(f\'\'(x) = 0\\). Hinreichend: Vorzeichenwechsel von \\(f\'\'\\). Den y-Wert exakt mit \\(e\\) oder auf zwei Nachkommastellen.',
      eingabe: { art: 'punkte', name: 'W', start: 1 },
      pruefe: (w) => wendeStatt(w, [E], 'Extrempunkt') || keineStelle(w, [W.x], "f''") || yFalsch(w, wp, d1, d2) || pruefePunkte(w, wp, 'Wendepunkt'),
      tipps: [klammerE, `\\(f''(x) = 0\\) heißt \\(${new Polynom([v2, u2]).tex()} = 0\\). Dort wechselt \\(f''\\) das Vorzeichen.`],
      loesung: `\\(f''(x) = 0 \\Rightarrow x = ${T(xW)}\\) mit Vorzeichenwechsel, also \\(${punktTex('W', W)}\\)`, loesungWert: true, zusammenfassung: () => `\\(${punktTex('W', W)}\\)`,
    }),
  };

  const nachSchritt = (id) => {
    geloest.add(id);
    const punkte = [];
    if (geloest.has('y')) punkte.push({ x: 0, y: f0.wert, farbe: '#0f172a', label: 'Sᵧ' });
    for (const [sid, liste, label, farbe] of [['hp', hp, 'H', FARBEN[0]], ['tp', tp, 'T', FARBEN[0]], ['wp', wp, 'W', '#7c3aed']]) if (geloest.has(sid)) liste.forEach((q) => punkte.push({ x: q.x, y: q.y, farbe, label }));
    return { punkte, kreuze: geloest.has('ns') ? [{ x: n, y: 0 }] : [], funktionen: geloest.has(reihe[reihe.length - 1]) ? [{ f: f.wert, farbe: FARBEN[0] }] : [] };
  };
  const xs = [n, E.x, W.x, 0], ys = [E.y, W.y, 0];
  const mitte = { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 };
  const einheiten = { x: Math.max(8, (Math.max(...xs) - Math.min(...xs)) * 1.6), y: Math.max(7, (Math.max(...ys) - Math.min(...ys)) * 1.8) };

  return {
    text: 'Untersuche die e-Funktion.', tex: `f(x) = ${f.tex}`, art: 'efunktion', poly: f, loes: { ns, hp, tp, wp, d1, d2, sym: 'keine', plus, minus, f0, steigt: [] },
    grafik: { funktionen: [], mitte, einheiten },
    nachSchritt,
    naechster() {
      const id = reihe.find((x) => !fertig.includes(x));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}
