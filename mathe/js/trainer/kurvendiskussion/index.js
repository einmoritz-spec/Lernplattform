// Trainer: Komplette Kurvendiskussion ganzrationaler Funktionen

import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';
import { Kurve } from '../../core/kurve.js';
import { einlesen } from '../../core/ausdruck.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, nichtNull, T, zahlGleich, zahlWert, termGleich, mengeTex, pruefeMenge, pruefePunkte, punktTex } from '../gemeinsam.js';
import { loesePolynom } from '../../core/loesen.js';

export const titel = 'Kurvendiskussion';
export const stufen = ['leicht', 'mittel', 'schwer'];

const lin = (r) => new Polynom([Bruch.von(r).neg(), 1]);
const X = new Polynom([0, 1]);

function erzeuge(stufe) {
  if (stufe === 'schwer' && Math.random() < 0.5) {
    // gerade Funktion 4. Grades: Extrema bei 0 und ±e
    const e = wahl([1, 2, 3]);
    const a = wahl({ 1: [new Bruch(1), new Bruch(-1), new Bruch(1, 2), new Bruch(2)], 2: [new Bruch(1, 4), new Bruch(-1, 4), new Bruch(1, 2), new Bruch(1, 8)], 3: [new Bruch(1, 16), new Bruch(-1, 16), new Bruch(1, 18)] }[e]);
    const c = wahl([new Bruch(0), new Bruch(0), a.mul(e ** 4)]);
    return new Polynom([c, 0, a.mul(-2 * e * e), 0, a]);
  }
  // kubisch: a·xᵐ(x − r)ⁿ, eventuell verschoben
  const [m, n] = wahl([[1, 2], [2, 1]]);
  const r = wahl([3, -3, 6, -6].filter((v) => stufe === 'leicht' ? Math.abs(v) === 3 : true));
  const a = stufe === 'leicht' ? wahl([new Bruch(1), new Bruch(-1), new Bruch(1, 3), new Bruch(-1, 3)]) : wahl([new Bruch(1, 3), new Bruch(-1, 3), new Bruch(1, 9), new Bruch(1, 2), new Bruch(-1, 2), new Bruch(1)]);
  const s = stufe === 'leicht' ? 0 : wahl([0, nichtNull(-2, 2)]);
  const xs = new Polynom([-s, 1]);   // (x − s)
  let p = xs.hoch(m).mal(new Polynom([-s - r, 1]).hoch(n)).mal(a);
  // Werte im sichtbaren Rahmen halten
  const kurve = new Kurve(einlesen(p.toString()));
  const ex = kurve.extrema({ xMin: -20, xMax: 20 });
  if (ex.some((q) => Math.abs(q.y) > 12)) p = p.mal(new Bruch(1, 4));
  return p;
}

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

