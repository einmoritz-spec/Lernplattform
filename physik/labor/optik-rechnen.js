// Strahlenoptik in der Ebene, reine Rechnung ohne DOM. Längen in cm, y zeigt nach unten, Winkel in Grad.

const RAD = Math.PI / 180;

/* ---------- Stoffe (Wellenlänge in nm) ---------- */
const sellmeier = (B, C) => (nm) => { const q = (nm / 1000) ** 2; return Math.sqrt(1 + B.reduce((s, b, i) => s + (b * q) / (q - C[i]), 0)); };
export const STOFFE = {
  kron: { name: 'Kronglas', n: sellmeier([1.03961212, 0.231792344, 1.01046945], [0.00600069867, 0.0200179144, 103.560653]) }, // Schott N-BK7
  flint: { name: 'Flintglas', n: sellmeier([1.62153902, 0.256287842, 1.64447552], [0.0122241457, 0.0595736775, 147.468793]) }, // Schott N-SF10, schweres Flint
  wasser: { name: 'Wasser', n: (nm) => 1.3242 + 3046 / nm ** 2 }, // Cauchy, 20 °C
  diamant: { name: 'Diamant', n: sellmeier([0.3306, 4.3356], [0.175 ** 2, 0.106 ** 2]) }, // Peter 1923
  eigen: { name: 'Eigene' },
};
export const brechzahl = (e, nm) => (e.stoff === 'eigen' ? e.n : STOFFE[e.stoff].n(nm));

/* ---------- Farben ---------- */
const glocke = (x, m, a, b) => Math.exp(-0.5 * ((x - m) / (x < m ? a : b)) ** 2);
// CIE-1931-Farbwerte (Näherung von Wyman, Sloan, Shirley), dann sRGB, Helligkeit auf den größten Kanal bezogen
export function farbeVon(nm) {
  const x = 1.056 * glocke(nm, 599.8, 37.9, 31) + 0.362 * glocke(nm, 442, 16, 26.7) - 0.065 * glocke(nm, 501.1, 20.4, 26.2);
  const y = 0.821 * glocke(nm, 568.8, 46.9, 40.5) + 0.286 * glocke(nm, 530.9, 16.3, 31.1);
  const z = 1.217 * glocke(nm, 437, 11.8, 36) + 0.681 * glocke(nm, 459, 26, 13.8);
  let c = [3.2406 * x - 1.5372 * y - 0.4986 * z, -0.9689 * x + 1.8758 * y + 0.0415 * z, 0.0557 * x - 0.204 * y + 1.057 * z].map((v) => Math.max(0, v));
  const m = Math.max(...c, 1e-6), hell = nm < 420 ? 0.55 + (0.45 * (nm - 380)) / 40 : nm > 660 ? 1 - (0.45 * (nm - 660)) / 80 : 1;
  return c.map((v) => Math.max(0, v / m) ** (1 / 2.2) * hell);
}
export const LICHT = { rot: { nm: 650, rgb: [1, 0.08, 0.06] }, gruen: { nm: 532, rgb: [0.08, 1, 0.12] }, blau: { nm: 460, rgb: [0.1, 0.25, 1] } };
// Weißes Licht als n Wellenlängen; die Anteile sind so gewogen, dass alle zusammen wieder Weiß ergeben
export function spektrum(n) {
  const roh = Array.from({ length: n }, (_, i) => { const nm = 400 + (300 * (i + 0.5)) / n; return { nm, rgb: farbeVon(nm) }; });
  const summe = [0, 1, 2].map((k) => roh.reduce((s, f) => s + f.rgb[k], 0));
  return roh.map((f) => ({ nm: f.nm, rgb: f.rgb, teil: f.rgb.map((v, k) => v / summe[k]) }));
}

