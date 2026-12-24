// Trainer: Lineare Gleichungen lösen – Umformung für Umformung (freie Eingabe)

import { einlesen, auswerten, tex } from '../../core/ausdruck.js';
import { Bruch } from '../../core/bruch.js';
import { wahl, zufall, nichtNull, zahlWert } from '../gemeinsam.js';

export const titel = 'Gleichungen lösen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const MAX = 10;
const B = (x) => {
  for (let n = 1; n <= 1000; n++) if (Math.abs(x * n - Math.round(x * n)) < 1e-7) return new Bruch(Math.round(x * n), n);
  return Bruch.ausDezimal(+x.toFixed(6));
};
const linTex = (a, b) => {
  const A = B(a), Bb = B(b);
  const teile = [];
  if (!A.null) teile.push(`${A.eq(1) ? '' : A.eq(-1) ? '-' : A.tex()}x`);
  if (!Bb.null || !teile.length) teile.push(teile.length ? `${Bb.wert < 0 ? '-' : '+'} ${Bb.abs().tex()}` : Bb.tex());
  return teile.join(' ');
};
const linText = (a, b) => linTex(a, b).replace(/\\frac\{(\d+)\}\{(\d+)\}/g, '$1/$2').replace(/\s+/g, ' ');
const glTex = ({ L, R }) => `${linTex(...L)} = ${linTex(...R)}`;

// Seite als lineare Funktion lesen: [a, b] mit a·x + b
function linear(text) {
  const k = einlesen(text);
  const f = (x) => auswerten(k, { x });
  const b = f(0), a = f(1) - b;
  for (const x of [-2.3, 3.7, 0.6]) if (Math.abs(f(x) - (a * x + b)) > 1e-7 * Math.max(1, Math.abs(f(x)))) return null;
  return [a, b];
}

// Summand-Liste als Text: [[2, 'x'], [-3, '']] → „2x - 3“ (ohne 1x, 0x, + -)
const term = (...g) => {
  const l = g.filter(([k]) => k !== 0);
  if (!l.length) return '0';
  return l.map(([k, v], i) => `${i ? (k < 0 ? ' - ' : ' + ') : k < 0 ? '-' : ''}${v && Math.abs(k) === 1 ? '' : Math.abs(k)}${v}`).join('');
};
// Klammerprodukt k(x + m) mit Vorzeichen davor
const klammer = (k, m, erstes = true) => `${erstes ? (k < 0 ? '-' : '') : k < 0 ? ' - ' : ' + '}${Math.abs(k) === 1 ? '' : Math.abs(k)}(${term([1, 'x'], [m, ''])})`;
const zahlDazu = (s) => (s ? ` ${s < 0 ? '-' : '+'} ${Math.abs(s)}` : '');

