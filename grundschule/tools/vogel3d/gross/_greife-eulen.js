"use strict";
/* Gemeinsames für Greife und Eulen, nur für 3D. */
const klemm = x => Math.min(1, Math.max(0, x)), eins = a => { const l = Math.hypot(...a); return a.map(x => x / l); };
/* Eulen. Das Gesicht wird hier neu gezeichnet statt mit den langen Strahlenfedern der Werkstatt: kurze, feine Federn, jede mit der Farbe ihrer Stelle, so bleiben Schleier, Rand und Brauen klar und weich.
   o.gesicht: scheibe [2 Farben], ab Größe, rand, randBreit, saum, ringe, augen (Farbe ums Auge), augenweit, hoch/weit Streckung, form(y, z) eigener Umriss (<0 innen), striche [[Punkte (z, y), Farbe, Breite, Weichheit]], mal(y, z, c, p) letzter Griff
   o.unten(p): Kleid der Unterseite, o.oben(p): Oberseite, o.kopf(p): Oberkopf. o.ohr: { l, r (Anteile des Kopfs), seit, hinten, weit, vor, farben: [Mitte, Rand] } Federohren aus echtem Körper mit Gefieder
   o.auge, o.lid (0 Mitte bis 1 offen), o.neig (unter 0 streng, über 0 traurig), o.gross, o.vor (Augen heraus), o.wesen */