/* ---------- Körper ---------- */
export const istKoerper = (e) => ['prisma', 'halbkreis', 'rechteck', 'kreis', 'sammel', 'zerstreu', 'leiter'].includes(e.typ);
export const istQuelle = (e) => ['laser', 'buendel', 'punkt'].includes(e.typ);
export function dreh(x, y, w) { const c = Math.cos(w * RAD), s = Math.sin(w * RAD); return [x * c - y * s, x * s + y * c]; }
export const lokal = (e, x, y) => dreh(x - e.x, y - e.y, -e.w);
export const welt = (e, x, y) => { const [a, b] = dreh(x, y, e.w); return [a + e.x, b + e.y]; };

export function linsenMasse(e) {
  const R = Math.max(e.r, e.h * 1.02), pfeil = R - Math.sqrt(R * R - e.h * e.h), mitte = e.typ === 'sammel' ? 2 * pfeil + 0.4 : 0.8;
  return { R, pfeil, mitte, halbwinkel: Math.asin(e.h / R) / RAD };
}
export function prismaEcken(e) {
  const h = e.s * Math.cos((e.g / 2) * RAD), b = e.s * Math.sin((e.g / 2) * RAD);
  return [[0, (-2 * h) / 3], [b, h / 3], [-b, h / 3]];
}
// Lichtleiter: Kreisbogen (Mittellinie Länge l, gebogen um bieg Grad) mit Breite d; bieg = 0 ist gerade
// Zu starke Biegung wird begrenzt, damit die Innenseite einen Radius behält
function bogenMasse(e) { const t = Math.min(e.bieg * RAD, e.l / (e.d / 2 + 1.5)), rho = e.l / t; return { rho, mitte: [0, rho], halb: t / RAD / 2 }; }

