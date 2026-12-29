"use strict";
/* Gemeinsames für Greife und Eulen. Eulen: die langen Schleierfedern wuchsen über die Augen, die Augen lagen tief und mit schwerem Lid (müde).
   Darum: Auge vor, Lid hoch, am Auge und zwischen den Augen kurze, anliegende Federn, in der Gesichtsmitte nach unten gestrichen (Borsten über dem Schnabel). */
const klemm = x => Math.min(1, Math.max(0, x));
/* o: oben, neig, vor Augen; matt weicht die Ringe im Schleier auf; farbe(p, c, hilfen) ändert zum Schluss */
function eule(alt, H, o = {}) {
  const E = alt.auge, A = [E.ort[1], E.ort[0]], R = E.r, K = alt.kette[alt.kette.length - 1], kr = K[2];
  const gesicht = c => c && typeof c.c === "function" && !c.muster && (c.heb === .30 || c.heb === .08);
  return {
    auge: { ...E, r: E.r * (o.gross ?? 1), lid: E.lid && { ...E.lid, oben: o.oben ?? .70, neig: o.neig ?? E.lid.neig }, ...o.auge },
    d3: { ...alt.d3, auge: { vor: o.vor ?? .24 }, federn: 6000, ...(o.wesen ? { wesen: o.wesen } : {}) },
    strich(p, s) { const kx = (p[0] - K[0]) / kr, ky = (p[1] - K[1]) / kr, z = Math.abs(p[2]) / kr; if (s > .80 && kx > .3 && z < A[1] * .62 && ky < A[0] + .12 && ky > -.8) return [0, -14, 0]; return alt.strich ? alt.strich.call(this, p, s) : [0, 0, 0]; },
    farbe(p) {
      let c = alt.farbe.call(this, p);
      if (gesicht(c)) {
        const z = Math.abs(p.kz), e = Math.hypot(p.ky - A[0], z - A[1]), mitte = klemm((A[1] * .75 - z) / .12) * (p.ky < A[0] + .25 ? 1 : 0), nah = klemm((R + .24 - e) / .14);
        const kurz = (o.feder ?? .78) * (1 - .5 * Math.max(mitte, nah)), f = c.c, matt = (o.matt ?? 0) * klemm((e - R - .07) / .08) * klemm((.50 - e) / .08), hell = o.hell;
        c = { ...c, l: c.l * kurz, heb: nah > 0 || mitte > 0 ? .02 : .06, c: matt ? (t, q) => H.M(f(t, q), hell, matt) : f };
      }
      return o.farbe ? o.farbe.call(this, p, c, H) : c;
    },
  };
}
/* Federohren: lockeres Büschel schmaler Federn verschiedener Länge, schräg nach außen, dunkle Mitte und heller Saum */
function ohren(H, L, B, farben, { seit = .55, hinten = -.30, weit = .60, hoch = .60 } = {}) {
  const { V, M } = H;
  return v => { const k = v.kopf;
    for (const z of [1, -1]) for (let j = 0; j < 7; j++) for (const s of [1, -1]) { const q0 = (j - 3) * .15, l = L * (1 - Math.abs(j - 3) * .08 - (j % 2) * .24), d = V.norm([hinten + q0 * .9, 1, z * (seit - q0 * .55 + (j % 3 - 1) * .12)]), a = [k.x + k.r * (.40 - Math.abs(j - 3) * .04 + (j % 2) * .05), k.y + k.r * hoch, z * k.r * (weit + q0 * .5)], quer = V.norm([.55, -.25, z * .80]);
      v.feder(l, B, 6, 2, (t, q) => ({ p: V.add(V.add(a, V.mul(d, l * t)), V.add(V.mul(quer, q * B * .5 * (1 - .75 * t)), [s * .03 - t * t * .5 * (j % 2), 0, 0])), n: V.norm([s, .25, z * .3]) }), (t, q) => V.mul(M(farben[0], farben[1], Math.abs(q) > .4 && t < .7 ? .8 : j % 3 === 0 ? .4 : 0), .9 + (j * 3 % 5) * .08), { saat: j * .17 }, 59.999, 1); }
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
module.exports = { eule, greif, ohren, klemm };
