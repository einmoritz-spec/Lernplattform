// SVG-Skizzen für Körper (Schrägbild 45°, halbe Tiefe) und einfache ebene Figuren.
// Alle Koordinaten mathematisch (y nach oben); Beschriftungen werden in Pixeln gesetzt und das Bild passend zugeschnitten.

const BLAU = '#1e3a8a', TEXT = '#0f172a', HILF = '#be123c', GRAU = '#64748b';
export const FARBE = { kante: BLAU, text: TEXT, hilf: HILF, grau: GRAU, flaeche: '#dbeafe', seite: '#bfdbfe', hell: '#eff6ff', gruen: '#15803d' };
export const kz = (v, n = 2) => String(+(+v).toFixed(n)).replace('.', ',');
const rund = (v) => +v.toFixed(1);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// ---------- Zeichenelemente ----------
export const zug = (punkte, o = {}) => ({ t: 'zug', punkte, ...o });
export const linie = (p, q, o = {}) => zug([p, q], o);
export const hilfe = (p, q, o = {}) => zug([p, q], { farbe: HILF, breite: 1.8, ...o });
export const text = (p, str, o = {}) => ({ t: 'text', p, str, ...o });
// rechter Winkel bei S zwischen den Richtungen nach P und Q
export const rechts = (S, P, Q, o = {}) => ({ t: 'rw', S, P, Q, ...o });
// Winkelbogen bei S von der Richtung nach P zur Richtung nach Q (kleinerer Winkel), mit Beschriftung
export const bogen = (S, P, Q, str = '', o = {}) => ({ t: 'wb', S, P, Q, str, ...o });
export const punkt = (p, o = {}) => ({ t: 'punkt', p, ...o });

export function ellipse(m, rx, ry, von = 0, bis = 360, o = {}) {
  const n = Math.max(8, Math.ceil(Math.abs(bis - von) / 5));
  const pts = Array.from({ length: n + 1 }, (_, i) => { const w = ((von + ((bis - von) * i) / n) * Math.PI) / 180; return [m[0] + rx * Math.cos(w), m[1] + ry * Math.sin(w)]; });
  return zug(pts, o);
}

