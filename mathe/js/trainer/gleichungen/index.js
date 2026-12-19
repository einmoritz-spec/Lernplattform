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

function erzeuge(stufe) {
  const x0 = nichtNull(-6, 6);
  if (stufe === 'leicht') {
    for (;;) {
      const a = nichtNull(-6, 9), c = zufall(-5, 5);
      if (a === c) continue;
      const b = zufall(-12, 12), d = (a - c) * x0 + b;
      const L = `${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)}`;
      const R = c ? `${c}x ${d < 0 ? '-' : '+'} ${Math.abs(d)}` : `${d}`;
      return { x0, L, R };
    }
  }
  if (stufe === 'mittel') {
    for (;;) {
      const k = nichtNull(-4, 5), m = nichtNull(-6, 6), p = nichtNull(-4, 4), q = nichtNull(-5, 5), s = zufall(-9, 9);
      // k(x + m) + s = p(x − q) + r
      if (k === p || Math.abs(k) < 2 || Math.abs(p) < 2) continue;
      const r = k * (x0 + m) + s - p * (x0 - q);
      const L = `${k}(x ${m < 0 ? '-' : '+'} ${Math.abs(m)})${s ? ` ${s < 0 ? '-' : '+'} ${Math.abs(s)}` : ''}`;
      const R = `${p}(x ${q < 0 ? '+' : '-'} ${Math.abs(q)})${r ? ` ${r < 0 ? '-' : '+'} ${Math.abs(r)}` : ''}`;
      return { x0, L, R };
    }
  }
  for (;;) {
    const k1 = wahl([2, 3, 4, 5]), k2 = wahl([2, 3, 4, 6]);
    if (k1 === k2) continue;
    const m = nichtNull(-5, 5), n = nichtNull(-5, 5);
    const rhs = B((x0 + m) / k1 - (x0 - n) / k2);
    if (rhs.n !== 1 && !(rhs.n <= 4)) continue;
    const L = `(x ${m < 0 ? '-' : '+'} ${Math.abs(m)})/${k1} - (x ${n < 0 ? '+' : '-'} ${Math.abs(n)})/${k2}`;
    const R = rhs.n === 1 ? `${rhs.z}` : `${rhs.z}/${rhs.n}`;
    if (Math.abs(1 / k1 - 1 / k2) < 1e-9) continue;
    return { x0, L, R };
  }
}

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
const ARTSTUFE = { beiderseits: 'leicht', klammern: 'mittel', brueche: 'schwer' };

