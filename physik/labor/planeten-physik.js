// Rechnung des Planeten-Sandkastens, ohne Seite und Zeichnen.
// Einheiten: Astronomische Einheit (AE), Tage, Erdmassen. Tempo in AE/Tag, mal KMS ergibt km/s.

export const AE_KM = 149597870.7;
export const KMS = AE_KM / 86400;                       // 1 AE/Tag in km/s
export const ERDMASSE_KG = 5.9722e24;
export const SONNE = 332946, JUPITER = 317.83, ERDE = 1, MOND = 0.0123;
const GAUSS = 0.01720209895;                            // Gaußsche Gravitationskonstante
export const G = (GAUSS * GAUSS) / SONNE;               // AE³ / (Erdmasse · Tag²)
export const JOULE = ERDMASSE_KG * (AE_KM * 1000 / 86400) ** 2; // Energie in Erdmasse·AE²/Tag² → J
const WINZIG = 0.001;                                   // darunter: Asteroid, Sonde (ziehen sich untereinander nicht an)

export const art = (m) => (m < WINZIG ? 'asteroid' : m < 0.2 ? 'mond' : m < 30 ? 'planet' : m < 4000 ? 'riese' : 'stern');

export const koerper = (o) => ({ x: 0, y: 0, vx: 0, vy: 0, ax: 0, ay: 0, m: 1, rs: 0, ...o });

export function beschleunige(B) {
  for (const b of B) { b.ax = 0; b.ay = 0; }
  for (let i = 0; i < B.length; i++) {
    const a = B[i];
    for (let j = i + 1; j < B.length; j++) {
      const b = B[j];
      if (a.m < WINZIG && b.m < WINZIG) continue;
      const dx = b.x - a.x, dy = b.y - a.y, r2 = dx * dx + dy * dy, f = G / (r2 * Math.sqrt(r2));
      a.ax += f * b.m * dx; a.ay += f * b.m * dy; b.ax -= f * a.m * dx; b.ay -= f * a.m * dy;
    }
  }
}

// Passende Schrittweite: ein kleiner Bruchteil der kürzesten Zeit, in der sich irgendein Paar wesentlich ändert
export const ETA = 0.012;
export function zeitskala(B, eta = ETA) {
  let s = Infinity;
  for (let i = 0; i < B.length; i++) {
    const a = B[i];
    for (let j = i + 1; j < B.length; j++) {
      const b = B[j];
      if (a.m < WINZIG && b.m < WINZIG) continue;
      const dx = b.x - a.x, dy = b.y - a.y, r2 = dx * dx + dy * dy;
      const du = b.vx - a.vx, dv = b.vy - a.vy, v2 = du * du + dv * dv;
      const frei = (r2 * Math.sqrt(r2)) / (G * (a.m + b.m));
      const t2 = v2 > 0 ? Math.min(frei, r2 / v2) : frei;
      if (t2 < s) s = t2;
    }
  }
  return s === Infinity ? 5 : Math.max(1e-5, eta * Math.sqrt(s));
}

// Ein Leapfrog-Schritt (Stoß, Drift, Stoß) der Länge h, ausgehend vom gemerkten Zustand z
function sprung(B, z, h) {
  for (let i = 0; i < B.length; i++) {
    const b = B[i], k = i * 6;
    const vx = z[k + 2] + 0.5 * h * z[k + 4], vy = z[k + 3] + 0.5 * h * z[k + 5];
    b.x = z[k] + h * vx; b.y = z[k + 1] + h * vy; b.vx = vx; b.vy = vy;
  }
  beschleunige(B);
  for (const b of B) { b.vx += 0.5 * h * b.ax; b.vy += 0.5 * h * b.ay; }
}

// Zeitsymmetrischer Schritt: h = Mittel aus Zeitskala vorher und nachher. So bleibt die Energie auch
// bei wechselnder Schrittweite beschränkt. B braucht gültige Beschleunigungen (beschleunige).
let merk = new Float64Array(600);
export function schritt(B, eta = ETA) {
  if (merk.length < B.length * 6) merk = new Float64Array(B.length * 12);
  const z = merk;
  for (let i = 0; i < B.length; i++) { const b = B[i], k = i * 6; z[k] = b.x; z[k + 1] = b.y; z[k + 2] = b.vx; z[k + 3] = b.vy; z[k + 4] = b.ax; z[k + 5] = b.ay; }
  const t0 = zeitskala(B, eta);
  let h = t0;
  for (let n = 0; n < 2; n++) { sprung(B, z, h); h = 0.5 * (t0 + zeitskala(B, eta)); }
  sprung(B, z, h);
  return h;
}

