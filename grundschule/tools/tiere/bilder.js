/* Welche Einzelbilder einer Art in die App kommen. Namen: jede Haltung heißt wie in haltungen, ihre Zwischenbilder „ziel~1 … ziel~n“ laufen vom Ausgangsbild her (wege: { ziel: [ausgang, anzahl] }).
   Gangarten: <gang>0 … <gang>n (rundherum), dreh1 … dreh4: von der Seite bis zur Ansicht von vorn, gespiegelt geht es weiter. */
"use strict";
const GRUNDSTAND = ["vl", "vr", "hl", "hr"];
/* Haltung mit dem Grundstand: Was sie über die Beine nicht sagt, bleibt wie in Ruhe */
const voll = (a, h) => { const r = a.haltungen.ruhe || {}, o = { ...h }; for (const b of GRUNDSTAND) if (!o[b] && r[b]) o[b] = r[b]; return o; };
/* Freie Beinwinkel (liegen, sitzen) lassen sich nur mischen, wenn beide Haltungen sie haben: aus dem Stand über die Winkel des Skeletts */
function alsFrei(tier, h) { const T = tier.haltung(h), o = { ...h }; for (const b of GRUNDSTAND) if (!o[b]?.frei) o[b] = { frei: [0, 1, 2, 3].map(i => { let w = T[b + i].w * 180 / Math.PI; while (w > 180) w -= 360; while (w < -180) w += 360; return w; }) }; return o; }
/* Kein Fuß unter dem Boden: der Körper kommt so weit hoch, wie es fehlt */
function aufBoden(tier, h) { if (!GRUNDSTAND.some(b => h[b]?.frei)) return h; const T = tier.haltung(h); let m = 0; for (const b of GRUNDSTAND) { const P = tier.a[b[0] === "v" ? "vorn" : "hinten"].p, t = T[b + 3], e = W2([P[4][0] - P[3][0], P[4][1] - P[3][1]], t.w); m = Math.min(m, t.o[1] + e[1] - P[4][3], t.o[1] - P[3][3], T[b + 2].o[1] - P[2][3]); } return { ...h, y: (h.y || 0) - m }; }
function mische(tier, a, b, t) { if (GRUNDSTAND.some(k => a[k]?.frei || b[k]?.frei)) { a = alsFrei(tier, a); b = alsFrei(tier, b); } return aufBoden(tier, zwischenH(a, b, t)); }
const GANGBILDER = { schritt: 12, trab: 10, galopp: 10, sprung: 10 };
function bilderliste(a, tier) {
  const H = a.haltungen, L = [], w = a.wege || {}; for (const n of Object.keys(H)) L.push({ id: n, haltung: aufBoden(tier, voll(a, H[n])), blick: { gier: a.blick?.[n] || 0 } });
  for (const [z, [v, n]] of Object.entries(w)) for (let i = 1; i <= n; i++) { const t = i / (n + 1); L.push({ id: z + "~" + i, haltung: mische(tier, voll(a, H[v]), voll(a, H[z]), t * t * (3 - 2 * t) * .4 + t * .6), blick: { gier: misch(a.blick?.[v] || 0, a.blick?.[z] || 0, t) } }); }
  for (const [g, o] of Object.entries(a.gang || {})) { const art = o.art || g, n = o.bilder || GANGBILDER[art]; for (let i = 0; i < n; i++) L.push({ id: g + i, haltung: gang(art, i / n, o, o.basis), blick: {} }); }
  if (a.dreh !== false) for (let i = 1; i <= 4; i++) L.push({ id: "dreh" + i, haltung: { ...voll(a, H.ruhe), gier: -8 * (4 - i) }, blick: { gier: -22.5 * i } });
  return a.bilder ? a.bilder(L, tier) : L;
}
