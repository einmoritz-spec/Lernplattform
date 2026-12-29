/* Heranzoomen (js/nah.js): baut das räumliche Modell eines Tiers neben der Seite her (Web Worker), damit beim Heranfahren nichts stockt.
   Modell und Artdateien sind dieselben, aus denen die kleinen Bilder gebacken werden (tools/voegel/, LIES_MICH.md).
   Auftrag { nr, id, art: "stand" | "sitz" | "wasser" | "flug" } → { nr, D Punkte (24 Werte je Punkt), B Bindung an die Mittellinie, I Dreiecke ohne Flügel,
   FI Dreiecke der Flügel (ab Punkt fa), S Flügelstellungen eines Schlags [Lage und Normale je Punkt], achse, i0, i1, gelenk, mass … } oder { nr, fehler } */
"use strict";
(() => {
const ORT = new URL("../tools/voegel/", self.location.href).href, da = new Map();
self.ARTEN = {}; self.art = (id, a) => ARTEN[id] = a;
const lade = f => { try { importScripts(ORT + f); return true; } catch (e) { if (e.name !== "NetworkError") console.error(f, e); return false; } };
let bereit = false;
/* „braucht: id id“ im Kopf einer Artdatei nennt Arten, die vorher geladen sein müssen */
async function datei(n) {
  if (da.has(n)) return da.get(n); const p = (async () => { const r = await fetch(ORT + "arten/" + n + ".js").catch(() => null); if (!r?.ok) return false; const m = /braucht: ([a-z0-9_ -]+)/.exec((await r.text()).slice(0, 400)); if (m) for (const b of m[1].trim().split(/\s+/)) await datei(b); return lade("arten/" + n + ".js"); })(); da.set(n, p); return p;
}
async function hole(id) {
  if (!bereit) { ["motor", "helfer"].forEach(f => lade(f + ".js")); bereit = true; } for (const f of ["allgemein", "grundformen", "_kleid"]) await datei(f);
  const [a, ...r] = id.split("-"); await datei(a); if (r.length && !ARTEN[id]) await datei(id); for (let i = 0; i < r.length && !ARTEN[id]; i++) await datei([a, ...r.slice(0, i + 1)].join("_")); if (!ARTEN[id] && r.length > 1) await datei(a + "_" + r.at(-1)); return ARTEN[id];
}
const flach = P => { const F = new Float32Array(P.length * 6); P.forEach((v, i) => { F.set(v.p, i * 6); F.set(v.n, i * 6 + 3); }); return F; };
const modelle = new Map(), SCHLAEGE = 12;
self.onmessage = async ({ data: { nr, id, art } }) => {
  try {
    if (art === "vorab") { if (!bereit) { ["motor", "helfer"].forEach(f => lade(f + ".js")); bereit = true; } return self.postMessage({ nr, FS }); }
    const a = await hole(id); if (!a) throw new Error("kein Modell für " + id); let v = modelle.get(id); if (!v) { v = new Vogel(a); modelle.set(id, v); if (modelle.size > 3) modelle.delete(modelle.keys().next().value); }
    const h0 = a.haltungen, fliegt = art === "flug" && a.offen, gleit = a.gleiten || { arm: 9, hand: -5, pfeil: 2, pfeilHand: 14, biegung: .05 }, h = fliegt ? { ...h0.flug, fluegel: gleit } : { ...(art !== "wasser" && h0.sitz || h0.ruhe) }, tief = art === "sitz" && a.bein && !a.bein.schwimm ? a.bein.lauf * (a.laenge < 30 ? .42 : .2) : 0, gier = h.gier || 0; h.gier = 0; delete h.fisch; if (tief) { h.greift = true; h.bein = [0, 1].map(i => ({ ...h.bein?.[i], y: (h.bein?.[i]?.y || 0) + tief })); }   // sitzt: Bauch tief über dem Ast, Zehen greifen
    const { D, I, mitte } = v.bauen(h), Q = v.haltung(h), n = D.length / 24, B = new Float32Array(n).fill(-1); let o = 0; for (const t of [v.fest, v.ges]) { for (let i = 0; i < t.n; i++) B[o + i] = t.P[i].b ?? -1; o += t.n; }
    /* Flügel getrennt: Sie bekommen je Flügelschlag eigene Lagen */
    let FI = null, S = [], fa = 0, rumpf = I; if (fliegt) { fa = o; const st = v.offen(h).n, R = [], W = []; for (let i = 0; i < I.length; i += 3) (I[i] >= fa && I[i] < fa + st ? W : R).push(I[i], I[i + 1], I[i + 2]); rumpf = Uint32Array.from(R); FI = Uint32Array.from(W, x => x - fa); S.push(flach(v.offen(h).P)); for (let i = 0; i < SCHLAEGE; i++) S.push(flach(v.offen({ ...h0.flug, fluegel: schlag(i / SCHLAEGE, a.schlag) }).P)); } else rumpf = Uint32Array.from(I);
    const KN = Q.length - 1, i0 = Math.round(v.hals * KN), i1 = Math.max(i0 + 2, Math.round(v.kopfAb * KN)), achse = new Float32Array((KN + 1) * 3); Q.forEach((q, i) => achse.set(q.c, i * 3));
    let g = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (let i = 0; i < D.length; i += 24) for (let k = 0; k < 3; k++) { g[k] = Math.min(g[k], D[i + k]); g[k + 3] = Math.max(g[k + 3], D[i + k]); }
    const bein = a.bein, K = a.kette, fuss = art === "wasser" ? [(K[0][0] + K[Math.floor(a.halsAb ?? 3)][0]) / 2, a.linie ?? 0] : [(bein?.fuss?.[0] ?? bein?.ort?.[0] ?? 0) + (bein?.zehe || 0) * .25, tief];
    const aus = { nr, D, B, I: rumpf, FI, fa, S, achse, i0, i1, gier, mitte, grenzen: g, fuss, laenge: a.laenge, hoch: h0.ruhe && v.kopf.y, singt: !!a.singt, stamm: a.stamm || 0, sw: a.offen ? 2 * (a.offen.ort[2] + a.offen.arm + a.offen.hand + a.offen.hs[1]) : 0, schlag: a.schlag || {}, kreist: !!a.kreist, FS };
    self.postMessage(aus, [D.buffer, B.buffer, rumpf.buffer, ...(FI ? [FI.buffer] : []), ...S.map(s => s.buffer), achse.buffer]);
  } catch (e) { self.postMessage({ nr, fehler: String(e?.message || e) }); }
};
})();
