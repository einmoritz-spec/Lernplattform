/* Heranzoomen: Pflanzen als lebendiges 3D-Modell. Motor js/pflanze3d.js und Datenblatt js/pflanzen3d/<id>.js laden erst beim Antippen (oder in der Sammlung).
     NahPflanze3d.hole(t, gl)          → Versprechen: Modell für R.modell(), Fehler, wenn es keins gibt. Dann bleibt das kleine Bild der Landschaft
     NahPflanze3d.bild(id, q, b, h)    → Versprechen: Leinwand mit der Pflanze, durchsichtig und eingepasst (Sammlung) */
window.NahPflanze3d = (() => {
"use strict";
const klemm = (x, a, b) => Math.max(a, Math.min(b, x)), skripte = {}, warte = ms => new Promise(r => setTimeout(r, ms));
const skript = s => skripte[s] ||= new Promise((ja, nein) => { const e = document.createElement("script"); e.src = s; e.onload = ja; e.onerror = () => { delete skripte[s]; e.remove(); nein(new Error(s)); }; document.head.append(e); });
const bereit = async id => { if (!/^[a-z0-9]+$/.test(id)) throw new Error("keine Pflanze"); await skript("js/pflanze3d.js"); await skript(`js/pflanzen3d/${id}.js`); if (!Pflanze3D.ARTEN[id]) throw new Error("kein Datenblatt: " + id); };
/* Umriss von der Achse aus: Halbmesser rundherum, unterer und oberer Rand */
const masse = b => { const f = b.f; let r = 0; for (let i = 0; i < b.n; i++) { const x = f[i * 16], z = f[i * 16 + 2], d = x * x + z * z; if (d > r) r = d; } return { r: Math.sqrt(r), u: Math.min(0, b.grenzen[1]), o: b.grenzen[4] }; };
async function hole(t, g) {
  const p = t.p, id = p.t.id; await bereit(id); if (g && !g.isContextLost()) { const P = Pflanze3D.vorab(g), x = g.getExtension("KHR_parallel_shader_compile"); if (x) for (let i = 0; i < 60 && ![P.blatt, P.tief].every(q => g.getProgramParameter(q, x.COMPLETION_STATUS_KHR)); i++) await warte(12); }
  await warte(0); const q = SzPflanzen.lage3d(p), bau = Pflanze3D.baue(id, q, 1), L = Math.max(4, p.t.a.h);
  return { v3d: true, pflanze: true, laenge: L, fuss: [0, 0, 0], mitte: [0, 0, 0], bauen: (g, grob) => bauen(g, grob, bau, L, q.seite, q.breit > 2.5 ? Pflanze3D.ARTEN[id].h : 0) };
}
/* flach: Schwimmpflanzen haben ohne Blüte kaum Höhe, dort gilt die Höhe aus dem Datenblatt */
function bauen(g, grob, bau, L, seite, flach) {
  const B = Pflanze3D.bild(g, bau, { schatten: grob ? 1024 : 1536 }), M = masse(bau), cm = L / (flach || M.o), radius = Math.max((M.o - M.u) / 2, M.r) * 1.08 + .1, M0 = [0, (M.o + M.u) / 2, 0], weite = 2 * radius;
  return {
    v3d: true, cm: weite * cm, puffer: [], B, m: { v3d: true, laenge: L, fuss: [0, 0, 0], mitte: [0, 0, 0] },
    /* z: gier, neig Blick in Grad · T Zeit in s · wind 0..1. Liefert den Fuß vom Bildmittelpunkt aus in cm */
    malen(z, fb, px) {
      const K = Pflanze3D.kamera(M0, weite, px, -z.gier * Math.PI / 180, z.neig * Math.PI / 180); g.bindFramebuffer(g.FRAMEBUFFER, fb); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); B.zeichne(K, { fb, x: 0, y: 0, w: px, h: px, zeit: z.T || 0, wind: z.wind || 0 });
      const V = K.V, w = V[15], F = [V[12] / w, V[13] / w]; return { dx: F[0] * weite * cm / 2, dy: F[1] * weite * cm / 2 };
    },
    weg: B.weg
  };
}
/* Einzelbilder: eine eigene, unsichtbare Zeichenfläche für alle, eins nach dem anderen */
let feld = null, reihe = Promise.resolve();
function bild(id, q, b, h) {
  const tu = async () => {
    await bereit(id); if (q.zeig) q = { ...q, ...Pflanze3D.ARTEN[id].zeig }; feld ||= document.createElement("canvas"); const g = feld.getContext("webgl2", { antialias: true, alpha: true }); if (!g || g.isContextLost()) { feld = null; throw new Error("kein WebGL 2"); }
    const bau = Pflanze3D.baue(id, q, .8), [x0, y0, , x1, y1] = bau.grenzen, W = b, H = h, weite = Math.max((y1 - Math.min(0, y0)) * 1.1, (x1 - x0) * 1.1 * H / W); if (feld.width !== W || feld.height !== H) { feld.width = W; feld.height = H; }
    const B = Pflanze3D.bild(g, bau, { schatten: 1024 }), K = Pflanze3D.kamera([(x0 + x1) / 2, (y1 + Math.min(0, y0)) / 2, 0], weite, H, 0, .12, W / H); g.bindFramebuffer(g.FRAMEBUFFER, null); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); B.zeichne(K, { x: 0, y: 0, w: W, h: H });
    const c = document.createElement("canvas"); c.width = W; c.height = H; c.getContext("2d").drawImage(feld, 0, 0); B.weg(); await warte(0); return c;
  };
  const v = reihe.then(tu, tu); reihe = v.catch(() => { }); return v;
}
return { hole, bild };
})();