const strecke = (a, b, art) => ({ s: 1, a, b, art });
const bogen = (m, r, mitte, halb, art) => ({ s: 0, m, r, mitte, halb, art });
// Grenzflächen in Körperkoordinaten
function flaechenLokal(e) {
  if (e.typ === 'prisma') { const p = prismaEcken(e); return p.map((a, i) => strecke(a, p[(i + 1) % 3], 'glas')); }
  if (e.typ === 'rechteck') { const a = e.l / 2, b = e.d / 2, p = [[-a, -b], [a, -b], [a, b], [-a, b]]; return p.map((q, i) => strecke(q, p[(i + 1) % 4], 'glas')); }
  if (e.typ === 'kreis') return [bogen([0, 0], e.r, 0, 180, 'glas')];
  if (e.typ === 'halbkreis') return [bogen([0, 0], e.r, 90, 90, 'glas'), strecke([-e.r, 0], [e.r, 0], 'glas')];
  if (e.typ === 'sammel' || e.typ === 'zerstreu') {
    const { R, pfeil, mitte, halbwinkel: a } = linsenMasse(e), s = e.typ === 'sammel';
    const rand = s ? mitte / 2 - pfeil : mitte / 2 + pfeil;
    return [bogen([s ? -mitte / 2 + R : -mitte / 2 - R, 0], R, s ? 180 : 0, a, 'glas'), bogen([s ? mitte / 2 - R : mitte / 2 + R, 0], R, s ? 0 : 180, a, 'glas'),
      strecke([-rand, -e.h], [rand, -e.h], 'glas'), strecke([-rand, e.h], [rand, e.h], 'glas')];
  }
  if (e.typ === 'leiter') {
    const d = e.d / 2;
    if (e.bieg < 1) return flaechenLokal({ typ: 'rechteck', l: e.l, d: e.d });
    const { mitte, rho, halb } = bogenMasse(e);
    const ende = (sg) => { const w = (-90 + sg * halb) * RAD; return strecke([mitte[0] + (rho - d) * Math.cos(w), mitte[1] + (rho - d) * Math.sin(w)], [mitte[0] + (rho + d) * Math.cos(w), mitte[1] + (rho + d) * Math.sin(w)], 'glas'); };
    return [bogen(mitte, rho + d, -90, halb, 'glas'), bogen(mitte, rho - d, -90, halb, 'glas'), ende(-1), ende(1)];
  }
  if (e.typ === 'spiegel') return [strecke([0, -e.l / 2], [0, e.l / 2], 'spiegel')];
  if (e.typ === 'hohl' || e.typ === 'woelb') {
    // Scheitel in (0|0), spiegelnde Seite zeigt nach links (−x)
    const a = Math.asin(Math.min(0.99, e.h / e.r)) / RAD, hohl = e.typ === 'hohl';
    return [bogen([hohl ? -e.r : e.r, 0], e.r, hohl ? 0 : 180, a, 'spiegel')];
  }
  if (e.typ === 'schirm') return [strecke([0, -e.l / 2], [0, e.l / 2], 'schirm')];
  if (e.typ === 'blende') {
    const a = e.l / 2, o = e.o / 2;
    if (o <= 0) return [strecke([0, -a], [0, a], 'matt')];
    return [strecke([0, -a], [0, -o], 'matt'), strecke([0, o], [0, a], 'matt')];
  }
  return [];
}
export function flaechen(e) {
  return flaechenLokal(e).map((f, i) => (f.s
    ? { ...f, a: welt(e, ...f.a), b: welt(e, ...f.b), e, i }
    : { ...f, m: welt(e, ...f.m), mitte: f.mitte + e.w, e, i }));
}
export function enthaelt(e, px, py) {
  const [x, y] = lokal(e, px, py);
  switch (e.typ) {
    case 'prisma': { const p = prismaEcken(e); return p.every((a, i) => { const b = p[(i + 1) % 3]; return (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]) >= 0; }); }
    case 'rechteck': return Math.abs(x) <= e.l / 2 && Math.abs(y) <= e.d / 2;
    case 'kreis': return x * x + y * y <= e.r * e.r;
    case 'halbkreis': return y >= 0 && x * x + y * y <= e.r * e.r;
    case 'sammel': case 'zerstreu': {
      if (Math.abs(y) > e.h) return false;
      const { R, pfeil, mitte } = linsenMasse(e);
      if (e.typ === 'sammel') return Math.hypot(x - (-mitte / 2 + R), y) <= R && Math.hypot(x - (mitte / 2 - R), y) <= R;
      return Math.abs(x) <= mitte / 2 + pfeil && Math.hypot(x - (-mitte / 2 - R), y) >= R && Math.hypot(x - (mitte / 2 + R), y) >= R;
    }
    case 'leiter': {
      if (e.bieg < 1) return Math.abs(x) <= e.l / 2 && Math.abs(y) <= e.d / 2;
      const { mitte, rho, halb } = bogenMasse(e), dx = x - mitte[0], dy = y - mitte[1];
      return Math.abs(Math.hypot(dx, dy) - rho) <= e.d / 2 && Math.abs(winkelDiff(Math.atan2(dy, dx) / RAD, -90)) <= halb;
    }
    default: return false;
  }
}
export const winkelDiff = (a, b) => ((((a - b) % 360) + 540) % 360) - 180;

/* ---------- Brennweite (Linsenschleiferformel für dicke Linsen, Kugelspiegel) ---------- */
export function brennweite(e, nm = 589) {
  if (e.typ === 'hohl') return { f: e.r / 2, s: e.r / 2 };
  if (e.typ === 'woelb') return { f: -e.r / 2, s: -e.r / 2 };
  const n = brechzahl(e, nm), { R, mitte: d } = linsenMasse(e), R1 = e.typ === 'sammel' ? R : -R, R2 = -R1;
  const f = 1 / ((n - 1) * (1 / R1 - 1 / R2 + ((n - 1) * d) / (n * R1 * R2)));
  return { f, s: f * (1 - ((n - 1) * d) / (n * R1)) }; // s: Abstand vom Scheitel der Linse (Schnittweite)
}

/* ---------- Grenzfläche ---------- */
// cosi: Kosinus des Einfallswinkels. Anteil des reflektierten Lichts, unpolarisiert
export function fresnel(n1, n2, cosi) {
  const sin2 = (n1 / n2) ** 2 * (1 - cosi * cosi);
  if (sin2 >= 1) return { R: 1, total: true, cost: 0 };
  const cost = Math.sqrt(1 - sin2);
  const rs = (n1 * cosi - n2 * cost) / (n1 * cosi + n2 * cost), rp = (n2 * cosi - n1 * cost) / (n2 * cosi + n1 * cost);
  return { R: (rs * rs + rp * rp) / 2, total: false, cost };
}