// Elemente zu einem SVG zusammensetzen
export function svg(elemente, { label = 'Skizze', breite = 250, hoehe = 200, klasse = '' } = {}) {
  const el = elemente.filter(Boolean);
  const geo = el.flatMap((e) => (e.t === 'zug' ? e.punkte : e.t === 'text' || e.t === 'punkt' ? [e.p] : [e.S]));
  const xs = geo.map((p) => p[0]), ys = geo.map((p) => p[1]);
  const x0 = Math.min(...xs), y1 = Math.max(...ys);
  const f = Math.min(breite / Math.max(1e-9, Math.max(...xs) - x0), hoehe / Math.max(1e-9, y1 - Math.min(...ys)));
  const P = (p) => [(p[0] - x0) * f, (y1 - p[1]) * f];
  let box = [Infinity, Infinity, -Infinity, -Infinity];
  const merke = (x, y) => { box = [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x), Math.max(box[3], y)]; };
  const beschriftung = (x, y, str, { anker = 'middle', farbe = TEXT, groesse = 14, fett = false, hinterlegt = true } = {}) => {
    const b = String(str).length * groesse * 0.56;
    const links = anker === 'start' ? x : anker === 'end' ? x - b : x - b / 2;
    merke(links, y - groesse * 0.7); merke(links + b, y + groesse * 0.6);
    return `<text x="${rund(x)}" y="${rund(y + groesse * 0.35)}" text-anchor="${anker}" font-size="${groesse}"${fett ? ' font-weight="700"' : ''} fill="${farbe}"${hinterlegt ? ' stroke="#fff" stroke-width="3" paint-order="stroke"' : ''}>${esc(str).replace(/_(\w)/g, '<tspan dy="3" font-size="10">$1</tspan>')}</text>`;
  };
  let unten = '', oben = '';
  for (const e of el) {
    if (e.t === 'zug') {
      const pts = e.punkte.map((p) => { const q = P(p); merke(q[0], q[1]); return `${rund(q[0])},${rund(q[1])}`; }).join(' ');
      unten += `<${e.zu ? 'polygon' : 'polyline'} points="${pts}" fill="${e.fuell || 'none'}"${e.deck != null ? ` fill-opacity="${e.deck}"` : ''} stroke="${e.farbe || BLAU}" stroke-width="${e.breite ?? 1.6}"${e.strich ? ' stroke-dasharray="5 4"' : ''} stroke-linejoin="round" stroke-linecap="round"/>`;
    } else if (e.t === 'punkt') {
      const q = P(e.p); merke(q[0] - 4, q[1] - 4); merke(q[0] + 4, q[1] + 4);
      unten += `<circle cx="${rund(q[0])}" cy="${rund(q[1])}" r="${e.r || 3.5}" fill="${e.farbe || TEXT}"/>`;
    } else if (e.t === 'text') {
      const q = P(e.p);
      oben += beschriftung(q[0] + (e.dx || 0), q[1] + (e.dy || 0), e.str, e);
    } else {
      const S = P(e.S), A = P(e.P), B = P(e.Q);
      let a = Math.atan2(A[1] - S[1], A[0] - S[0]), b = Math.atan2(B[1] - S[1], B[0] - S[0]);
      let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      const auf = (w, r) => [S[0] + r * Math.cos(w), S[1] + r * Math.sin(w)];
      if (e.t === 'rw') {
        const r = e.r || 10, u = auf(a, r), v = auf(a + d, r), m = [u[0] + v[0] - S[0], u[1] + v[1] - S[1]];
        unten += `<polyline points="${[u, m, v].map((p) => p.map(rund).join(',')).join(' ')}" fill="none" stroke="${e.farbe || GRAU}" stroke-width="1.3"/>`;
      } else {
        const r = e.r || 24, farbe = e.farbe || HILF;
        const pts = Array.from({ length: 13 }, (_, i) => auf(a + (d * i) / 12, r).map(rund).join(',')).join(' ');
        unten += `<polyline points="${pts}" fill="none" stroke="${farbe}" stroke-width="1.6"/>`;
        if (e.str) {
          const b0 = String(e.str).length * 3.9, m = auf(a + d / 2, r + 8 + b0 * Math.abs(Math.cos(a + d / 2)));
          oben += beschriftung(m[0], m[1], e.str, { farbe, groesse: 13 });
        }
      }
    }
  }
  const rand = 8, W = Math.ceil(box[2] - box[0] + 2 * rand), H = Math.ceil(box[3] - box[1] + 2 * rand);
  return `<svg${klasse ? ` class="${klasse}"` : ''} viewBox="${rund(box[0] - rand)} ${rund(box[1] - rand)} ${W} ${H}" width="100%" role="img" aria-label="${esc(label)}" style="display:block;max-width:${Math.min(420, W)}px;margin:10px auto 2px;font-family:Inter,system-ui,sans-serif;font-weight:500">${unten}${oben}</svg>`;
}

// ---------- Körper ----------
const K = 0.354; // halbe Tiefe unter 45°
export const proj = (x, y, z = 0) => [x + z * K, y + z * K];
const KLEMM = (v, max) => Math.max(v, max / 6); // sehr flache oder schmale Körper bleiben lesbar
const mass = (...w) => { const max = Math.max(...w); return w.map((v) => KLEMM(v, max)); };
const flaeche = (pts, fuell) => zug(pts, { zu: true, fuell, farbe: 'none', breite: 0, deck: 0.75 });

