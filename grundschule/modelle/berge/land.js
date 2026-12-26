/* Landschaften für „Berge und Karte“: Höhen lesen, Übungsberge rechnen, Höhenlinien suchen, Rätsel stellen. Ohne Grafik, geprüft in tools/test/modell_berge_test.js.
   Lage überall als x (nach Osten) und z (nach Süden) von 0 bis 1, Höhen in Metern. Ein Gitter hat N × N Punkte, Zeile 0 liegt im Norden. */
export const N = 257;

/* schritt: Abstand der Höhenlinien, ueber: so oft höher gezeichnet als echt, f: Höhen für die unterste und oberste Farbe, orte: Name, x, z, Höhe (nur Gipfel; w = Gewässer) */
const ECHT = { schritt: 100, ueber: 3, f: [200, 1100] };
export const LAND = {
  brocken: { t: "Brocken", km: 14, ...ECHT, orte: [["Brocken", .3929, .6786, 1141], ["Königsberg", .3145, .7598, 1033], ["Leistenklippe", .7617, .8008, 901], ["Ilsenburg", .6878, .1323], ["Schierke", .5978, .937], ["Bad Harzburg", .1202, .0418], ["Eckerstausee", .2364, .4028, "w"]] },
  inselsberg: { t: "Inselsberg", km: 12, ...ECHT, orte: [["Großer Inselsberg", .4167, .628, 916], ["Brotterode", .2825, .8751], ["Bad Tabarz", .6952, .3848], ["Waltershausen", .905, .1851], ["Winterstein", .3136, .3647]] },
  wasserkuppe: { t: "Wasserkuppe", km: 12, ...ECHT, orte: [["Wasserkuppe", .4958, .4687, 950], ["Gersfeld", .3676, .9002], ["Poppenhausen", .1092, .5604], ["Dietges", .4803, .2176], ["Wüstensachsen", .8851, .444]] },
  uebung: { t: "Übungsberg", km: 1.2, schritt: 10, ueber: 3, f: [0, 90], form: "zwei", orte: [] },
};

export async function lade(id, basis) {
  const L = LAND[id]; if (L.form) return huegel(L.form);
  const r = await fetch(new URL(id + ".bin", basis)); if (!r.ok) throw new Error(`${id}.bin: ${r.status}`);
  return lies(await r.arrayBuffer());
}
/* Aufbau der Datei: tools/modell_berge.py */
export function lies(puffer) {
  const d = new Int8Array(puffer, 2, N * N), bits = new Uint8Array(puffer, 2 + N * N), h = new Float32Array(N * N), wasser = new Uint8Array(N * N); let links = 0, oben = new DataView(puffer).getInt16(0, true);
  for (let i = 0; i < N * N; i++) { if (i % N) links += d[i]; else links = oben += d[i]; h[i] = links / 2; wasser[i] = bits[i >> 3] >> (i & 7) & 1; }
  return { h, wasser };
}

/* Übungsberge, 0 bis etwa 90 m. Jede Form hat ein Linienbild, das sich klar von den anderen unterscheidet */
const kuppe = (x, z, mx, mz, bx, bz, p = 1) => Math.exp(-((((x - mx) / bx) ** 2 + ((z - mz) / bz) ** 2) ** p));
export const FORMEN = {
  zwei: (x, z) => Math.max(82 * kuppe(x, z, .34, .45, .23, .27), 58 * kuppe(x, z, .72, .58, .19, .21)) * .8 + 12 * kuppe(x, z, .5, .5, .42, .4),
  rund: (x, z) => 88 * kuppe(x, z, .5, .5, .27, .27),
  schief: (x, z) => { const u = (x - .3) / (x < .3 ? .13 : .42), v = (z - .5) / .3; return 88 * Math.exp(-(u * u + v * v)); },
  kamm: (x, z) => 80 * kuppe(x, z, .5, .5, .43, .13, 1.4),
  drei: (x, z) => Math.max(76 * kuppe(x, z, .27, .3, .16, .16), 76 * kuppe(x, z, .73, .34, .16, .16), 76 * kuppe(x, z, .5, .75, .16, .16)),
  tafel: (x, z) => 73 * kuppe(x, z, .5, .5, .33, .33, 3.2),
  krater: (x, z) => { const r = Math.hypot(x - .5, z - .5); return Math.max(82 * Math.exp(-(((r - .22) / .12) ** 2)), r < .22 ? 32 : 0); },
};
export function huegel(form, dreh = 0) {
  const f = FORMEN[form], h = new Float32Array(N * N), c = Math.cos(dreh), s = Math.sin(dreh);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = i / (N - 1), z = j / (N - 1), a = x - .5, b = z - .5, welle = Math.sin(x * 9 + z * 5) * Math.sin(z * 11 - x * 4);
    h[j * N + i] = Math.max(1, f(.5 + a * c - b * s, .5 + a * s + b * c) * (1 + .03 * welle) + 3 + 1.4 * welle);
  }
  return { h, wasser: new Uint8Array(N * N) };
}