function schnitt(f, ox, oy, dx, dy) {
  if (f.s) {
    const ex = f.b[0] - f.a[0], ey = f.b[1] - f.a[1], det = ex * dy - ey * dx;
    if (Math.abs(det) < 1e-12) return Infinity;
    const wx = f.a[0] - ox, wy = f.a[1] - oy, t = (ex * wy - ey * wx) / det, u = (dx * wy - dy * wx) / det;
    return u >= -1e-9 && u <= 1 + 1e-9 && t > 1e-4 ? t : Infinity;
  }
  const wx = ox - f.m[0], wy = oy - f.m[1], b = wx * dx + wy * dy, D = b * b - (wx * wx + wy * wy - f.r * f.r);
  if (D < 0) return Infinity;
  const w = Math.sqrt(D);
  for (const t of [-b - w, -b + w]) {
    if (t <= 1e-4) continue;
    if (f.halb >= 180 || Math.abs(winkelDiff(Math.atan2(wy + t * dy, wx + t * dx) / RAD, f.mitte)) <= f.halb + 1e-7) return t;
  }
  return Infinity;
}

/* ---------- Quellen ---------- */
export function farbenVon(e, anzahlStrahlen, last = 1) {
  if (e.farbe === 'weiss') return spektrum(Math.max(9, Math.round((anzahlStrahlen === 1 ? 72 : Math.max(12, Math.min(28, Math.round(300 / anzahlStrahlen)))) / last)));
  const l = LICHT[e.farbe], nm = l ? l.nm : e.nm, rgb = l ? l.rgb : farbeVon(e.nm);
  return [{ nm, rgb, teil: rgb }];
}
export function strahlenVon(e) {
  const [dx, dy] = dreh(1, 0, e.w);
  if (e.typ === 'laser') return [{ x: e.x, y: e.y, dx, dy }];
  if (e.typ === 'buendel') return Array.from({ length: e.anz }, (_, i) => { const q = e.anz === 1 ? 0 : (i / (e.anz - 1) - 0.5) * e.breite; return { x: e.x - dy * q, y: e.y + dx * q, dx, dy }; });
  return Array.from({ length: e.anz }, (_, i) => {
    const voll = e.oeff >= 360, q = e.anz === 1 ? 0 : voll ? (i / e.anz) * 360 : (i / (e.anz - 1) - 0.5) * e.oeff, [a, b] = dreh(1, 0, e.w + q);
    return { x: e.x, y: e.y, dx: a, dy: b };
  });
}