function erzeuge(art, stufe) {
  for (let versuch = 0; versuch < 2000; versuch++) {
    if (art === 'beiderseits') {
      if (stufe === 'leicht') {
        const x0 = zufall(1, 9), a = zufall(3, 8), c = zufall(1, a - 1), b = zufall(1, 9), d = (a - c) * x0 + b;
        return { x0, L: term([a, 'x'], [b, '']), R: term([c, 'x'], [d, '']) };
      }
      const x0 = nichtNull(-8, 8), a = nichtNull(-7, 9), c = nichtNull(-7, 7), b = nichtNull(-15, 15);
      if (a === c) continue;
      if (stufe === 'mittel') return { x0, L: term([a, 'x'], [b, '']), R: term([c, 'x'], [(a - c) * x0 + b, '']) };
      // schwer: auf beiden Seiten erst zusammenfassen
      const e = nichtNull(-6, 6), f = nichtNull(-9, 9), g = nichtNull(-6, 6);
      if (a + e === c + g || a + e === 0 || c + g === 0) continue;
      const d = (a + e - c - g) * x0 + b - f;
      if (d === 0 || Math.abs(d) > 40) continue;
      return { x0, L: term([a, 'x'], [b, ''], [e, 'x']), R: term([c, 'x'], [d, ''], [g, 'x'], [f, '']) };
    }
    if (art === 'klammern') {
      const x0 = stufe === 'leicht' ? zufall(1, 9) : nichtNull(-7, 7);
      if (stufe === 'leicht') {
        const k = zufall(2, 6), m = nichtNull(-6, 6);
        return { x0, L: klammer(k, m), R: `${k * (x0 + m)}` };
      }
      const k = nichtNull(-4, 5), m = nichtNull(-6, 6), p = nichtNull(-4, 4), q = nichtNull(-5, 5);
      if (k === p || Math.abs(k) < 2 || Math.abs(p) < 2) continue;
      if (stufe === 'mittel') {
        const s = zufall(-9, 9), r = k * (x0 + m) + s - p * (x0 + q);
        return { x0, L: `${klammer(k, m)}${zahlDazu(s)}`, R: `${klammer(p, q)}${zahlDazu(r)}` };
      }
      const n = nichtNull(-4, 4), j = nichtNull(-6, 6);
      const links = k - n, rechts = p;
      if (links === rechts || n === 0) continue;
      const r = k * (x0 + m) - n * (x0 + j) - p * (x0 + q);
      if (Math.abs(r) > 60) continue;
      return { x0, L: `${klammer(k, m)}${klammer(-n, j, false)}`, R: `${klammer(p, q)}${zahlDazu(r)}` };
    }
    // Brüche
    if (stufe === 'leicht') {
      const n = zufall(2, 6), q = nichtNull(-6, 8), b = nichtNull(-9, 9), x0 = n * q;
      return { x0, L: `x/${n}${zahlDazu(b)}`, R: `${q + b}` };
    }
    if (stufe === 'mittel') {
      const [a, b] = wahl([[2, 3], [3, 4], [2, 5], [3, 6], [4, 6], [2, 4]]), v = kgv(a, b) * nichtNull(-3, 3), plus = wahl([true, false]);
      return { x0: v, L: `x/${a} ${plus ? '+' : '-'} x/${b}`, R: `${plus ? v / a + v / b : v / a - v / b}` };
    }
    const k1 = wahl([2, 3, 4, 5]), k2 = wahl([2, 3, 4, 6]);
    if (k1 === k2) continue;
    const x0 = nichtNull(-9, 9), m = nichtNull(-5, 5), n = nichtNull(-5, 5);
    const rhs = B((x0 + m) / k1 - (x0 - n) / k2);
    if (rhs.n > 4) continue;
    return { x0, L: `(${term([1, 'x'], [m, ''])})/${k1} - (${term([1, 'x'], [-n, ''])})/${k2}`, R: rhs.n === 1 ? `${rhs.z}` : `${rhs.z}/${rhs.n}` };
  }
  return { x0: 2, L: '3x + 1', R: 'x + 5' };
}
const kgv = (a, b) => (a * b) / ggt(a, b);

// nächste Musterumformung
function naechsteMuster(z, start) {
  const [a, b] = z.L, [c, d] = z.R;
  if (start) {
    const nenner = [a, b, c, d].map((v) => B(v).n).reduce((p, q) => (p * q) / ggt(p, q), 1);
    if (nenner > 1) return { L: [a * nenner, b * nenner], R: [c * nenner, d * nenner], tipp: `Mit dem Hauptnenner \\(${nenner}\\) multiplizieren und Klammern auflösen.` };
    return { L: [a, b], R: [c, d], tipp: 'Klammern auflösen und zusammenfassen.' };
  }
  if (Math.abs(c) > 1e-12 || Math.abs(b) > 1e-12) return { L: [a - c, 0], R: [0, d - b], tipp: `${Math.abs(c) > 1e-12 ? `\\(${c < 0 ? '+' : '-'}${linTex(Math.abs(c), 0)}\\) auf beiden Seiten` : ''}${Math.abs(c) > 1e-12 && Math.abs(b) > 1e-12 ? ' und ' : ''}${Math.abs(b) > 1e-12 ? `\\(${b < 0 ? '+' : '-'}${B(Math.abs(b)).tex()}\\) auf beiden Seiten` : ''}.` };
  return { L: [1, 0], R: [0, d / a], tipp: `Beide Seiten durch \\(${B(a).tex()}\\) teilen.` };
}
function ggt(a, b) { return b ? ggt(b, a % b) : Math.abs(a); }

