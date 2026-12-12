// Analytische Geometrie im Raum: Vektoren, Geraden, Ebenen, Lagebeziehungen

export const EPS = 1e-9;
export const add = (a, b) => a.map((v, i) => v + b[i]);
export const sub = (a, b) => a.map((v, i) => v - b[i]);
export const mal = (a, k) => a.map((v) => v * k);
export const skalar = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const betrag = (a) => Math.sqrt(skalar(a, a));
export const istNull = (a, eps = 1e-9) => a.every((v) => Math.abs(v) < eps);
const grad = (r) => (r * 180) / Math.PI;

// Ebene aus Punkt und zwei Spannvektoren → { n, d } mit n·x = d
export function ebeneAusParam(p, u, v) {
  const n = kuerzeVektor(kreuz(u, v));
  return { n, d: skalar(n, p), p, u, v };
}

// ganzzahlige Vektoren kürzen (für schöne Normalenvektoren)
export function kuerzeVektor(a) {
  if (!a.every((v) => Math.abs(v - Math.round(v)) < 1e-9)) return a;
  const ggtAll = a.reduce((x, v) => ggt(x, Math.abs(Math.round(v))), 0) || 1;
  const s = (a.find((v) => Math.abs(v) > 1e-9) || 1) < 0 ? -1 : 1;
  return a.map((v) => (Math.round(v) / ggtAll) * s + 0);
}
function ggt(a, b) { return b ? ggt(b, a % b) : a; }

// zwei Spannvektoren einer Koordinatenebene n·x = d bestimmen
export function ebenePunktUndSpann(e) {
  const { n, d } = e;
  const i = [0, 1, 2].reduce((b, k) => (Math.abs(n[k]) > Math.abs(n[b]) ? k : b), 0);
  const p = [0, 0, 0]; p[i] = d / n[i];
  const hilf = i === 2 ? [1, 0, 0] : [0, 0, 1];
  const u = kreuz(n, hilf), v = kreuz(n, u);
  return { p, u, v };
}

// ---------- Lagebeziehungen ----------
export function geradeGerade(g, h) {
  const c = kreuz(g.v, h.v), w = sub(h.p, g.p);
  if (istNull(c, 1e-9 * betrag(g.v) * betrag(h.v))) {
    const abst = betrag(kreuz(w, g.v)) / betrag(g.v);
    return abst < 1e-7 ? { art: 'identisch' } : { art: 'parallel', abstand: abst };
  }
  const spat = skalar(w, c);
  if (Math.abs(spat) < 1e-7 * Math.max(1, betrag(c))) {
    const t = skalar(kreuz(w, h.v), c) / skalar(c, c);
    const winkel = grad(Math.acos(Math.min(1, Math.abs(skalar(g.v, h.v)) / (betrag(g.v) * betrag(h.v)))));
    return { art: 'schneiden', punkt: add(g.p, mal(g.v, t)), winkel };
  }
  return { art: 'windschief', abstand: Math.abs(spat) / betrag(c) };
}

export function geradeEbene(g, e) {
  const nv = skalar(e.n, g.v), np = skalar(e.n, g.p);
  if (Math.abs(nv) < 1e-9 * betrag(e.n) * betrag(g.v)) {
    const abst = Math.abs(np - e.d) / betrag(e.n);
    return abst < 1e-7 ? { art: 'liegt' } : { art: 'parallel', abstand: abst };
  }
  const t = (e.d - np) / nv;
  const winkel = grad(Math.asin(Math.min(1, Math.abs(nv) / (betrag(e.n) * betrag(g.v)))));
  return { art: 'schneiden', punkt: add(g.p, mal(g.v, t)), winkel };
}

export function ebeneEbene(e, f) {
  const r = kreuz(e.n, f.n);
  if (istNull(r, 1e-9 * betrag(e.n) * betrag(f.n))) {
    // Abstand: Punkt von e in f einsetzen
    const p = ebenePunktUndSpann(e).p;
    const abst = Math.abs(skalar(f.n, p) - f.d) / betrag(f.n);
    return abst < 1e-7 ? { art: 'identisch' } : { art: 'parallel', abstand: abst };
  }
  const n11 = skalar(e.n, e.n), n22 = skalar(f.n, f.n), n12 = skalar(e.n, f.n), q = skalar(r, r);
  const p = mal(add(mal(e.n, e.d * n22 - f.d * n12), mal(f.n, f.d * n11 - e.d * n12)), 1 / q);
  const winkel = grad(Math.acos(Math.min(1, Math.abs(n12) / Math.sqrt(n11 * n22))));
  return { art: 'schneiden', gerade: { p, v: kuerzeVektor(r) }, winkel };
}

export const punktEbene = (P, e) => {
  const a = (skalar(e.n, P) - e.d) / betrag(e.n);
  return { abstand: Math.abs(a), fusspunkt: sub(P, mal(e.n, a / betrag(e.n))) };
};
export const punktGerade = (P, g) => {
  const t = skalar(sub(P, g.p), g.v) / skalar(g.v, g.v);
  const F = add(g.p, mal(g.v, t));
  return { abstand: betrag(sub(P, F)), fusspunkt: F };
};

// Winkel zwischen zwei Vektoren in Grad
export const winkel = (a, b) => grad(Math.acos(Math.max(-1, Math.min(1, skalar(a, b) / (betrag(a) * betrag(b))))));

// ---------- Darstellung ----------
export function zahl(v, n = 2) {
  if (Math.abs(v) < 1e-9) return '0';
  const r = Math.round(v);
  if (Math.abs(v - r) < 1e-9) return String(r).replace('-', '−');
  return String(+v.toFixed(n)).replace('.', ',').replace('-', '−');
}
export const ungefaehr = (v, n = 2) => (Math.abs(v - Math.round(v * 10 ** n) / 10 ** n) < 1e-9 ? '=' : '≈');
const texZ = (v) => zahl(v).replace('−', '-').replace(',', '{,}');
export const punktTex = (p, name = '') => `${name}\\left(${p.map(texZ).join(' \\mid ')}\\right)`;
export const vektorTex = (v) => `\\begin{pmatrix} ${v.map(texZ).join(' \\\\ ')} \\end{pmatrix}`;
export function koordTex({ n, d }) {
  const teile = [];
  ['x', 'y', 'z'].forEach((x, i) => {
    const k = n[i];
    if (Math.abs(k) < 1e-12) return;
    const b = Math.abs(k), bt = Math.abs(b - 1) < 1e-12 ? '' : texZ(b);
    teile.push((teile.length ? (k < 0 ? ' - ' : ' + ') : k < 0 ? '-' : '') + bt + x);
  });
  return `${teile.join('')} = ${texZ(d)}`;
}
export const geradeTex = (g, name = 'g') => `${name}\\colon\\ \\vec{x} = ${vektorTex(g.p)} + t \\cdot ${vektorTex(g.v)}`;
