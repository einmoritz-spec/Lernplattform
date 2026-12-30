/* braucht: kiebitz */
/* Sanderling. 20 cm, Spannweite 42 cm. Rennt vor den Wellen her; im Winter fast weiß mit schwarzem Bug, im Mai rostbraun an Kopf und Brust */
{
  const b = { lang: 4.1, kurz: true, dick: 1.1 }, bau = { latein: "Calidris alba", offen: { arm: 6.8, hand: 4.5, hs: [10.9, 10.4, 9.5, 8.5, 7.5, 6.7, 6.1, 5.7, 5.3, 5.1], breite: 1.05, tiefe: 5.1, winkel: [5, 85, 1.35], knick: [.13, 15] }, laenge: 20, groesse: 45, schnabel: { farbe: () => "#1a1a1b" }, bein: { farbe: "#1f2022" } };
  art("sanderling", watvogel(.65, b, { name: "Sanderling", ...bau,
    zone: [[p => p.s > .60 || p.x > 4.4 && p.y > 12.2 && p.v < .5, "#97603a", "#a87249", { muster: ["#3f2a1c", 1, .16] }], [p => p.v > .3, "#80553a", "#926a4c", { muster: ["#261c15", 4, .3] }], [immer, "#e3e1dc", "#eceae6"]],
    schwinge: [{ HS: "#2f2c2a", HD: "#2f2c2a", AS: { c: t => t > .55 ? "#e9e7e2" : "#4b4541" }, GD: { c: t => t > .95 ? "#e9e7e2" : "#6b5f55" }, ST: i => ({ c: i < 2 ? "#3a3531" : "#b5b1ab" }), x: ["#7f5a40", "#90694d", { muster: ["#2a1f18", 4, .28], saum: ["#d6c8b3", .12] }] }, { AS: "#d6d3cd", ST: "#dcd9d3", HS: { c: t => t > .8 ? "#8b8782" : "#dedcd7" }, x: "#ebe9e5" }] }));
  art("sanderling-winter", watvogel(.65, b, { name: "Sanderling im Winter", ...bau,
    zone: [[p => p.s > .74 && p.ky > .40 && p.kx < .7, "#a5a9ac", "#b2b6b8", { muster: ["#7f8486", 1, .12] }], [p => p.s <= .74 && p.v > .34, "#a3a7aa", "#b2b6b8", { muster: ["#73787b", 1, .10] }], [immer, "#e4e3df", "#eeedea"]],
    schwinge: [{ HS: "#2f2e2e", HD: "#2f2e2e", AS: { c: t => t > .55 ? "#e9e7e2" : "#4d4b4a" }, GD: { c: t => t > .95 ? "#e9e7e2" : "#8a8e90" }, KD: (i, n) => n === 32 && i < 9 ? "#33343a" : ["#a0a4a7", "#aeb2b4"], ST: i => ({ c: i < 2 ? "#3a3938" : "#b8b6b2" }), x: ["#a3a7aa", "#b1b5b7", { saum: ["#dcdddb", .12] }] }, { AS: "#d6d3cd", ST: "#dcd9d3", HS: { c: t => t > .8 ? "#8b8987" : "#dedcd9" }, x: "#ebeae7" }] }));
}