function eule(alt, H, o = {}) {
  const { M, weich, linie } = H, E = alt.auge, A = [E.ort[1], E.ort[0]], K = o.kette ? o.kette[o.kette.length - 1] : alt.kette[alt.kette.length - 1], kr = K[2], er = E.r * (o.gross ?? 1), F = o.gesicht, W = o.ohr;
  const ab = F.ab ?? .62, rb = F.randBreit ?? .08, D = W && eins([-(W.hinten ?? .25), 1, W.seit ?? .4]), B = W && [K[0] + kr * (W.vor ?? .15), K[1] + kr * (W.hoch ?? .72), kr * (W.weit ?? .52)];
  const amOhr = (x, y, z) => { if (!W) return null; const q = [x - B[0], y - B[1], Math.abs(z) - B[2]], t = (q[0] * D[0] + q[1] * D[1] + q[2] * D[2]) / (W.l * kr), r = Math.hypot(q[0] - D[0] * t * W.l * kr, q[1] - D[1] * t * W.l * kr, q[2] - D[2] * t * W.l * kr) / kr; return t > .12 && r < W.r * 1.5 ? { t, innen: (B[2] + D[2] * t * W.l * kr - Math.abs(z)) / kr / W.r, vorn: (x - B[0] - D[0] * t * W.l * kr) / kr / W.r } : null; };
  const ohren = W ? [.0, .28, .55, .8].map((t, i) => { const r = W.r * kr * [1, .92, .74, .5][i]; return [B[0] + D[0] * t * W.l * kr, B[1] + D[1] * t * W.l * kr, B[2] + D[2] * t * W.l * kr, r * .75, Math.max(r, W.l * kr * .26), r, kr * .16]; }) : [];
  const scheibe = p => {
    const y = p.ky, z = Math.abs(p.kz) + Math.max(0, .45 - p.kx) * (F.seite ?? .45), w = p.w, n = w - .5, dy = y - A[0], dz = z - A[1]; if (p.s < .74 || p.kx < .10 || y < -1.2) return null;
    const d = F.form ? F.form(y, z) + ab : Math.hypot(dy * (dy > 0 ? F.hoch ?? .95 : F.tief ?? .95), dz * (dz > 0 ? F.weit ?? 1 : 1)); if (d > ab + rb + n * .05) return null; const e = Math.hypot(dy, dz);
    let c = M(F.scheibe[0], F.scheibe[1], klemm(.5 + (F.ringe ?? .25) * Math.sin(d * 44) + n * .7));
    if (F.augen) c = M(c, F.augen, weich(er + (F.augenweit ?? .16), er + .03, e + n * .07) * (F.augenstark ?? .85));
    for (const [P, f, b, s = .5] of F.striche || []) c = M(c, f, linie(P, z + n * .03, y, b, s));
    if (F.mal) c = F.mal.call(this, y, z, c, p) || c;
    if (F.rand) c = M(c, F.rand, weich(ab - .03, ab + .015, d + n * .06)); if (F.saum) c = M(c, F.saum, weich(ab + rb * .45, ab + rb * .7, d + n * .06));
    const nah = klemm((er + .20 - e) / .12), mitte = z < .13 && y < A[0] + .05 && y > -.62;
    return { c, b: .30, l: (F.l ?? .62) * (1 - .35 * nah) * (mitte ? .9 : 1), heb: 0 };
  };
  return {
    kette: breiter(o.kette || alt.kette, o.breit), ...(alt.offen ? { offen: spreite(alt.offen, o.spreite) } : {}), ...(o.schwanz ? { schwanz: { ...alt.schwanz, ...o.schwanz } } : {}), plus: [...(o.plus || alt.plus), ...ohren],
    feder: { ...alt.feder, kopf: alt.feder.kopf * (o.fein ?? .74) },
    auge: { ...E, r: er, pupille: .5, lid: { farbe: "#4a3a2c", ...E.lid, oben: o.lid ?? .62, neig: o.neig ?? -.10 }, ...o.auge }, fluegel: { ...alt.fluegel, aussen: alt.laenge * .068, ...o.fluegel }, ...(o.schnabel ? { schnabel: { ...alt.schnabel, ...o.schnabel } } : {}),
    d3: { ...alt.d3, farbtreue: o.ton ?? .8, auge: { vor: o.vor ?? .16 }, federn: 7200, ...(W ? { ohr: { ort: [B[0], B[1]], winkel: W.anlegen ?? 78, tief: kr * (W.sinkt ?? .10), gewicht: ([x, y, z]) => { const h = ((x - B[0]) * D[0] + (y - B[1]) * D[1] + (Math.abs(z) - B[2]) * D[2]) / (W.l * kr), a = amOhr(x, y, z); return a ? weich(.12, .40, h) : 0; } } } : {}), ...(o.d3 || {}), wesen: { ...o.wesen } }, zusatz: undefined,
    strich(p, s) {
      const x = (p[0] - K[0]) / kr, y = (p[1] - K[1]) / kr, z = Math.abs(p[2]) / kr, vz = Math.sign(p[2] || 1); if (s < .80) return [0, 0, 0]; if (amOhr(...p)) return [D[0] * 14, D[1] * 14, D[2] * 14 * vz];
      if (x > .3 && z < A[1] * .55 && y < A[0] + .12 && y > -.8) return [0, -14, 0]; if (x < .35) return [0, 0, 0]; const a = y - A[0], b = z - A[1], l = Math.hypot(a, b) || 1; return [0, a / l * 5, b / l * 5 * vz];
    },
    farbe(p) {
      const q = amOhr(p.x, p.y, p.z); if (q) return { c: M(W.farben[0], W.farben[1], klemm(weich(.25, .8, Math.abs(q.innen) + (p.w - .5) * .5) * (q.vorn > -.4 ? 1 : .35))), b: .3, l: .95, heb: .05 };
      const g = scheibe(p); if (g) return g;
      if (p.s > .74 && (p.ky > -.75 || p.kx < 0)) return (o.kopf && o.kopf.call(this, p)) || alt.farbe.call(this, p);
      if (p.v < (o.grenze ?? .28) - .55 * weich(.46, .70, p.s)) return (o.unten && o.unten.call(this, p)) || alt.farbe.call(this, p);
      return (o.oben && o.oben.call(this, p)) || alt.farbe.call(this, p);
    },
    schwinge(g, i, n, seite) { const f = milder(alt.schwinge.call(this, g, i, n, seite), g, M, seite === "u" ? .5 : .42); return o.schwinge ? o.schwinge.call(this, g, i, n, seite, f) : f; },
  };
}
/* Greife. Form: Kopf von vorn klar abgesetzt (schmalerer Hals, breite Schultern), im Profil läuft der Nacken gerade in den Rücken, die Kehle ist leicht eingezogen. Zügel eingedrückt, dadurch schauen die Augen etwas nach vorn. Stirnfedern kurz, sonst steht dort ein Büschel.
   o: ton (farbtreue, kleiner = dunkle Farben heller), gross, vor, iris, lid, neig, wulst (Stärke, 0 bis 1), hals (Breite des Halses), kehle (wie weit eingezogen), schultern, kopf (Größe), brust, haltung (Grad mehr aufrecht um die Hüfte)
   o.kopfkleid/unten/oben(p, H): Kleid je Teil, sonst das der Werkstatt. o.decken: { farben: [a, b], saum, breit, muster } für GD, MD, KD, SF. o.schwinge wie in der Werkstatt mit altem Wert als letztem */