const istFertig = (z) => (Math.abs(z.L[0] - 1) < 1e-12 && Math.abs(z.L[1]) < 1e-12 && Math.abs(z.R[0]) < 1e-12) || (Math.abs(z.R[0] - 1) < 1e-12 && Math.abs(z.R[1]) < 1e-12 && Math.abs(z.L[0]) < 1e-12);

export const arten = [
  { id: 'beiderseits', titel: 'x auf beiden Seiten' },
  { id: 'klammern', titel: 'Gleichungen mit Klammern' },
  { id: 'brueche', titel: 'Gleichungen mit Brüchen' },
  { id: 'loesbarkeit', titel: 'Lösbarkeit und Grundbereich' },
];

// Gleichungen ohne oder mit unendlich vielen Lösungen, Lösbarkeit im Grundbereich
function loesbarkeit(stufe) {
  const typ = wahl(['eine', 'keine', 'unendlich']);
  let Ltex, Rtex, x0 = null, ausL;
  for (let versuch = 0; versuch < 2000; versuch++) {
    const k = stufe === 'leicht' ? zufall(2, 6) : nichtNull(2, 5) * wahl([1, -1]), m = stufe === 'leicht' ? zufall(1, 6) : nichtNull(-6, 6);
    // schwer: links zusätzlich eine zweite Klammer
    const j = stufe === 'schwer' ? nichtNull(2, 4) : 0, i = nichtNull(-4, 4);
    const a = k + j, c0 = k * m + j * i;
    if (a === 0) continue;
    Ltex = j ? `${klammer(k, m)}${klammer(j, i, false)}` : klammer(k, m);
    ausL = term([a, 'x'], [c0, '']);
    let c = a, d;
    x0 = null;
    if (typ === 'unendlich') d = c0;
    else if (typ === 'keine') d = c0 + nichtNull(-5, 5);
    else {
      c = a + nichtNull(-3, 3);
      x0 = wahl(stufe === 'leicht' ? [1, 2, 3, 4, 5] : stufe === 'mittel' ? [-4, -3, -2, 2, 3, 4] : [-3, -2, 2, 0.5, -0.5, 1.5]);
      d = c0 + (a - c) * x0;
    }
    if (c === 0 || !Number.isInteger(d)) continue;
    // mittel und leicht: rechts schon ausmultipliziert; schwer: rechts wieder eine Klammer, wenn sie aufgeht
    Rtex = stufe === 'schwer' && Math.abs(c) > 1 && d % c === 0 && d !== 0 ? klammer(c, d / c) : term([c, 'x'], [d, '']);
    if (Ltex === Rtex) continue;
    break;
  }
  const v = (z) => String(z).replace('.', '{,}');
  const ANZ = [{ id: 'eine', text: 'genau eine Lösung' }, { id: 'keine', text: 'keine Lösung' }, { id: 'unendlich', text: 'unendlich viele Lösungen' }];
  const sch = [
    { id: 'anz', titel: 'Anzahl der Lösungen', frage: 'Wie viele Lösungen hat die Gleichung? Multipliziere zuerst aus.', _soll: typ, eingabe: { art: 'auswahl', optionen: ANZ },
      pruefe: (w) => (w === typ ? { ok: true, wert: w } : { ok: false, hinweis: w === 'eine' ? 'Nach dem Ausmultiplizieren fallen die \\(x\\)-Terme weg. Was bleibt übrig – eine wahre oder eine falsche Aussage?' : 'Vergleiche die \\(x\\)-Terme auf beiden Seiten nach dem Ausmultiplizieren.' }),
      tipps: [`Links ausmultiplizieren und zusammenfassen: \\(${Ltex} = ${ausL}\\)`, 'Gleiche \\(x\\)-Terme auf beiden Seiten → die \\(x\\) fallen weg. Wahre Aussage: unendlich viele Lösungen, falsche Aussage: keine.'],
      loesung: typ === 'eine' ? `genau eine Lösung: \\(x = ${v(x0)}\\)` : typ === 'keine' ? 'keine Lösung – es bleibt eine falsche Aussage, \\(\\mathbb{L} = \\{\\,\\}\\)' : 'unendlich viele – es bleibt eine wahre Aussage, \\(\\mathbb{L} = \\mathbb{Q}\\)', loesungWert: typ },
  ];
  if (typ === 'eine') {
    sch.push({ id: 'x', titel: 'Lösung', frage: 'Bestimme die Lösung.', _soll: [x0], eingabe: { art: 'felder', felder: [{ name: 'v0', label: 'x =', vorschau: false }] },
      pruefe: (w) => { const z = zahlWert(w.v0); return Number.isFinite(z) && Math.abs(z - x0) < 1e-9 ? { ok: true } : { ok: false, hinweis: 'Alle \\(x\\)-Terme auf eine Seite, Zahlen auf die andere.' }; },
      tipps: ['Ausmultiplizieren, dann wie gewohnt umformen.'], loesung: `\\(x = ${String(x0).replace('.', '{,}')}\\)`, loesungWert: true });
    const inN = Number.isInteger(x0) && x0 >= 0;
    sch.push({ id: 'grund', titel: 'Grundbereich', frage: 'Ist die Gleichung im Grundbereich der natürlichen Zahlen \\(\\mathbb{N}\\) lösbar?', _soll: inN ? 'ja' : 'nein', eingabe: { art: 'auswahl', optionen: [{ id: 'ja', text: 'ja' }, { id: 'nein', text: 'nein' }] },
      pruefe: (w) => (w === (inN ? 'ja' : 'nein') ? { ok: true, wert: w } : { ok: false, hinweis: 'Natürliche Zahlen sind 0, 1, 2, 3, … – keine negativen Zahlen und keine Brüche.' }),
      tipps: ['Gehört die Lösung zu \\(\\mathbb{N} = \\{0; 1; 2; \\ldots\\}\\)?'], loesung: inN ? `ja, \\(${x0} \\in \\mathbb{N}\\)` : `nein, \\(${String(x0).replace('.', '{,}')} \\notin \\mathbb{N}\\) – in \\(\\mathbb{N}\\) ist \\(\\mathbb{L} = \\{\\,\\}\\)`, loesungWert: inN ? 'ja' : 'nein' });
  }
  const fertig2 = [];
  return { text: 'Untersuche die Gleichung.', tex: `${Ltex} = ${Rtex}`, grafik: null, werte: { typ, x0 },
    naechster() { const st = sch.find((x) => !fertig2.includes(x.id)); if (!st) return null; fertig2.push(st.id); return st; } };
}