// Elemente eines Quaders (l breit, b tief, h hoch) mit der vorderen linken unteren Ecke bei (x|y)
export function quaderTeile(l, b, h, { x = 0, y = 0, ohneDeckel = false } = {}) {
  const P = (i, j, k) => proj(x + i * l, y + j * h, k * b);
  return [
    flaeche([P(0, 0, 0), P(1, 0, 0), P(1, 1, 0), P(0, 1, 0)], FARBE.flaeche),
    flaeche([P(1, 0, 0), P(1, 0, 1), P(1, 1, 1), P(1, 1, 0)], FARBE.seite),
    flaeche([P(0, 1, 0), P(1, 1, 0), P(1, 1, 1), P(0, 1, 1)], FARBE.hell),
    linie(P(0, 0, 0), P(0, 0, 1), { strich: true, breite: 1.1 }), linie(P(0, 0, 1), P(1, 0, 1), { strich: true, breite: 1.1 }), linie(P(0, 0, 1), P(0, 1, 1), { strich: true, breite: 1.1 }),
    zug([P(0, 0, 0), P(1, 0, 0), P(1, 1, 0), P(0, 1, 0), P(0, 0, 0)]),
    zug([P(1, 0, 0), P(1, 0, 1), P(1, 1, 1), P(1, 1, 0)]),
    ohneDeckel ? zug([P(0, 1, 0), P(0, 1, 1), P(1, 1, 1)]) : zug([P(0, 1, 0), P(0, 1, 1), P(1, 1, 1)]),
  ];
}

export function quader({ l, b, h, tl, tb, th, grund, raum, label = 'Schrägbild eines Quaders', ohneDeckel }) {
  const [L, B, H] = mass(l, b, h);
  const P = (i, j, k) => proj(i * L, j * H, k * B);
  return svg([
    ...quaderTeile(L, B, H, { ohneDeckel }),
    grund && hilfe(P(0, 0, 0), P(1, 0, 1), { strich: true }),
    raum && hilfe(P(0, 0, 0), P(1, 1, 1)),
    grund && text(proj(L * 0.55, 0, B * 0.55), grund, { farbe: HILF, dy: -9 }),
    raum && text(proj(L * 0.5, H * 0.5, B * 0.5), raum, { farbe: HILF, dx: -8, dy: -8, anker: 'end' }),
    tl && text([L / 2, 0], tl, { dy: 13 }),
    tb && text(proj(L, 0, B / 2), tb, { dx: 8, dy: 6, anker: 'start' }),
    th && text(P(1, 0.5, 1), th, { dx: 8, anker: 'start' }),
  ], { label });
}

export function zylinderTeile(r, h, { x = 0, y = 0, deckel = true, boden = true } = {}) {
  const ry = r * 0.32;
  return [
    zug([...ellipse([x, y], r, ry, 180, 360).punkte, ...ellipse([x, y + h], r, ry, 0, -180).punkte], { zu: true, fuell: FARBE.flaeche, farbe: 'none', breite: 0, deck: 0.75 }),
    boden && ellipse([x, y], r, ry, 0, 180, { strich: true, breite: 1.1 }), ellipse([x, y], r, ry, 180, 360),
    deckel && ellipse([x, y + h], r, ry, 0, 360, { fuell: FARBE.hell, deck: 0.7 }),
    linie([x - r, y], [x - r, y + h]), linie([x + r, y], [x + r, y + h]),
  ];
}

export function zylinder({ r, h, ri, tr, td, th, label = 'Schrägbild eines Zylinders' }) {
  const [R, H] = mass(2 * r, h).map((v, i) => (i ? v : v / 2));
  return svg([
    ...zylinderTeile(R, H),
    ri && ellipse([0, H], R * (ri / r), R * (ri / r) * 0.32, 0, 360, { fuell: '#94a3b8', deck: 0.55 }),
    tr && hilfe([0, H], [R, H]), tr && punkt([0, H], { r: 2.5 }), tr && text([R / 2, H], tr, { dy: -9, farbe: HILF }),
    td && hilfe([-R, H], [R, H]), td && text([0, H], td, { dy: -9, farbe: HILF }),
    th && text([R, H / 2], th, { dx: 8, anker: 'start' }),
  ], { label });
}

