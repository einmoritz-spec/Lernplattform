// Werkzeug: Matrizenrechner – Summe, Produkt, Determinante, Inverse, Transponierte (exakte Brüche)

import { Bruch } from '../../core/bruch.js';
import { lies, esc, schritteHtml, ergebnisHtml } from '../gemeinsam.js';
import { icon } from '../../ui/icons.js';

const mt = (M) => `\\begin{pmatrix} ${M.map((r) => r.map((b) => b.tex()).join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
const kl = (b) => (b.vz < 0 ? `(${b.tex()})` : b.tex());
const null0 = (m, n) => Array.from({ length: m }, () => Array.from({ length: n }, () => new Bruch(0)));
const einheit = (n) => null0(n, n).map((r, i) => r.map((_, j) => new Bruch(i === j ? 1 : 0)));
const kopie = (M) => M.map((r) => r.slice());

export const matAdd = (A, B, vz = 1) => A.map((r, i) => r.map((x, j) => (vz > 0 ? x.add(B[i][j]) : x.sub(B[i][j]))));
export const matMul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s.add(x.mul(B[k][j])), new Bruch(0))));
export const matSkal = (A, k) => A.map((r) => r.map((x) => x.mul(k)));
export const matT = (A) => A[0].map((_, j) => A.map((r) => r[j]));

export function matDet(A) {
  const n = A.length;
  if (n === 1) return A[0][0];
  if (n === 2) return A[0][0].mul(A[1][1]).sub(A[0][1].mul(A[1][0]));
  let s = new Bruch(0);
  for (let j = 0; j < n; j++) s = s.add(A[0][j].mul(matDet(unter(A, 0, j))).mul(j % 2 ? -1 : 1));
  return s;
}
const unter = (A, i, j) => A.filter((_, r) => r !== i).map((r) => r.filter((_, c) => c !== j));

// Gauß-Jordan auf [A | E]; liefert Inverse oder null und die Schritte
export function matInv(A) {
  const n = A.length;
  const M = A.map((r, i) => [...r, ...einheit(n)[i]]);
  const schritte = [];
  const zeigen = () => `\\left(\\begin{array}{${'c'.repeat(n)}|${'c'.repeat(n)}} ${M.map((r) => r.map((b) => b.tex()).join(' & ')).join(' \\\\ ')} \\end{array}\\right)`;
  const rom = ['\\text{I}', '\\text{II}', '\\text{III}', '\\text{IV}'];
  for (let c = 0; c < n; c++) {
    let p = c;
    while (p < n && M[p][c].null) p++;
    if (p === n) return { inv: null, schritte, singulaer: true };
    if (p !== c) { [M[p], M[c]] = [M[c], M[p]]; schritte.push({ titel: 'Zeilen tauschen', text: `Zeile ${c + 1} und ${p + 1} vertauschen (Pivot ≠ 0).`, tex: zeigen() }); }
    const piv = M[c][c];
    if (!piv.eq(1)) { M[c] = M[c].map((b) => b.div(piv)); schritte.push({ titel: 'Pivot auf 1', text: `Zeile ${c + 1} durch $${piv.tex()}$ teilen.`, tex: zeigen() }); }
    for (let r = 0; r < n; r++) {
      if (r === c || M[r][c].null) continue;
      const f = M[r][c];
      M[r] = M[r].map((b, j) => b.sub(f.mul(M[c][j])));
      schritte.push({ titel: 'Spalte nullen', text: `$${rom[r]} - ${kl(f)}\\cdot ${rom[c]}$`, tex: zeigen() });
    }
  }
  return { inv: M.map((r) => r.slice(n)), schritte, singulaer: false };
}

function detSchritte(A) {
  const n = A.length;
  if (n === 1) return [{ titel: 'Determinante', tex: `\\det A = ${A[0][0].tex()}` }];
  if (n === 2) {
    const [a, b, c, d] = [A[0][0], A[0][1], A[1][0], A[1][1]];
    return [
      { titel: 'Formel', text: 'Hauptdiagonale minus Nebendiagonale', tex: `\\det A = a\\,d - b\\,c` },
      { titel: 'Einsetzen', tex: `\\det A = ${kl(a)}\\cdot${kl(d)} - ${kl(b)}\\cdot${kl(c)} = ${matDet(A).tex()}` },
    ];
  }
  if (n === 3) {
    const g = (i, j) => A[i % 3][j % 3];
    const plus = [0, 1, 2].map((s) => g(0, s).mul(g(1, s + 1)).mul(g(2, s + 2)));
    const minus = [0, 1, 2].map((s) => g(0, s).mul(g(1, s + 2)).mul(g(2, s + 1)));
    const t = (s, i, j, k) => `${kl(g(0, s + i))}\\cdot${kl(g(1, s + j))}\\cdot${kl(g(2, s + k))}`;
    return [
      { titel: 'Regel von Sarrus', text: 'Drei Produkte entlang der Hauptdiagonalen addieren, drei entlang der Nebendiagonalen subtrahieren.' },
      { titel: 'Produkte', tex: `\\det A = ${[0, 1, 2].map((s) => t(s, 0, 1, 2)).join(' + ')} - ${[0, 1, 2].map((s) => t(s, 0, 2, 1)).join(' - ')}` },
      { titel: 'Ausrechnen', tex: `\\det A = ${plus.map((b) => kl(b)).join(' + ')} - ${minus.map((b) => kl(b)).join(' - ')} = ${matDet(A).tex()}` },
    ];
  }
  // n = 4: Entwicklung nach der ersten Zeile
  const teile = A[0].map((a, j) => ({ a, j, d: matDet(unter(A, 0, j)) }));
  return [
    { titel: 'Laplace-Entwicklung', text: 'Nach der ersten Zeile entwickeln: Vorzeichen abwechselnd, Unterdeterminanten (3×3) mit Sarrus.' },
    { titel: 'Unterdeterminanten', tex: teile.map((t) => `\\det A_{1${t.j + 1}} = ${t.d.tex()}`).join(',\\; ') },
    { titel: 'Zusammensetzen', tex: `\\det A = ${teile.map((t, i) => `${i ? (t.j % 2 ? '-' : '+') : ''} ${kl(t.a)}\\cdot${kl(t.d)}`).join(' ')} = ${matDet(A).tex()}` },
  ];
}

export function rechne(op, A, B, k) {
  const m = A.length, n = A[0].length;
  const schritte = [{ titel: 'Gegeben', tex: `A = ${mt(A)}${['add', 'sub', 'mul'].includes(op) ? `,\\quad B = ${mt(B)}` : ''}${op === 'skal' ? `,\\quad k = ${k.tex()}` : ''}` }];
  if (op === 'add' || op === 'sub') {
    if (m !== B.length || n !== B[0].length) return { fehler: 'Für Summe und Differenz müssen beide Matrizen gleich groß sein.' };
    const vz = op === 'add' ? '+' : '-';
    schritte.push({ titel: 'Eintragsweise rechnen', tex: mt(A.map((r, i) => r.map((x, j) => ({ tex: () => `${kl(x)} ${vz} ${kl(B[i][j])}` })))) });
    const E = matAdd(A, B, op === 'add' ? 1 : -1);
    return { schritte, art: 'eindeutig', text: op === 'add' ? 'Summe' : 'Differenz', tex: `A ${vz} B = ${mt(E)}`, E };
  }
  if (op === 'skal') {
    schritte.push({ titel: 'Jeden Eintrag multiplizieren', tex: mt(A.map((r) => r.map((x) => ({ tex: () => `${kl(k)}\\cdot${kl(x)}` })))) });
    const E = matSkal(A, k);
    return { schritte, art: 'eindeutig', text: 'Skalarmultiplikation', tex: `k\\cdot A = ${mt(E)}`, E };
  }
  if (op === 'mul') {
    if (n !== B.length) return { fehler: `A hat ${n} Spalten, B hat ${B.length} Zeilen – das Produkt ist nur definiert, wenn diese Zahlen gleich sind.` };
    schritte.push({ titel: 'Zeile mal Spalte', text: `Das Ergebnis ist eine ${m}×${B[0].length}-Matrix. Eintrag $c_{ij}$ = Zeile $i$ von A mal Spalte $j$ von B.`, tex: mt(A.map((r) => B[0].map((_, j) => ({ tex: () => r.map((x, kk) => `${kl(x)}\\cdot${kl(B[kk][j])}`).join(' + ') })))) });
    const E = matMul(A, B);
    return { schritte, art: 'eindeutig', text: 'Produkt', tex: `A\\cdot B = ${mt(E)}`, E };
  }
  if (op === 'trans') {
    const E = matT(A);
    schritte.push({ titel: 'Zeilen und Spalten tauschen', tex: `A^{T} = ${mt(E)}` });
    return { schritte, art: 'eindeutig', text: 'Transponierte', tex: `A^{T} = ${mt(E)}`, E };
  }
  if (m !== n) return { fehler: 'Das geht nur für quadratische Matrizen (gleich viele Zeilen und Spalten).' };
  if (op === 'det') {
    schritte.push(...detSchritte(A));
    const d = matDet(A);
    return { schritte, art: 'eindeutig', text: d.null ? 'Determinante 0' : 'Determinante', tex: `\\det A = ${d.tex()}`, d };
  }
  if (op === 'inv') {
    const d = matDet(A);
    schritte.push({ titel: 'Invertierbar?', text: 'Eine Matrix ist genau dann invertierbar, wenn $\\det A \\neq 0$.', tex: `\\det A = ${d.tex()}` });
    if (d.null) return { schritte, art: 'keine', text: 'Nicht invertierbar', tex: '\\det A = 0 \\Rightarrow A^{-1}\\ \\text{existiert nicht}', singulaer: true };
    if (n === 2) {
      const E2 = [[A[1][1], A[0][1].neg()], [A[1][0].neg(), A[0][0]]];
      schritte.push({ titel: '2×2-Formel', tex: `\\begin{aligned} A^{-1} &= \\frac{1}{\\det A}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix} \\\\ &= \\frac{1}{${d.tex()}}${mt(E2)} \\end{aligned}` });
    }
    schritte.push({ titel: 'Gauß-Jordan', text: `Wir schreiben $A$ neben die Einheitsmatrix und formen so um, dass links die Einheitsmatrix steht.`, tex: `\\left(A\\mid E\\right)` });
    const r = matInv(A);
    schritte.push(...r.schritte.map((s) => ({ ...s })));
    schritte.push({ titel: 'Probe', tex: `A\\cdot A^{-1} = ${mt(matMul(A, r.inv))} = E` });
    return { schritte, art: 'eindeutig', text: 'Inverse Matrix', tex: `A^{-1} = ${mt(r.inv)}`, E: r.inv };
  }
  return { fehler: 'Unbekannte Operation.' };
}

// ---------- Oberfläche ----------
const OPS = [['add', 'A + B'], ['sub', 'A − B'], ['mul', 'A · B'], ['skal', 'k · A'], ['det', 'det A'], ['inv', 'A⁻¹'], ['trans', 'Aᵀ']];
const BSP = [
  { ra: 2, ca: 2, A: [['2', '1'], ['5', '3']] }, { ra: 3, ca: 3, A: [['1', '2', '3'], ['0', '1', '4'], ['5', '6', '0']] },
  { ra: 3, ca: 3, A: [['2', '-1', '0'], ['-1', '2', '-1'], ['0', '-1', '2']] }, { ra: 2, ca: 3, A: [['1', '2', '3'], ['4', '5', '6']] },
];

export function matrixWerkzeug(huelle, { speicher, sichern }) {
  const z = speicher.matrixZustand || (speicher.matrixZustand = { op: 'mul', ra: 2, ca: 2, rb: 2, cb: 2, k: '2', A: [['1', '2'], ['3', '4']], B: [['0', '1'], ['1', '0']] });
  const feld = (M, r, c) => { while (M.length < r) M.push([]); M.length = r; M.forEach((zeile) => { while (zeile.length < c) zeile.push('0'); zeile.length = c; }); };
  huelle.innerHTML = `<section class="rw">
    <div class="rw-eingabe">
      <div class="rw-kopf"><h1>Matrizenrechner</h1>
        <div class="segment" id="mO">${OPS.map(([k, t]) => `<button data-m="${k}">${t}</button>`).join('')}</div>
        <button class="ul-knopf" id="mBsp">${icon('zufall')}<span>Beispiel</span></button>
        <button class="ul-knopf" id="mLeer">${icon('reset')}<span>Leeren</span></button>
      </div>
      <div class="rw-matrizen" id="mFelder"></div>
      <p class="rw-hinweis">Brüche als 1/2, Dezimalzahlen mit Komma. Leere Felder zählen als 0. Größe bis 4×4.</p>
    </div>
    <div class="rw-weg" id="mWeg"></div>
  </section>`;
  const q = (s) => huelle.querySelector(s);
  const weg = q('#mWeg'), felder = q('#mFelder');
  const brauchtB = () => ['add', 'sub', 'mul'].includes(z.op);
  const auswahl = (id, wert) => `<select id="${id}">${[1, 2, 3, 4].map((n) => `<option ${n === wert ? 'selected' : ''}>${n}</option>`).join('')}</select>`;
  const gitter = (name, M, r, c) => `<div class="rw-mat"><div class="rw-mat-kopf"><b>${name}</b> ${auswahl(`m${name}r`, r)} × ${auswahl(`m${name}c`, c)}</div><div class="rw-matgitter" style="grid-template-columns:repeat(${c},1fr)">${M.map((zeile, i) => zeile.map((v, j) => `<input data-m="${name}" data-i="${i}" data-j="${j}" value="${esc(v)}" inputmode="decimal" autocomplete="off" aria-label="${name}${i + 1}${j + 1}">`).join('')).join('')}</div></div>`;
  const zeichne = () => {
    q('#mO').querySelectorAll('button').forEach((b) => b.classList.toggle('aktiv', b.dataset.m === z.op));
    feld(z.A, z.ra, z.ca); feld(z.B, z.rb, z.cb);
    felder.innerHTML = `${gitter('A', z.A, z.ra, z.ca)}${brauchtB() ? gitter('B', z.B, z.rb, z.cb) : ''}${z.op === 'skal' ? `<label class="rw-feld"><span>Faktor k</span><div><input id="mK" value="${esc(z.k)}" inputmode="decimal" autocomplete="off"></div></label>` : ''}`;
    felder.querySelectorAll('select').forEach((s) => s.addEventListener('change', () => { z[s.id[2] + s.id[1].toLowerCase()] = +s.value; zeichne(); }));
    felder.querySelectorAll('input[data-m]').forEach((e) => e.addEventListener('input', () => { z[e.dataset.m][+e.dataset.i][+e.dataset.j] = e.value; rechneNeu(); }));
    const k = felder.querySelector('#mK'); if (k) k.addEventListener('input', () => { z.k = k.value; rechneNeu(); });
    rechneNeu();
  };
  const lese = (M) => M.map((r) => r.map((t) => lies(t)));
  const rechneNeu = () => {
    sichern();
    felder.querySelectorAll('input').forEach((e) => e.classList.remove('fehler'));
    const A = lese(z.A), B = brauchtB() ? lese(z.B) : null, k = lies(z.k);
    let schlecht = false;
    const pruefen = (M, name) => M.forEach((r, i) => r.forEach((b, j) => { if (!b) { schlecht = true; felder.querySelector(`input[data-m="${name}"][data-i="${i}"][data-j="${j}"]`)?.classList.add('fehler'); } }));
    pruefen(A, 'A'); if (B) pruefen(B, 'B');
    if (z.op === 'skal' && !k) { schlecht = true; felder.querySelector('#mK')?.classList.add('fehler'); }
    if (schlecht) { weg.innerHTML = '<p class="rw-leer">Bitte nur Zahlen eingeben.</p>'; return; }
    if ([z.A, brauchtB() ? z.B : []].every((M) => M.every((r) => r.every((t) => !String(t).trim())))) { weg.innerHTML = '<p class="rw-leer">Gib die Einträge der Matrizen ein.</p>'; return; }
    const r = rechne(z.op, A, B, k);
    weg.innerHTML = r.fehler ? `<p class="rw-leer">${r.fehler}</p>` : `${schritteHtml(r.schritte)}${ergebnisHtml(r.art, r.text, r.tex)}`;
  };
  q('#mO').addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (b) { z.op = b.dataset.m; if (z.op === 'mul' && z.rb !== z.ca) { z.rb = z.ca; } if ((z.op === 'add' || z.op === 'sub')) { z.rb = z.ra; z.cb = z.ca; } if (['det', 'inv'].includes(z.op) && z.ra !== z.ca) z.ca = z.ra; zeichne(); } });
  q('#mLeer').onclick = () => { z.A = z.A.map((r) => r.map(() => '')); z.B = z.B.map((r) => r.map(() => '')); zeichne(); };
  q('#mBsp').onclick = () => {
    const b = BSP[Math.floor(Math.random() * BSP.length)];
    const sq = ['det', 'inv'].includes(z.op);
    const pick = sq ? BSP.filter((x) => x.ra === x.ca) : BSP;
    const w = pick[Math.floor(Math.random() * pick.length)];
    z.ra = w.ra; z.ca = w.ca; z.A = w.A.map((r) => r.slice());
    if (z.op === 'mul') { z.rb = z.ca; z.cb = Math.min(4, Math.max(1, z.ra)); } else if (brauchtB()) { z.rb = z.ra; z.cb = z.ca; }
    if (z.op === 'skal' && !lies(z.k)) z.k = '2';
    if (brauchtB()) z.B = Array.from({ length: z.rb }, () => Array.from({ length: z.cb }, () => String(Math.floor(Math.random() * 7) - 2)));
    zeichne();
  };
  zeichne();
  return () => {};
}
