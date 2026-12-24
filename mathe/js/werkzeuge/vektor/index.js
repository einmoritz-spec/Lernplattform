// Werkzeug: Vektorrechner – Länge, Summe, Skalarprodukt, Winkel, Kreuzprodukt, Abhängigkeit, Punkte

import { Bruch } from '../../core/bruch.js';
import { icon } from '../../ui/icons.js';
import { lies, esc, dezTex, schritteHtml, ergebnisHtml } from '../gemeinsam.js';
import { wurzelBruch } from '../quadratisch/index.js';

const B = (z, n = 1) => new Bruch(z, n);
const OPS = [
  ['laenge', 'Länge (Betrag)'], ['einheit', 'Einheitsvektor'], ['summe', 'Summe und Differenz'], ['vielfach', 'Vielfaches k · a'], ['skalar', 'Skalarprodukt'],
  ['winkel', 'Winkel zwischen a und b'], ['kreuz', 'Kreuzprodukt und Fläche'], ['abhaengig', 'Lineare Abhängigkeit'], ['punkte', 'Punkte A und B: Abstand, Mitte'],
];
const NAMEN = ['x', 'y', 'z'];

const vTex = (v) => `\\begin{pmatrix}${v.map((b) => b.tex()).join('\\\\')}\\end{pmatrix}`;
const kl = (b) => (b.vz < 0 ? `(${b.tex()})` : b.tex());
const sq = (D) => { if (D.vz < 0) return null; if (D.null) return { tex: '0', wert: 0 }; const w = wurzelBruch(D); return { tex: w.rational ? w.rational.tex() : `${w.k.eq(1) ? '' : w.k.tex()}\\sqrt{${w.m}}`, wert: w.rational ? w.rational.wert : w.k.wert * Math.sqrt(w.m), rat: !!w.rational }; };
const skal = (a, b) => a.reduce((s, x, i) => s.add(x.mul(b[i])), B(0));
const kreuz = (a, b) => [a[1].mul(b[2]).sub(a[2].mul(b[1])), a[2].mul(b[0]).sub(a[0].mul(b[2])), a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const summeQ = (v) => v.map((x) => `${kl(x)}^2`).join(' + ');

export function laengeSchritt(v, name) {
  const D = skal(v, v), r = sq(D);
  return { D, r, schritt: { titel: `Länge von ${name}`, text: 'Satz des Pythagoras in den Koordinaten: Wurzel aus der Summe der Quadrate.', tex: `|\\vec{${name}}| = \\sqrt{${v.map((x) => `${kl(x)}^2`).join(' + ')}} = \\sqrt{${D.tex()}} = ${r.tex}${r.rat ? '' : ` \\approx ${dezTex(r.wert, 3)}`}` } };
}

export function rechne(op, d, a, b, k) {
  const sc = [];
  const A = a.slice(0, d), Bv = b.slice(0, d);
  const kopf = (n, v) => `\\vec{${n}} = ${vTex(v)}`;
  if (op === 'laenge') {
    const la = laengeSchritt(A, 'a'), lb = laengeSchritt(Bv, 'b');
    return { schritte: [{ titel: 'Vektoren', tex: `${kopf('a', A)},\\quad ${kopf('b', Bv)}` }, la.schritt, lb.schritt], tex: `|\\vec{a}| = ${la.r.tex},\\quad |\\vec{b}| = ${lb.r.tex}` };
  }
  if (op === 'einheit') {
    const l = laengeSchritt(A, 'a');
    if (l.D.null) return { fehler: 'Der Nullvektor hat keinen Einheitsvektor.' };
    const e = A.map((x) => x.wert / l.r.wert);
    sc.push({ titel: 'Vektor', tex: kopf('a', A) }, l.schritt);
    sc.push({ titel: 'Durch die Länge teilen', text: 'Der Einheitsvektor zeigt in dieselbe Richtung und hat die Länge 1.', tex: `\\vec{a}_0 = \\frac{1}{|\\vec{a}|} \\cdot \\vec{a} = \\frac{1}{${l.r.tex}} \\cdot ${vTex(A)} \\approx \\begin{pmatrix}${e.map((x) => dezTex(x, 3)).join('\\\\')}\\end{pmatrix}` });
    return { schritte: sc, tex: `\\vec{a}_0 \\approx \\begin{pmatrix}${e.map((x) => dezTex(x, 3)).join('\\\\')}\\end{pmatrix}` };
  }
  if (op === 'summe') {
    const s = A.map((x, i) => x.add(Bv[i])), df = A.map((x, i) => x.sub(Bv[i]));
    sc.push({ titel: 'Vektoren', tex: `${kopf('a', A)},\\quad ${kopf('b', Bv)}` });
    sc.push({ titel: 'Summe: Koordinate für Koordinate', tex: `\\vec{a} + \\vec{b} = ${vTex(A)} + ${vTex(Bv)} = ${vTex(A.map((x, i) => `${x.tex()} + ${kl(Bv[i])}`).map((t) => ({ tex: () => t })))} = ${vTex(s)}` });
    sc.push({ titel: 'Differenz', tex: `\\vec{a} - \\vec{b} = ${vTex(A.map((x, i) => ({ tex: () => `${x.tex()} - ${kl(Bv[i])}` })))} = ${vTex(df)}` });
    return { schritte: sc, tex: `\\vec{a}+\\vec{b} = ${vTex(s)},\\quad \\vec{a}-\\vec{b} = ${vTex(df)}` };
  }
  if (op === 'vielfach') {
    const r = A.map((x) => x.mul(k));
    sc.push({ titel: 'Jede Koordinate mit k multiplizieren', tex: `${k.tex()} \\cdot ${vTex(A)} = ${vTex(A.map((x) => ({ tex: () => `${kl(k)} \\cdot ${kl(x)}` })))} = ${vTex(r)}` });
    sc.push({ titel: 'Wirkung', text: k.null ? 'Mit 0 entsteht der Nullvektor.' : k.eq(1) ? 'Mit 1 bleibt der Vektor gleich.' : k.eq(-1) ? 'Die Länge bleibt gleich; die Richtung kehrt sich um.' : `Die Länge wird mit \\(|k| = ${k.abs().tex()}\\) multipliziert${k.vz < 0 ? '; die Richtung kehrt sich um.' : '.'}` });
    return { schritte: sc, tex: `${k.tex()} \\cdot \\vec{a} = ${vTex(r)}` };
  }
  if (op === 'skalar') {
    const s = skal(A, Bv);
    sc.push({ titel: 'Vektoren', tex: `${kopf('a', A)},\\quad ${kopf('b', Bv)}` });
    sc.push({ titel: 'Koordinaten malnehmen und addieren', tex: `\\vec{a} \\cdot \\vec{b} = ${A.map((x, i) => `${kl(x)} \\cdot ${kl(Bv[i])}`).join(' + ')} = ${s.tex()}` });
    sc.push({ titel: 'Orthogonalität', text: s.null ? 'Das Skalarprodukt ist 0 – die Vektoren stehen senkrecht aufeinander (orthogonal).' : 'Das Skalarprodukt ist nicht 0 – die Vektoren sind nicht orthogonal.' });
    return { schritte: sc, tex: `\\vec{a} \\cdot \\vec{b} = ${s.tex()}` };
  }
  if (op === 'winkel') {
    const la = laengeSchritt(A, 'a'), lb = laengeSchritt(Bv, 'b');
    if (la.D.null || lb.D.null) return { fehler: 'Mit dem Nullvektor ist kein Winkel definiert.' };
    const s = skal(A, Bv), c = Math.max(-1, Math.min(1, s.wert / (la.r.wert * lb.r.wert))), phi = (Math.acos(c) * 180) / Math.PI;
    sc.push({ titel: 'Skalarprodukt', tex: `\\vec{a} \\cdot \\vec{b} = ${A.map((x, i) => `${kl(x)} \\cdot ${kl(Bv[i])}`).join(' + ')} = ${s.tex()}` }, la.schritt, lb.schritt);
    sc.push({ titel: 'Winkelformel', tex: `\\cos\\varphi = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| \\cdot |\\vec{b}|} = \\frac{${s.tex()}}{${la.r.tex} \\cdot ${lb.r.tex}} \\approx ${dezTex(c, 4)}` });
    sc.push({ titel: 'Winkel', text: 'Mit dem Taschenrechner (Modus DEG) \\(\\cos^{-1}\\) bilden.', tex: `\\varphi = \\cos^{-1}(${dezTex(c, 4)}) \\approx ${dezTex(phi, 2)}^\\circ` });
    return { schritte: sc, tex: `\\varphi \\approx ${dezTex(phi, 2)}^\\circ` };
  }
  if (op === 'kreuz') {
    const a3 = [A[0], A[1], A[2] || B(0)], b3 = [Bv[0], Bv[1], Bv[2] || B(0)];
    const n = kreuz(a3, b3), D = skal(n, n), r = sq(D);
    const [p, q] = [a3, b3];
    sc.push({ titel: 'Vektoren', tex: `${kopf('a', a3)},\\quad ${kopf('b', b3)}` });
    sc.push({ titel: 'Kreuzprodukt', text: 'Jede Koordinate aus den beiden anderen: über Kreuz multiplizieren und subtrahieren.', tex: `\\vec{a} \\times \\vec{b} = \\begin{pmatrix}${kl(p[1])} \\cdot ${kl(q[2])} - ${kl(p[2])} \\cdot ${kl(q[1])}\\\\ ${kl(p[2])} \\cdot ${kl(q[0])} - ${kl(p[0])} \\cdot ${kl(q[2])}\\\\ ${kl(p[0])} \\cdot ${kl(q[1])} - ${kl(p[1])} \\cdot ${kl(q[0])}\\end{pmatrix} = ${vTex(n)}` });
    sc.push({ titel: 'Probe', text: 'Der Vektor steht senkrecht auf beiden: die Skalarprodukte müssen 0 sein.', tex: `${vTex(n)} \\cdot \\vec{a} = ${skal(n, a3).tex()},\\quad ${vTex(n)} \\cdot \\vec{b} = ${skal(n, b3).tex()}` });
    sc.push({ titel: 'Flächeninhalt', text: 'Der Betrag des Kreuzprodukts ist der Flächeninhalt des aufgespannten Parallelogramms; das Dreieck hat die Hälfte.', tex: `A_{\\text{Parallelogramm}} = |\\vec{a} \\times \\vec{b}| = \\sqrt{${D.tex()}} = ${r.tex}${r.rat ? '' : ` \\approx ${dezTex(r.wert, 3)}`}\\qquad A_{\\text{Dreieck}} \\approx ${dezTex(r.wert / 2, 3)}` });
    return { schritte: sc, tex: `\\vec{a} \\times \\vec{b} = ${vTex(n)}` };
  }
  if (op === 'abhaengig') {
    const a3 = [A[0], A[1], A[2] || B(0)], b3 = [Bv[0], Bv[1], Bv[2] || B(0)];
    const n = kreuz(a3, b3), parallel = n.every((x) => x.null);
    sc.push({ titel: 'Vektoren', tex: `${kopf('a', A)},\\quad ${kopf('b', Bv)}` });
    sc.push({ titel: 'Test über das Kreuzprodukt', text: 'Zwei Vektoren sind genau dann linear abhängig (parallel), wenn ihr Kreuzprodukt der Nullvektor ist.', tex: `\\vec{a} \\times \\vec{b} = ${vTex(n)}` });
    let kk = null;
    if (parallel) { const i = a3.findIndex((x) => !x.null); kk = i >= 0 ? b3[i].div(a3[i]) : null; }
    sc.push({ titel: 'Ergebnis', text: parallel ? (kk ? 'Der Nullvektor kommt heraus – die Vektoren sind parallel.' : 'Der Vektor a ist der Nullvektor – damit sind beide linear abhängig.') : 'Das Kreuzprodukt ist nicht 0 – die Vektoren sind linear unabhängig.', tex: parallel && kk ? `\\vec{b} = ${kk.tex()} \\cdot \\vec{a}` : undefined });
    return { schritte: sc, tex: parallel ? '\\text{linear abhängig}' : '\\text{linear unabhängig}', art: parallel ? 'unendlich' : 'eindeutig' };
  }
  // Punkte A und B
  const AB = A.map((x, i) => Bv[i].sub(x)), l = laengeSchritt(AB, 'AB'), m = A.map((x, i) => x.add(Bv[i]).div(B(2)));
  sc.push({ titel: 'Punkte', tex: `A\\left(${A.map((x) => x.tex()).join('\\,|\\,')}\\right),\\quad B\\left(${Bv.map((x) => x.tex()).join('\\,|\\,')}\\right)` });
  sc.push({ titel: 'Verbindungsvektor', text: 'Spitze minus Fuß: \\(\\overrightarrow{AB} = B - A\\).', tex: `\\overrightarrow{AB} = ${vTex(Bv)} - ${vTex(A)} = ${vTex(AB)}` });
  sc.push({ ...l.schritt, titel: 'Abstand (Länge von AB)' });
  sc.push({ titel: 'Mittelpunkt', tex: `M = \\frac{1}{2}(A + B) = \\left(${m.map((x) => x.tex()).join('\\,|\\,')}\\right)` });
  return { schritte: sc, tex: `d(A;B) = ${l.r.tex}${l.r.rat ? '' : ` \\approx ${dezTex(l.r.wert, 3)}`}` };
}

export function vektorWerkzeug(huelle, { speicher, sichern }) {
  const zu = speicher.vektorZustand || (speicher.vektorZustand = { d: 3, op: 'skalar', a: ['1', '2', '2'], b: ['3', '0', '4'], k: '2' });
  huelle.innerHTML = `<section class="rw">
    <div class="rw-eingabe">
      <div class="rw-kopf"><h1>Vektorrechner</h1>
        <div class="segment" id="vD"><button data-d="2">2D</button><button data-d="3">3D</button></div>
        <button class="ul-knopf" id="vBsp">${icon('zufall')}<span>Beispiel</span></button>
        <button class="ul-knopf" id="vLeer">${icon('reset')}<span>Leeren</span></button>
      </div>
      <label class="rw-auswahl"><span>Aufgabe</span><select id="vOp">${OPS.map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select></label>
      <div class="rw-vektoren" id="vFelder"></div>
      <p class="rw-hinweis" id="vHinweis"></p>
    </div>
    <div class="rw-weg" id="vWeg"></div>
  </section>`;
  const q = (s) => huelle.querySelector(s), weg = q('#vWeg'), felder = q('#vFelder');
  const zeigeB = () => !['laenge', 'einheit', 'vielfach'].includes(zu.op) || zu.op === 'laenge';
  const baue = () => {
    q('#vD').querySelectorAll('button').forEach((b) => b.classList.toggle('aktiv', +b.dataset.d === zu.d));
    q('#vOp').value = zu.op;
    const punkte = zu.op === 'punkte';
    const spalte = (name, key, titel) => `<div class="rw-vspalte"><span>${titel}</span><div class="rw-vektor">${Array.from({ length: zu.d }, (_, i) => `<input data-v="${key}" data-i="${i}" inputmode="decimal" autocomplete="off" aria-label="${titel} ${NAMEN[i]}" value="${esc(zu[key][i] ?? '')}">`).join('')}</div></div>`;
    felder.innerHTML = spalte('a', 'a', punkte ? 'A' : 'a⃗') + (zeigeB() ? spalte('b', 'b', punkte ? 'B' : 'b⃗') : '') + (zu.op === 'vielfach' ? `<div class="rw-vspalte"><span>k</span><input class="rw-k" data-v="k" value="${esc(zu.k)}" inputmode="decimal" autocomplete="off" aria-label="k"></div>` : '');
    q('#vHinweis').textContent = zu.op === 'kreuz' && zu.d === 2 ? 'Im 2D wird die z-Koordinate als 0 gerechnet.' : 'Brüche als 1/2, Dezimalzahlen mit Komma.';
    aus();
  };
  const aus = () => {
    sichern();
    const lesen = (key) => Array.from({ length: zu.d }, (_, i) => { const t = zu[key][i] ?? ''; const v = lies(t); const el = felder.querySelector(`[data-v="${key}"][data-i="${i}"]`); if (el) el.classList.toggle('fehler', !v); return v; });
    const a = lesen('a'), b = zeigeB() ? lesen('b') : Array(zu.d).fill(B(0));
    let k = B(1);
    if (zu.op === 'vielfach') { k = lies(zu.k); felder.querySelector('[data-v="k"]')?.classList.toggle('fehler', !k); }
    if (a.some((x) => !x) || b.some((x) => !x) || !k) { weg.innerHTML = '<p class="rw-leer">Bitte nur Zahlen eingeben.</p>'; return; }
    const leer = (key) => Array.from({ length: zu.d }, (_, i) => String(zu[key][i] ?? '').trim()).every((t) => !t);
    if (leer('a') && (!zeigeB() || leer('b'))) { weg.innerHTML = `<p class="rw-leer">Gib die ${zu.op === 'punkte' ? 'Koordinaten der Punkte' : 'Vektoren'} ein.</p>`; return; }
    const r = rechne(zu.op, zu.d, a, b, k);
    if (r.fehler) { weg.innerHTML = `<p class="rw-leer">${r.fehler}</p>`; return; }
    weg.innerHTML = `${ergebnisHtml(r.art || 'eindeutig', 'Ergebnis', r.tex)}${schritteHtml(r.schritte)}`;
  };
  felder.addEventListener('input', (e) => { const t = e.target; if (t.dataset.v === 'k') zu.k = t.value; else if (t.dataset.v) zu[t.dataset.v][+t.dataset.i] = t.value; aus(); });
  q('#vOp').addEventListener('change', (e) => { zu.op = e.target.value; baue(); });
  q('#vD').addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (b) { zu.d = +b.dataset.d; baue(); } });
  q('#vLeer').onclick = () => { zu.a = ['', '', '']; zu.b = ['', '', '']; baue(); felder.querySelector('input')?.focus(); };
  q('#vBsp').onclick = () => {
    const r = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
    zu.a = [0, 1, 2].map(() => String(r(-5, 6))); zu.b = [0, 1, 2].map(() => String(r(-5, 6))); zu.k = String(r(-3, 4) || 2);
    baue();
  };
  baue();
  return () => {};
}