export function neueAufgabe(stufeWahl, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (art === 'loesbarkeit') return loesbarkeit(stufeWahl);
  const stufe = stufeWahl;
  const gewaehlt = art && art !== 'loesbarkeit' && ['beiderseits', 'klammern', 'brueche'].includes(art) ? art : { leicht: 'beiderseits', mittel: 'klammern', schwer: 'brueche' }[stufe];
  const G = erzeuge(gewaehlt, stufe);
  // Steht die Gleichung schon geordnet da (ax + b = cx + d), beginnt die Musterlösung direkt mit dem Sortieren
  const geordnet = (t) => /^-?\d*x?( [+-] \d+)?$/.test(t);
  const schonGeordnet = geordnet(G.L) && geordnet(G.R);
  const start = { L: linear(G.L), R: linear(G.R) };
  let aktuell = start, schritt = 0, fertig = false;
  const startTex = `${tex(einlesen(G.L))} = ${tex(einlesen(G.R))}`;

  const S = () => {
    const nr = schritt, vorher = aktuell;
    const muster = naechsteMuster(aktuell, nr === 0 && !schonGeordnet);
    const musterText = `${linText(...muster.L)} = ${linText(...muster.R)}`;
    return {
      id: `u${nr}`, titel: nr === 0 ? 'Erste Umformung' : `Umformung ${nr + 1}`, _antwort: { g: musterText },
      frage: nr === 0 ? 'Schreibe die nächste Zeile der Rechnung. Den Rechenbefehl kannst du hinter einen Strich setzen, z. B. „3x = 12 | :3“.' : 'Nächste Zeile:',
      eingabe: { art: 'felder', felder: [{ name: 'g', label: '', breit: true, platzhalter: 'z. B. 4x + 2 = 10', vorschau: false }] },
      pruefe: (w) => {
        const roh = w.g.split('|')[0].replace(/−/g, '-');
        const teile = roh.split('=');
        if (teile.length !== 2 || !teile[0].trim() || !teile[1].trim()) return { ok: false, hinweis: 'Eine Gleichung mit genau einem „=“ eingeben.' };
        let L, R;
        try { L = linear(teile[0]); R = linear(teile[1]); } catch (e) { return { ok: false, hinweis: e.message }; }
        if (!L || !R) return { ok: false, hinweis: 'Das ist keine lineare Gleichung mehr.' };
        const f = (x) => L[0] * x + L[1] - R[0] * x - R[1];
        const steig = L[0] - R[0];
        if (Math.abs(steig) < 1e-12) return { ok: false, hinweis: Math.abs(f(0)) < 1e-9 ? 'Das gilt für alle \\(x\\) – irgendwo ging ein Term verloren.' : 'Das \\(x\\) ist verschwunden – da ist ein Rechenfehler passiert.' };
        if (Math.abs(f(G.x0)) > 1e-7) {
          const xs = (R[1] - L[1]) / steig;
          return { ok: false, hinweis: `Diese Gleichung hat eine andere Lösung (\\(x = ${B(xs).n < 100 ? B(xs).tex() : String(+xs.toFixed(3)).replace('.', '{,}')}\\)). Beide Seiten gleich behandeln, Vorzeichen prüfen.` };
        }
        const neu = { L, R };
        const gleichWieVorher = ['L', 'R'].every((k) => neu[k].every((v, i) => Math.abs(v - vorher[k][i]) < 1e-12));
        if (gleichWieVorher && nr > 0) return { ok: false, hinweis: 'Das ist dieselbe Gleichung wie vorher – forme weiter um.' };
        return { ok: true, wert: { ...neu, tex: `${tex(einlesen(teile[0]))} = ${tex(einlesen(teile[1]))}` } };
      },
      tipps: [muster.tipp, `Zum Beispiel: \\(${glTex(muster)}\\)`],
      loesung: `\\(${glTex(muster)}\\)`, loesungWert: { L: muster.L, R: muster.R, tex: glTex(muster) },
      zusammenfassung: (w) => `\\(${w?.tex || glTex(muster)}\\)`,
    };
  };

  return {
    text: 'Löse die Gleichung durch Äquivalenzumformungen.',
    tex: startTex, grafik: null, werte: { G, start },
    naechster(c) {
      if (schritt > 0) {
        const letzte = c.antworten[`u${schritt - 1}`];
        if (letzte?.L) aktuell = { L: letzte.L, R: letzte.R };
        if (istFertig(aktuell)) fertig = true;
      }
      if (fertig || schritt >= MAX) return null;
      const s = S();
      schritt++;
      return s;
    },
  };
}

export { linear, naechsteMuster };