// Gleichungen ohne oder mit unendlich vielen Lösungen, Lösbarkeit im Grundbereich
function loesbarkeit(stufe) {
  const typ = wahl(['eine', 'keine', 'unendlich']);
  const k = nichtNull(2, 5) * (stufe === 'leicht' ? 1 : wahl([1, -1])), m = nichtNull(-6, 6);
  const v = (z) => (z < 0 ? `- ${Math.abs(z)}` : `+ ${z}`);
  const Ltex = `${k}(x ${v(m)})`;
  let Rtex, x0 = null;
  if (typ === 'unendlich') Rtex = `${k}x ${v(k * m)}`;
  else if (typ === 'keine') { const dd = nichtNull(-5, 5); Rtex = `${k}x ${v(k * m + dd)}`; }
  else {
    const e = nichtNull(-3, 3), c = k + e;
    x0 = wahl(stufe === 'leicht' ? [-3, -2, -1, 2, 3, 4] : [-3, -2, 2, 3, 0.5, -0.5, 1.5]);
    const r = k * (x0 + m) - c * x0;
    Rtex = `${c === 1 ? '' : c === -1 ? '-' : c}x ${v(r)}`;
    if (!Number.isInteger(r)) return loesbarkeit(stufe);
  }
  const ANZ = [{ id: 'eine', text: 'genau eine Lösung' }, { id: 'keine', text: 'keine Lösung' }, { id: 'unendlich', text: 'unendlich viele Lösungen' }];
  const sch = [
    { id: 'anz', titel: 'Anzahl der Lösungen', frage: 'Wie viele Lösungen hat die Gleichung? Multipliziere zuerst aus.', _soll: typ, eingabe: { art: 'auswahl', optionen: ANZ },
      pruefe: (w) => (w === typ ? { ok: true, wert: w } : { ok: false, hinweis: w === 'eine' ? 'Nach dem Ausmultiplizieren fallen die \\(x\\)-Terme weg. Was bleibt übrig – eine wahre oder eine falsche Aussage?' : 'Vergleiche die \\(x\\)-Terme auf beiden Seiten nach dem Ausmultiplizieren.' }),
      tipps: [`Ausmultiplizieren: \\(${k}(x ${v(m)}) = ${k}x ${v(k * m)}\\)`, 'Gleiche \\(x\\)-Terme auf beiden Seiten → die \\(x\\) fallen weg. Wahre Aussage: unendlich viele Lösungen, falsche Aussage: keine.'],
      loesung: typ === 'eine' ? `genau eine: \\(x = ${String(x0).replace('.', '{,}')}\\)` : typ === 'keine' ? 'keine Lösung – es bleibt eine falsche Aussage, \\(\\mathbb{L} = \\{\\,\\}\\)' : 'unendlich viele – es bleibt eine wahre Aussage, \\(\\mathbb{L} = \\mathbb{Q}\\)', loesungWert: typ },
  ];
  if (typ === 'eine') {
    sch.push({ id: 'x', titel: 'Lösung', frage: 'Bestimme die Lösung.', _soll: [x0], eingabe: { art: 'felder', felder: [{ name: 'v0', label: 'x =', vorschau: false }] },
      pruefe: (w) => { const z = zahlWert(w.v0); return Number.isFinite(z) && Math.abs(z - x0) < 1e-9 ? { ok: true } : { ok: false, hinweis: 'Alle \\(x\\)-Terme auf eine Seite, Zahlen auf die andere.' }; },
      tipps: ['Ausmultiplizieren, dann wie gewohnt umformen.'], loesung: `\\(x = ${String(x0).replace('.', '{,}')}\\)`, loesungWert: true });
    const inN = Number.isInteger(x0) && x0 > 0;
    sch.push({ id: 'grund', titel: 'Grundbereich', frage: 'Ist die Gleichung im Grundbereich der natürlichen Zahlen \\(\\mathbb{N}\\) lösbar?', _soll: inN ? 'ja' : 'nein', eingabe: { art: 'auswahl', optionen: [{ id: 'ja', text: 'ja' }, { id: 'nein', text: 'nein' }] },
      pruefe: (w) => (w === (inN ? 'ja' : 'nein') ? { ok: true, wert: w } : { ok: false, hinweis: 'Natürliche Zahlen sind 0, 1, 2, 3, … – keine negativen Zahlen und keine Brüche.' }),
      tipps: ['Gehört die Lösung zu \\(\\mathbb{N} = \\{0; 1; 2; \\ldots\\}\\)?'], loesung: inN ? `ja, \\(${x0} \\in \\mathbb{N}\\)` : `nein, \\(${String(x0).replace('.', '{,}')} \\notin \\mathbb{N}\\) – in \\(\\mathbb{N}\\) ist \\(\\mathbb{L} = \\{\\,\\}\\)`, loesungWert: inN ? 'ja' : 'nein' });
  }
  const fertig2 = [];
  return { text: 'Untersuche die Gleichung.', tex: `${Ltex} = ${Rtex}`.replace(/\b1x/g, 'x'), grafik: null, werte: { typ, x0 },
    naechster() { const st = sch.find((x) => !fertig2.includes(x.id)); if (!st) return null; fertig2.push(st.id); return st; } };
}

export function neueAufgabe(stufeWahl, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (art === 'loesbarkeit') return loesbarkeit(stufeWahl);
  const stufe = ARTSTUFE[art] || stufeWahl;
  const G = erzeuge(stufe);
  const start = { L: linear(G.L), R: linear(G.R) };
  let aktuell = start, schritt = 0, fertig = false;
  const startTex = `${tex(einlesen(G.L))} = ${tex(einlesen(G.R))}`;

  const S = () => {
    const nr = schritt, vorher = aktuell;
    const muster = naechsteMuster(aktuell, nr === 0);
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
