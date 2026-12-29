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
    ...(o.kette ? { kette: o.kette } : {}), plus: [...(o.plus || alt.plus), ...ohren],
    feder: { ...alt.feder, kopf: alt.feder.kopf * (o.fein ?? .74) },
    auge: { ...E, r: er, pupille: .5, lid: { farbe: "#4a3a2c", ...E.lid, oben: o.lid ?? .62, neig: o.neig ?? -.10 }, ...o.auge }, fluegel: { ...alt.fluegel, aussen: alt.laenge * .068, ...o.fluegel }, ...(o.schnabel ? { schnabel: { ...alt.schnabel, ...o.schnabel } } : {}),
    d3: { ...alt.d3, farbtreue: o.ton ?? .8, auge: { vor: o.vor ?? .16 }, federn: 7200, ...(o.d3 || {}), wesen: { ...o.wesen } }, zusatz: undefined,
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
    ...(o.schwinge ? { schwinge(g, i, n, seite) { return o.schwinge.call(this, g, i, n, seite, alt.schwinge.call(this, g, i, n, seite)); } } : {}),
  };
}
/* Greife: Augen klein, tief und vom Kopfgefieder halb verdeckt. Auge größer und vor, Überaugenwulst mit dunkler Kante (strenger Blick), Federn am Auge kurz und anliegend.
   o: ton (farbtreue, kleiner = dunkle Farben heller), gross, vor, iris, oben, wulst (false: die Art hat schon einen), brauen (Farbe), wesen, deck (Streuung der Deckfedern) */
function greif(alt, H, o = {}) {
  const E = alt.auge, K = alt.kette[alt.kette.length - 1], kr = K[2], R = E.r * (o.gross ?? 1.18);
  const wulst = o.wulst === false ? [] : [[K[0] + E.ort[0] * kr, K[1] + (E.ort[1] + R * 1.15) * kr, kr * .38, kr * R * 1.8, kr * R * .62, kr * .28, kr * .3]];
  return {
    auge: { ...E, r: R, ...(o.iris ? { farbe: o.iris } : {}), lid: { farbe: "#3a2a20", ...E.lid, oben: o.oben ?? .52, neig: -.26 }, ...o.auge },
    plus: [...(alt.plus || []), ...wulst],
    d3: { ...alt.d3, farbtreue: o.ton ?? .6, auge: { vor: o.vor ?? .16 }, federn: 5900, wesen: { vform: .12, ...o.wesen } },
    farbe(p) {
      let c = alt.farbe.call(this, p); c = c && c.c ? c : { c };
      if (p.s > .76 && p.kx > -.2) {
        const e = Math.hypot(p.kx - E.ort[0], p.ky - E.ort[1]);
        c = e < R + .24 ? { ...c, l: (c.l || 1) * .5, heb: 0 } : { ...c, l: (c.l || 1) * .85, heb: .03 };
        if (o.braue !== false) { const b = H.linie([[E.ort[0] + R * 1.7, E.ort[1] + R * .9], [E.ort[0], E.ort[1] + R * 1.3], [E.ort[0] - R * 2.2, E.ort[1] + R * .85]], p.kx, p.ky, .085, .5); if (b > .5) return { c: o.braue || "#38261a", b: .25, l: .7, heb: .02 }; }
      }
      return o.farbe ? o.farbe.call(this, p, c, H) : c;
    },
    /* helle Deckenfelder nicht als glatte Fläche: jede Feder etwas anders, mit Saum */
    schwinge(g, i, n, seite) {
      const f = alt.schwinge.call(this, g, i, n, seite), r = o.schwinge ? o.schwinge.call(this, g, i, n, seite, f, H) : f;
      if (seite === "u" || !/^(GD|MD|KD|SF)$/.test(g)) return r;
      const x = r && r.c ? r : { c: r }; if (typeof x.c !== "string") return x;
      const d = ((i * 7 + g.charCodeAt(0)) % 5) / 5; return { ...x, c: H.M(x.c, "#2a1d15", d * (o.deck ?? .22)) };
    },
  };
}
module.exports = { eule, greif, klemm };
