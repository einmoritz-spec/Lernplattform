// 3D-Modell des Fernglases. Achse = z, Betrachter bei +z, Objektive bei -z.
import * as THREE from 'three';

const V2 = (r, z) => new THREE.Vector2(r, z);

// Ecken eines Profils abrunden [r, z, rundung] und gerade Strecken fein unterteilen
function profil(pts, schritt = 0.07) {
  const P = pts.map(p => V2(p[0], p[1]));
  const roh = [P[0]];
  for (let i = 1; i < P.length - 1; i++) {
    const a = P[i - 1], b = P[i], c = P[i + 1], f = pts[i][2] ?? 0.04;
    const d1 = a.clone().sub(b), d2 = c.clone().sub(b);
    const r = Math.min(f, d1.length() * 0.48, d2.length() * 0.48);
    const s = b.clone().add(d1.setLength(r)), e = b.clone().add(d2.setLength(r));
    for (let k = 0; k <= 8; k++) {
      const t = k / 8, u = 1 - t;
      roh.push(V2(u * u * s.x + 2 * u * t * b.x + t * t * e.x, u * u * s.y + 2 * u * t * b.y + t * t * e.y));
    }
  }
  roh.push(P[P.length - 1]);
  const out = [roh[0]];
  for (let i = 1; i < roh.length; i++) {
    const a = roh[i - 1], b = roh[i], n = Math.max(1, Math.ceil(a.distanceTo(b) / schritt));
    for (let k = 1; k <= n; k++) out.push(a.clone().lerp(b, k / n));
  }
  return out;
}

