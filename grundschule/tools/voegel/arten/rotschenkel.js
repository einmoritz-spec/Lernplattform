/* braucht: kiebitz */
/* Rotschenkel. 26 cm, Spannweite 50 cm. Leuchtend orangerote Beine, weißer Flügelhinterrand im Flug; warnt laut von Pfosten in der Salzwiese */
{
  const b = { lang: 5.2, hub: 3.4, schlank: .88, kopf: .94 }, bau = f => ({ latein: "Tringa totanus", offen: { arm: 8.3, hand: 5.6, hs: [13.4, 12.8, 11.7, 10.4, 9.2, 8.2, 7.5, 7.0, 6.6, 6.3], breite: 1.28, tiefe: 6.2, winkel: [5, 85, 1.35], knick: [.13, 15] }, laenge: 26, groesse: 58, schnabel: { farbe: t => M(f, "#1f1b1a", weich(.35, .6, t)) }, bein: { farbe: f } });
  const S = (a, c) => [{ HS: "#39332d", HD: "#39332d", AS: { c: t => t > .35 ? "#e6e4de" : "#5b5046" }, ST: { c: "#dcd9d2", muster: ["#5e544a", 2, 7] }, x: { c: a, muster: [c, 1, .14], saum: ["#b3a390", .07] } }, { AS: { c: t => t > .4 ? "#eceae5" : "#b9b4ac" }, ST: { c: "#dcd9d2", muster: ["#7d7266", 2, 7] }, HS: { c: t => t > .7 ? "#8d8780" : "#dcdad4" }, x: "#e3e1dc" }];
  art("rotschenkel", watvogel(.80, b, { name: "Rotschenkel", ...bau("#cf4b26"),
    zone: [[p => p.x < -5 && p.v > .2, "#e1dfd9", "#e9e7e2"], [p => p.s > .74 && p.ky > .1 || p.v > .3, "#7f6b56", "#8f7a64", { muster: ["#3b2e24", 1, .22] }], [p => p.y > 10.6, "#c8bcab", "#d5cabb", { muster: ["#54443a", 1, .28] }], [immer, "#dcd7cd", "#e6e2d9", { muster: ["#65564a", 2, 2] }]], schwinge: S("#7f6b56", "#3b2e24") }));
  art("rotschenkel-winter", watvogel(.80, b, { name: "Rotschenkel im Winter", ...bau("#cc6b33"),
    zone: [[p => p.x < -5 && p.v > .2, "#e1dfd9", "#e9e7e2"], [p => p.s > .74 && p.ky > .1 || p.v > .3, "#857b70", "#92887d"], [p => p.y > 11.4, "#aea69b", "#bbb4a9", { muster: ["#867c71", 1, .1] }], [immer, "#dedbd4", "#e7e5df"]], schwinge: S("#857b70", "#756b61") }));
}
/* Im Flug überragen die roten Füße den Schwanz */
for (const k of ["rotschenkel", "rotschenkel-winter"]) { const a = ARTEN[k]; a.bein.flug = [-2, .02]; a.haltungen.flug = { ...a.haltungen.flug, beine: "flug", hueft: true }; }
