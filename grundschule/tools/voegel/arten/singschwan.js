/* braucht: hoeckerschwan */
/* Singschwan. 150 cm, Spannweite 225 cm. Hält den Hals steif und gerade, gelber Schnabel mit schwarzer Spitze ohne Höcker; Wintergast, trompetet im Flug */
{
  const H = ARTEN.hoeckerschwan;
  art("singschwan", abart(H, { name: "Singschwan", latein: "Cygnus cygnus", plus: [H.plus[0]],
    kette: [...H.kette.slice(0, 6), [28.6, 16, 7.4, 1], [31.4, 26, 4.9, 1], [32.2, 38, 4.1, 1], [32.6, 50, 3.9, 1], [34.6, 58.2, 4.0, .95], [39.8, 61, 4.3, .84]],
    schnabel: { winkel: -20, laenge: 9.6, form: [[0, 2.5, -1.9, 1.7, -.9], [.2, 1.8, -1.7, 1.55, -.9], [.5, 1.0, -1.35, 1.45, -.7], [.78, .7, -1.0, 1.5, -.4], [.92, .6, -.8, 1.3, -.3], [1, .1, -.5, .6, -.2]], farbe: (t, h, z, ob) => t < .62 - (1 - h) * .16 && ob ? "#d3ab2f" : t < .3 ? "#c9a12e" : "#1b1a1b" },
    farbe(p) { const r = H.farbe.call(this, p); return p.s > .86 && r.kahl ? { c: p.kx < 1.02 && p.ky < .1 ? "#1c1a19" : "#d3ab2f", kahl: true, glanz: .2 } : r; }, fluegel: { bogen: .06, hoehe: 19 }, plusHoehe: undefined }));
  const P = ARTEN.singschwan; P.plus = [[H.plus[0][0] + .3, H.plus[0][1] + 3, ...H.plus[0].slice(2)]];
}