function greif(alt0, H, o = {}) {
  const [alt, zurueck] = neigen(alt0, o.neigung || 0, o.fuss || 0);
  const { M, linie, weich } = H, E = alt.auge, n = alt.kette.length - 1, h = o.hals ?? .84, ke = o.kehle ?? .06, sb = o.schultern ?? 1.08, kg = o.kopf ?? 1;
  const kette = alt.kette.map((k, i) => { let [x, y, r, z = 1] = k; if (i === n) { z = Math.max(z, .98); r *= kg; } if (i === n - 1) { x -= r * ke; r *= 1 - ke; z = h; } if (i === n - 2) { z *= mitteln(sb, 1, .3); } if (i === n - 3) z *= sb; if (i === n - 4) z *= mitteln(sb, 1, .4); return [x, y, r, z]; });
  const K = kette[n], kr = K[2], T = { ...TYP[o.typ || "bussard"], ...o.kopfform }, R = T.auge * (o.gross ?? 1), w = o.wulst ?? T.wulst, ex = T.ex, ey = T.ey;
  const plus = [...schnauze(K, T), ...(w ? [[K[0] + (ex - .04) * kr, K[1] + (ey + R * 1.10) * kr, kr * T.wz, kr * .36, kr * R * (.35 + .35 * w), kr * .32, kr * .25]] : []), ...(o.plus || [])];
  return {
    kette: breiter(kette, o.breit), plus, feder: { ...alt.feder, kopf: alt.feder.kopf * .85, ...o.feder }, auge: { ...E, ort: [ex, ey], r: R, ...(o.iris ? { farbe: o.iris } : {}), ...(o.ring ? { ring: o.ring } : {}), pupille: o.pupille ?? .46, lid: { farbe: o.lidfarbe || "#3a2a20", ...E.lid, oben: o.lid ?? .56, neig: o.neig ?? -.22 } },
    d3: { ...alt.d3, farbtreue: o.ton ?? .6, auge: { vor: o.vor ?? .14, frei: T.frei }, federn: 6800, schuppen: o.schuppen ?? 1.7, ...o.d3, wesen: { vform: .12, ...o.wesen } },
    haken: true, schnabel: { ...hakenschnabel(T, kr, M, weich), ...o.schnabel }, ...(o.schwanz ? { schwanz: { ...alt.schwanz, ...o.schwanz } } : {}), ...(o.fluegel ? { fluegel: { ...alt.fluegel, ...o.fluegel } } : {}), offen: spreite(alt.offen, o.spreite), ...(o.bein ? { bein: { ...alt.bein, ...o.bein } } : {}),
    farbe(p0) {
      const p = zurueck(p0), amKopf = p.s > .76 && p.ky > -1.05, unten = p.v < (o.grenze ?? .28) - .54 * weich(.26, .50, p.s), teil = amKopf ? o.kopfkleid : unten ? o.unten : o.oben; let c = teil && teil.call(this, p, H) || alt.farbe.call(this, p); c = c && c.c ? c : { c };
      if (p.s > .76 && p.kx > -.2) {
        const e = Math.hypot(p.kx - ex, p.ky - ey), stirn = klemm((p.kx - .62) / .35);
        c = { ...c, l: (c.l || 1) * (e < R + .24 ? .5 : .85) * (1 - .5 * stirn), heb: 0 };
        /* Nackte gelbe Haut: bei Falken vom Auge zur Wachshaut, bei den übrigen der Mundwinkel, der bis unter das Auge reicht */
        const haut = T.zuegel && linie([[T.x + .1, T.y + T.oben * .25], [ex + R, ey - R * .35]], p.kx, p.ky, T.zuegel, .4) > .5 || T.winkel && linie([[T.x + .1, T.y + T.mund], [T.winkel, T.y + T.mund - .05]], p.kx, p.ky, .036, .4) > .5;
        if (haut) return { c: M(T.wachs, T.zuegel ? "#8a6a20" : typeof c.c === "string" ? c.c : "#6a5436", T.zuegel ? .42 + p.w * .08 : .25 + p.w * .35), b: .5, l: .3, heb: 0 };
        if (o.braue && linie([[ex + R * 1.7, ey + R * .9], [ex, ey + R * 1.3], [ex - R * 2.2, ey + R * .85]], p.kx, p.ky, .085, .5) > .5) return { c: o.braue, b: .25, l: .6, heb: 0 };
      }
      /* Kehle kurz, sonst steht im Flug ein Zipfel unter dem Kinn */ if (p.s > .62 && p.v < -.35) c = { ...c, l: (c.l || 1) * .6 };
      return c;
    },
    schwinge(g, i, n, seite) {
      const f = milder(alt.schwinge.call(this, g, i, n, seite), g, M, seite === "u" ? .35 : 0), D = o.decken;
      if (o.schwinge) { const r = o.schwinge.call(this, g, i, n, seite, f, H); if (r !== undefined && r !== f) return r; }
      if (seite === "u" || !D || !/^(GD|MD|KD|SF|TF)$/.test(g)) return f;
      const z = (i * 7 + g.charCodeAt(0)) % 5 / 5, hell = g === "GD" || g === "TF" ? .12 : 0;
      return { c: M(M(D.farben[0], D.farben[1], z), "#20160f", hell), ...(D.saum ? { saum: [M(D.farben[1], D.saum, (D.stark ?? .45) * (/^[ST]F$/.test(g) ? .35 : g === "GD" ? .3 : 1)), D.breit ?? .22] } : {}), ...(D.muster ? { muster: typeof D.muster === "function" ? D.muster(g, i) : D.muster } : {}) };
    },
  };
}
/* Sitzhaltung: Rumpf, Schwanz und Flügel um die Hüfte nach vorn legen (Grad), der Kopf bleibt waagerecht. fuß: Füße mit nach vorn, damit der Vogel im Gleichgewicht steht. Das Kleid wird an der alten Stelle gelesen */
function neigen(alt, grad, fuss) {
  if (!grad) return [alt, p => p]; const a = -grad * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), [hx, hy] = alt.bein.ort, d = ([x, y, ...r], s = 1) => [hx + (x - hx) * ca - (y - hy) * sa * s, hy + (x - hx) * sa * s + (y - hy) * ca, ...r], n = alt.kette.length - 1, K = alt.kette[n], N = d(K), v = [N[0] - K[0], N[1] - K[1]];
  return [{ ...alt, kette: alt.kette.map(k => d(k)), plus: (alt.plus || []).map(p => [p[0] + v[0], p[1] + v[1], ...p.slice(2)]), schwanz: { ...alt.schwanz, ort: d(alt.schwanz.ort), winkel: alt.schwanz.winkel - grad * .8 }, fluegel: { ...alt.fluegel, schulter: d(alt.fluegel.schulter), spitze: d(alt.fluegel.spitze) }, bein: { ...alt.bein, fuss: [(alt.bein.fuss?.[0] ?? 0) + fuss, alt.bein.fuss?.[1] ?? 0] } }, p => { const [x, y] = d([p.x, p.y], -1); return { ...p, x, y }; }];
}
/* Köpfe der Greife im Maß des Kopfradius, vom Foto genommen. x, y: Ansatz des Schnabels, oben/unten: seine Höhe dort (so hoch wie die Schnauze, damit die Stirn ohne Stufe in die Wachshaut läuft), mund: Mundspalte, lang, haken (wie tief die Spitze reicht), breit, wachs: Farbe und Anteil der Wachshaut, horn: [am Ansatz, Spitze], stirn: über 1 steil und rund, unter 1 flach. auge, ex, ey, wz: Größe und Ort des Auges, Lage des Wulsts */
const TYP = {
  falke: { x: .93, y: .02, oben: .30, unten: .36, mund: -.10, lang: .62, haken: .46, breit: .31, wachs: "#e8bd35", wa: .26, horn: ["#6c7985", "#1e2227"], zahn: .06, stirn: 1.35, auge: .228, ex: .50, ey: .20, wulst: .25, wz: .52, zuegel: .065, frei: 1.12 },
  griff: { x: .92, y: .0, oben: .30, unten: .34, mund: -.10, lang: .66, haken: .50, breit: .29, wachs: "#e3c04a", wa: .28, horn: ["#4f5a65", "#1a1d21"], stirn: 1.1, auge: .235, ex: .52, ey: .19, wulst: .7, wz: .56, frei: 1.1 },
  bussard: { x: .95, y: -.02, oben: .31, unten: .34, mund: -.11, lang: .72, haken: .52, breit: .30, wachs: "#e6bf3a", wa: .33, horn: ["#4e5760", "#17191c"], stirn: 1.05, auge: .205, ex: .55, ey: .20, wulst: .7, wz: .56, winkel: .70, frei: 1.06 },
  milan: { x: .98, y: -.02, oben: .30, unten: .34, mund: -.11, lang: .86, haken: .52, breit: .28, wachs: "#e6bf3a", wa: .36, horn: ["#5a543f", "#1b1a1a"], stirn: .95, auge: .195, ex: .56, ey: .20, wulst: .5, wz: .54, winkel: .72, frei: 1.06 },
  adler: { x: .98, y: -.02, oben: .40, unten: .40, mund: -.13, lang: 1.04, haken: .60, breit: .33, wachs: "#e8cf6a", wa: .34, horn: ["#75818c", "#1f2226"], stirn: .9, auge: .19, ex: .56, ey: .24, wulst: 1, wz: .58, winkel: .62, frei: 1.04 },
  seeadler: { x: .96, y: -.02, oben: .47, unten: .43, mund: -.15, lang: 1.10, haken: .68, breit: .36, wachs: "#efcf5c", wa: .30, horn: ["#ecc850", "#dcb23c"], stirn: .85, auge: .185, ex: .58, ey: .26, wulst: 1, wz: .58, winkel: .66, frei: 1.04 },
  fischadler: { x: .93, y: -.0, oben: .30, unten: .32, mund: -.10, lang: .80, haken: .64, breit: .27, wachs: "#8d9aa3", wa: .22, horn: ["#33363a", "#141416"], stirn: 1, auge: .22, ex: .54, ey: .19, wulst: .5, wz: .54, frei: 1.06 },
  weihe: { x: .92, y: .0, oben: .28, unten: .32, mund: -.10, lang: .66, haken: .46, breit: .26, wachs: "#dcc450", wa: .34, horn: ["#4a5560", "#1a1d21"], stirn: 1.15, auge: .215, ex: .52, ey: .18, wulst: .4, wz: .54, frei: 1.06 },
};
/* Der Kopf verjüngt sich in einem Zug vom Schädel zum Schnabel */
const schnauze = (K, T) => { const kr = K[2]; return [.3, .5, .7, .86, 1].map(t => { const q = Math.pow(t, T.stirn), ry = mitteln(.96, (T.oben + T.unten) / 2 * .97, q), rz = mitteln(.90, T.breit * .97, Math.pow(t, 1.15)), rx = mitteln(.55, .16, t), x = mitteln(.12, T.x + .04 - rx, t), y = mitteln(0, T.y + (T.oben - T.unten) / 2, q); return [K[0] + x * kr, K[1] + y * kr, 0, rx * kr, ry * kr, rz * kr, kr * .14]; }); };
/* Hakenschnabel: First läuft erst mit der Stirn weiter und fällt dann im Bogen zur Spitze, die Schneide biegt erst kurz davor nach unten ab, bei Falken mit Zahn */
function hakenschnabel(T, kr, M, weich) {
  const form = [], c = .16, th = .60; for (let i = 0; i <= 28; i++) { const t = i / 28, u = Math.max(0, (t - c) / (1 - c)), s = Math.max(0, (t - th) / (1 - th)); let o = T.oben - .10 * T.oben * Math.min(t, c) / c, m = T.mund - .05 * t; o = -T.haken + (o + T.haken) * Math.sqrt(Math.max(0, 1 - Math.pow(u, 2.15))); m = m + (-T.haken - m) * Math.pow(s, 2.1); m -= (T.zahn || 0) * Math.exp(-(((t - .60) / .045) ** 2)); if (i === 28) { o = m = -T.haken; } o = Math.max(o, m + .004);
    const g = Math.min(1, t / .78), un = T.mund - (T.mund + T.unten) * Math.pow(1 - g, .55) - .015; form.push([t, o * kr, Math.min(un, m) * kr, T.breit * kr * (1 - .30 * t) * Math.pow(Math.max(.02, 1 - Math.pow(t, 2.6)), .6), m * kr]); }
  return { ort: [T.x, T.y], winkel: T.neig ?? -4, laenge: T.lang * kr, unter: .96, rund: true, nase: [T.wa * .55, .70, .035], form, farbe: (t, h) => { const a = T.wa + (h - .5) * .07; return t < a ? M(T.wachs, "#b98a28", .10 + .25 * weich(.5, 0, h)) : M(T.horn[0], T.horn[1], weich(a - .1, .82, t)); } };
}
/* Offener Flügel: tief (Breite), arm, hand (Längen), knick [vor, Grad] am Handgelenk. Die inneren Handschwingen laufen ohne Stufe in die Armschwingen */
function spreite(O, f = {}) { const tiefe = O.tiefe * (f.tief ?? 1), n = O.hs.length - 1; return { ...O, tiefe, arm: O.arm * (f.arm ?? 1), hand: O.hand * (f.hand ?? 1), hs: O.hs.map((l, i) => { const t = klemm((i / n - .45) / .55), g = l * (f.hand ?? 1); return g + (tiefe * .99 - g) * t * t * (3 - 2 * t); }), knick: f.knick ?? [.05, 6], ...f.mehr }; }
/* Binden auf Schwingen weicher, sonst wirken sie wie ein Schachbrett */
const milder = (f, g, M, w) => w && /^(HS|AS|TF)$/.test(g) && f && typeof f.c === "string" && f.muster && f.muster[1] === 2 && typeof f.muster[0] === "string" ? { ...f, muster: [M(f.muster[0], f.c, w), ...f.muster.slice(1)] } : f;
/* Rumpf breiter, ohne die Linie im Profil zu ändern */
const breiter = (kette, b = 1) => b === 1 ? kette : kette.map((k, i) => { const m = kette.length - 1, w = i === 0 || i === m ? .15 : i === m - 1 ? .7 : 1; return [k[0], k[1], k[2], (k[3] ?? 1) * (1 + (b - 1) * w)]; });
const mitteln = (a, b, t) => a + (b - a) * t;
module.exports = { eule, greif, klemm };