export function kegelTeile(r, h, { x = 0, y = 0, boden = true, spitzeUnten = false } = {}) {
  const ry = r * 0.32, S = [x, spitzeUnten ? y - h : y + h];
  const rand = spitzeUnten ? ellipse([x, y], r, ry, 0, -180).punkte : ellipse([x, y], r, ry, 180, 360).punkte;
  return [
    zug([...rand, S], { zu: true, fuell: FARBE.flaeche, farbe: 'none', breite: 0, deck: 0.75 }),
    boden && ellipse([x, y], r, ry, 0, 180, { strich: !spitzeUnten, breite: 1.1 }),
    boden && ellipse([x, y], r, ry, 180, 360, { strich: spitzeUnten, breite: spitzeUnten ? 1.1 : 1.6 }),
    zug([[x - r, y], S, [x + r, y]]),
  ];
}

export function kegel({ r, h, tr, th, ts, td, label = 'Schrägbild eines Kegels' }) {
  const [R, H] = mass(2 * r, h).map((v, i) => (i ? v : v / 2));
  return svg([
    ...kegelTeile(R, H),
    (th || tr) && hilfe([0, 0], [0, H], { strich: true }), tr && hilfe([0, 0], [R, 0]), (tr && th) && rechts([0, 0], [R, 0], [0, H]), punkt([0, 0], { r: 2 }),
    tr && text([R / 2, 0], tr, { dy: -9, farbe: HILF }),
    td && text([0, -R * 0.32], td, { dy: 13 }),
    th && text([0, H * 0.42], th, { dx: -6, anker: 'end', farbe: HILF }),
    ts && text([R / 2, H / 2], ts, { dx: 9, anker: 'start' }),
  ], { label });
}

// quadratische Pyramide; th Höhe, ts Seitenkante, ths Höhe einer Seitenfläche
export function pyramideTeile(a, h, { x = 0, y = 0, boden = true } = {}) {
  const P = (i, k) => proj(x + i * a, y, k * a), S = proj(x + a / 2, y + h, a / 2);
  return [
    flaeche([P(0, 0), P(1, 0), S], FARBE.flaeche), flaeche([P(1, 0), P(1, 1), S], FARBE.seite),
    boden && linie(P(0, 0), P(0, 1), { strich: true, breite: 1.1 }), boden && linie(P(0, 1), P(1, 1), { strich: true, breite: 1.1 }), linie(P(0, 1), S, { strich: true, breite: 1.1 }),
    zug([P(0, 0), P(1, 0), P(1, 1), S, P(0, 0)]), linie(P(1, 0), S),
  ];
}

export function pyramide({ a, h, ta, th, ts, ths, td, label = 'Schrägbild einer quadratischen Pyramide' }) {
  const [A, H] = mass(a, h);
  const M = proj(A / 2, 0, A / 2), S = proj(A / 2, H, A / 2), Mv = [A / 2, 0], Mr = proj(A, 0, A / 2);
  return svg([
    ...pyramideTeile(A, H),
    (th || td) && punkt(M, { r: 2 }),
    th && hilfe(M, S, { strich: true }),
    td && hilfe(M, [0, 0], { strich: true }), td && th && rechts(M, [0, 0], S),
    ths && hilfe(Mr, S), ths && th && hilfe(M, Mr, { strich: true }), ths && th && rechts(M, Mr, S),
    th && text(proj(A / 2, H * 0.36, A / 2), th, { dx: -6, anker: 'end', farbe: HILF }),
    td && text([M[0] / 2, M[1] / 2], td, { dy: -9, farbe: HILF }),
    ths && text([(Mr[0] + S[0]) / 2, (Mr[1] + S[1]) / 2], ths, { dx: 8, anker: 'start', farbe: HILF }),
    ts && text([S[0] / 2, S[1] / 2], ts, { dx: -8, anker: 'end' }),
    ta && text(Mv, ta, { dy: 13 }),
  ], { label });
}

