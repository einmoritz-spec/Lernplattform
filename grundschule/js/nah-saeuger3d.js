/* Heranzoomen: Säugetiere als lebendiges 3D-Modell (js/saeuger3d*.js, gebaut in tools/saeuger3d). Gegenstück zu nah-vogel3d.js, gleiche Schnittstelle.
     NahSaeuger3d.passt(t)   lohnt es, nach einem Modell zu fragen (Treffer aus szene-tiere.js)
     NahSaeuger3d.hole(t)    → Versprechen: Modell für R.modell(), Fehler, wenn es keins gibt. Dann zeigt nah.js das Modell der Werkstatt
     NahSaeuger3d.vorab(gl)  Zeichenprogramme in Ruhe übersetzen */
window.NahSaeuger3d = (() => {
"use strict";
const ORT = (window.BILDORT || "") + "bilder/tiere/3d/", geladen = new Map(), PROGS = new WeakMap(), klemm = (x, a, b) => Math.max(a, Math.min(b, x));
/* Namen der Startseite, die auf dem Datenblatt anders heißen. Was hier und dort fehlt, bleibt beim alten Modell */
const NAMEN = { fuchs: "rotfuchs", "fuchs-winter": "rotfuchs-winter", "fuchs-jung": "rotfuchs-jung", hase: "feldhase", hirsch: "rothirsch", marder: "baummarder", otter: "fischotter", reh: "rehbock" };
/* Ort des Mauls im Bibermodell: Der Biber mit Ast trägt dort seinen Zweig */
const ZWEIG = [20.4, 9.0, 0];
/* Womit das Tier anfängt, damit es zur Haltung auf der Startseite passt. Die erste Tätigkeit, die es kann, gilt */
const ANFANG = { sitzen: ["knabbern", "sitzen"], liegen: ["wiederkaeuen", "ruhen"], maennchen: ["maennchen", "aufrichten"], aufrecht: ["maennchen", "aufrichten"], lauschen: ["lauschen", "sichern"], schauen: ["spaehen"], atmen: ["atmen"] };
/* Es bleibt auf seinem Platz, also ohne Wege, Sprünge und Baumstamm */
const WEGE = ["gehen", "traben", "hoppeln", "huschen", "robben", "klettern", "nagen", "maeusesprung", "tasten", "waschen", "springen"];
const skript = s => new Promise((ja, nein) => { const e = document.createElement("script"); e.src = s; e.onload = ja; e.onerror = () => nein(new Error(s)); document.head.append(e); }), hol = async u => { const r = await fetch(u); if (!r.ok) throw new Error(u + " " + r.status); return r; };
let grund = null;
const bereit = () => grund ||= (async () => { if (!window.DecompressionStream) throw new Error("kein DecompressionStream"); const [I] = await Promise.all([hol(ORT + "index.json").then(r => r.json()), skript("js/saeuger3d-knochen.js").then(() => skript("js/saeuger3d.js")).then(() => skript("js/saeuger3d-leben.js"))]); return I; })().catch(e => { setTimeout(() => grund = null, 20000); throw e; });
const passt = t => !!(t?.haltung && t.z && /^tier\//.test(t.m?.b?.n || "") && window.DecompressionStream);
function daten(id, I) {
  if (!I.tiere[id]) return Promise.reject(new Error("kein 3D-Tier: " + id)); if (geladen.has(id)) return geladen.get(id);
  const p = hol(ORT + id + ".s3d?" + I.tiere[id]).then(r => new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()); geladen.set(id, p); p.catch(() => geladen.delete(id)); while (geladen.size > 2) geladen.delete(geladen.keys().next().value); return p;
}
const kopfVon = bin => JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 4, new DataView(bin).getUint32(0, true))));
async function hole(t) {
  const I = await bereit(), name = t.m.b.n.slice(5).replace(/-(fluss|tauch|ast)$/, ""), id = NAMEN[name] || name, bin = await daten(id, I), a = kopfVon(bin), nass = !!t.z.nass || /^(schwimmen|schauen|atmen)$/.test(t.haltung);
  if (nass && a.bauart !== "wal" && a.bauart !== "robbe" && !(a.wesen?.kann || []).includes("schwimmen")) throw new Error("kein Schwimmer: " + id);
  const stamm = t.z.rot ? t.z.re ? 1 : -1 : 0; if (stamm && !(a.wesen?.kann || []).includes("klettern")) throw new Error("kein Kletterer: " + id);
  return { v3d: true, laenge: t.m.b.L, fuss: [0, 0, 0], mitte: [0, 0, 0], bauen: (g, grob) => bauen(g, grob, bin, a, { L: t.m.b.L, nass, stamm, haltung: t.haltung, zweig: /biber-ast$/.test(t.m.b.n) && ZWEIG }) };
}
function vorab(g) { return bereit().then(() => { if (!g.isContextLost() && !PROGS.has(g)) PROGS.set(g, Saeuger3D.vorab(g)); }); }
/* Alles, was für ein Tier auf der Grafikkarte entsteht, merken und beim Schließen wieder löschen. Die Programme bleiben */
function anlegen(g, grob, bin, zweig) {
  if (!PROGS.has(g)) PROGS.set(g, Saeuger3D.vorab(g));
  const weg = [], SORTEN = ["Buffer", "VertexArray", "Texture", "Framebuffer"], merke = tu => { for (const s of SORTEN) g["create" + s] = function () { const x = Object.getPrototypeOf(g)["create" + s].call(g); weg.push([s, x]); return x; }; try { return tu(); } finally { for (const s of SORTEN) delete g["create" + s]; } };
  const B = merke(() => Saeuger3D.bild(g, bin, { progs: PROGS.get(g), schatten: grob ? 1024 : 1536, ohnestamm: true, zweig })), z = B.zeichne; let futter = false;
  /* Das Futter entsteht erst beim ersten Knabbern */
  B.zeichne = (h, ...r) => (h.futter > .02 || zweig) && !futter ? (futter = true, merke(() => z(h, ...r))) : z(h, ...r);
  return { B, weg() { for (const [s, x] of weg) g["delete" + s](x); weg.length = 0; } };
}
/* Umriss aus dem Netz: [x0, x1, y0, y1] in Einheiten des Modells */
function umriss(bin, a) { const n0 = 4 + new DataView(bin).getUint32(0, true), d = new DataView(bin), k = a.mass / 32767, U = [1e9, -1e9, 1e9, -1e9]; for (let i = 0; i < a.nV; i += 3) { const x = d.getInt16(n0 + i * 28, true) * k, y = d.getInt16(n0 + i * 28 + 2, true) * k; if (x < U[0]) U[0] = x; if (x > U[1]) U[1] = x; if (y < U[2]) U[2] = y; if (y > U[3]) U[3] = y; } return U; }
const durchsichtig = g => () => { g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); };
const nBei = (P, V) => { const w = V[3] * P[0] + V[7] * P[1] + V[11] * P[2] + V[15]; return [0, 1].map(i => (V[i] * P[0] + V[4 + i] * P[1] + V[8 + i] * P[2] + V[12 + i]) / w); };
/* Am Stamm: Das Bild des Tieres dreht die Szene selbst, x zeigt zum Kopf und y vom Holz weg. Gezogen wird um den Stamm herum, von allein schaut man schräg auf den Rücken */
function kameraStamm(z, M0, radius) { const { M, v } = Saeuger3D, G = klemm(38 - z.gier - 20, -5, 100) * Math.PI / 180, N = z.neig * Math.PI / 180, r = radius / Math.tan(.13), auge = v.p(M0, [Math.sin(N), Math.sin(G) * Math.cos(N), Math.cos(G) * Math.cos(N)], r); return { auge, V: M.mal(M.linse(.26, 1, r * .3, r * 3), M.blick(auge, M0, [0, Math.cos(G), -Math.sin(G)])) }; }
function kamera(z, M0, radius, mehr) { const { M, v } = Saeuger3D, G = -z.gier * Math.PI / 180 + mehr, N = z.neig * Math.PI / 180, r = radius / Math.tan(.13), auge = v.p(M0, [Math.sin(G) * Math.cos(N), Math.sin(N), Math.cos(G) * Math.cos(N)], r); return { auge, V: M.mal(M.linse(.26, 1, r * .3, r * 3), M.blick(auge, M0)) }; }
/* Zum Klettern liegt es flach am Holz, die Beine zur Seite gestellt */
function amStamm(a, geruest) { const F = Saeuger3D.leben(1, { art: a, geruest }).plan.FORM; return { zugewandt: -1, formen: { ...(a.wesen || {}).formen, vier: { ...F.vier, ...F.klettern, vorn: 3.4, breit: 2.6, fuss: [-2.6, 2.4], hals: .16, brust: .05 } } }; }
function bauen(g, grob, bin, a, { L, nass, stamm, haltung, zweig }) {
  const { B, weg } = anlegen(g, grob, bin, zweig), { v } = Saeuger3D, W = a.wesen || {}, wal = a.bauart === "wal", cm = L / a.laenge_cm * (a.massstab || 1), G = a.gelenke, [xh, x1, , y1] = umriss(bin, a), /* am Stamm streckt sich der Schwanz */ x0 = stamm ? xh - y1 * .55 : xh, taten = l => l.map(x => x[0]);
  if (grob) B.dichte = .75;
  /* Platz auch für das aufgerichtete Tier samt Ohren, beim Hasen ragen sie weit über den Kopf */
  const auf_ = nass || stamm || a.bauart === "huf" || a.bauart === "hund" ? 0 : a.bauart === "robbe" ? y1 * 1.4 : v.l(v.p(G.kopf, G.becken, -1)) * 1.3 + Math.max(9, y1 - G.kopf[1] + 3), hoch = Math.max(y1, auf_), M0 = nass ? [(x0 + x1) / 2, 0, 0] : [(x0 + x1) / 2, hoch * .47, 0], radius = Math.max((x1 - x0) / 2 * 1.16, hoch * .60) + 1, weite = 2 * radius * cm;
  const gewichte = { ...W.gewichte }; if (stamm) { B.sonne = v.e([.45 * stamm, .80, .50]); for (const [n] of Saeuger3D.leben(1, { art: a, geruest: B.geruest }).taten) gewichte[n] = 0; Object.assign(gewichte, { schauen: 3, lauschen: 1, schnuppern: 1.4 }); } for (const w of WEGE) if (!nass) gewichte[w] = 0; if (zweig) for (const w of ["knabbern", "nagen", "putzen"]) gewichte[w] = 0; /* das Maul ist voll */ if (wal) gewichte.springen = 0; /* Robben halten den Kopf über Wasser */ if (nass && a.bauart === "robbe") Object.assign(gewichte, { schwimmen: 0, spaehen: 3, treiben: 2 });
  /* Der Wal bleibt nahe der Oberfläche, sonst wäre lange nur Wasser zu sehen */ const flach = stamm ? amStamm(a, B.geruest) : wal ? { tief: 3, treibtief: 1.6, pause: [.6, 1.4] } : {}, leben = Saeuger3D.leben(1 + Math.random() * 9999 | 0, { art: { ...a, wesen: { ...W, ...flach, gewichte } }, geruest: B.geruest, ...(nass ? { nass: true, pegel: 0, raum: { x: [-300, 300], z: [-60, 60] } } : { raum: { x: [-7, 7], z: [-4, 4] } }) });
  const kann = taten(leben.taten), los = (stamm ? ["schauen"] : nass && a.bauart === "robbe" ? [haltung === "schwimmen" ? "treiben" : "spaehen"] : ANFANG[haltung] || []).find(n => kann.includes(n)); if (los) leben.tu(los); let H = leben.weiter(.1), zeit = null, mitte = null; if (los) for (let i = 0; i < 12; i++) H = leben.weiter(.1);
  return {
    v3d: true, amStamm: !!stamm, cm: weite, puffer: [], B, leben,
    m: { v3d: true, laenge: L, fuss: [0, 0, 0], mitte: [0, 0, 0] },
    /* z: gier, neig Blick in Grad · T Zeit in s · ruhig, heim (auf dem Rückweg). Liefert den Fuß vom Bildmittelpunkt aus in cm */
    malen(z, fb, px) {
      const T = z.T || 0, dt = zeit === null ? 0 : klemm(T - zeit, 0, .1); zeit = T; if (!z.ruhig) { leben.stillstand = !!z.heim; H = leben.weiter(dt); }
      /* Schwimmer: Die Kamera begleitet das Tier, unter dem Wasserspiegel ist es nicht zu sehen */
      const m = nass ? [H.x || 0, 0, H.z || 0] : [0, 0, 0], K = stamm ? kameraStamm(z, M0, radius) : kamera(z, [M0[0] * Math.cos(nass ? H.dreh || 0 : 0) + m[0], M0[1], -M0[0] * Math.sin(nass ? H.dreh || 0 : 0) + m[2]], radius, nass ? H.dreh || 0 : 0);
      B.zeichne(H, K, { fb, x: 0, y: 0, w: px, h: px, klar: true, schnitt: nass ? -.6 : undefined, vorher: durchsichtig(g) });
      const F = nBei(nass ? [m[0], 0, m[2]] : [(G.vorn[0][0] + G.hinten[0][0]) / 2, 0, 0], K.V); return { dx: F[0] * weite / 2, dy: F[1] * weite / 2 };
    },
    weg
  };
}
return { passt, hole, vorab };
})();
