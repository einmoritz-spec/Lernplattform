/* Heranzoomen: Singvögel als lebendiges 3D-Modell (js/vogel3d.js, Bewegung js/vogel3d-leben.js, gebaut in tools/vogel3d).
   Fehlt einer Art das Modell oder schwimmt, watet oder sitzt der Vogel in der Höhle, zeigt nah.js wie bisher das Modell der Werkstatt.
     NahVogel3d.passt(t)   lohnt es, nach einem Modell zu fragen (Treffer aus szene-voegel.js)
     NahVogel3d.hole(t)    → Versprechen: Modell für R.modell(), Fehler, wenn es keins gibt
     NahVogel3d.vorab(gl)  Zeichenprogramme in Ruhe übersetzen
   Der Vogel wird in ein eigenes, durchsichtiges Bild gezeichnet (nah-bild.js, tierMalen). Wie die Kamera zu ihm kommt, spielt hier keine Rolle. */
window.NahVogel3d = (() => {
"use strict";
const ORT = "bilder/voegel/3d/", geladen = new Map(), PROGS = new WeakMap(), klemm = (x, a, b) => Math.max(a, Math.min(b, x)), weich = (a, b, x) => { const t = klemm((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const skript = s => new Promise((ja, nein) => { const e = document.createElement("script"); e.src = s; e.onload = ja; e.onerror = () => nein(new Error(s)); document.head.append(e); }), hol = async u => { const r = await fetch(u); if (!r.ok) throw new Error(u + " " + r.status); return r; };
let grund = null;
const bereit = () => grund ||= (async () => {
  if (!window.DecompressionStream) throw new Error("kein DecompressionStream");
  const I = await (await hol(ORT + "index.json")).json(), [b] = await Promise.all([hol(ORT + "federn.webp?" + I.federn).then(r => r.blob()).then(b => createImageBitmap(b, { colorSpaceConversion: "none", premultiplyAlpha: "none" })), skript("js/vogel3d.js").then(() => skript("js/vogel3d-leben.js"))]); I.bild = b; return I;
})().catch(e => { setTimeout(() => grund = null, 20000); throw e; });
const passt = t => !!(t?.m?.b && t.z && !t.haltung && !t.z.nass && !t.z.wat && !t.z.loch && window.DecompressionStream);
function daten(id, I) {
  if (!I.voegel[id]) return Promise.reject(new Error("kein 3D-Vogel: " + id)); if (geladen.has(id)) return geladen.get(id);
  const p = hol(ORT + id + ".v3d?" + I.voegel[id]).then(r => new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()); geladen.set(id, p); p.catch(() => geladen.delete(id)); while (geladen.size > 4) geladen.delete(geladen.keys().next().value); return p;
}
async function hole(t) { const I = await bereit(), bin = await daten(t.m.b.n, I), luft = !!t.z.luft, ast = t.m.nur === "a", stamm = t.m.nur === "k" && !luft && !(Math.abs(t.z.rot || 0) > 1); return { v3d: true, laenge: t.m.b.L, bauen: (g, grob) => bauen(g, grob, bin, I.bild, { L: t.m.b.L, luft, ast, stamm }) }; }
function vorab(g) { return bereit().then(() => { if (!g.isContextLost() && !PROGS.has(g)) PROGS.set(g, Vogel3D.vorab(g)); }); }

function bauen(g, grob, bin, federn, { L, luft, ast, stamm }) {
  if (!PROGS.has(g)) PROGS.set(g, Vogel3D.vorab(g));
  /* Alles, was für diesen Vogel auf der Grafikkarte entsteht, merken und beim Schließen wieder löschen. Die Programme bleiben */
  const weg = [], SORTEN = ["Buffer", "VertexArray", "Texture", "Framebuffer"]; let B; for (const s of SORTEN) g["create" + s] = function () { const x = Object.getPrototypeOf(g)["create" + s].call(g); weg.push([s, x]); return x; };
  try { B = Vogel3D.bild(g, bin, federn, { progs: PROGS.get(g), schatten: grob ? 1024 : 1536 }); } finally { for (const s of SORTEN) delete g["create" + s]; }
  const a = B.art, { M, v, q } = Vogel3D, W = a.wesen || {}, ruhe = Vogel3D.haltung(), K = B.gelenke(ruhe).K;
  /* Maß: von der Schnabelspitze bis zum Schwanzende gemessen, wie die Körperlänge in der Werkstatt */
  const sp = 3.08 + .85 * a.schnabel.l, kopf = M.punkt(K, [a.HALS[0] + (sp - .95) * a.kopf + a.hals[0], a.HALS[1] + 1.0 * a.kopf + a.hals[1], 0]), w = a.schwanz.w, X = v.e([-1, .70, 0]), S = .22 + 3.05 * a.schwanz.l + Math.max(0, a.schwanz.spiess), end = M.punkt(K, v.p(a.SCHW, [X[0] * Math.cos(w) - X[1] * Math.sin(w), X[0] * Math.sin(w) + X[1] * Math.cos(w), 0], S));
  const cm = L / v.l(v.p(kopf, end, -1)), spann = 5.4 * a.fluegel.g * a.fluegel.l * (1 + (a.fluegel.spitz || 0) * .4);
  const M0 = luft ? [.1, 3.3, 0] : [(kopf[0] + end[0]) / 2, Math.max(kopf[1] + .6, 4.6) * .5, 0], radius = luft ? spann * 1.36 + 1 : Math.max(v.l(v.p(kopf, M0, -1)), v.l(v.p(end, M0, -1)), M0[1]) * 1.22 + .5, weite = 2 * radius * cm;
  /* bleibt auf seinem Platz; der gestreckte Flügel würde aus dem Bild ragen */
  const still = { ...W.gewichte, huepfen: 0, laufen: 0, strecken: 0 }, leben = Vogel3D.leben(1 + Math.random() * 9999 | 0, { art: { ...a, wesen: { ...W, gewichte: still } } }); leben.weiter(.1); let zeit = null, phase = 0, H = ruhe;
  /* Am Stamm klettert er mit dem Kopf nach oben: Der Vogel bleibt, wie er ist, Kamera und Sonne kippen */
  if (stamm) B.sonne = v.e([.55, .75, .5]);
  /* im Flug: schlagen, bei großen Arten dazwischen gleiten, Füße angezogen */
  const flug = (T, dt) => {
    const hz = W.schlag || 15; phase += dt * hz * 2 * Math.PI; const h = Vogel3D.haltung(), f = Vogel3D.schlag(phase, h); if (W.gleiten) { const u = T * .45 % 1, k = weich(.5 - W.gleiten * .5, .62 - W.gleiten * .5, u) * (1 - weich(.88, 1, u)), m = (x, z) => x + (z - x) * k; f.fl = f.fr = m(f.fl, .96); f.sl = f.sr = m(f.sl, .14); f.vl = f.vr = m(f.vl, 0); }
    const hoch = W.gleiten ? 1.75 : .95; return Object.assign(h, f, { phase, schwirr: hz >= 10 ? 1 : 0, flug: 1, duck: .1, nick: -.12, hals: -.08, halsv: .1, schwanz: W.flugschwanz ?? -.52, faecher: .28, zeit: T, y: .06 * Math.sin(phase + 1) * Math.min(4, 15 / hz), fuss: [0, 1].map(i => [W.gleiten ? -1.5 : -.55, hoch, (i ? -1 : 1) * .42, 0, .75]) });
  };
  const nBei = (P, V) => { const w = V[3] * P[0] + V[7] * P[1] + V[11] * P[2] + V[15]; return [0, 1].map(i => (V[i] * P[0] + V[4 + i] * P[1] + V[8 + i] * P[2] + V[12 + i]) / w); };
  return {
    v3d: true, cm: weite, puffer: [], B, leben,
    m: { v3d: true, laenge: L, fuss: [0, 0, 0], mitte: [0, 0, 0] },
    /* z: gier, neig Blick in Grad · T Zeit in s · ruhig, heim (auf dem Rückweg). Liefert den Fuß, im Flug die Mitte, vom Bildmittelpunkt aus in cm */
    malen(z, fb, px) {
      const T = z.T || 0, dt = zeit === null ? 0 : klemm(T - zeit, 0, .1); zeit = T;
      if (luft) H = flug(z.ruhig ? .3 : T, z.ruhig ? 0 : dt); else if (z.ruhig) H = ruhe; else { leben.stillstand = !!z.heim; H = { ...leben.weiter(dt) }; }
      if (ast && H.fuss) H = { ...H, fuss: H.fuss.map(f => [f[0], f[1], f[2], f[3], .42]) };
      const G = -z.gier * Math.PI / 180, N = z.neig * Math.PI / 180, auge = v.p(M0, stamm ? [Math.sin(N), -Math.sin(G) * Math.cos(N), Math.cos(G) * Math.cos(N)] : [Math.sin(G) * Math.cos(N), Math.sin(N), Math.cos(G) * Math.cos(N)], radius / Math.tan(.13)), V = M.mal(M.linse(.26, 1, 5, 400), M.blick(auge, M0, stamm ? [1, 0, 0] : [0, 1, 0]));
      B.zeichne(H, { V, auge }, { fb, x: 0, y: 0, w: px, h: px, klar: true, vorher() { g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); } });
      const F = nBei(luft ? [.1, 3.5, 0] : [.42 - a.haltung * .35, 0, 0], V); return { dx: F[0] * weite / 2, dy: F[1] * weite / 2 };
    },
    weg() { for (const [s, x] of weg) g["delete" + s](x); }
  };
}
return { passt, hole, vorab };
})();
