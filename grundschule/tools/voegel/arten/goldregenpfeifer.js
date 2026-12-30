/* braucht: kiebitz */
/* Goldregenpfeifer. 27 cm, Spannweite 56 cm. Rücken goldgelb gesprenkelt, im Prachtkleid schwarzes Gesicht und schwarzer Bauch; rastet in dichten Trupps auf Wiesen */
{
  const b = { lang: 2.7, dick: .95, hub: 1 }, bau = { latein: "Pluvialis apricaria", offen: { arm: 9.2, hand: 6.2, hs: [14.8, 14.1, 12.8, 11.4, 10.1, 9.1, 8.3, 7.7, 7.2, 7.0], breite: 1.40, tiefe: 6.9, winkel: [5, 85, 1.35], knick: [.13, 15] }, laenge: 27, groesse: 51, schnabel: { farbe: () => "#222122" }, bein: { farbe: "#55575a" } }, G1 = { c: "#9b8246", muster: ["#2b241b", 4, .30] };
  const S = [{ HS: "#3a342c", HD: "#3a342c", AS: "#5b5040", ST: { c: "#95804e", muster: ["#3b3226", 2, 5] }, x: G1 }, { AS: "#b4b0a8", ST: "#a79f8c", HS: "#b4b0a8", x: "#e5e3de" }];
  art("goldregenpfeifer", watvogel(.88, b, { name: "Goldregenpfeifer", ...bau,
    zone: [[p => p.s > .60 && p.ky < .26 + (p.kx < 0 ? p.kx * .5 - .1 : 0) && p.v < .2 && (p.s > .74 || p.x > 6.6), "#211f1e", "#2d2b29"], [p => p.s > .60 && p.ky < .62 + (p.kx < 0 ? p.kx * .5 - .1 : 0) && p.v < .5 && (p.s > .74 || p.x > 5.6), "#dbd7cb", "#e5e2d8"], [p => p.x > -4.6 && p.y < 11 && p.v < -.15, "#211f1e", "#2d2b29"], [p => p.v < .22 && p.s < .8 && !(p.x < 0 && p.v < -.2), "#dbd7cb", "#e5e2d8", p => p.w > .7 ? { muster: ["#8b7748", 1, .1] } : {}], [p => p.x < 0 && p.v < 0, "#e0ddd5", "#e8e6df"], [immer, "#998045", "#aa9152", { muster: ["#2b241b", 4, .28] }]], schwinge: S }));
  art("goldregenpfeifer-winter", watvogel(.88, b, { name: "Goldregenpfeifer im Winter", ...bau,
    zone: [[p => p.s > .74 && p.ky > .34 || p.v > .3, "#94804e", "#a5915f", { muster: ["#3a3226", 4, .26] }], [p => p.s > .45 && p.y > 11, "#b6a57c", "#c5b58e", { muster: ["#7d6b43", 1, .2] }], [immer, "#e0ddd5", "#e8e6df"]], schwinge: S }));
}
