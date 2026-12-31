/* Heranzoomen: Singvögel als lebendiges 3D-Modell (js/vogel3d.js, Bewegung js/vogel3d-leben.js, gebaut in tools/vogel3d).
   Große Vögel (art.gross, Verhalten js/vogel3d-gross.js) schwimmen und waten auch. Fehlt einer Art das Modell oder sitzt der Vogel in der Höhle, zeigt nah.js wie bisher das Modell der Werkstatt.
     NahVogel3d.passt(t)   lohnt es, nach einem Modell zu fragen (Treffer aus szene-voegel.js)
     NahVogel3d.hole(t)    → Versprechen: Modell für R.modell(), Fehler, wenn es keins gibt
     NahVogel3d.vorab(gl)  Zeichenprogramme in Ruhe übersetzen
   Der Vogel wird in ein eigenes, durchsichtiges Bild gezeichnet (nah-bild.js, tierMalen). Wie die Kamera zu ihm kommt, spielt hier keine Rolle. */
window.NahVogel3d = (() => {
"use strict";
const ORT = (window.BILDORT || "") + "bilder/voegel/3d/", geladen = new Map(), PROGS = new WeakMap(), klemm = (x, a, b) => Math.max(a, Math.min(b, x)), weich = (a, b, x) => { const t = klemm((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const skript = s => new Promise((ja, nein) => { const e = document.createElement("script"); e.src = s; e.onload = ja; e.onerror = () => nein(new Error(s)); document.head.append(e); }), hol = async u => { const r = await fetch(u); if (!r.ok) throw new Error(u + " " + r.status); return r; };
let grund = null;
const bereit = () => grund ||= (async () => {
  if (!window.DecompressionStream) throw new Error("kein DecompressionStream");
  const I = await (await hol(ORT + "index.json")).json(), [b] = await Promise.all([hol(ORT + "federn.webp?" + I.federn).then(r => r.blob()).then(b => createImageBitmap(b, { colorSpaceConversion: "none", premultiplyAlpha: "none" })), skript("js/vogel3d.js").then(() => skript("js/vogel3d-leben.js")).then(() => skript("js/vogel3d-gross.js"))]); I.bild = b; return I;
})().catch(e => { setTimeout(() => grund = null, 20000); throw e; });
/* Fischfresser: Fische und Fang erst laden, wenn so ein Vogel angetippt wird. Klappt das nicht, kommt der Vogel ohne Fisch */
const FISCHER = /^(kormoran|eisvogel|sterntaucher|(hauben|rothals|zwerg)taucher|(gaense|mittel|zwerg)saeger|(grau|silber)reiher|rohrdommel)/; let fang = null;
const fangBereit = () => fang ||= skript("js/fisch3d.js").then(() => skript("js/vogel3d-fang.js")).catch(() => { fang = null; });
/* Singvögel am senkrechten Halm (Schilf): t.z.halm gesetzt, wahr oder { farbe, dunkel, neig }. Verhalten und Halm kommen aus js/vogel3d-halm.js */
let halmCode = null; const halmBereit = () => halmCode ||= skript("js/vogel3d-halm.js").catch(e => { halmCode = null; throw e; });
/* dasselbe für kleine Arten mit eigenem Modell */ let halmEigen = null; const halmEigenBereit = () => halmEigen ||= halmBereit().then(() => skript("js/greif3d-halm.js")).catch(e => { halmEigen = null; throw e; });
const passt = t => !!(t?.m?.b && t.z && !t.haltung && !t.z.loch && window.DecompressionStream);
/* Arten mit ganz eigenem Modell (I.eigen, gebaut in tools/greif3d): Zeichner und Verhalten erst laden, wenn eine angetippt wird */
let eigenCode = null; const eigenBereit = () => eigenCode ||= skript("js/greif3d.js").then(() => skript("js/greif3d-leben.js")).then(() => skript("js/greif3d-app.js")).catch(e => { eigenCode = null; throw e; });
function daten(id, I) {
  /* das eigene Modell fliegt selbst, das Flugbild des Baukastens (name-flug) braucht es nicht */
  if (id.endsWith("-flug") && I.eigen?.[id.slice(0, -5)]) id = id.slice(0, -5);
  if (!I.voegel[id]) return Promise.reject(new Error("kein 3D-Vogel: " + id)); if (geladen.has(id)) return geladen.get(id); const eigen = I.eigen?.[id];
  const p = Promise.all([hol(ORT + id + (eigen ? ".b3d?" + eigen : ".v3d?" + I.voegel[id])), eigen && eigenBereit()]).then(([r]) => r).then(r => new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()); geladen.set(id, p); p.catch(() => geladen.delete(id)); while (geladen.size > 4) geladen.delete(geladen.keys().next().value); return p;
}
const kopfVon = bin => JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 4, new DataView(bin).getUint32(0, true))));
async function hole(t) { const I = await bereit(), fischer = FISCHER.test(t.m.b.n), f = t.z.nass ? "-wasser" : t.z.luft ? "-flug" : "", n = I.voegel[t.m.b.n + f] ? t.m.b.n + f : t.m.b.n, [bin] = await Promise.all([daten(n, I), fischer && fangBereit()]), kopf = kopfVon(bin), gross = !!kopf.gross, luft = !!t.z.luft && !t.z.nass, halm = (!gross || !!kopf.greif3d) && !luft && t.z.halm, nass = !!t.z.nass, wat = !!t.z.wat; if ((nass || wat) && !gross || nass && kopf.bau !== "schwimmer") throw new Error("kein Schwimmer: " + t.m.b.n); if (halm) await (gross ? halmEigenBereit : halmBereit)(); const ast = t.m.nur === "a", stamm = t.m.nur === "k" && !luft && !(Math.abs(t.z.rot || 0) > 1); return { v3d: true, laenge: t.m.b.L, fuss: [0, 0, 0], mitte: [0, 0, 0], kreist: gross && luft && (kopf.wesen?.gleiten || 0) > .5, bauen: (g, grob) => (gross ? bauenGross : bauen)(g, grob, bin, I.bild, { L: t.m.b.L, luft, ast, stamm, halm, nass, wat, fang: fischer && fang && { id: t.m.b.n, fr: t.z.fr, nass, wat, luft, meer: !!window.SzVoegel?.meer, satt: () => t.m.satt = true } }) }; }
function vorab(g) { return bereit().then(() => { if (!g.isContextLost() && !PROGS.has(g)) PROGS.set(g, Vogel3D.vorab(g)); }); }

/* Alles, was für einen Vogel auf der Grafikkarte entsteht, merken und beim Schließen wieder löschen. Die Programme bleiben */
function anlegen(g, grob, bin, federn) {
  if (!PROGS.has(g)) PROGS.set(g, Vogel3D.vorab(g));
  const weg = [], SORTEN = ["Buffer", "VertexArray", "Texture", "Framebuffer"]; let B; for (const s of SORTEN) g["create" + s] = function () { const x = Object.getPrototypeOf(g)["create" + s].call(g); weg.push([s, x]); return x; };
  try { B = Vogel3D.bild(g, bin, federn, { progs: PROGS.get(g), schatten: grob ? 1024 : 1536 }); } finally { for (const s of SORTEN) delete g["create" + s]; }
  return { B, weg() { for (const [s, x] of weg) g["delete" + s](x); } };
}
const durchsichtig = g => () => { g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); };
const nBei = (P, V) => { const w = V[3] * P[0] + V[7] * P[1] + V[11] * P[2] + V[15]; return [0, 1].map(i => (V[i] * P[0] + V[4 + i] * P[1] + V[8 + i] * P[2] + V[12 + i]) / w); };
function kamera(z, M0, radius, stamm) { const { M, v } = Vogel3D, G = -z.gier * Math.PI / 180, N = z.neig * Math.PI / 180, auge = v.p(M0, stamm ? [Math.sin(N), -Math.sin(G) * Math.cos(N), Math.cos(G) * Math.cos(N)] : [Math.sin(G) * Math.cos(N), Math.sin(N), Math.cos(G) * Math.cos(N)], radius / Math.tan(.13)); return { auge, V: M.mal(M.linse(.26, 1, 5, 600), M.blick(auge, M0, stamm ? [1, 0, 0] : [0, 1, 0])) }; }
/* Singvögel */
function bauen(g, grob, bin, federn, { L, luft, ast, stamm, halm }) {
  const { B, weg } = anlegen(g, grob, bin, federn), a = B.art, { M, v, q } = Vogel3D, W = a.wesen || {}, ruhe = Vogel3D.haltung(), K = B.gelenke(ruhe).K;
  /* Maß: von der Schnabelspitze bis zum Schwanzende gemessen, wie die Körperlänge in der Werkstatt */
  const sp = 3.08 + .85 * a.schnabel.l, kopf = M.punkt(K, [a.HALS[0] + (sp - .95) * a.kopf + a.hals[0], a.HALS[1] + 1.0 * a.kopf + a.hals[1], 0]), w = a.schwanz.w, X = v.e([-1, .70, 0]), S = .22 + 3.05 * a.schwanz.l + Math.max(0, a.schwanz.spiess), end = M.punkt(K, v.p(a.SCHW, [X[0] * Math.cos(w) - X[1] * Math.sin(w), X[0] * Math.sin(w) + X[1] * Math.cos(w), 0], S));
  const cm = L / v.l(v.p(kopf, end, -1)), spann = 5.4 * a.fluegel.g * a.fluegel.l * (1 + (a.fluegel.spitz || 0) * .4);
  const M0 = halm ? [-.4, 1.8, 0] : luft ? [.1, 3.3, 0] : [(kopf[0] + end[0]) / 2, Math.max(kopf[1] + .6, 4.6) * .5, 0], radius = luft ? spann * 1.36 + 1 : Math.max(v.l(v.p(kopf, M0, -1)), v.l(v.p(end, M0, -1)), M0[1]) * 1.22 + .5, weite = 2 * radius * cm;
  /* bleibt auf seinem Platz; der gestreckte Flügel würde aus dem Bild ragen */
  const am = halm && Vogel3D.amHalm(1 + Math.random() * 9999 | 0, { art: a, seite: -1, dreh: 0, von: -1.4, bis: 1.4, treu: true, neig: halm.neig }), g0 = am && am.greif, rohr = am && Vogel3D.halmBild(g); let heim = false;
  const still = { ...W.gewichte, huepfen: 0, laufen: 0, strecken: 0 }, leben = am || Vogel3D.leben(1 + Math.random() * 9999 | 0, { art: { ...a, wesen: { ...W, gewichte: still } } }); leben.weiter(.1); let zeit = null, phase = 0, H = am ? am.H : ruhe;
  /* Am Stamm klettert er mit dem Kopf nach oben: Der Vogel bleibt, wie er ist, Kamera und Sonne kippen */
  if (stamm) B.sonne = v.e([.55, .75, .5]);
  /* im Flug: schlagen, bei großen Arten dazwischen gleiten, Füße angezogen */
  const flug = (T, dt) => {
    const hz = W.schlag || 15; phase += dt * hz * 2 * Math.PI; const h = Vogel3D.haltung(), f = Vogel3D.schlag(phase, h); if (W.gleiten) { const u = T * .45 % 1, k = weich(.5 - W.gleiten * .5, .62 - W.gleiten * .5, u) * (1 - weich(.88, 1, u)), m = (x, z) => x + (z - x) * k; f.fl = f.fr = m(f.fl, .96); f.sl = f.sr = m(f.sl, .14); f.vl = f.vr = m(f.vl, 0); }
    return Object.assign(h, f, { phase, schwirr: hz >= 10 ? 1 : 0, flug: 1, duck: .1, nick: -.30, hals: -.14, halsv: .14, schwanz: Vogel3D.schwanzImFlug(a), faecher: .28, zeit: T, y: .06 * Math.sin(phase + 1) * Math.min(4, 15 / hz), fuss: [0, 1].map(i => [-1.35, Vogel3D.fussImFlug(a), (i ? -1 : 1) * .34, 0, 1.2]) });
  };
  return {
    v3d: true, cm: weite, puffer: [], B, leben,
    m: { v3d: true, laenge: L, fuss: [0, 0, 0], mitte: [0, 0, 0] },
    /* z: gier, neig Blick in Grad · T Zeit in s · ruhig, heim (auf dem Rückweg). Liefert den Fuß, im Flug die Mitte, vom Bildmittelpunkt aus in cm */
    malen(z, fb, px) {
      const T = z.T || 0, dt = zeit === null ? 0 : klemm(T - zeit, 0, .1); zeit = T;
      if (luft) H = flug(z.ruhig ? .3 : T, z.ruhig ? 0 : dt); else if (z.ruhig) H = am ? H : ruhe; else { if (am && z.heim && !heim && Math.abs(am.greif - g0) > .2) am.tu("klettern", { d: g0 - am.greif, n: 2 }); /* zurück an die Stelle, an der er in der Landschaft sitzt */ heim = !!z.heim; leben.stillstand = !!z.heim; H = { ...leben.weiter(dt) }; }
      if (ast && H.fuss) H = { ...H, fuss: H.fuss.map(f => [f[0], f[1], f[2], f[3], .42]) };
      const K = kamera(z, M0, radius, stamm), V = K.V; B.zeichne(H, K, { fb, x: 0, y: 0, w: px, h: px, klar: true, vorher: !am ? durchsichtig(g) : uL => { durchsichtig(g)(); rohr.zeichne({ V, auge: K.auge, uL, sonne: B.sonne }, am.punkt, { unten: M0[1] - radius * 1.5, oben: M0[1] + radius * 1.5, rand: [radius * .74, radius * .96, M0[1]], ...(halm === true ? {} : halm) }); } });
      const F = nBei(am ? am.punkt(g0) : luft ? [.1, 3.5, 0] : [.42 - a.haltung * .35, 0, 0], V); return { dx: F[0] * weite / 2, dy: F[1] * weite / 2 };
    },
    weg() { if (rohr) rohr.weg(); weg(); }
  };
}
/* ab: Schwimmvögel an Land stehen um die Beinlänge höher. grund: Grundhaltung auf dem Ast oder an Land.
   Große Vögel: Enten, Reiher, Greife, Spechte ... Sie bleiben auf ihrem Platz. Schwimmer liegen mit y = 0 auf dem Wasserspiegel, watende stehen bis zur Wasserlinie darin */
function bauenGross(g, grob, bin, federn, { L, luft, ast, stamm, halm, nass, wat, fang }) {
  const { B, weg } = anlegen(g, grob, bin, federn), a = B.art, W = a.wesen || {}, cm = 1 / a.mcm, [[x0, x1], [y0, yk]] = a.box, y1 = (luft ? yk : Math.max(yk, (W.hoch || 0) * a.mcm)) - (nass && a.wl || 0) /* eigene Schwimmer (wl) stehen auf 0 und sinken im Wasser ein */ /* Pfahlstellung der Rohrdommel ragt über das Ruhebild */, unten = nass ? 0 : y0, spann = a.fluegel?.spann || 0, ab = !nass && !luft && a.bau === "schwimmer" && !a.greif3d ? -a.stand[1] : 0, grund = [ast && "sitz", !nass && !luft && "land"].find(n => n && a.posen?.[n]), ruhe = Vogel3D.haltung();
  /* am Halm hängt er schräg daneben */ const lang = halm && x1 - x0, am = halm && Vogel3D.amHalm(1 + Math.random() * 9999 | 0, { art: a, seite: -1, dreh: 0, von: -.12 * lang, bis: .12 * lang, treu: true, neig: halm.neig }), H0 = am && am.H, g0 = am && am.greif, rohr = am && Vogel3D.halmBild(g); let heim = false;
  const M0 = halm ? [H0.x, g0 + .19 * lang, H0.z] : luft ? [a.mitte[0], a.mitte[1], 0] : [(x0 + x1) / 2, (unten + y1) / 2 + ab, 0], radius = halm ? .66 * lang : luft ? Math.max(spann * 1.1, (x1 - x0) / 2) * 1.12 + .5 : Math.hypot(x1 - x0, y1 - unten) / 2 * (fang ? 1.24 : 1.16) + .6, weite = 2 * radius * cm;
  const still = { ...W.gewichte, schreiten: 0, schleichen: 0, klettern: 0, schwimmen: 0, strecken: 0, fluegelschlagen: 0, trocknen: 0, fliegen: 0, ruetteln: 0, ...(W.radschlag ? { balz: 0 } : {}), ...(a.taucht && W.gewichte?.tauchen !== 0 ? { tauchen: .5 } : {}) }, leben = am || Vogel3D.leben(1 + Math.random() * 9999 | 0, { art: { ...a, wesen: { ...W, gewichte: still } }, wasser: nass, ast, klettern: stamm && W.klettern ? 1 : 0 }); leben.tu("schauen"); leben.weiter(.1);
  let fisch = null; if (fang && window.VogelFang) try { fisch = VogelFang.neu(g, { B, ...fang }); } catch (e) { console.warn(e); } /* Ein Fehler beim Fisch darf den Vogel nicht mitreißen */ const fischig = f => { if (fisch) try { f(fisch); } catch (e) { console.warn(e); try { fisch.weg(); } catch { } fisch = null; } };
  if (nass) ruhe.wasser = 1; if (grund) ruhe.posen = { [grund]: 1 }; ruhe.y = ab; if (stamm) B.sonne = Vogel3D.v.e([.55, .75, .5]); let zeit = null, phase = 0, H = am ? am.H : ruhe;
  const flug = (T, dt) => {
    if (B.flug) return B.flug(T); /* eigenes Modell bringt seinen Flug mit */ const A = a.schlag, G = W.gleiten || 0, y = T * .22 % 1, gl = G ? weich(.96 - G, 1.08 - G, y) * (1 - weich(.94, 1, y)) : 0, m = (p, q) => p + (q - p) * gl; phase += dt * (W.schlag || 3) * 2 * Math.PI * (1 - gl); const c = Math.cos(phase), f = m(1 - .2 * A.falte * Math.max(0, c), 1), s = m(A.hub + A.amp * Math.sin(phase), W.vform ?? .10), hy = -.035 * spann * (1 - gl) * c * A.amp * Math.min(1, 4 / (W.schlag || 3));
    const FF = Vogel3D.flugfuss(a);
    return Object.assign(Vogel3D.haltung(), { fl: f, fr: f, sl: s, sr: s, vl: m(.16 * c, 0), vr: m(.16 * c, 0), biegung: m(-.55 * c * klemm(A.amp / .7, .4, 1.2), .22), flug: 1, phase, schwanz: W.flugschwanz || 0, faecher: .08 + (W.flugfaecher ?? .3), kd: .12 * Math.sin(T * .7), zeit: T, y: hy, fuss: [1, -1].map(i => [FF.x, FF.y + hy, i * FF.z, 0, FF.ein, FF.hebt]) });
  };
  return {
    v3d: true, cm: weite, puffer: [], B, leben,
    m: { v3d: true, laenge: L, fuss: [0, 0, 0], mitte: [0, 0, 0] },
    malen(z, fb, px) {
      const T = z.T || 0, dt = zeit === null ? 0 : klemm(T - zeit, 0, .1); zeit = T; const linie = wat ? (z.linie || 0) * a.mcm : 0;
      if (luft) H = flug(z.ruhig ? .3 : T, z.ruhig ? 0 : dt); else if (z.ruhig) H = am ? H : { ...ruhe }; else {
        if (am && z.heim && !heim && Math.abs(am.greif - g0) > .02 * lang) am.tu("klettern", { d: g0 - am.greif, n: 2 }); heim = !!z.heim; /* zurück an die Stelle, an der er in der Landschaft sitzt */
        leben.stillstand = !!z.heim || !!fisch?.fisch; H = { ...leben.weiter(dt) }; if (!H.greif3d /* bleibt von selbst stehen, x und z sind nur die Verlagerung über den Füßen */) { H.fuss = H.fuss.map(f => [f[0] - H.x, f[1], f[2] - H.z, ...f.slice(3)]); H.x = H.z = 0; }
        if (grund) H.posen = { ...H.posen, [grund]: Math.max(0, 1 - Object.values(H.posen || {}).reduce((s, x) => s + x, 0)) };
      }
      if (wat) H.linie = linie;
      const K = kamera(z, M0, radius, stamm), leer = durchsichtig(g); if (fisch && H === ruhe) H = { ...H }; fischig(f => f.vorn(z.ruhig ? 0 : dt, H, luft || z.ruhig ? null : leben, !!z.heim));
      B.zeichne(H, K, { fb, x: 0, y: 0, w: px, h: px, klar: true, vorher(uL) { leer(); if (rohr) rohr.zeichne({ V: K.V, auge: K.auge, uL, sonne: B.sonne }, am.punkt, { r: am.r, unten: M0[1] - radius * 1.5, oben: M0[1] + radius * 1.5, rand: [radius * .74, radius * .96, M0[1]], ...(halm === true ? {} : halm) }); fischig(f => f.vorher(K.V, K.auge, nass ? 0 : wat ? linie : undefined)); } }); fischig(f => f.nachher());
      const F = nBei(am ? am.punkt(g0) : luft ? M0 : nass ? [M0[0], 0, 0] : [a.stand[0], linie, 0], K.V); return { dx: F[0] * weite / 2, dy: F[1] * weite / 2 };
    },
    weg() { if (rohr) rohr.weg(); fischig(f => f.weg()); weg(); }, get fisch() { return fisch?.fisch || ""; }, get fang() { return fisch; }
  };
}
return { passt, hole, vorab, /* für js/vogelschau.js: Verzeichnis samt Federbild, ein Modell */ bereit, daten };
})();
