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
function greif(alt, H, o = {}) {
  const { M, linie, weich } = H, E = alt.auge, n = alt.kette.length - 1, h = o.hals ?? .84, ke = o.kehle ?? .06, sb = o.schultern ?? 1.08, kg = o.kopf ?? 1;
  const kette = alt.kette.map((k, i) => { let [x, y, r, z = 1] = k; if (i === n) { z = Math.max(z, .98); r *= kg; } if (i === n - 1) { x -= r * ke; r *= 1 - ke; z = h; } if (i === n - 2) { z *= mitteln(sb, 1, .3); } if (i === n - 3) z *= sb; if (i === n - 4) z *= mitteln(sb, 1, .4); return [x, y, r, z]; });
  const K = kette[n], kr = K[2], kr0 = alt.kette[n][2], R = E.r * (o.gross ?? 1.1), w = o.wulst ?? .6, ex = E.ort[0] + .05, ey = E.ort[1];
  const plus = [...(alt.plus || []).slice(0, 1).map(p => [K[0] + (p[0] - alt.kette[n][0]) * kg * .94, K[1] + (p[1] - alt.kette[n][1]) * kg, p[2] * kg, p[3] * kg, p[4] * kg, p[5] * kg * 1.08, p[6] * kg]),
    ...(w ? [[K[0] + ex * kr, K[1] + (ey + R * 1.12) * kr, kr * .50, kr * .52, kr * R * (.4 + .35 * w), kr * .32, kr * .4]] : []),
    [K[0] + kr * 1.18, K[1] + ey * kr - kr * .12, kr * 1.0, kr * .52, kr * .34, kr * .40, kr * .45, true], ...(o.plus || [])];
  return {
    kette: breiter(kette, o.breit), plus, feder: { ...alt.feder, kopf: alt.feder.kopf * .85, ...o.feder }, auge: { ...E, ort: [ex, ey], r: R, ...(o.iris ? { farbe: o.iris } : {}), ...(o.ring ? { ring: o.ring } : {}), pupille: o.pupille ?? .46, lid: { farbe: o.lidfarbe || "#3a2a20", ...E.lid, oben: o.lid ?? .56, neig: o.neig ?? -.22 } },
    d3: { ...alt.d3, farbtreue: o.ton ?? .6, auge: { vor: o.vor ?? .14 }, federn: 6800, ...o.d3, wesen: { vform: .12, ...o.wesen } },
    ...(o.schnabel ? { schnabel: { ...alt.schnabel, ...o.schnabel } } : {}), ...(o.schwanz ? { schwanz: { ...alt.schwanz, ...o.schwanz } } : {}), ...(o.fluegel ? { fluegel: { ...alt.fluegel, ...o.fluegel } } : {}), offen: spreite(alt.offen, o.spreite), ...(o.bein ? { bein: { ...alt.bein, ...o.bein } } : {}),
    farbe(p) {
      const amKopf = p.s > .76 && p.ky > -1.05, unten = p.v < (o.grenze ?? .28) - .50 * weich(.40, .62, p.s), teil = amKopf ? o.kopfkleid : unten ? o.unten : o.oben; let c = teil && teil.call(this, p, H) || alt.farbe.call(this, p); c = c && c.c ? c : { c };
      if (p.s > .76 && p.kx > -.2) {
        const e = Math.hypot(p.kx - ex, p.ky - ey), stirn = klemm((p.kx - .62) / .35);
        c = { ...c, l: (c.l || 1) * (e < R + .24 ? .5 : .85) * (1 - .5 * stirn), heb: 0 };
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
      return { c: M(M(D.farben[0], D.farben[1], z), "#20160f", hell), ...(D.saum ? { saum: [M(D.farben[1], D.saum, .38), D.breit ?? .22] } : {}), ...(D.muster ? { muster: typeof D.muster === "function" ? D.muster(g, i) : D.muster } : {}) };
    },
  };
}
/* Offener Flügel: tief (Breite), arm, hand (Längen), knick [vor, Grad] am Handgelenk. Die inneren Handschwingen laufen ohne Stufe in die Armschwingen */
function spreite(O, f = {}) { const tiefe = O.tiefe * (f.tief ?? 1), n = O.hs.length - 1; return { ...O, tiefe, arm: O.arm * (f.arm ?? 1), hand: O.hand * (f.hand ?? 1), hs: O.hs.map((l, i) => { const t = klemm((i / n - .45) / .55), g = l * (f.hand ?? 1); return g + (tiefe * .99 - g) * t * t * (3 - 2 * t); }), knick: f.knick ?? [.05, 6], ...f.mehr }; }
/* Binden auf Schwingen weicher, sonst wirken sie wie ein Schachbrett */
const milder = (f, g, M, w) => w && /^(HS|AS|TF)$/.test(g) && f && typeof f.c === "string" && f.muster && f.muster[1] === 2 && typeof f.muster[0] === "string" ? { ...f, muster: [M(f.muster[0], f.c, w), ...f.muster.slice(1)] } : f;
/* Rumpf breiter, ohne die Linie im Profil zu ändern */
const breiter = (kette, b = 1) => b === 1 ? kette : kette.map((k, i) => { const m = kette.length - 1, w = i === 0 || i === m ? .15 : i === m - 1 ? .7 : 1; return [k[0], k[1], k[2], (k[3] ?? 1) * (1 + (b - 1) * w)]; });
const mitteln = (a, b, t) => a + (b - a) * t;
module.exports = { eule, greif, klemm };
