// Trainer: Lineare Gleichungen lösen – Umformung für Umformung (freie Eingabe)

import { einlesen, auswerten, tex } from '../../core/ausdruck.js';
import { Bruch } from '../../core/bruch.js';
import { wahl, zufall, nichtNull } from '../gemeinsam.js';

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

export function neueAufgabe(stufe) {
  const G = erzeuge(stufe);
  const start = { L: linear(G.L), R: linear(G.R) };
  let aktuell = start, schritt = 0, fertig = false;
  const startTex = `${tex(einlesen(G.L))} = ${tex(einlesen(G.R))}`;

  const S = () => {
    const nr = schritt, vorher = aktuell;
    const muster = naechsteMuster(aktuell, nr === 0);
    const musterText = `${linText(...muster.L)} = ${linText(...muster.R)}`;
    return {
      id: `u${nr}`, titel: nr === 0 ? 'Erste Umformung' : `Umformung ${nr + 1}`,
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