export function stumpf({ a, b, h, ta, tb, th, ths, tk, label = 'Schrägbild eines Pyramidenstumpfs' }) {
  const [A, H] = mass(a, h), Bb = Math.max(b * (A / a), A / 5);
  const o = (A - Bb) / 2;
  const U = (i, k) => proj(i * A, 0, k * A), O = (i, k) => proj(o + i * Bb, H, o + k * Bb);
  const M = proj(A / 2, 0, A / 2), Mo = proj(A / 2, H, A / 2), Ur = proj(A, 0, A / 2), Or = proj(o + Bb, H, A / 2);
  return svg([
    flaeche([U(0, 0), U(1, 0), O(1, 0), O(0, 0)], FARBE.flaeche), flaeche([U(1, 0), U(1, 1), O(1, 1), O(1, 0)], FARBE.seite), flaeche([O(0, 0), O(1, 0), O(1, 1), O(0, 1)], FARBE.hell),
    linie(U(0, 0), U(0, 1), { strich: true, breite: 1.1 }), linie(U(0, 1), U(1, 1), { strich: true, breite: 1.1 }), linie(U(0, 1), O(0, 1), { strich: true, breite: 1.1 }),
    zug([U(0, 0), U(1, 0), O(1, 0), O(0, 0), U(0, 0)]), zug([U(1, 0), U(1, 1), O(1, 1), O(1, 0)]), zug([O(0, 0), O(0, 1), O(1, 1)]),
    th && hilfe(M, Mo, { strich: true }), th && punkt(M, { r: 2 }), th && punkt(Mo, { r: 2 }),
    th && text([(M[0] + Mo[0]) / 2, (M[1] + Mo[1]) / 2], th, { dx: -6, anker: 'end', farbe: HILF }),
    ths && hilfe(Ur, Or), ths && text([(Ur[0] + Or[0]) / 2, (Ur[1] + Or[1]) / 2], ths, { dx: 8, anker: 'start', farbe: HILF }),
    tk && hilfe(U(0, 0), O(0, 0)), tk && text([(U(0, 0)[0] + O(0, 0)[0]) / 2, (U(0, 0)[1] + O(0, 0)[1]) / 2], tk, { dx: -8, anker: 'end', farbe: HILF }),
    ta && text([A / 2, 0], ta, { dy: 13 }),
    tb && text(proj(A / 2, H, o + Bb), tb, { dy: -11 }),
  ], { label });
}

export function kugelTeile(r, { x = 0, y = 0 } = {}) {
  return [ellipse([x, y], r, r, 0, 360, { fuell: FARBE.flaeche, deck: 0.6 }), ellipse([x, y], r, r * 0.32, 0, 180, { strich: true, breite: 1.1 }), ellipse([x, y], r, r * 0.32, 180, 360, { breite: 1.1 })];
}
export function kugel({ tr, td, label = 'Skizze einer Kugel' }) {
  return svg([
    ...kugelTeile(10), punkt([0, 0], { r: 2.5 }),
    tr && hilfe([0, 0], [10, 0]), tr && text([5, 0], tr, { dy: -9, farbe: HILF }),
    td && hilfe([-10, 0], [10, 0]), td && text([0, 0], td, { dy: -9, farbe: HILF }),
  ], { label, breite: 150, hoehe: 150 });
}
export function halbkugel({ tr, td, label = 'Skizze einer Halbkugel' }) {
  return svg([
    ellipse([0, 0], 10, 10, 0, 180, { fuell: FARBE.flaeche, deck: 0.7 }), ellipse([0, 0], 10, 3.2, 180, 360), ellipse([0, 0], 10, 3.2, 0, 180, { strich: true, breite: 1.1 }), punkt([0, 0], { r: 2.5 }),
    tr && hilfe([0, 0], [10, 0]), tr && text([5, 0], tr, { dy: -9, farbe: HILF }),
    td && text([0, -3.2], td, { dy: 13 }),
  ], { label, breite: 160, hoehe: 110 });
}