// Zusammenstöße: Körper, deren Stoßradien sich berühren, werden einer (Masse und Impuls bleiben)
export function verschmelze(B) {
  const liste = [];
  for (let i = 0; i < B.length; i++) {
    for (let j = i + 1; j < B.length; j++) {
      let a = B[i], b = B[j];
      if (a.m < WINZIG && b.m < WINZIG) continue;
      if (Math.hypot(b.x - a.x, b.y - a.y) >= a.rs + b.rs) continue;
      if (b.m > a.m) [a, b] = [b, a];
      const vorher = energie(B).summe, M = a.m + b.m;
      const x = (a.m * a.x + b.m * b.x) / M, y = (a.m * a.y + b.m * b.y) / M;
      a.vx = (a.m * a.vx + b.m * b.vx) / M; a.vy = (a.m * a.vy + b.m * b.vy) / M;
      a.rs = Math.max(a.rs, b.rs) * Math.cbrt(1 + Math.min(a.rs, b.rs) ** 3 / Math.max(a.rs, b.rs) ** 3);
      a.x = x; a.y = y; a.m = M;
      B.splice(B.indexOf(b), 1);
      beschleunige(B);
      liste.push({ bleibt: a, weg: b, waerme: vorher - energie(B).summe, x, y });
      i = -1; break;
    }
  }
  return liste;
}

export function schwerpunkt(B) {
  let m = 0, x = 0, y = 0, vx = 0, vy = 0;
  for (const b of B) { m += b.m; x += b.m * b.x; y += b.m * b.y; vx += b.m * b.vx; vy += b.m * b.vy; }
  return m ? { m, x: x / m, y: y / m, vx: vx / m, vy: vy / m } : { m: 0, x: 0, y: 0, vx: 0, vy: 0 };
}

// Bewegungsenergie (im Schwerpunktsystem), Lageenergie und Summe
export function energie(B) {
  const s = schwerpunkt(B);
  let kin = 0, lage = 0;
  for (let i = 0; i < B.length; i++) {
    const a = B[i];
    kin += 0.5 * a.m * ((a.vx - s.vx) ** 2 + (a.vy - s.vy) ** 2);
    for (let j = i + 1; j < B.length; j++) {
      const b = B[j];
      if (a.m < WINZIG && b.m < WINZIG) continue;
      lage -= (G * a.m * b.m) / Math.hypot(b.x - a.x, b.y - a.y);
    }
  }
  return { kin, lage, summe: kin + lage };
}

export const impuls = (B) => B.reduce((p, b) => [p[0] + b.m * b.vx, p[1] + b.m * b.vy], [0, 0]);

// Um wen läuft b? Der nächste schwerere Körper, in dessen Einflussbereich (Hill-Kugel) b steckt,
// sonst der schwerste. Bei einem weiten Bahn um einen Doppelstern: beide zusammen.
// Ergebnis: { x, y, vx, vy, m, k: der Körper oder null, paar: true beim Doppelstern } oder null
export function zentrum(B, b) {
  const andere = B.filter((o) => o !== b && o.id !== b.id).sort((p, q) => q.m - p.m);
  if (!andere.length) return null;
  const H = andere[0], H2 = andere[1];
  let best = null, klein = Infinity;
  for (const o of andere.slice(1)) {
    if (o.m < 3 * b.m) continue;
    const hill = Math.hypot(o.x - H.x, o.y - H.y) * Math.cbrt(o.m / (3 * H.m));
    if (Math.hypot(b.x - o.x, b.y - o.y) < hill && hill < klein) { best = o; klein = hill; }
  }
  if (best) return { x: best.x, y: best.y, vx: best.vx, vy: best.vy, m: best.m, k: best };
  if (H2 && H2.m > 0.1 * H.m && H2.m > 3 * b.m) {
    const s = schwerpunkt([H, H2]), d = Math.hypot(H.x - H2.x, H.y - H2.y);
    if (Math.hypot(b.x - s.x, b.y - s.y) > 1.6 * d) return { ...s, k: null, paar: true };
    const n = Math.hypot(b.x - H.x, b.y - H.y) / Math.cbrt(H.m) < Math.hypot(b.x - H2.x, b.y - H2.y) / Math.cbrt(H2.m) ? H : H2;
    return { x: n.x, y: n.y, vx: n.vx, vy: n.vy, m: n.m, k: n };
  }
  if (H.m < 0.3 * b.m) return null; // b ist selbst der Chef
  if (H.m < 3 * b.m && H2 && H2.m > 0.3 * b.m) { // drei Ähnlich-Schwere: keine feste Umlaufbahn
    const q = Math.hypot(b.x - H.x, b.y - H.y) / Math.hypot(b.x - H2.x, b.y - H2.y);
    if (q > 0.25 && q < 4) return null;
  }
  return { x: H.x, y: H.y, vx: H.vx, vy: H.vy, m: H.m, k: H };
}