export function hoehe(h, x, z) {
  const u = Math.min(Math.max(x, 0), 1) * (N - 1), v = Math.min(Math.max(z, 0), 1) * (N - 1), i = Math.min(N - 2, u | 0), j = Math.min(N - 2, v | 0), a = u - i, b = v - j, k = j * N + i;
  return (h[k] * (1 - a) + h[k + 1] * a) * (1 - b) + (h[k + N] * (1 - a) + h[k + N + 1] * a) * b;
}
export function spanne(h) { let a = 1e9, b = -1e9; for (const v of h) { if (v < a) a = v; if (v > b) b = v; } return [a, b]; }
/* Höhen, auf denen eine Linie liegt */
export function stufen(h, schritt) { const [a, b] = spanne(h), l = []; for (let H = (Math.floor(a / schritt) + 1) * schritt; H <= b; H += schritt) l.push(H); return l; }

/* Alle Linien einer Höhe als Züge [x, z, x, z, …]; sprung: Weite des Suchgitters */
export function linien(h, H, sprung = 2) {
  const n = (N - 1) / sprung, w = (i, j) => h[j * sprung * N + i * sprung] - H, von = new Map(), strecken = [];
  const kante = (i, j, q) => { const a = w(i, j), b = q ? w(i, j + 1) : w(i + 1, j), t = a / (a - b); return { k: (j * (n + 1) + i) * 2 + q, p: q ? [i / n, (j + t) / n] : [(i + t) / n, j / n] }; };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const a = w(i, j) >= 0, b = w(i + 1, j) >= 0, c = w(i + 1, j + 1) >= 0, d = w(i, j + 1) >= 0; if (a === b && b === c && c === d) continue;
    const e = []; if (a !== b) e.push(kante(i, j, 0)); if (b !== c) e.push(kante(i + 1, j, 1)); if (c !== d) e.push(kante(i, j + 1, 0)); if (d !== a) e.push(kante(i, j, 1));
    if (e.length === 4 && (w(i, j) + w(i + 1, j) + w(i, j + 1) + w(i + 1, j + 1) >= 0) === a) e.push(e.shift());   // Sattel: die Mitte entscheidet
    for (let q = 0; q < e.length; q += 2) strecken.push([e[q], e[q + 1]]);
  }
  for (const s of strecken) for (const e of s) von.has(e.k) ? von.get(e.k).push(s) : von.set(e.k, [s]);
  const offen = new Set(strecken), zuege = [];
  const lauf = (s, k) => { const z = []; for (;;) { offen.delete(s); const e = s[0].k === k ? s[1] : s[0]; z.push(...e.p); k = e.k; s = von.get(k).find(t => offen.has(t)); if (!s) return z; } };
  /* zuerst Linien, die am Rand enden, dann Ringe */
  for (const [k, l] of von) if (l.length === 1 && offen.has(l[0])) zuege.push([...l[0].find(e => e.k === k).p, ...lauf(l[0], k)]);
  for (const s of strecken) if (offen.has(s)) zuege.push([...s[0].p, ...lauf(s, s[0].k)]);
  return zuege;
}
const laenge = z => { let l = 0; for (let i = 2; i < z.length; i += 2) l += Math.hypot(z[i] - z[i - 2], z[i + 1] - z[i - 1]); return l; };

