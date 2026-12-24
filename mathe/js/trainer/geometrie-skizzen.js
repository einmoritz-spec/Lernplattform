// Zeichenhelfer für Geometrie-Skizzen als SVG (wird in Aufgabentext, Frage oder Auswahl eingesetzt).
// Alle Punkte in Rechenkoordinaten [x, y] (y nach oben); Abstände von Beschriftungen und Bögen in Pixeln.
// In SVG-Texten keine Formeln \( … \), nur Unicode (α, ², °).

export const FARBE = { tinte: '#0f172a', linie: '#1e3a8a', flaeche: '#dbeafe', hell: '#eff6ff', dunkel: '#bfdbfe', rot: '#e11d48', gruen: '#0f766e', grau: '#64748b', orange: '#b45309' };

const rad = (g) => (g * Math.PI) / 180;
export const dir = (g, l = 1) => [l * Math.cos(rad(g)), l * Math.sin(rad(g))];
export const plus = (p, q, k = 1) => [p[0] + k * q[0], p[1] + k * q[1]];
export const minus = (p, q) => [p[0] - q[0], p[1] - q[1]];
export const mitte = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const laenge = (v) => Math.hypot(v[0], v[1]) || 1;
const norm = (v) => [v[0] / laenge(v), v[1] / laenge(v)];
const schwer = (pts) => [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
const n1 = (v) => (Math.round(v * 10) / 10) || 0;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Leere Zeichnung; breite/hoehe = Platz (in Pixeln der viewBox), in den die Figur eingepasst wird
export function zeichnung({ breite = 300, hoehe = 200 } = {}) {
  const teile = [], punkte = [];
  const merke = (...l) => l.forEach((p) => punkte.push(p));
  const Z = {
    poly(pts, { fill = FARBE.flaeche, stroke = FARBE.linie, dicke = 2, strich = false } = {}) {
      merke(...pts);
      teile.push((M) => ({ svg: `<polygon points="${pts.map((p) => M(p).map(n1).join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${dicke}" stroke-linejoin="round"${strich ? ' stroke-dasharray="6 5"' : ''}/>` }));
      return Z;
    },
    linie(p, q, { farbe = FARBE.linie, dicke = 2, strich = false } = {}) {
      merke(p, q);
      teile.push((M) => { const [a, b] = [M(p), M(q)]; return { svg: `<line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}" stroke="${farbe}" stroke-width="${dicke}" stroke-linecap="round"${strich ? ' stroke-dasharray="6 5"' : ''}/>` }; });
      return Z;
    },
    kreis(m, r, { farbe = FARBE.grau, dicke = 1.8, fill = 'none' } = {}) {
      merke([m[0] - r, m[1] - r], [m[0] + r, m[1] + r]);
      teile.push((M, s) => { const a = M(m); return { svg: `<circle cx="${n1(a[0])}" cy="${n1(a[1])}" r="${n1(r * s)}" fill="${fill}" stroke="${farbe}" stroke-width="${dicke}"/>` }; });
      return Z;
    },
    // Beschriftung bei Punkt p, um (dx, dy) Pixel verschoben (dy nach unten)
    text(p, t, { dx = 0, dy = 0, size = 15, farbe = FARBE.tinte, anker = 'middle', fett = true } = {}) {
      merke(p);
      teile.push((M) => {
        const a = M(p), x = a[0] + dx, y = a[1] + dy, w = String(t).length * size * 0.6;
        const x0 = anker === 'middle' ? x - w / 2 : anker === 'end' ? x - w : x;
        return { box: [x0, y - size * 0.62, x0 + w, y + size * 0.62], svg: `<text x="${n1(x)}" y="${n1(y + size * 0.35)}" text-anchor="${anker}" font-size="${size}" font-weight="${fett ? 700 : 500}" fill="${farbe}" stroke="#fff" stroke-width="3" paint-order="stroke">${esc(t)}</text>` };
      });
      return Z;
    },
    // Punkt mit Namen; richtung = wohin der Name soll (Rechenkoordinaten)
    punkt(p, name = '', richtung = [1, 1], { farbe = FARBE.tinte, r = 3.2 } = {}) {
      merke(p);
      teile.push((M) => { const a = M(p); return { svg: `<circle cx="${n1(a[0])}" cy="${n1(a[1])}" r="${r}" fill="${farbe}"/>` }; });
      if (name) { const u = norm(richtung); Z.text(p, name, { dx: u[0] * 13, dy: -u[1] * 13, farbe }); }
      return Z;
    },
    // Winkelbogen bei S, gegen den Uhrzeigersinn vom Schenkel SP zum Schenkel SQ
    bogen(S, P, Q, { r = 26, text = '', farbe = FARBE.rot, abstand = null, size = 14 } = {}) {
      merke(S);
      const a = Math.atan2(P[1] - S[1], P[0] - S[0]);
      let w = Math.atan2(Q[1] - S[1], Q[0] - S[0]) - a;
      w = ((w % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      teile.push((M) => {
        const m = M(S), pt = (t, rr) => [m[0] + rr * Math.cos(t), m[1] - rr * Math.sin(t)];
        const p0 = pt(a, r).map(n1), p1 = pt(a + w, r).map(n1);
        return { box: [m[0] - r, m[1] - r, m[0] + r, m[1] + r], svg: `<path d="M${n1(m[0])},${n1(m[1])} L${p0.join(',')} A${r},${r} 0 ${w > Math.PI ? 1 : 0} 0 ${p1.join(',')} Z" fill="${farbe}" fill-opacity="0.13" stroke="none"/><path d="M${p0.join(',')} A${r},${r} 0 ${w > Math.PI ? 1 : 0} 0 ${p1.join(',')}" fill="none" stroke="${farbe}" stroke-width="1.8"/>` };
      });
      if (text) {
        const halb = a + w / 2, weit = abstand ?? r + (w < 0.62 ? 24 : String(text).length > 3 ? 19 : 14);
        Z.text(S, text, { dx: weit * Math.cos(halb), dy: -weit * Math.sin(halb), farbe, size });
      }
      return Z;
    },
    // Zeichen für den rechten Winkel bei S zwischen SP und SQ
    recht(S, P, Q, { s = 13, farbe = FARBE.rot } = {}) {
      merke(S);
      teile.push((M) => {
        const m = M(S), u = norm(minus(M(P), m)), v = norm(minus(M(Q), m));
        const a = plus(m, u, s), b = plus(plus(m, u, s), v, s), c = plus(m, v, s), d = plus(plus(m, u, s / 2), v, s / 2);
        return { svg: `<path d="M${a.map(n1)} L${b.map(n1)} L${c.map(n1)}" fill="none" stroke="${farbe}" stroke-width="1.6"/><circle cx="${n1(d[0])}" cy="${n1(d[1])}" r="1.7" fill="${farbe}"/>` };
      });
      return Z;
    },
    // Seitenbeschriftung in der Mitte von PQ, weg vom Bezugspunkt
    seite(P, Q, text, weg, { farbe = FARBE.tinte, abstand = 13, size = 14 } = {}) {
      const m = mitte(P, Q), d = minus(Q, P);
      let n = norm([-d[1], d[0]]);
      if (weg && n[0] * (weg[0] - m[0]) + n[1] * (weg[1] - m[1]) > 0) n = [-n[0], -n[1]];
      const w = String(text).length * size * 0.6;
      return Z.text(m, text, { dx: n[0] * (abstand + (Math.abs(n[0]) * w) / 2.4), dy: -n[1] * abstand, farbe, size });
    },
    // kleine Querstriche für gleich lange Strecken
    marke(P, Q, anzahl = 1, { farbe = FARBE.linie } = {}) {
      teile.push((M) => {
        const a = M(P), b = M(Q), u = norm(minus(b, a)), m = mitte(a, b), n = [-u[1], u[0]];
        let o = '';
        for (let i = 0; i < anzahl; i++) { const c = plus(m, u, (i - (anzahl - 1) / 2) * 5); const p = plus(c, n, 6), q = plus(c, n, -6); o += `<line x1="${n1(p[0])}" y1="${n1(p[1])}" x2="${n1(q[0])}" y2="${n1(q[1])}" stroke="${farbe}" stroke-width="1.8"/>`; }
        return { svg: o };
      });
      return Z;
    },
    // Pfeilspitze auf der Mitte (Zeichen für parallele Geraden)
    pfeil(p, richtung, { farbe = FARBE.linie } = {}) {
      teile.push((M) => {
        const a = M(p), u = norm([richtung[0], -richtung[1]]), n = [-u[1], u[0]];
        const s = plus(a, u, 6), l = plus(plus(a, u, -4), n, 6), r = plus(plus(a, u, -4), n, -6);
        return { svg: `<path d="M${l.map(n1)} L${s.map(n1)} L${r.map(n1)}" fill="none" stroke="${farbe}" stroke-width="2"/>` };
      });
      return Z;
    },
    /* Vieleck mit Beschriftungen. Eckpunkte gegen den Uhrzeigersinn.
       ecken: Namen; seiten[i]: Text an Seite i → i+1; winkel[i]: Text am Winkel bei Ecke i, true = rechter Winkel */
    vieleck(pts, { ecken = [], seiten = [], winkel = [], fill = FARBE.flaeche, r = 24 } = {}) {
      const s = schwer(pts), n = pts.length;
      Z.poly(pts, { fill });
      pts.forEach((p, i) => {
        const q = pts[(i + 1) % n], v = pts[(i + n - 1) % n];
        if (winkel[i] === true) Z.recht(p, q, v);
        else if (winkel[i]) Z.bogen(p, q, v, { text: winkel[i], r });
        if (seiten[i]) Z.seite(p, q, seiten[i], s);
        if (ecken[i]) { const u = norm(minus(p, s)); Z.text(p, ecken[i], { dx: u[0] * 13, dy: -u[1] * 13 }); }
      });
      return Z;
    },
    svg(label, { max = null } = {}) {
      const xs = punkte.map((p) => p[0]), ys = punkte.map((p) => p[1]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const s = Math.min(breite / Math.max(x1 - x0, 1e-9), hoehe / Math.max(y1 - y0, 1e-9));
      const M = (p) => [(p[0] - x0) * s, (y1 - p[1]) * s];
      let ax = 0, ay = 0, bx = (x1 - x0) * s, by = (y1 - y0) * s;
      const innen = teile.map((t) => { const e = t(M, s); if (e.box) { ax = Math.min(ax, e.box[0]); ay = Math.min(ay, e.box[1]); bx = Math.max(bx, e.box[2]); by = Math.max(by, e.box[3]); } return e.svg; }).join('');
      const R = 8, W = Math.ceil(bx - ax + 2 * R), H = Math.ceil(by - ay + 2 * R);
      return `<svg viewBox="${Math.floor(ax - R)} ${Math.floor(ay - R)} ${W} ${H}" width="100%" role="img" aria-label="${esc(label)}" style="display:block;max-width:${max || Math.round(W * 1.15)}px;margin:10px auto 4px;font-family:Inter,system-ui,sans-serif;font-weight:500">${innen}</svg>`;
    },
  };
  return Z;
}

// ---------- Dreiecke und Vierecke nach Maß ----------
// Dreieck aus Grundseite c = AB und den Winkeln α, β
export function dreieckWSW(c, alpha, beta) {
  const b = (c * Math.sin(rad(beta))) / Math.sin(rad(180 - alpha - beta));
  return [[0, 0], [c, 0], dir(alpha, b)];
}
// Dreieck aus den drei Seiten a, b, c (a = BC, b = AC, c = AB)
export function dreieckSSS(a, b, c) {
  const x = (b * b + c * c - a * a) / (2 * c);
  return [[0, 0], [c, 0], [x, Math.sqrt(Math.max(0, b * b - x * x))]];
}
// Viereck ABCD mit den Innenwinkeln α (bei A), β, γ, δ und AB = ab, AD = ad; null, wenn es sich so nicht schließt
export function viereckWinkel(alpha, beta, delta, ab, ad) {
  const A = [0, 0], B = [ab, 0], D = dir(alpha, ad);
  const u = dir(180 - beta), v = dir(180 - beta - delta);
  // B + t·u = D + s·v
  const det = u[0] * -v[1] + v[0] * u[1];
  if (Math.abs(det) < 1e-9) return null;
  const rx = D[0] - B[0], ry = D[1] - B[1];
  const t = (rx * -v[1] + v[0] * ry) / det, s = (u[0] * ry - u[1] * rx) / det;
  if (t < 0.3 * ab || s < 0.3 * ab || t > 2.5 * ab || s > 2.5 * ab) return null;
  return [A, B, plus(B, u, t), D];
}

// ---------- Geraden ----------
/* Winkelfelder an einer Kreuzung: 1 = rechts oben, 2 = links oben, 3 = links unten, 4 = rechts unten.
   Die schräge Gerade hat die Steigungsrichtung alpha (Grad gegen die Waagrechte): Felder 1, 3 = alpha, Felder 2, 4 = 180 − alpha */
export const feldWinkel = (alpha, feld) => (feld % 2 ? alpha : 180 - alpha);
function feldBogen(Z, S, alpha, m) {
  const von = [0, alpha, 180, 180 + alpha][m.feld - 1], bis = [alpha, 180, 180 + alpha, 360][m.feld - 1];
  Z.bogen(S, plus(S, dir(von)), plus(S, dir(bis)), { text: m.text, farbe: m.farbe || FARBE.rot, r: m.r || 22 });
}
// Zwei sich schneidende Geraden; marken: [{ feld, text, farbe }]
export function kreuzungBild(alpha, marken, { label = 'Zwei Geraden schneiden sich' } = {}) {
  const Z = zeichnung({ breite: 270, hoehe: 170 });
  const S = [0, 0], l = 3.2 / Math.max(Math.sin(rad(alpha)), 0.75);
  Z.linie([-4, 0], [4, 0]).linie(dir(alpha, -l * 0.8), dir(alpha, l * 0.8));
  marken.forEach((m) => feldBogen(Z, S, alpha, m));
  return Z.svg(label);
}
// Parallele Geraden g (unten), h (oben) mit schneidender Geraden; marken: [{ an: 'g'|'h', feld, text, farbe }]
export function parallelenBild(alpha, marken, { label = 'Zwei parallele Geraden g und h, geschnitten von einer dritten Geraden', parallel = true } = {}) {
  const Z = zeichnung({ breite: 290, hoehe: 200 });
  const H = 3, k = H / Math.tan(rad(alpha)), Sg = [0, 0], Sh = [k, H];
  const x0 = Math.min(0, k) - 3, x1 = Math.max(0, k) + 3, u = dir(alpha);
  Z.linie([x0, 0], [x1, 0]).linie([x0, H], [x1, H]).linie(plus(Sg, u, -1.6), plus(Sh, u, 1.6));
  if (parallel) { Z.pfeil([x0 + 0.9, 0], [1, 0]).pfeil([x0 + 0.9, H], [1, 0]); }
  Z.text([x1, 0], 'g', { dx: 12, farbe: FARBE.grau }).text([x1, H], 'h', { dx: 12, farbe: FARBE.grau });
  marken.forEach((m) => feldBogen(Z, m.an === 'h' ? Sh : Sg, alpha, m));
  return Z.svg(label);
}

// ---------- Körper im Schrägbild (schräg nach hinten unter 45°, halb verkürzt) ----------
const K = 0.354;
export const schraeg = ([x, y, z]) => [x + K * y, z + K * y];   // y = Tiefe nach hinten
/* Konvexer Körper aus Ecken [x, y, z] und Flächen (Listen von Eckennummern).
   Verdeckte Kanten werden gestrichelt. Gibt die Funktion P(i) für Beschriftungen zurück. */
export function koerper(Z, ecken, flaechen, { betont = [] } = {}) {
  const m3 = [0, 1, 2].map((k) => ecken.reduce((s, p) => s + p[k], 0) / ecken.length);
  const d3 = (p, q) => [p[0] - q[0], p[1] - q[1], p[2] - q[2]];
  const sichtbar = flaechen.map((f) => {
    const [a, b, c] = f.map((i) => ecken[i]), u = d3(b, a), v = d3(c, a);
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const raus = d3(a, m3);
    if (n[0] * raus[0] + n[1] * raus[1] + n[2] * raus[2] < 0) n = n.map((x) => -x);
    return n[0] * K - n[1] + n[2] * K > 1e-9;
  });
  const P = (i) => schraeg(ecken[i]);
  flaechen.forEach((f, k) => { if (sichtbar[k]) Z.poly(f.map(P), { fill: betont.includes(k) ? FARBE.dunkel : FARBE.hell, stroke: 'none' }); });
  const kanten = new Map();
  flaechen.forEach((f, k) => f.forEach((i, j) => {
    const q = f[(j + 1) % f.length], key = i < q ? `${i}-${q}` : `${q}-${i}`;
    kanten.set(key, kanten.get(key) || sichtbar[k]);
  }));
  for (const [key, ok] of kanten) { const [i, j] = key.split('-').map(Number); Z.linie(P(i), P(j), ok ? {} : { strich: true, dicke: 1.4, farbe: FARBE.grau }); }
  return P;
}
// gerades Prisma, dessen Grundfläche (Eckpunkte [x, z], gegen den Uhrzeigersinn) vorne steht
export function prismaEcken(grund, tiefe) {
  const n = grund.length;
  const ecken = [...grund.map(([x, z]) => [x, 0, z]), ...grund.map(([x, z]) => [x, tiefe, z])];
  const flaechen = [[...Array(n).keys()], [...Array(n).keys()].map((i) => i + n), ...[...Array(n).keys()].map((i) => [i, (i + 1) % n, (i + 1) % n + n, i + n])];
  return { ecken, flaechen };
}
// Säule (stehendes Prisma) bzw. Pyramide über einem regelmäßigen n-Eck
export function regelEcken(n, spitze = false, h = 2.6, r = 1.6) {
  const dreh = n === 4 ? -135 : n === 3 ? -130 : -90 - 180 / n + 8;
  const grund = Array.from({ length: n }, (_, i) => { const a = rad(dreh + (i * 360) / n); return [r * Math.cos(a), r * Math.sin(a), 0]; });
  if (spitze) return { ecken: [...grund, [0, 0, h]], flaechen: [[...Array(n).keys()], ...[...Array(n).keys()].map((i) => [i, (i + 1) % n, n])] };
  const ecken = [...grund, ...grund.map(([x, y]) => [x, y, h])];
  return { ecken, flaechen: [[...Array(n).keys()], [...Array(n).keys()].map((i) => i + n), ...[...Array(n).keys()].map((i) => [i, (i + 1) % n, (i + 1) % n + n, i + n])] };
}
/* Quader im Schrägbild: a (Breite), b (Tiefe), c (Höhe); Beschriftung { a, b, c }.
   Die gezeichneten Maße werden bei sehr ungleichen Kanten etwas angeglichen, damit nichts zu dünn wird. */
export function quaderBild(a, b, c, texte = {}, { label = 'Schrägbild eines Quaders', breite = 240, hoehe = 170 } = {}) {
  const g = Math.max(a, b, c) * 0.28, [x, y, z] = [a, b, c].map((v) => Math.max(v, g));
  const Z = zeichnung({ breite, hoehe });
  const { ecken, flaechen } = prismaEcken([[0, 0], [x, 0], [x, z], [0, z]], y);
  const P = koerper(Z, ecken, flaechen);
  if (texte.a) Z.text(mitte(P(0), P(1)), texte.a, { dy: 14 });
  if (texte.b) Z.text(mitte(P(1), P(5)), texte.b, { dx: 8, dy: 9, anker: 'start' });
  if (texte.c) Z.text(mitte(P(5), P(6)), texte.c, { dx: 8, anker: 'start' });
  return Z.svg(label);
}

// ---------- Netze ----------
/* Netz aus Rechtecken [{ x, y, w, h, text, betont }] in Rechenkoordinaten */
export function netzZeichnen(Z, rechtecke) {
  for (const q of rechtecke) {
    Z.poly([[q.x, q.y], [q.x + q.w, q.y], [q.x + q.w, q.y + q.h], [q.x, q.y + q.h]], { fill: q.betont ? FARBE.dunkel : FARBE.hell, dicke: 1.8 });
    if (q.text) Z.text([q.x + q.w / 2, q.y + q.h / 2], q.text, { size: q.size || 16 });
  }
  return Z;
}
// Netz aus Einheitsquadraten; zellen [[x, y], …], texte je Zelle
export function quadratNetz(zellen, texte = [], { label = 'Netz aus Quadraten', kante = 30, max = null } = {}) {
  const b = Math.max(...zellen.map((c) => c[0])) + 1, h = Math.max(...zellen.map((c) => c[1])) + 1;
  const Z = zeichnung({ breite: b * kante, hoehe: h * kante });
  netzZeichnen(Z, zellen.map(([x, y], i) => ({ x, y, w: 1, h: 1, text: texte[i] })));
  return Z.svg(label, { max: max || b * kante + 16 });
}

// ---------- Winkelmesser ----------
/* Halbkreis-Winkelmesser mit zwei Skalen (außen von rechts, innen von links – wie beim Geodreieck).
   schenkel: Richtungen in Grad gegen die Waagrechte (0 … 180) */
export function winkelmesserBild(schenkel, { label = 'Winkelmesser mit zwei Schenkeln' } = {}) {
  const R = 150, cx = 180, cy = 180, p = (g, r) => [n1(cx + r * Math.cos(rad(g))), n1(cy - r * Math.sin(rad(g)))];
  let o = `<path d="M${p(0, R)} A${R},${R} 0 0 0 ${p(180, R)} Z" fill="#fefce8" stroke="${FARBE.grau}" stroke-width="1.5"/>`;
  for (let g = 0; g <= 180; g++) {
    const l = g % 10 === 0 ? 14 : g % 5 === 0 ? 10 : 5;
    o += `<path d="M${p(g, R)} L${p(g, R - l)}" stroke="${FARBE.tinte}" stroke-width="${g % 10 === 0 ? 1.3 : 0.7}"/>`;
  }
  for (let g = 0; g <= 180; g += 10) {
    const h = Math.min(Math.max(g, 3.5), 176.5), a = p(h, R - 23), i = p(h, R - 38);
    o += `<text x="${a[0]}" y="${n1(a[1] + 3.5)}" text-anchor="middle" font-size="10" font-weight="700" fill="${FARBE.tinte}">${g}</text><text x="${i[0]}" y="${n1(i[1] + 3.5)}" text-anchor="middle" font-size="9" fill="${FARBE.gruen}">${180 - g}</text>`;
  }
  for (const g of schenkel) o += `<path d="M${cx},${cy} L${p(g, R + 20)}" stroke="${FARBE.rot}" stroke-width="2" stroke-linecap="round"/>`;
  o += `<circle cx="${cx}" cy="${cy}" r="4" fill="${FARBE.rot}"/><text x="${cx}" y="${cy + 17}" text-anchor="middle" font-size="12" font-weight="700" fill="${FARBE.tinte}">S</text>`;
  return `<svg viewBox="0 0 360 202" width="100%" role="img" aria-label="${esc(label)}" style="display:block;max-width:460px;margin:10px auto 4px;font-family:Inter,system-ui,sans-serif;font-weight:500">${o}</svg>`;
}

// ---------- Parallelogramm und Trapez mit eingezeichneter Höhe ----------
// Grundseite g, Höhe h, schräge Seite b (b > h); tg, th, tb = Beschriftungen
export const paraBild = (g, h, b, tg, th, tb) => {
  const k = Math.sqrt(b * b - h * h), Z = zeichnung({ breite: 250, hoehe: 130 }), P = [[0, 0], [g, 0], [g + k, h], [k, h]];
  Z.poly(P).linie([k, 0], [k, h], { strich: true, farbe: FARBE.rot }).recht([k, 0], [g, 0], [k, h], { s: 10 });
  Z.text([g / 2, 0], tg, { dy: 14 }).text([k, h / 2], th, { dx: 8, anker: 'start', farbe: FARBE.rot });
  if (tb) Z.seite(P[1], P[2], tb, [g / 2, h / 2]);
  return Z.svg('Parallelogramm mit Grundseite und Höhe');
};
export const trapBild = (a, c, h, ta, tc, th) => {
  const x = (a - c) * 0.35, Z = zeichnung({ breite: 240, hoehe: 130 });
  Z.poly([[0, 0], [a, 0], [x + c, h], [x, h]]).linie([x, 0], [x, h], { strich: true, farbe: FARBE.rot }).recht([x, 0], [a, 0], [x, h], { s: 10 });
  Z.text([a / 2, 0], ta, { dy: 14 }).text([x + c / 2, h], tc, { dy: -12 }).text([x, h / 2], th, { dx: 8, anker: 'start', farbe: FARBE.rot });
  return Z.svg('Trapez mit den parallelen Seiten und der Höhe');
};
