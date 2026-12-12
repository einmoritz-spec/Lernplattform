// Zufällige Funktionen (2D) und Objekte (3D) nach Kategorien – lesbar geschrieben, wie im Heft

const z = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nz = (a, b) => { let v; do v = z(a, b); while (v === 0); return v; };
const w = (l) => l[Math.floor(Math.random() * l.length)];
const zahl = (v) => String(v).replace('.', ',');

// Faktor vor einem Term: 1 → '', -1 → '-', ½ → '1/2'
const faktor = (k) => (k === 1 ? '' : k === -1 ? '-' : k === 0.5 ? '1/2' : k === -0.5 ? '-1/2' : k === 0.25 ? '1/4' : k === -0.25 ? '-1/4' : zahl(k));
// Summand mit Vorzeichen anhängen
const plus = (v, rest = '') => (v === 0 ? '' : ` ${v < 0 ? '-' : '+'} ${rest ? (Math.abs(v) === 1 ? '' : zahl(Math.abs(v))) + rest : zahl(Math.abs(v))}`);
const klammer = (s) => (s === 0 ? 'x' : `x ${s < 0 ? '+' : '-'} ${Math.abs(s)}`);

export const KATEGORIEN_2D = [
  { id: 'linear', titel: 'Linear', bsp: 'mx + n', erzeuge: () => `${faktor(w([-3, -2, -1, -0.5, 0.5, 1, 2, 3]))}x${plus(z(-5, 5))}` },
  { id: 'quadratisch', titel: 'Quadratisch', bsp: 'a(x − d)² + e', erzeuge: () => (Math.random() < 0.5 ? `${faktor(w([-2, -1, -0.5, 0.5, 1, 2]))}(${klammer(nz(-4, 4))})^2${plus(z(-4, 4))}` : `${faktor(w([-1, 1, 0.5, -0.5]))}x^2${plus(z(-4, 4), 'x')}${plus(z(-5, 5))}`) },
  { id: 'kubisch', titel: 'Kubisch', bsp: 'ax³ + bx² + cx + d', erzeuge: () => (Math.random() < 0.5 ? `${faktor(w([0.25, -0.25, 0.5, -0.5]))}${[nz(-3, 3), z(-3, 3), nz(-4, 4)].sort((p, q) => (p === 0) - (q === 0)).map((v) => (v === 0 ? 'x' : `(${klammer(v)})`)).join('')}` : `${faktor(w([0.25, -0.25, 0.5, -0.5, 1, -1]))}x^3${plus(z(-2, 2), 'x^2')}${plus(z(-4, 4), 'x')}${plus(z(-3, 3))}`) },
  { id: 'grad4', titel: 'Grad 4', bsp: 'ax⁴ + bx² + c', erzeuge: () => `${faktor(w([0.25, -0.25, 0.5, -0.5]))}x^4${plus(w([-3, -2, -1, 1, 2, 3]), 'x^2')}${plus(z(-2, 3))}` },
  { id: 'potenz', titel: 'Potenzfunktion', bsp: 'a·xⁿ, a/xⁿ', erzeuge: () => (Math.random() < 0.5 ? `${faktor(w([-2, -1, -0.5, 0.5, 1, 2]))}x^${z(2, 5)}` : `${w([1, -1, 2, -2])}/x${w(['', '^2', '^3'])}`) },
  { id: 'exponential', titel: 'Exponential', bsp: 'a·bˣ + c, eˣ', erzeuge: () => { const a = w([1, 2, 3, 0.5, -1]); const vor = a === 1 ? '' : a === -1 ? '-' : `${zahl(a)}*`; const kern = Math.random() < 0.5 ? `${zahl(w([1.5, 2, 3, 0.5, 0.8]))}^x` : `e^(${faktor(w([0.5, 1, -1, -0.5, 2]))}x)`; return `${vor}${kern}${plus(z(-3, 2))}`; } },
  { id: 'logarithmus', titel: 'Logarithmus', bsp: 'a·ln(x − d) + e', erzeuge: () => `${faktor(w([1, 2, -1, 0.5]))}ln(${klammer(z(-3, 3))})${plus(z(-2, 2))}` },
  { id: 'wurzel', titel: 'Wurzel', bsp: 'a√(x − d) + e', erzeuge: () => `${faktor(w([1, 2, -1, 0.5, -2]))}sqrt(${klammer(z(-4, 3))})${plus(z(-3, 3))}` },
  { id: 'trigonometrisch', titel: 'Sinus / Kosinus', bsp: 'a·sin(b(x − c)) + d', erzeuge: () => { const b = w(['', '2', '1/2']), c = z(-2, 2); const innen = b ? `${b}(${klammer(c)})` : klammer(c); return `${faktor(w([1, 2, 3, -1, 0.5]))}${w(['sin', 'cos'])}(${innen})${plus(z(-2, 2))}`; } },
  { id: 'gebrochen', titel: 'Gebrochen-rational', bsp: 'a/(x − p) + q', erzeuge: () => (Math.random() < 0.6 ? `${zahl(nz(-4, 4))}/(${klammer(nz(-4, 4))})${plus(z(-3, 3))}` : `(x^2${plus(z(-4, 4), 'x')}${plus(z(-5, 5))})/(${klammer(nz(-3, 3))})`) },
  { id: 'betrag', titel: 'Betrag', bsp: 'a|x − d| + e', erzeuge: () => `${faktor(w([1, -1, 2, 0.5]))}abs(${klammer(nz(-4, 4))})${plus(z(-3, 3))}` },
];

