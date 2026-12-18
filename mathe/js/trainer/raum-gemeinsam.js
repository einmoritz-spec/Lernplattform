// Gemeinsame Helfer für die Trainer der analytischen Geometrie

import { zufall, wahl, zahlWert } from './gemeinsam.js';
import * as R from '../core/raum.js';

export const zv = (a = -3, b = 3) => [zufall(a, b), zufall(a, b), zufall(a, b)];
export const zvNicht0 = (a = -3, b = 3) => { let v; do v = zv(a, b); while (R.istNull(v)); return v; };
export const parallel = (a, b) => R.istNull(R.kreuz(a, b));

const t = (v) => R.zahl(v).replace('−', '-').replace(',', '{,}');
export const vTex = (v) => `\\begin{pmatrix} ${v.map(t).join(' \\\\ ')} \\end{pmatrix}`;
export const pTex = (p, n = '') => `${n}\\left(${p.map(t).join(' \\mid ')}\\right)`;
export const gTex = (g, n = 'g', par = 't') => `${n}\\colon\\ \\vec{x} = ${vTex(g.p)} + ${par} \\cdot ${vTex(g.v)}`;
export const koordTex = (n, d) => R.koordTex({ n, d });

// Punkt-Eingabe in einer Zeile
export const punktFeld = (name = 'S') => ({
  art: 'felder', kompakt: true,
  felder: [{ name: 'x', label: `${name}\\left(\\right.`, nach: '\\mid', vorschau: false }, { name: 'y', nach: '\\mid', vorschau: false }, { name: 'z', nach: '\\left.\\right)', vorschau: false }],
});
export const liesPunkt = (w) => ['x', 'y', 'z'].map((k) => zahlWert(w[k]));
export const liesVektor = (w, n) => [0, 1, 2].map((i) => zahlWert(w[`${n}${i}`]));
export const gleich = (a, b, tol = 1e-6) => a.every((x, i) => Number.isFinite(x) && Math.abs(x - b[i]) <= tol);

// Vektor prüfen; vielfach = auch Vielfache (z. B. Normalenvektor) akzeptieren
export function pruefeVektor(ist, soll, { vielfach = false, gegen = null } = {}) {
  if (ist.some((x) => !Number.isFinite(x))) return { ok: false, hinweis: 'Alle drei Koordinaten eintragen.' };
  if (gleich(ist, soll)) return { ok: true };
  if (vielfach && !R.istNull(ist) && parallel(ist, soll)) return { ok: true };
  if (gegen && gleich(ist, R.mal(soll, -1))) return { ok: false, hinweis: gegen };
  const falschI = [0, 1, 2].filter((i) => Math.abs(ist[i] - soll[i]) > 1e-6);
  if (falschI.length && falschI.every((i) => Math.abs(ist[i] + soll[i]) < 1e-6)) {
    return { ok: false, hinweis: `Bei der ${falschI.map((i) => `${i + 1}.`).join(' und ')} Koordinate stimmt der Betrag, aber das Vorzeichen nicht.` };
  }
  if (falschI.length === 2 && [...ist].sort().join() === [...soll].sort().join()) return { ok: false, hinweis: 'Zwei Koordinaten sind vertauscht.' };
  const n = falschI.length;
  return { ok: false, hinweis: `${n === 1 ? 'Eine Koordinate stimmt' : `${n} Koordinaten stimmen`} noch nicht.` };
}

// Koordinatengleichung als Felder a x + b y + c z = d
export const koordFeld = () => ({
  art: 'felder', kompakt: true,
  felder: [{ name: 'a', nach: 'x\\,+', vorschau: false }, { name: 'b', nach: 'y\\,+', vorschau: false }, { name: 'c', nach: 'z\\,=', vorschau: false }, { name: 'd', vorschau: false }],
});
export function pruefeKoord(w, n, d) {
  const e = ['a', 'b', 'c', 'd'].map((k) => zahlWert(w[k]));
  if (e.some((x) => !Number.isFinite(x))) return { ok: false, hinweis: 'In jedes Feld eine Zahl (auch 0).' };
  const ist = e.slice(0, 3);
  if (R.istNull(ist) || !parallel(ist, n)) {
    const eins = [0, 1, 2].some((i) => { const f = ist.map((x, j) => (j === i ? -x : x)); return !R.istNull(f) && parallel(f, n); });
    if (eins) return { ok: false, hinweis: 'Ein Koeffizient hat das falsche Vorzeichen – vergleiche mit den Koordinaten des Normalenvektors.' };
    if (!R.istNull(ist) && [...ist].sort().join() === [...n].sort().join()) return { ok: false, hinweis: 'Die Koeffizienten stehen in der falschen Reihenfolge: \\(x\\) gehört zur 1., \\(y\\) zur 2., \\(z\\) zur 3. Koordinate von \\(\\vec{n}\\).' };
    return { ok: false, hinweis: 'Die Koeffizienten vor x, y, z sind die Koordinaten des Normalenvektors.' };
  }
  const k = R.skalar(ist, n) / R.skalar(n, n);
  if (Math.abs(e[3] + k * d) < 1e-6 && Math.abs(d) > 1e-9) return { ok: false, hinweis: 'Das Vorzeichen der rechten Seite stimmt nicht: \\(d = \\vec{n} \\cdot \\vec{a}\\) – achte beim Einsetzen auf Minuszeichen.' };
  if (Math.abs(e[3] - k * d) > 1e-6) return { ok: false, hinweis: 'Setze einen Punkt der Ebene ein, um die rechte Seite zu bestimmen.' };
  return { ok: true };
}

export const jaNein = [{ id: 'ja', text: 'ja' }, { id: 'nein', text: 'nein' }];
export { R, wahl, zufall };