// Kepler-Größen der Zweikörperbahn um z
export function bahn(b, z) {
  const rx = b.x - z.x, ry = b.y - z.y, ux = b.vx - z.vx, uy = b.vy - z.vy;
  const mu = G * (z.m + b.m), r = Math.hypot(rx, ry), v = Math.hypot(ux, uy);
  const eps = (v * v) / 2 - mu / r, h = rx * uy - ry * ux;
  const e = Math.sqrt(Math.max(0, 1 + (2 * eps * h * h) / (mu * mu)));
  const gebunden = eps < 0, a = -mu / (2 * eps);
  return { r, v, e, a, gebunden, T: gebunden ? 2 * Math.PI * Math.sqrt(a ** 3 / mu) : Infinity, nah: (h * h) / mu / (1 + e), fern: gebunden ? a * (1 + e) : Infinity, dreh: Math.sign(h) || 1 };
}

export const kreisTempo = (M, r) => Math.sqrt((G * M) / r);

/* ---------- Vorschau: die Bahn eines neuen Stoßes vorausrechnen, ohne etwas zu verändern ---------- */
export function vorschau(B, neu, { punkte = 900 } = {}) {
  const K = B.filter((b) => b.id !== neu.id).map((b) => ({ ...b }));
  const p = { ...neu };
  K.push(p);
  beschleunige(K);
  const z = zentrum(K, p);
  const ref = z?.k || null, paar = !!z?.paar;
  const lage = () => (ref && K.includes(ref) ? ref : schwerpunkt(paar ? K.filter((b) => b !== p) : K));
  const l0 = lage(), x0 = l0.x, y0 = l0.y;
  const el = z ? bahn(p, z) : null;
  const dauer = el?.gebunden ? Math.min(el.T * 1.03, 40000) : z ? 3 * Math.hypot(p.x - z.x, p.y - z.y) ** 1.5 / Math.sqrt(G * z.m) : 1000;
  const zug = [[p.x, p.y, 0]];
  let t = 0, drehung = 0, alt = Math.atan2(p.y - y0, p.x - x0), ende = 'offen';
  const abstand = dauer / punkte;
  let naechst = abstand, wo = null;
  for (let n = 0; n < 5000 && t < dauer; n++) {
    t += schritt(K, 0.04);
    const stoss = K.find((o) => o !== p && Math.hypot(o.x - p.x, o.y - p.y) < o.rs + p.rs);
    const l = lage(), x = p.x - l.x + x0, y = p.y - l.y + y0;
    if (t >= naechst || stoss) { zug.push([x, y, t]); naechst = t + abstand; }
    if (stoss) { ende = 'stoss'; wo = stoss; break; }
    const w = Math.atan2(y - y0, x - x0);
    drehung += Math.atan2(Math.sin(w - alt), Math.cos(w - alt)); alt = w;
    if (el?.gebunden && Math.abs(drehung) > 2 * Math.PI) break;
  }
  return { zug, ende, wo, el, zentrum: z };
}