// gerades Prisma mit Dreieck als Grundfläche (vorne), l = Länge nach hinten
export function prisma3({ g, hg, l, tg, th, tl, ts, spitze = 0.5, label = 'Schrägbild eines Dreiecksprismas' }) {
  const [G, H, Len] = mass(g, hg, l);
  const A = [0, 0], B = [G, 0], C = [G * spitze, H];
  const h = (p) => proj(p[0], p[1], Len);
  return svg([
    flaeche([A, B, C], FARBE.flaeche), flaeche([B, h(B), h(C), C], FARBE.seite),
    linie(A, h(A), { strich: true, breite: 1.1 }), linie(h(A), h(B), { strich: true, breite: 1.1 }), linie(h(A), h(C), { strich: true, breite: 1.1 }),
    zug([A, B, C, A]), zug([B, h(B), h(C), C]),
    th && hilfe([C[0], 0], C, { strich: true }), th && rechts([C[0], 0], B, C),
    th && text([C[0], H * 0.38], th, { dx: -5, anker: 'end', farbe: HILF }),
    tg && text([G / 2, 0], tg, { dy: 13 }),
    tl && text(proj(G, 0, Len / 2), tl, { dx: 9, dy: 6, anker: 'start' }),
    ts && text([(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], ts, { dx: -7, anker: 'end' }),
  ], { label });
}

// ---------- zusammengesetzte Körper ----------
export function turm({ r, h, hk, tr, th, thk, dach = 'kegel', label }) {
  const max = Math.max(2 * r, h + hk), R = Math.max(r, max / 10), H = Math.max(h, max / 6), D = Math.max(hk, max / 8);
  const ry = R * 0.32;
  const kuppel = dach === 'kuppel';
  return svg([
    ...zylinderTeile(R, H, { deckel: false }),
    kuppel ? ellipse([0, H], R, R, 0, 180, { fuell: FARBE.hell, deck: 0.8 }) : null,
    ...(kuppel ? [ellipse([0, H], R, ry, 180, 360), ellipse([0, H], R, ry, 0, 180, { strich: true, breite: 1.1 })] : kegelTeile(R, D, { y: H })),
    hilfe([0, H], [R, H]), text([R / 2, H], tr, { dy: -9, farbe: HILF }),
    th && text([R, H / 2], th, { dx: 8, anker: 'start' }),
    thk && hilfe([0, H], [0, H + D], { strich: true }), thk && text([0, H + D * 0.45], thk, { dx: -6, anker: 'end', farbe: HILF }),
  ], { label: label || (kuppel ? 'Zylinder mit aufgesetzter Halbkugel' : 'Zylinder mit aufgesetztem Kegel') });
}

export function haus({ a, h, hp, ta, th, thp, label = 'Quader mit quadratischer Grundfläche und aufgesetzter Pyramide' }) {
  const [A, H, D] = mass(a, h, hp);
  const M = proj(A / 2, H, A / 2), S = proj(A / 2, H + D, A / 2);
  return svg([
    ...quaderTeile(A, A, H), ...pyramideTeile(A, D, { y: H }),
    thp && hilfe(M, S, { strich: true }), thp && punkt(M, { r: 2 }), thp && text([(M[0] + S[0]) / 2, (M[1] + S[1]) / 2], thp, { dx: -6, anker: 'end', farbe: HILF }),
    text([A / 2, 0], ta, { dy: 13 }),
    th && text(proj(A, H / 2, A), th, { dx: 8, anker: 'start' }),
  ], { label });
}

export function eis({ r, h, tr, th, label = 'Kegel mit der Spitze nach unten, oben eine Halbkugel' }) {
  const [R, H] = mass(2 * r, h).map((v, i) => (i ? v : v / 2));
  return svg([
    ...kegelTeile(R, H, { y: 0, spitzeUnten: true }),
    ellipse([0, 0], R, R, 0, 180, { fuell: '#fce7f3', deck: 0.9 }),
    hilfe([0, 0], [R, 0]), text([R / 2, 0], tr, { dy: -9, farbe: HILF }),
    hilfe([0, 0], [0, -H], { strich: true }), text([0, -H / 2], th, { dx: -6, anker: 'end', farbe: HILF }),
  ], { label });
}

// Treppenkörper: unten Quader l × b × h1, links darauf Quader l2 × b × h2 (als Prisma mit L-förmiger Stirnfläche)
export function stufenkoerper({ l, b, h1, l2, h2, tl, tb, th1, tl2, th2, label = 'Körper aus zwei Quadern (Stufe)' }) {
  const [L, B, H1, L2, H2] = mass(l, b, h1, l2, h2);
  const F = [[0, 0], [L, 0], [L, H1], [L2, H1], [L2, H1 + H2], [0, H1 + H2]];
  const h = (p) => proj(p[0], p[1], B);
  const seite = (i, j, f) => flaeche([F[i], F[j], h(F[j]), h(F[i])], f);
  return svg([
    flaeche(F, FARBE.flaeche), seite(1, 2, FARBE.seite), seite(2, 3, FARBE.hell), seite(3, 4, FARBE.seite), seite(4, 5, FARBE.hell),
    zug([...F, F[0]]), ...[1, 2, 3, 4, 5].map((i) => linie(F[i], h(F[i]))), zug([h(F[1]), h(F[2]), h(F[3]), h(F[4]), h(F[5])]),
    linie(F[0], h(F[0]), { strich: true, breite: 1.1 }), linie(h(F[0]), h(F[1]), { strich: true, breite: 1.1 }), linie(h(F[0]), h(F[5]), { strich: true, breite: 1.1 }),
    text([L / 2, 0], tl, { dy: 13 }), text(proj(L, 0, B / 2), tb, { dx: 8, dy: 6, anker: 'start' }),
    text([0, H1 / 2], th1, { dx: -8, anker: 'end' }),
    text([L2 / 2, H1 + H2], tl2, { dy: 13 }), text([0, H1 + H2 / 2], th2, { dx: -8, anker: 'end' }),
  ], { label });
}

// kleiner Würfel (Kante c) vorne links auf einem großen Würfel (Kante a)
export function zweiWuerfel({ a, c, ta, tc, label = 'Kleiner Würfel auf einem großen Würfel' }) {
  const [A, Cc] = mass(a, c);
  return svg([
    ...quaderTeile(A, A, A), ...quaderTeile(Cc, Cc, Cc, { y: A }),
    text([A / 2, 0], ta, { dy: 13 }), text([0, A / 2], ta, { dx: -8, anker: 'end' }),
    text([0, A + Cc / 2], tc, { dx: -8, anker: 'end' }),
  ], { label });
}

export function bohrung({ a, h, r, ta, th, tr, label = 'Quader mit quadratischer Grundfläche und zylinderförmigem Loch von oben nach unten' }) {
  const [A, H] = mass(a, h), R = A * (r / a);
  const M = proj(A / 2, H, A / 2);
  return svg([
    ...quaderTeile(A, A, H),
    ellipse(M, R, R * 0.36, 0, 360, { fuell: '#94a3b8', deck: 0.55 }),
    linie([M[0] - R, M[1]], [M[0] - R, M[1] - H], { strich: true, breite: 1.1 }), linie([M[0] + R, M[1]], [M[0] + R, M[1] - H], { strich: true, breite: 1.1 }),
    ellipse([M[0], M[1] - H], R, R * 0.36, 0, 360, { strich: true, breite: 1.1 }),
    hilfe(M, [M[0] + R, M[1]]), text([M[0] + R / 2, M[1]], tr, { dy: -22, farbe: HILF }),
    text([A / 2, 0], ta, { dy: 13 }), text(proj(A, H / 2, A), th, { dx: 8, anker: 'start' }),
  ], { label });
}
