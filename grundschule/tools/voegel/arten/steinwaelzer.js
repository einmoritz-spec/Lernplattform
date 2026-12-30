/* braucht: kiebitz */
/* Steinwälzer. 23 cm, Spannweite 53 cm. Dreht im Spülsaum Steine und Tang um; Harlekinkopf schwarz-weiß, Rücken orangebraun, Beine orange */
{
  const b = { lang: 2.9, dick: 1.4, winkel: 0, bogen: .05, kurz: true }, bau = { latein: "Arenaria interpres", offen: { arm: 7.9, hand: 5.3, hs: [12.8, 12.2, 11.1, 9.9, 8.7, 7.8, 7.1, 6.6, 6.2, 6.0], breite: 1.22, tiefe: 5.9, winkel: [5, 85, 1.35], knick: [.13, 15] }, laenge: 23, groesse: 47, schnabel: { farbe: () => "#1d1c1d" }, bein: { farbe: "#cf6a2c", lauf: 2.9, dicke: .19 } }, sw = ["#201e1e", "#2d2a2a"], ws = ["#e3e1dc", "#eceae6"];
  const Z = (a, b2, ober, ruecken) => [[strich([[.95, .02], [.55, -.02], [.35, -.55], [-.1, -.95]], .15), a, b2], [p => p.s > .74 && p.ky > .52, ...ober, { muster: [a, 1, .22] }], [p => p.s > .74 && p.kx > -.7 && p.ky > -.7, ...ober], [p => p.x > 5.2 && p.y > 11.6 && p.s < .80 && p.v < .55, a, b2], [strich([[-.4, -1.0], [-1.0, -.2]], .22), a, b2], [p => p.v > .3, ...ruecken, { muster: [a, 4, .3] }], [immer, ...ws]];
  const S = r => [{ HS: "#2b2827", HD: "#2b2827", AS: { c: t => t > .6 ? "#e6e4df" : "#3b3735" }, GD: { c: t => t > .95 ? "#e6e4df" : r[0] }, ST: { c: t => t > .55 && t < .92 ? "#262322" : "#e3e1dc" }, KD: (i, n) => i % 5 === 0 ? sw : r, x: (i) => i % 4 === 1 ? sw : [...r, { saum: ["#3a2c23", .1] }] }, { AS: "#b9b5b0", ST: "#dcd9d3", HS: "#b9b5b0", x: "#ebe9e5" }];
  const pr = ["#a55f33", "#b57044"], wi = ["#5e5046", "#6e5f54"];
  art("steinwaelzer", watvogel(.76, b, { name: "Steinwälzer", ...bau, zone: Z(...sw, ws, pr), schwinge: S(pr) }));
  art("steinwaelzer-w", watvogel(.76, b, { name: "Steinwälzer, Weibchen", ...bau, zone: Z("#2d2826", "#3b3532", ["#bdb2a3", "#cbc1b3"], ["#8d5b3b", "#9c6b4a"]), schwinge: S(["#8d5b3b", "#9c6b4a"]) }));
  art("steinwaelzer-winter", watvogel(.76, b, { name: "Steinwälzer im Winter", ...bau, bein: { ...bau.bein, farbe: "#c0713f" }, zone: Z("#3c342f", "#4a413b", ["#7a6c60", "#897b6e"], wi), schwinge: S(wi) }));
}