/* ---------- Beispiele ---------- */
const rad = Math.PI / 180;
// Zustand aus Bahnelementen (ebene Ellipse um Masse M): große Halbachse, Exzentrizität, Länge des Perihels, mittlere Länge
export function ausElementen({ a, e, peri, L, M }) {
  const anom = (((L - peri) % 360) + 360) % 360 * rad, w = peri * rad;
  let E = anom;
  for (let i = 0; i < 40; i++) E -= (E - e * Math.sin(E) - anom) / (1 - e * Math.cos(E));
  const n = Math.sqrt((G * M) / a ** 3), r = 1 - e * Math.cos(E);
  const x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const vx = (-a * n * Math.sin(E)) / r, vy = (a * n * Math.sqrt(1 - e * e) * Math.cos(E)) / r;
  const c = Math.cos(w), s = Math.sin(w);
  return { x: c * x - s * y, y: s * x + c * y, vx: c * vx - s * vy, vy: s * vx + c * vy };
}
// Körper auf Kreisbahn um z (Position und Tempo von z kommen dazu)
export function kreisbahn(z, r, winkel, m, o = {}) {
  const w = winkel * rad, v = kreisTempo(z.m + m, r);
  return koerper({ m, x: z.x + r * Math.cos(w), y: z.y + r * Math.sin(w), vx: z.vx - v * Math.sin(w), vy: z.vy + v * Math.cos(w), ...o });
}
// Gesamtimpuls null, Schwerpunkt in den Ursprung
export function ruhe(B) {
  const s = schwerpunkt(B);
  for (const b of B) { b.x -= s.x; b.y -= s.y; b.vx -= s.vx; b.vy -= s.vy; }
  return B;
}
const km = (d) => d / AE_KM;

// Tage seit J2000 (1. Januar 2000, 12 Uhr) → mittlere Bahnelemente der inneren Planeten
const INNEN = [
  ['Merkur', 0.0553, 0.387099, 0.20563, 77.456, 252.251, 4.092339, 'merkur'],
  ['Venus', 0.815, 0.723336, 0.00678, 131.564, 181.980, 1.602131, 'venus'],
  ['Erde', 1, 1.000003, 0.01671, 102.937, 100.464, 0.985609, 'erde'],
  ['Mars', 0.1074, 1.523710, 0.09339, 336.056, 355.447, 0.524039, 'mars'],
];

// Die Acht (Chenciner und Montgomery 2000, Startwerte nach Simó) in Sonnenmassen und AE
const ACHT = { x: 0.97000436, y: 0.24308753, vx: -0.93240737, vy: -0.86473146 };

// Swing-by: Sonde von der Erdbahn zu Jupiter (Werte mit einem Suchlauf bestimmt)
export const SWING = { v: 40.2, jupiter: 99.87 };