// Gitter aus Ringen (u läuft rundherum, ohne Naht)
function gitter(ringe, n, punkt) {
  const pos = new Float32Array(ringe * n * 3), idx = [];
  for (let j = 0; j < ringe; j++) for (let i = 0; i < n; i++) pos.set(punkt(j, i / n * Math.PI * 2), (j * n + i) * 3);
  for (let j = 0; j < ringe - 1; j++) for (let i = 0; i < n; i++) {
    const a = j * n + i, b = j * n + (i + 1) % n, c = a + n, d = b + n;
    idx.push(a, b, d, a, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Drehkörper um die z-Achse; riffel(winkel, z) verschiebt den Radius
function dreh(pts, { n = 360, riffel, schritt } = {}) {
  const p = profil(pts, schritt);
  return gitter(p.length, n, (j, w) => {
    const r = p[j].x + (riffel ? riffel(w, p[j].y, p[j].x) : 0);
    return [r * Math.cos(w), r * Math.sin(w), p[j].y];
  });
}

const weich = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const riffelung = (anzahl, tiefe, z0, z1, rMin) => (w, z, r) =>
  r < rMin ? 0 : -tiefe * weich(-0.35, 0.55, Math.cos(w * anzahl)) * weich(z0, z0 + 0.08, z) * (1 - weich(z1 - 0.08, z1, z));

// Schlauch mit Superellipsen-Querschnitt; Stützstellen [z, x, y, rx, ry, exponent]
function loft(st, n = 300, schritt = 0.07) {
  const spline = k => new THREE.SplineCurve(st.map(s => V2(s[0], s[k])));
  const ringe = [];
  for (let i = 0; i < st.length - 1; i++) {
    const a = st[i], b = st[i + 1];
    const m = Math.max(2, Math.ceil(Math.hypot(b[0] - a[0], b[3] - a[3], b[4] - a[4]) / schritt));
    for (let k = 0; k < m + (i === st.length - 2 ? 1 : 0); k++) ringe.push(a.map((v, q) => v + (b[q] - v) * k / m));
  }
  return gitter(ringe.length, n, (j, w) => {
    const [z, x, y, rx, ry, e] = ringe[j], c = Math.cos(w), s = Math.sin(w);
    return [x + rx * Math.sign(c) * Math.abs(c) ** (2 / e), y + ry * Math.sign(s) * Math.abs(s) ** (2 / e), z];
  });
}

export function baueFernglas(M) {
  const gruppen = { hinten: new THREE.Group(), mitte: new THREE.Group(), vorn: new THREE.Group() };
  const neu = (gruppe, geo, mat, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); gruppen[gruppe].add(m); return m;
  };
  const AX = 3.3;          // halber Augenabstand
  const oeffnungen = [];

  for (const s of [-1, 1]) {
    // ---- vorn: Augenmuschel, Riffelring, Zierring, Dioptrie, Linse ----
    // Augenmuschel (mattschwarz), Rand weich gerundet
    neu('vorn', dreh([[1.9, -1.02], [2.12, -0.95, 0.05], [2.12, -0.12, 0.3], [1.93, 0.14, 0.2], [1.62, 0.1, 0.14], [1.47, -0.12, 0.12], [1.34, -0.62, 0.1], [1.3, -0.9]]), M.muschel, s * AX);
    // Drehgriff mit Riffelung
    neu('vorn', dreh([[1.9, -2.02], [2.19, -1.96, 0.07], [2.19, -1.04, 0.07], [1.9, -0.98]], { n: 960, riffel: riffelung(64, 0.055, -1.9, -1.1, 2.1), schritt: 0.04 }), M.griff, s * AX);
    // schlanker Metallring
    neu('vorn', dreh([[2.0, -2.27], [2.165, -2.23, 0.035], [2.165, -2.075, 0.035], [2.0, -2.03]]), M.metall, s * AX);
    // Okularstutzen / Dioptrie
    neu('vorn', dreh([[1.8, -3.45], [2.04, -3.35, 0.1], [2.04, -2.36, 0.08], [1.85, -2.26]], { n: 800, riffel: s > 0 ? riffelung(80, 0.04, -3.1, -2.5, 1.95) : undefined, schritt: 0.04 }), M.gummiGlatt, s * AX);
    // Tubus innen, Fassungsring und gewölbte Linse
    neu('vorn', dreh([[1.3, -0.9], [1.29, -0.78, 0.02], [1.16, -0.74, 0.02], [1.14, -0.86]]), M.fassung, s * AX);
    const linse = [];
    for (let i = 0; i <= 40; i++) { const r = 1.17 * (1 - i / 40); linse.push([r, -0.86 + 0.3 * (1 - (r / 1.17) ** 2), 0]); }
    neu('vorn', dreh(linse), M.linse, s * AX);
    oeffnungen.push({ x: s * AX, y: 0, z: -0.1, r: 1.47 });   // sichtbarer Innenrand der Muschel

    // ---- mitte: Prismengehäuse ----
    neu('mitte', loft([
      [-9.7, s * 3.55, 0.05, 0.02, 0.02, 2], [-9.55, s * 3.55, 0.05, 1.9, 1.95, 2.1], [-8.6, s * 3.54, 0.05, 2.18, 2.22, 2.3],
      [-6.6, s * 3.5, 0.0, 2.2, 2.42, 2.6], [-4.8, s * 3.42, -0.05, 2.17, 2.34, 2.5], [-3.7, s * 3.32, 0, 2.04, 2.1, 2.1],
      [-3.35, s * 3.3, 0, 1.86, 1.86, 2], [-3.19, s * 3.3, 0, 0.02, 0.02, 2]]), M.gummi);
    // Zierfuge als feiner dunkler Ring
    neu('mitte', dreh([[1.9, -3.56], [2.075, -3.52, 0.03], [2.075, -3.42, 0.03], [1.9, -3.38]]), M.fassung, s * AX);
    // Trageöse außen
    const oese = new THREE.TorusGeometry(0.42, 0.13, 32, 96);
    oese.rotateX(Math.PI / 2);
    neu('mitte', oese, M.metallDunkel, s * 5.72, 0.7, -5.3).scale.set(0.9, 1.25, 1);
    neu('mitte', loft([[-6.05, s * 5.48, 0.7, 0.05, 0.05, 2], [-5.95, s * 5.48, 0.7, 0.3, 0.38, 3], [-4.65, s * 5.48, 0.7, 0.3, 0.38, 3], [-4.55, s * 5.48, 0.7, 0.05, 0.05, 2]], 120), M.gummiGlatt);

    // ---- hinten: Objektivrohre ----
    neu('hinten', dreh([[2.6, -14.7], [2.86, -14.5, 0.08], [2.82, -13.9, 0.08], [2.68, -13.6, 0.3], [2.22, -10.8, 1.2], [1.98, -9.0, 0.3], [1.9, -8.6, 0.1], [0.02, -8.6]], { schritt: 0.09 }), M.gummi, s * 3.62, 0.05);
    neu('hinten', dreh([[2.0, -16.6], [3.08, -16.45, 0.2], [3.1, -14.75, 0.2], [2.7, -14.5]]), M.griff, s * 3.62, 0.05);
    neu('hinten', dreh([[2.6, -14.55], [2.91, -14.43, 0.03], [2.91, -14.27, 0.03], [2.6, -14.12]]), M.metall, s * 3.62, 0.05);
  }

  // ---- Brücke (offen): zwei Stege und Gelenkachse ----
  const steg = (z, tiefe, y) => {
    neu('mitte', loft([
      [z - tiefe, 0, y, 1.6, 0.05, 3], [z - tiefe + 0.12, 0, y, 1.75, 0.34, 4], [z, 0, y - 0.04, 1.75, 0.42, 4],
      [z + tiefe - 0.12, 0, y, 1.75, 0.34, 4], [z + tiefe, 0, y, 1.6, 0.05, 3]], 260, 0.05), M.gummiGlatt);
  };
  steg(-4.35, 0.85, 0.45);
  steg(-8.3, 0.7, 0.8);
  neu('mitte', dreh([[0.1, -9.3], [0.62, -9.2, 0.15], [0.62, -7.5, 0.05], [0.5, -7.42], [0.5, -5.3], [0.64, -5.22, 0.05], [0.64, -3.45, 0.18], [0.45, -3.25, 0.1], [0.1, -3.22]], { n: 200 }), M.gummiGlatt, 0, 0.45);
  neu('mitte', dreh([[0.3, -3.3], [0.4, -3.23, 0.02], [0.39, -3.17, 0.02], [0.33, -3.16, 0.02], [0.33, -3.2]], { n: 160 }), M.metall, 0, 0.45);
  neu('mitte', dreh([[0.34, -3.25], [0.29, -3.14, 0.05], [0.02, -3.11]], { n: 160 }), M.gummiGlatt, 0, 0.45);

  // ---- Fokusrad (quer liegende, geriffelte Walze) ----
  const rad = dreh([[0.02, -0.9], [0.8, -0.86, 0.04], [0.86, -0.78, 0.04], [1.18, -0.74, 0.1], [1.18, 0.74, 0.1], [0.86, 0.78, 0.04], [0.8, 0.86, 0.04], [0.02, 0.9]],
    { n: 720, riffel: riffelung(36, 0.085, -0.68, 0.68, 1.1), schritt: 0.04 });
  rad.rotateY(Math.PI / 2);
  neu('mitte', rad, M.rad, 0, 1.55, -5.9);
  const band = dreh([[1.1, -0.09], [1.2, -0.07, 0.02], [1.2, 0.07, 0.02], [1.1, 0.09]], { n: 240, schritt: 0.03 });
  band.rotateY(Math.PI / 2);
  neu('mitte', band, M.metall, 0, 1.55, -5.9);
  for (const x of [-0.95, 0.95]) {
    const r = dreh([[0.6, -0.07], [0.9, -0.05, 0.03], [0.9, 0.05, 0.03], [0.6, 0.07]]);
    r.rotateY(Math.PI / 2);
    neu('mitte', r, M.metall, x * 0.98, 1.55, -5.9);
  }
  return { gruppen, oeffnungen };
}