/* ---------- Strahlverfolgung ---------- */
const WEIT = 600, SCHWACH = 0.004, MAXKNICK = 60, MAXSEG = 14000;
export function verfolge(teile, { teilreflexe = true } = {}) {
  const fl = teile.filter((e) => !istQuelle(e)).flatMap(flaechen);
  const koerper = teile.filter(istKoerper);
  const segs = [], knicke = [], treffer = new Map(), farben = [];
  // Bei sehr vielen Strahlen: weniger Wellenlängen und schwache Teilstrahlen früher weglassen, damit es flüssig bleibt
  const anzahl = teile.filter(istQuelle).reduce((s, q) => { const n = strahlenVon(q).length; return s + n * (q.farbe === 'weiss' ? farbenVon(q, n).length : 1); }, 0);
  const last = Math.max(1, anzahl / 300), schwach = SCHWACH * Math.min(12, last * last);
  const index = (x, y, nm) => { for (let i = koerper.length - 1; i >= 0; i--) if (enthaelt(koerper[i], x, y)) return brechzahl(koerper[i], nm); return 1; };
  for (const q of teile.filter(istQuelle)) {
    const strahlen = strahlenVon(q), fs = farbenVon(q, strahlen.length, last), ab = farben.length;
    fs.forEach((f) => farben.push({ ...f, quelle: q.id }));
    fs.forEach((f, fi) => strahlen.forEach((st, si) => {
      const offen = [{ x: st.x, y: st.y, dx: st.dx, dy: st.dy, I: 1, weg: 0, k: 0, spiegel: 0 }];
      while (offen.length && segs.length < MAXSEG) {
        const r = offen.pop();
        let t = Infinity, hit = null;
        for (const g of fl) { const u = schnitt(g, r.x, r.y, r.dx, r.dy); if (u < t) { t = u; hit = g; } }
        const len = hit ? t : WEIT, x = r.x + r.dx * len, y = r.y + r.dy * len;
        const n1 = index(r.x + r.dx * Math.min(len / 2, 1e-3), r.y + r.dy * Math.min(len / 2, 1e-3), f.nm);
        segs.push({ x1: r.x, y1: r.y, x2: x, y2: y, f: ab + fi, I: r.I, s: r.weg, n: n1, q: q.id, st: si });
        if (!hit || r.k >= MAXKNICK) continue;
        const e = hit.e, weg = r.weg + n1 * len;
        if (hit.art === 'matt') continue;
        if (hit.art === 'schirm') {
          const [, u] = lokal(e, x, y);
          if (!treffer.has(e.id)) treffer.set(e.id, []);
          treffer.get(e.id).push({ u, f: ab + fi, I: r.I, q: q.id, st: si, spiegel: r.spiegel });
          continue;
        }
        let nx, ny;
        if (hit.s) { nx = -(hit.b[1] - hit.a[1]); ny = hit.b[0] - hit.a[0]; } else { nx = x - hit.m[0]; ny = y - hit.m[1]; }
        const nl = Math.hypot(nx, ny); nx /= nl; ny /= nl;
        // spiegelnde Seite: beim ebenen Spiegel −x, beim Hohlspiegel zur Mitte, beim Wölbspiegel von ihr weg
        let vorn = true;
        if (hit.art === 'spiegel') {
          const [a, b] = e.typ === 'spiegel' ? dreh(-1, 0, e.w) : e.typ === 'hohl' ? [-nx, -ny] : [nx, ny];
          vorn = r.dx * a + r.dy * b < 0;
        }
        if (r.dx * nx + r.dy * ny > 0) { nx = -nx; ny = -ny; }
        const cosi = Math.min(1, -(r.dx * nx + r.dy * ny)), rx = r.dx + 2 * cosi * nx, ry = r.dy + 2 * cosi * ny;
        const merk = { x, y, nx, ny, dx: r.dx, dy: r.dy, rx, ry, el: e.id, fl: hit.i, f: ab + fi, I: r.I, q: q.id, st: si, k: r.k, cosi };
        if (hit.art === 'spiegel') {
          if (!vorn) continue;
          knicke.push({ ...merk, spiegel: true });
          offen.push({ x, y, dx: rx, dy: ry, I: r.I * 0.96, weg, k: r.k + 1, spiegel: r.spiegel + 1 });
          continue;
        }
        const n2 = index(x + r.dx * 5e-4, y + r.dy * 5e-4, f.nm);
        if (Math.abs(n1 - n2) < 1e-9) { offen.push({ ...r, x, y, weg, k: r.k + 1 }); continue; }
        const fr = fresnel(n1, n2, cosi), eta = n1 / n2;
        const bx = eta * r.dx + (eta * cosi - fr.cost) * nx, by = eta * r.dy + (eta * cosi - fr.cost) * ny;
        knicke.push({ ...merk, n1, n2, R: fr.R, total: fr.total, bx, by });
        // Schwache Teilstrahlen zuerst auf den Stapel, damit der Hauptstrahl auch bei knappem Platz fertig wird
        const ir = r.I * fr.R;
        if (ir > schwach && (fr.total || teilreflexe)) offen.push({ x, y, dx: rx, dy: ry, I: ir, weg, k: r.k + 1, spiegel: r.spiegel });
        const it = r.I * (1 - fr.R);
        if (!fr.total && it > schwach) offen.push({ x, y, dx: bx, dy: by, I: it, weg, k: r.k + 1, spiegel: r.spiegel });
      }
    }));
  }
  return { segs, knicke, treffer, farben, voll: segs.length >= MAXSEG };
}