export const BEISPIELE = [
  { id: 'innen', name: 'Innere Planeten', text: 'Echte Bahnen von heute. Je näher an der Sonne, desto schneller.', tempo: 12, rahmen: 1.75,
    bauen: (jd = 0) => [koerper({ name: 'Sonne', m: SONNE, stil: 'sonne' }), ...INNEN.map(([name, m, a, e, peri, L0, n, stil]) => koerper({ name, m, stil, ...ausElementen({ a, e, peri, L: L0 + n * jd, M: SONNE + m }) }))] },
  { id: 'erdmond', name: 'Erde und Mond', text: 'Beide kreisen um den gemeinsamen Schwerpunkt. Er liegt noch in der Erde.', tempo: 2.5, rahmen: 0.0036, sp: true,
    bauen: () => { const e = koerper({ name: 'Erde', m: ERDE, stil: 'erde' }); return [e, kreisbahn(e, km(384400), 20, MOND, { name: 'Mond', stil: 'mond' })]; } },
  { id: 'jupiter', name: 'Jupitermonde', text: 'Die vier Monde, die Galilei 1610 entdeckte.', tempo: 1, rahmen: 0.0137, frame: 'Jupiter',
    bauen: () => { const j = koerper({ name: 'Jupiter', m: JUPITER, stil: 'jupiter' }); return [j, ...[['Io', 421800, 0.01495, 200, 'io'], ['Europa', 671100, 0.00804, 80, 'europa'], ['Ganymed', 1070400, 0.02481, 320, 'ganymed'], ['Kallisto', 1882700, 0.01801, 140, 'kallisto']].map(([name, r, m, w, stil]) => kreisbahn(j, km(r), w, m, { name, stil }))]; } },
  { id: 'komet', name: 'Komet', text: 'Lange Ellipse: fern von der Sonne langsam, nah an ihr rasend schnell.', tempo: 90, rahmen: 3.2, halb: [3.2, 1.9], mitte: [-2.45, 0], flaechen: 'Komet', wahl: 'Komet',
    bauen: () => [koerper({ name: 'Sonne', m: SONNE, stil: 'sonne' }), koerper({ name: 'Komet', m: 1e-8, stil: 'komet', ...ausElementen({ a: 3, e: 0.82, peri: 0, L: 95, M: SONNE }) })] },
  { id: 'swingby', name: 'Swing-by', text: 'Die Sonde fliegt hinter Jupiter vorbei und nimmt Schwung mit.', tempo: 45, rahmen: 6.6, wahl: 'Sonde', stoss: 0.03, bezug: 'Sonne',
    bauen: () => { const s = koerper({ name: 'Sonne', m: SONNE, stil: 'sonne' }); return [s, kreisbahn(s, 5.2044, SWING.jupiter, JUPITER, { name: 'Jupiter', stil: 'jupiter' }), koerper({ name: 'Sonde', m: 1e-9, stil: 'sonde', x: 1, y: 0, vy: SWING.v / KMS })]; } },
  { id: 'doppel', name: 'Doppelstern', text: 'Zwei Sonnen kreisen umeinander, ein Planet weit außen um beide.', tempo: 25, rahmen: 3.3, sp: true,
    bauen: () => {
      const m1 = SONNE, m2 = 0.6 * SONNE, M = m1 + m2, d = 1, v = kreisTempo(M, d);
      const a = koerper({ name: 'Stern A', m: m1, stil: 'sonne', x: (-d * m2) / M, vy: (-v * m2) / M }), b = koerper({ name: 'Stern B', m: m2, stil: 'rot', x: (d * m1) / M, vy: (v * m1) / M });
      return [a, b, kreisbahn({ x: 0, y: 0, vx: 0, vy: 0, m: M }, 3.2, 90, 1, { name: 'Planet', stil: 'erde' })];
    } },
  { id: 'acht', name: 'Die Acht', text: 'Drei gleiche Sterne jagen sich auf einer einzigen Schleife.', tempo: 45, rahmen: 1.45,
    bauen: () => {
      const v0 = Math.sqrt(G * SONNE); // Tempoeinheit zu 1 Sonnenmasse und 1 AE
      const k = (name, stil, x, y, vx, vy) => koerper({ name, m: SONNE, stil, x, y, vx: vx * v0, vy: vy * v0 });
      return [k('Stern 1', 'sonne', -ACHT.x, ACHT.y, -ACHT.vx / 2, -ACHT.vy / 2), k('Stern 2', 'blau', ACHT.x, -ACHT.y, -ACHT.vx / 2, -ACHT.vy / 2), k('Stern 3', 'rot', 0, 0, ACHT.vx, ACHT.vy)];
    } },
  { id: 'trojaner', name: 'Trojaner', text: 'Asteroiden sammeln sich 60° vor und hinter Jupiter. Die Ansicht dreht mit.', tempo: 700, rahmen: 6.4, drehe: ['Sonne', 'Jupiter'], lagrange: true,
    bauen: () => {
      const s = koerper({ name: 'Sonne', m: SONNE, stil: 'sonne' }), r = 5.2044, j = kreisbahn(s, r, 0, JUPITER, { name: 'Jupiter', stil: 'jupiter' });
      const l = [s, j];
      // um den gemeinsamen Schwerpunkt: L4 und L5 bilden mit Sonne und Jupiter gleichseitige Dreiecke
      const sp = schwerpunkt([s, j]), om = kreisTempo(s.m + j.m, r) / r;
      [[60, 1], [66, 1.004], [52, 0.996], [70, 1], [57, 1.005], [-60, 1], [-54, 0.995], [-68, 1.003], [-63, 0.996], [-48, 1]].forEach(([w, f], i) => {
        const x = f * r * Math.cos(w * rad), y = f * r * Math.sin(w * rad);
        l.push(koerper({ name: `Asteroid ${i + 1}`, m: 1e-8, stil: 'asteroid', x, y, vx: sp.vx - om * (y - sp.y), vy: sp.vy + om * (x - sp.x) }));
      });
      return l;
    } },
];