export function neueAufgabe(stufe) {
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
      pruefe: (v) => (v === sym ? { ok: true } : { ok: false, hinweis: 'Schau auf die Exponenten: nur gerade → achsensymmetrisch, nur ungerade → punktsymmetrisch, gemischt → keine. (Eine Zahl ohne \\(x\\) zählt als \\(x^0\\), also gerade.)' }),
      tipps: ['Betrachte die Exponenten aller Summanden.'],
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
      pruefe: (w) => (w[0] === plus && w[1] === minus ? { ok: true }
        : w[0] === plus ? { ok: false, hinweis: `Für \\(x \\to -\\infty\\): Der Grad ist ${grad % 2 ? 'ungerade' : 'gerade'} – ${grad % 2 ? 'das Vorzeichen dreht sich um' : 'das Vorzeichen bleibt'}.` }
        : { ok: false, hinweis: `Entscheidend ist das Glied mit der höchsten Potenz: \\(${T(p.leit)}x^{${grad}}\\).` }),
      tipps: [`Nur \\(${T(p.leit)}x^{${grad}}\\) zählt für große \\(|x|\\).`],
      loesung: `\\(x \\to +\\infty: f(x) \\to ${plus === 'plus' ? '+' : '-'}\\infty;\\quad x \\to -\\infty: f(x) \\to ${minus === 'plus' ? '+' : '-'}\\infty\\)`,
      loesungWert: true,
      zusammenfassung: () => `\\(x \\to +\\infty: f(x) \\to ${plus === 'plus' ? '+' : '-'}\\infty;\\quad x \\to -\\infty: f(x) \\to ${minus === 'plus' ? '+' : '-'}\\infty\\)`,
    }),
    y: () => ({
      id: 'y', titel: 'Schnittpunkt mit der y-Achse',
      frage: 'Berechne \\(f(0)\\).',
      eingabe: { art: 'felder', felder: [{ name: 'y', label: 'f(0) =' }] },
      pruefe: (w) => (zahlGleich(w.y, f0) ? { ok: true } : { ok: false, hinweis: 'Setze \\(x = 0\\) ein – alle Glieder mit \\(x\\) fallen weg.' }),
      tipps: ['Nur die Zahl ohne \\(x\\) bleibt übrig.'],
      loesung: `\\(S_y(0 \\mid ${T(f0)})\\)`, loesungWert: true, zusammenfassung: () => `\\(S_y(0 \\mid ${T(f0)})\\)`,
    }),
    ns: () => ({
      id: 'ns', titel: 'Nullstellen',
      frage: 'Löse \\(f(x) = 0\\).',
      eingabe: { art: 'menge', v: 'x' },
      pruefe: (w) => pruefeMenge(w, ns),
      tipps: [p.koef(0).null ? 'Klammere \\(x\\) (oder \\(x^2\\)) aus und nutze den Satz vom Nullprodukt.' : 'Nur gerade Potenzen? Dann Substitution \\(z = x^2\\).', 'Doppelte Nullstellen nur einmal angeben.'],
      loesung: mengeTex(ns), loesungWert: true, zusammenfassung: () => `Nullstellen: ${mengeTex(ns)}`,
    }),
    abl: () => ({
      id: 'abl', titel: 'Ableitungen',
      frage: 'Bilde die erste und zweite Ableitung.',
      eingabe: { art: 'felder', felder: [{ name: 'a1', label: "f'(x) =", breit: true }, { name: 'a2', label: "f''(x) =", breit: true }] },
      pruefe: (w) => {
        const o1 = termGleich(w.a1, d1.toString()), o2 = termGleich(w.a2, d2.toString());
        if (o1 && o2) return { ok: true };
        if (!o1) return { ok: false, hinweis: 'Prüfe \\(f\'\\): Potenzregel – Exponent nach vorne, dann um 1 verringern.' };
        return { ok: false, hinweis: '\\(f\'\'\\) ist die Ableitung von \\(f\'\\).' };
      },
      tipps: [`\\(f'(x) = ${d1.tex()}\\)`],
      loesung: `\\(f'(x) = ${d1.tex()},\\quad f''(x) = ${d2.tex()}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(f'(x) = ${d1.tex()},\\quad f''(x) = ${d2.tex()}\\)`,
    }),
    hp: () => ({
      id: 'hp', titel: 'Hochpunkte',
      frage: 'Notwendig: \\(f\'(x) = 0\\). Hinreichend: \\(f\'\'(x) < 0\\). Gib alle Hochpunkte an.',
      eingabe: { art: 'punkte', name: 'H', start: Math.max(1, hp.length) },
      pruefe: (w) => keineStelle(w, ex.map((q) => q.x), "f'") || artFalsch(w, tp, 'Tiefpunkt') || pruefePunkte(w, hp, 'Hochpunkt'),
      tipps: [`\\(f'(x) = 0\\) liefert \\(x \\in \\{${ex.map((q) => q.xTex).join(';\\ ')}\\}\\).`, 'Setze die Kandidaten in \\(f\'\'\\) ein: negativ → Hochpunkt. Dann \\(y = f(x)\\).'],
      loesung: hp.length ? `\\(${hp.map((q, i) => punktTex(hp.length > 1 ? `H_{${i + 1}}` : 'H', q)).join(',\\; ')}\\)` : 'kein Hochpunkt', loesungWert: true,
      zusammenfassung: () => (hp.length ? `\\(${hp.map((q, i) => punktTex(hp.length > 1 ? `H_{${i + 1}}` : 'H', q)).join(',\\; ')}\\)` : 'kein Hochpunkt'),
    }),
    tp: () => ({
      id: 'tp', titel: 'Tiefpunkte',
      frage: 'Hinreichend: \\(f\'\'(x) > 0\\). Gib alle Tiefpunkte an.',
      eingabe: { art: 'punkte', name: 'T', start: Math.max(1, tp.length) },
      pruefe: (w) => keineStelle(w, ex.map((q) => q.x), "f'") || artFalsch(w, hp, 'Hochpunkt') || pruefePunkte(w, tp, 'Tiefpunkt'),
      tipps: ['Die übrigen Kandidaten mit \\(f\'\'(x) > 0\\).'],
      loesung: tp.length ? `\\(${tp.map((q, i) => punktTex(tp.length > 1 ? `T_{${i + 1}}` : 'T', q)).join(',\\; ')}\\)` : 'kein Tiefpunkt', loesungWert: true,
      zusammenfassung: () => (tp.length ? `\\(${tp.map((q, i) => punktTex(tp.length > 1 ? `T_{${i + 1}}` : 'T', q)).join(',\\; ')}\\)` : 'kein Tiefpunkt'),
    }),
    wp: () => ({
      id: 'wp', titel: 'Wendepunkte',
      frage: 'Notwendig: \\(f\'\'(x) = 0\\). Hinreichend: Vorzeichenwechsel von \\(f\'\'\\) (oder \\(f\'\'\'(x) \\neq 0\\)).',
      eingabe: { art: 'punkte', name: 'W', start: Math.max(1, wp.length) },
      pruefe: (w) => keineStelle(w, wp.map((q) => q.x), "f''") || pruefePunkte(w, wp, 'Wendepunkt'),
      tipps: [`\\(f''(x) = ${d2.tex()} = 0\\)`, 'Wurzeln darfst du stehen lassen, z. B. √3 oder 2/√3.'],
      loesung: wp.length ? `\\(${wp.map((q, i) => punktTex(wp.length > 1 ? `W_{${i + 1}}` : 'W', q)).join(',\\; ')}\\)` : 'kein Wendepunkt', loesungWert: true,
      zusammenfassung: () => (wp.length ? `\\(${wp.map((q, i) => punktTex(wp.length > 1 ? `W_{${i + 1}}` : 'W', q)).join(',\\; ')}\\)` : 'kein Wendepunkt'),
    }),
    mono: () => ({
      id: 'mono', titel: 'Monotonie',
      frage: 'Wo steigt, wo fällt der Graph?',
      eingabe: { art: 'reihen', reihen: intervalle.map((iv) => ({ label: `\\(${intervallTex(iv)}\\)`, optionen: [{ id: 'steigt', text: 'steigt' }, { id: 'faellt', text: 'fällt' }] })) },
      pruefe: (w) => {
        const falsch = intervalle.findIndex((_, i) => (w[i] === 'steigt') !== steigt[i]);
        return falsch < 0 ? { ok: true } : { ok: false, hinweis: `Prüfe \\(${intervallTex(intervalle[falsch])}\\): Setze eine Zahl aus dem Intervall in \\(f'\\) ein – positiv heißt steigend.` };
      },
      tipps: ['Zwischen den Extremstellen ändert sich das Monotonieverhalten.'],
      loesung: intervalle.map((iv, i) => `\\(${intervallTex(iv)}\\): ${steigt[i] ? 'steigt' : 'fällt'}`).join(' · '), loesungWert: true,
      zusammenfassung: () => intervalle.map((iv, i) => `\\(${intervallTex(iv)}\\): ${steigt[i] ? 'steigt' : 'fällt'}`).join(' · '),
    }),
  };
  const reihe = ['sym', 'unendlich', 'y', 'ns', 'abl', 'hp', 'tp', 'wp', 'mono'];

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
      funktionen: geloest.has('mono') ? [{ f: (x) => p.wert(x), farbe: FARBEN[0] }] : [],
    };
  };

  // Ausschnitt um alle Merkmale
  const xs = [...ns.map((z) => z.wert), ...ex.map((q) => q.x), 0];
  const ys = [...ex.map((q) => q.y), f0.wert, 0];
  const mitte = { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 };
  const einheiten = { x: Math.max(8, (Math.max(...xs) - Math.min(...xs)) * 1.6), y: Math.max(7, (Math.max(...ys) - Math.min(...ys)) * 1.5) };

  return {
    text: 'Untersuche die Funktion.', tex: `f(x) = ${p.tex()}`, poly: p, loes: { ns, hp, tp, wp, d1, d2, sym, plus, minus, f0, steigt },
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
