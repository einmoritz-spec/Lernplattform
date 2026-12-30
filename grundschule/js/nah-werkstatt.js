/* Heranzoomen (js/nah.js): baut das räumliche Modell eines Tiers neben der Seite her (Web Worker), damit beim Heranfahren nichts stockt.
   Modell und Artdateien sind dieselben, aus denen die kleinen Bilder gebacken werden (tools/voegel/, LIES_MICH.md).
   Säugetiere (id „tier/<name>“) kommen aus tools/tiere/, ihre Haltung steht hinter dem Doppelpunkt: „stand:sitzen“.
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
  if (!bereit) { ["motor", "helfer", "schlank"].forEach(f => lade(f + ".js")); bereit = true; } for (const f of ["allgemein", "grundformen", "_kleid"]) await datei(f);
  const [a, ...r] = id.split("-"); await datei(a); if (r.length && !ARTEN[id]) await datei(id); for (let i = 0; i < r.length && !ARTEN[id]; i++) await datei([a, ...r.slice(0, i + 1)].join("_")); if (!ARTEN[id] && r.length > 1) await datei(a + "_" + r.at(-1)); return schlankeArt(id, ARTEN[id]);
}
const flach = P => { const F = new Float32Array(P.length * 6); P.forEach((v, i) => { F.set(v.p, i * 6); F.set(v.n, i * 6 + 3); }); return F; };
const modelle = new Map(), SCHLAEGE = 12;
/* ---------- Säugetiere ---------- */
self.TIERE = {}; self.tier = (id, a) => TIERE[id] = a; let tiereDa = null;
const tiereMotor = () => { if (!tiereDa) { tiereDa = new Set(); ["motor", "bilder"].forEach(f => lade("../tiere/" + f + ".js")); } };
async function saeugetier(nr, id, haltung) {
  if (!bereit) { ["motor", "helfer", "schlank"].forEach(f => lade(f + ".js")); bereit = true; } tiereMotor();
  const art = id.split("-")[0]; for (const f of [art, ...(/-jung/.test(id) && art === "reh" ? ["reh_kitz"] : [])]) if (!tiereDa.has(f)) { tiereDa.add(f); lade("../tiere/arten/" + f + ".js"); }
  const a = TIERE[id]; if (!a) throw new Error("kein Modell für " + id); const v = new Tier(a), H = a.haltungen, h = aufBoden(v, voll(a, H[haltung] || H.ruhe)), { D, I, mitte, T } = v.bauen(h), n = D.length / 24, B = new Float32Array(n);
  /* Mittellinie zum Drehen von Hals und Kopf: 0–9 Rumpf (atmet), 10–14 vom Halsansatz zum Kopfgelenk */
  const nh = a.gelenke.hals.length, i0 = 10, i1 = 14, achse = new Float32Array(16 * 3), k = T.kopf.o, u = T.hals0.o; for (let i = 0; i < 16; i++) { const t = klemm((i - i0) / (i1 - i0)); for (let j = 0; j < 3; j++) achse[i * 3 + j] = misch(u[j], k[j], t); }
  let g = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (let i = 0; i < n; i++) {
    let ko = 0, ha = 0, be = 0; for (const [kn, w] of v.P[i].b) { if (/^(kopf|kiefer|ohr)/.test(kn)) ko += w; else if (/^hals/.test(kn)) ha += w * (+kn.slice(4) + 1) / (nh + 1); else if (/^([vh][lr]|schwanz)/.test(kn)) be += w; }
    B[i] = ko + ha > .02 ? i0 + (i1 - i0) * Math.min(1, ko + ha) : be > .3 ? -1 : 5; for (let q = 0; q < 3; q++) { const x = D[i * 24 + q]; g[q] = Math.min(g[q], x); g[q + 3] = Math.max(g[q + 3], x); } }
  const aus = { nr, saeuger: true, D, B, I, FI: null, fa: 0, S: [], achse, i0, i1, gier: 0, mitte, grenzen: g, fuss: [a.mitteX ?? 0, 0], laenge: a.laenge, sw: 0, schlag: {}, FS: FS_FELL }; self.postMessage(aus, [D.buffer, B.buffer, I.buffer, achse.buffer]);
}
self.onmessage = async ({ data: { nr, id, art, grob } }) => {
  try {
    if (art === "vorab") { if (!bereit) { ["motor", "helfer", "schlank"].forEach(f => lade(f + ".js")); bereit = true; } tiereMotor(); return self.postMessage({ nr, FS, FELL: typeof FS_FELL === "string" ? FS_FELL : null }); }
    if (id.startsWith("tier/")) return await saeugetier(nr, id.slice(5), art.split(":")[1]);
    const a = await hole(id); if (!a) throw new Error("kein Modell für " + id); let v = modelle.get(id); if (!v) { v = new Vogel(a, grob ? .55 : .85); modelle.set(id, v); if (modelle.size > 3) modelle.delete(modelle.keys().next().value); }
    const imLoch = art.startsWith("loch:") && a.bilder && a.bilder([]).find(b => b.id === art.slice(5)), h0 = a.haltungen, fliegt = art === "flug" && a.offen, gleit = a.gleiten || { arm: 9, hand: -5, pfeil: 2, pfeilHand: 14, biegung: .05 }, h = fliegt ? { ...h0.flug, fluegel: gleit } : { ...(imLoch ? imLoch.haltung : art !== "wasser" && h0.sitz || h0.ruhe) }, tief = art === "sitz" && a.bein && !a.bein.schwimm ? a.bein.lauf * (a.laenge < 30 ? .42 : .2) : 0, gier = h.gier || 0; if (!imLoch) h.gier = 0; delete h.fisch; h.lid = 0; if (tief) { h.greift = true; h.bein = [0, 1].map(i => ({ ...h.bein?.[i], y: (h.bein?.[i]?.y || 0) + tief })); }   // sitzt: Bauch tief über dem Ast, Zehen greifen
    const { D, I, mitte } = v.bauen(h), Q = v.haltung(h), n = D.length / 24, B = new Float32Array(n).fill(-1); let o = 0; for (const t of [v.fest, v.ges]) { for (let i = 0; i < t.n; i++) B[o + i] = t.P[i].b ?? -1; o += t.n; }
    /* Flügel getrennt: Sie bekommen je Flügelschlag eigene Lagen */
    let FI = null, S = [], fa = 0, rumpf = I; if (fliegt) { fa = o; const st = v.offen(h).n, R = [], W = []; for (let i = 0; i < I.length; i += 3) (I[i] >= fa && I[i] < fa + st ? W : R).push(I[i], I[i + 1], I[i + 2]); rumpf = Uint32Array.from(R); FI = Uint32Array.from(W, x => x - fa); S.push(flach(v.offen(h).P)); for (let i = 0; i < SCHLAEGE; i++) S.push(flach(v.offen({ ...h0.flug, fluegel: schlag(i / SCHLAEGE, a.schlag) }).P)); } else rumpf = Uint32Array.from(I);
    const KN = Q.length - 1, i0 = Math.round(v.hals * KN), i1 = Math.max(i0 + 2, Math.round(v.kopfAb * KN)), achse = new Float32Array((KN + 1) * 3); Q.forEach((q, i) => achse.set(q.c, i * 3));
    let g = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (let i = 0; i < D.length; i += 24) for (let k = 0; k < 3; k++) { g[k] = Math.min(g[k], D[i + k]); g[k + 3] = Math.max(g[k + 3], D[i + k]); }
    const bein = a.bein, K = a.kette, fuss = art === "wasser" ? [(K[0][0] + K[Math.floor(a.halsAb ?? 3)][0]) / 2, a.linie ?? 0] : [(bein?.fuss?.[0] ?? bein?.ort?.[0] ?? 0) + (bein?.zehe || 0) * .25, tief];
    const aus = { nr, D, B, I: rumpf, FI, fa, S, achse, i0, i1, gier, mitte, grenzen: g, fuss, laenge: a.laenge, hoch: h0.ruhe && v.kopf.y, singt: !!a.singt, gelenk: v.gelenk, feder: a.feder?.rumpf ?? 1, stamm: a.stamm || 0, blick: imLoch ? imLoch.blick : null, sw: a.offen ? 2 * (a.offen.ort[2] + a.offen.arm + a.offen.hand + a.offen.hs[1]) : 0, schlag: a.schlag || {}, kreist: !!a.kreist, lebt: true, FS };
    self.postMessage(aus, [D.buffer, B.buffer, rumpf.buffer, ...(FI ? [FI.buffer] : []), ...S.map(s => s.buffer), achse.buffer]);
  } catch (e) { self.postMessage({ nr, fehler: String(e?.message || e) }); }
};
})();
