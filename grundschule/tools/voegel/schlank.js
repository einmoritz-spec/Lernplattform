/* Greifvögel schlanker: Die Rümpfe in arten/ sind zu dick. Hier werden sie an einer Stelle für alle Bilder schmal, auch für die 3D-Modelle (tools/vogel3d/gross.js).
   Läuft nach allen Artdateien, laden.js hängt die Datei an. ARTEN bleibt für js/nah-werkstatt.js unverändert, dort liefert schlankeArt(id, a) die schlanke Fassung. */
const SCHLANK = { maeusebussard: {}, rotmilan: {}, schwarzmilan: {}, seeadler: {}, steinadler: {}, fischadler: {}, turmfalke: {}, wanderfalke: {}, baumfalke: {}, rohrweihe: {}, kornweihe: {}, habicht: { spitze: [1, -1.6], schulter: [.4, 0] }, sperber: { spitze: [1, -1.6], schulter: [.4, 0] } };
/* Je Glied der Kette (Schwanzansatz, Bürzel, Bauch, Brust, Schulter, Hals, Kopf). RUMPF: Anteil vom Radius, RUECKEN: wie weit die Rückenlinie dabei stehen bleibt (sonst rückt sie mit heran), BREITE: Breite zu Höhe */
const RUMPF = [1.05, .80, .79, .83, .85, .78, .94], RUECKEN = [.8, .2, 0, .15, .5, .85, 0], BREITE = [1.1, 1.08, 1.04, 1, 1, 1, 1];
function schlanker(alt, o = {}) {
  const f = RUMPF, K = alt.kette, n = K.length - 1, L = alt.laenge / 54, s = { hoehe: 1, aussen: .55, ende: .7, bogen: .03, spitze: [-1.2, .8], schulter: [0, .1], schwanz: -3, hose: .88, lauf: 1.2, knie: 1.6, ...o }, W = alt.fluegel;
  const kette = K.map(([x, y, r, z], i) => { const a = K[Math.max(0, i - 1)], b = K[Math.min(n, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), d = r * (1 - f[i]) * (RUECKEN[i] ?? 0); return [x - dy / l * d, y + dx / l * d, r * f[i], (z ?? 1) * (BREITE[i] ?? 1)]; });
  return { ...alt, kette, fluegel: { ...W, aussen: (W.aussen ?? 0) * s.aussen, hoehe: W.hoehe * s.hoehe, ende: (W.ende ?? .16) * s.ende, bogen: s.bogen, spitze: [W.spitze[0] + s.spitze[0] * L, W.spitze[1] + s.spitze[1] * L], schulter: [W.schulter[0] + s.schulter[0], W.schulter[1] + s.schulter[1]] }, schwanz: { ...alt.schwanz, winkel: (alt.schwanz.winkel ?? 0) + s.schwanz }, bein: { ...alt.bein, ort: [alt.bein.ort[0], alt.bein.ort[1] + (alt.bein.lauf > 3.5 * L ? 0 : 1) * s.knie * L, alt.bein.ort[2] * .86], hose: alt.bein.hose * s.hose * (alt.bein.lauf > 3.5 * L ? .84 : 1), lauf: alt.bein.lauf + (alt.bein.lauf > 3.5 * L ? 0 : s.lauf * L) } };
}
/* Haltungen mit eigenen Radien (Flug) ebenso */
function schlankeArt(id, a) {
  const o = SCHLANK[id.split("-")[0]]; if (!o || !a || a.schlank) return a; const s = schlanker(a, o), H = {}; for (const [k, h] of Object.entries(a.haltungen || {})) H[k] = h && h.kette ? { ...h, kette: h.kette.map((p, i) => p.length > 2 ? [p[0], p[1], p[2] * RUMPF[i], ...p.slice(3)] : p) } : h;
  return { ...s, haltungen: H, schlank: true };
}