/* Stellen für die Höhenzahlen: auf jeder Höhe die längste Linie (und eine zweite, wenn sie lang ist), möglichst gerade, mit Abstand zu Namen und anderen Zahlen */
export function zahlen(h, schritt, frei = []) {
  const aus = [], belegt = frei.map(p => [...p]);
  for (const H of stufen(h, schritt).reverse()) for (const [nr, z] of linien(h, H).map(z => [laenge(z), z]).filter(a => a[0] > .16).sort((a, b) => b[0] - a[0]).slice(0, 2).entries()) {
    const p = z[1], n = p.length / 2; let best = null; if (nr && z[0] < .9) continue;
    for (let i = 4; i < n - 4; i++) {
      const x = p[i * 2], y = p[i * 2 + 1]; if (Math.min(x, y, 1 - x, 1 - y) < .06) continue;
      const a = [x - p[i * 2 - 8], y - p[i * 2 - 7]], b = [p[i * 2 + 8] - x, p[i * 2 + 9] - y], krumm = 1 - (a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b) || 1), nah = Math.min(1, ...belegt.map(q => Math.hypot(q[0] - x, (q[1] - y) * 1.3)));
      if (nah < .085) continue; let w = Math.atan2(a[1] + b[1], a[0] + b[0]); if (Math.cos(w) < 0) w += Math.PI;
      const wert = krumm * 2 + Math.abs(Math.sin(w)) * .25 - Math.min(nah, .2); if (!best || wert < best.wert) best = { H, x, z: y, w, wert };
    }
    if (best) { aus.push(best); belegt.push([best.x, best.z]); }
  }
  return aus;
}

/* ---------- Rätsel ---------- */
const zufall = (a, b) => a + Math.random() * (b - a), misch = l => { const m = [...l]; for (let i = m.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [m[i], m[j]] = [m[j], m[i]]; } return m; };
export const NAEHE = .075;   // so nah muss die Fahne auf der Karte getroffen werden
/* zwei Punkte, zwischen denen mindestens zwei Linien liegen */
export function zweiPunkte(h, schritt) {
  let best = null; for (let i = 0; i < 400; i++) {
    const a = [zufall(.12, .88), zufall(.14, .88)], b = [zufall(.12, .88), zufall(.14, .88)], ha = hoehe(h, ...a), hb = hoehe(h, ...b), stufe = Math.abs(Math.floor(ha / schritt) - Math.floor(hb / schritt));
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < .28 || stufe < 2) continue; best = { a, b, ha, hb, richtig: ha > hb ? "A" : "B" }; if (stufe <= 4) break;
  }
  return best;
}
/* zwei gleich lange Wege bergauf, einer mindestens doppelt so steil wie der andere und mit mindestens zwei Linien mehr */
export function zweiWege(h, schritt, l = .17) {
  const weg = () => { const x = zufall(.14, .86), z = zufall(.16, .86), w = zufall(0, 2 * Math.PI), e = [x + Math.cos(w) * l, z + Math.sin(w) * l]; if (Math.min(...e) < .1 || Math.max(...e) > .9) return null;
    let vor = hoehe(h, x, z); const a = vor; for (let i = 1; i <= 8; i++) { const n = hoehe(h, x + (e[0] - x) * i / 8, z + (e[1] - z) * i / 8); if (n < vor - schritt * .04) return null; vor = n; } return { von: [x, z], nach: e, auf: vor - a, quer: Math.floor(vor / schritt) - Math.floor(a / schritt) }; };
  const abstand = (p, q) => { let m = 9; for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) m = Math.min(m, Math.hypot(...[0, 1].map(k => p.von[k] + (p.nach[k] - p.von[k]) * i / 4 - q.von[k] - (q.nach[k] - q.von[k]) * j / 4))); return m; };
  const alle = []; for (let i = 0; i < 6000 && alle.length < 160; i++) { const w = weg(); if (w && w.auf > schritt * .3) alle.push(w); }
  const paare = []; for (const p of alle) for (const q of alle) if (p.auf > 2 * q.auf && p.quer >= q.quer + 2 && abstand(p, q) > .14) paare.push([p, q]);
  if (!paare.length) return null; const [s, f] = paare[Math.random() * paare.length | 0], tausch = Math.random() < .5; return { A: tausch ? f : s, B: tausch ? s : f, richtig: tausch ? "B" : "A" };
}
/* eine Form als Berg, drei zur Wahl als Karten */
export function dreiKarten(vorher) { const [a, b, c] = misch(Object.keys(FORMEN).filter(f => f !== vorher)); return { form: a, wahl: misch([a, b, c]) }; }
