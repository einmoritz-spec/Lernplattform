/* Zwischenbilder: biegt das Modell von einer Haltung in die andere, statt zwei Bilder zu überblenden */
const Z_ZAHL = ["gier", "nick", "roll", "schnabel", "kopf", "schwanz", "haube", "plustern"], z_mix = (a, b, t) => a + (b - a) * t;
/* Mittellinie über Winkel und Längen mischen: Ein Hals, der sich beugt, bleibt gleich lang */
function mischKette(a, A, B, t) {
  const voll = K => a.kette.map((p, i) => [K?.[i]?.[0] ?? p[0], K?.[i]?.[1] ?? p[1], K?.[i]?.[2] ?? p[2]]), P = voll(A), Q = voll(B), R = [P[0].map((v, k) => z_mix(v, Q[0][k], t))]; let dreh = 0;
  for (let i = 1; i < P.length; i++) { const w = K => Math.atan2(K[i][1] - K[i - 1][1], K[i][0] - K[i - 1][0]), l = K => Math.hypot(K[i][1] - K[i - 1][1], K[i][0] - K[i - 1][0]), w0 = w(P); let d = w(Q) - w0; while (d - dreh > Math.PI) d -= 2 * Math.PI; while (d - dreh < -Math.PI) d += 2 * Math.PI; dreh = d; const W = w0 + d * t, L = z_mix(l(P), l(Q), t), v = R[i - 1]; R.push([v[0] + Math.cos(W) * L, v[1] + Math.sin(W) * L, z_mix(P[i][2], Q[i][2], t)]); }
  return R;
}
/* Flügel auf dem Weg vom Anlegen (0) zum Ausbreiten (1): erst lösen und zurückklappen, dann aufspannen (motor.js, halbOffen) */
function faltFluegel(F, t) { const e = t * t * (3 - 2 * t); return { ...F, arm: z_mix(-8, F.arm ?? 0, e), hand: z_mix(-10, F.hand ?? 0, e), pfeil: z_mix(40, F.pfeil ?? 0, e), pfeilHand: z_mix(62, F.pfeilHand ?? 10, e), dreh: z_mix(0, F.dreh ?? 0, e), biegung: z_mix(.01, F.biegung ?? .05, e), falt: 1 - t }; }
function mischHaltung(a, A, B, t) {
  const H = { ...(t < .5 ? A : B) }; for (const k of Z_ZAHL) if (A[k] !== undefined || B[k] !== undefined) H[k] = z_mix(A[k] ?? 0, B[k] ?? 0, t);
  if (A.faecher !== undefined || B.faecher !== undefined) { const r = a.schwanz?.ruhe ?? 4; H.faecher = z_mix(A.faecher ?? r, B.faecher ?? r, t); }
  if (A.kette || B.kette) H.kette = mischKette(a, A.kette, B.kette, t);
  if (A.bein || B.bein) H.bein = [0, 1].map(i => { const p = A.bein?.[i] || {}, q = B.bein?.[i] || {}; return { x: z_mix(p.x || 0, q.x || 0, t), y: z_mix(p.y || 0, q.y || 0, t) + (p.y || q.y ? 0 : Math.sin(Math.PI * t) * 0) }; });
  if (A.fluegel && B.fluegel) { H.fluegel = {}; for (const k of ["arm", "hand", "pfeil", "pfeilHand", "dreh", "biegung"]) { const d = { pfeilHand: 10, biegung: .05 }[k] ?? 0; H.fluegel[k] = z_mix(A.fluegel[k] ?? d, B.fluegel[k] ?? d, t); } }
  else if (B.fluegel) H.fluegel = faltFluegel(B.fluegel, t); else if (A.fluegel) H.fluegel = faltFluegel(A.fluegel, 1 - t);
  if ((A.beine ?? B.beine) !== undefined && A.beine !== B.beine) H.hueft = true;   // Beine bleiben am Rumpf, der sich gerade hebt
  if (A.fisch && B.fisch) H.fisch = { cm: z_mix(A.fisch.cm, B.fisch.cm, t), bei: z_mix(A.fisch.bei, B.fisch.bei, t), hin: V.norm(V.mix(A.fisch.hin, B.fisch.hin, t)) }; else delete H.fisch;
  return H;
}
const mischBlick = (A, B, t) => { const R = {}; for (const k of ["gier", "neig", "kipp", "roll"]) if (A[k] !== undefined || B[k] !== undefined) R[k] = z_mix(A[k] ?? (k === "neig" ? 6 : 0), B[k] ?? (k === "neig" ? 6 : 0), t); if (A.mitte || B.mitte) R.mitte = [0, 1].map(i => z_mix(A.mitte?.[i] || 0, B.mitte?.[i] || 0, t)); return R; };
/* Bild auf dem Weg von l (Ausgang) nach z; z.ueber = Haltung in der Mitte, falls der gerade Weg falsch aussähe */
function wegBild(a, l, z, t) { const U = z.ueber; return { haltung: !U ? mischHaltung(a, l.haltung, z.haltung, t) : t < .5 ? mischHaltung(a, l.haltung, U, t * 2) : mischHaltung(a, U, z.haltung, t * 2 - 1), blick: mischBlick(l.blick, z.blick, t) }; }