// Beliebige Kategorie
export const zufallsFunktion = (id) => {
  const k = id ? KATEGORIEN_2D.find((x) => x.id === id) : w(KATEGORIEN_2D);
  return k.erzeuge().replace(/\s+/g, ' ').trim();
};

// ---------- 3D ----------
const P = (a = -4, b = 4) => `(${z(a, b)}|${z(a, b)}|${z(a, b)})`;
const V = () => { let v; do v = [z(-3, 3), z(-3, 3), z(-3, 3)]; while (v.every((x) => x === 0)); return v; };
const vT = (v) => `(${v.join(', ')})`;
const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const koord = (n, d) => {
  const t = [];
  ['x', 'y', 'z'].forEach((v, i) => { const k = n[i]; if (!k) return; t.push(`${t.length ? (k < 0 ? ' - ' : ' + ') : k < 0 ? '-' : ''}${Math.abs(k) === 1 ? '' : Math.abs(k)}${v}`); });
  return `${t.join('')} = ${d}`;
};

// namen: { punkt(), gerade(), ebene(), vektor() } liefern freie Namen
export const KATEGORIEN_3D = [
  { id: 'punkte', titel: 'Drei Punkte', erzeuge: (n) => { const [A, B, C] = [n.punkt(), n.punkt(), n.punkt()]; return [`${A} = ${P()}`, `${B} = ${P()}`, `${C} = ${P()}`]; } },
  { id: 'dreieck', titel: 'Dreieck', erzeuge: (n) => { const [A, B, C] = [n.punkt(), n.punkt(), n.punkt()]; return [`${A} = ${P()}`, `${B} = ${P()}`, `${C} = ${P()}`, `${A}${B}${C}`]; } },
  { id: 'vektor', titel: 'Vektor', erzeuge: (n) => [`${n.vektor()} = ${vT(V())}`] },
  { id: 'gerade', titel: 'Gerade', erzeuge: (n) => [`${n.gerade()}: X = ${P(-3, 3)} + t·${vT(V())}`] },
  { id: 'ebeneK', titel: 'Ebene (Koordinatenform)', erzeuge: (n) => { let v; do v = [z(-3, 3), z(-3, 3), z(-3, 3)]; while (v.filter((x) => x).length < 2); return [`${n.ebene()}: ${koord(v, z(-6, 6))}`]; } },
  { id: 'ebeneP', titel: 'Ebene (Parameterform)', erzeuge: (n) => { let u, v; do { u = V(); v = V(); } while (kreuz(u, v).every((x) => x === 0)); return [`${n.ebene()}: ${P(-3, 3)} + r·${vT(u)} + s·${vT(v)}`]; } },
  { id: 'zweiGeraden', titel: 'Zwei Geraden (zufällige Lage)', erzeuge: (n) => {
    const art = w(['schneiden', 'windschief', 'parallel']);
    const S = [z(-3, 3), z(-3, 3), z(-3, 3)], u = V();
    let v; do v = V(); while (kreuz(u, v).every((x) => x === 0));
    const p = S.map((x, i) => x - u[i] * nz(-2, 2));
    let q;
    if (art === 'schneiden') q = S.map((x, i) => x - v[i] * nz(-2, 2));
    else if (art === 'parallel') { v = u.map((x) => x * w([-1, 2])); q = p.map((x, i) => x + w([1, 2, -1])); }
    else q = S.map((x, i) => x - v[i] + (i === 0 ? 2 : i === 1 ? -1 : 1) * w([1, 2]));
    return [`${n.gerade()}: X = (${p.join('|')}) + t·${vT(u)}`, `${n.gerade()}: X = (${q.join('|')}) + s·${vT(v)}`];
  } },
  { id: 'geradeEbene', titel: 'Gerade und Ebene', erzeuge: (n) => { let e; do e = [z(-3, 3), z(-3, 3), z(-3, 3)]; while (e.filter((x) => x).length < 2); return [`${n.ebene()}: ${koord(e, z(-6, 6))}`, `${n.gerade()}: X = ${P(-3, 3)} + t·${vT(V())}`]; } },
  { id: 'zweiEbenen', titel: 'Zwei Ebenen', erzeuge: (n) => { const e = () => { let v; do v = [z(-3, 3), z(-3, 3), z(-3, 3)]; while (v.filter((x) => x).length < 2); return v; }; return [`${n.ebene()}: ${koord(e(), z(-6, 6))}`, `${n.ebene()}: ${koord(e(), z(-6, 6))}`]; } },
];

// freie Namen aus vorhandenen Zeilen bestimmen
export function namenGeber(texte) {
  const belegt = new Set(texte.map((t) => (/^\s*([A-Za-z][A-Za-z0-9_']*)\s*[=:(]/.exec(t) || [])[1]).filter(Boolean));
  const frei = (liste) => () => { const n = liste.find((x) => !belegt.has(x)) || `${liste[0]}${belegt.size}`; belegt.add(n); return n; };
  return {
    punkt: frei('ABCDPQRSTUVW'.split('')),
    gerade: frei(['g', 'h', 'k', 'l', 'm', 'n', 'g2', 'h2']),
    ebene: frei(['E', 'F', 'G', 'H', 'K', 'L', 'E2', 'F2']),
    vektor: frei(['u', 'v', 'w', 'a', 'b', 'c']),
  };
}
