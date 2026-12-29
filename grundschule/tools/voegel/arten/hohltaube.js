/* braucht: ringeltaube */
/* Hohltaube. 30 bis 33 cm, Spannweite 60 bis 66 cm. Kleiner und gedrungener als die Ringeltaube, ganz blaugrau, ohne Weiß: grün schillernder Halsfleck,
   weinrote Brust, zwei kurze schwarze Flügelstriche, dunkles Auge, roter Schnabel mit gelber Spitze, rosa Beine, dunkle Endbinde am Schwanz */
art("hohltaube", nach(ARTEN.ringeltaube, .8, {
  name: "Hohltaube", latein: "Columba oenas", laenge: 32, groesse: 58,
  auge: { farbe: "#2a1710", ring: "#8d949c", pupille: .6, r: .16 },
  schnabel: { farbe: t => t < .42 ? M("#c9707a", "#c04f4a", weich(.2, .4, t)) : M("#d8a07a", "#e2c25a", weich(.55, .8, t)) },
  bein: { farbe: "#c7626a", hoseFarbe: "#8d97a3" },
  farbe: zonen([
    [p => p.s > .60 && p.s < .80 && p.v > -.25 && p.v < .75 && p.y > 12.8 && p.y < 15.2 + .5 * p.r && p.x < 6.0 + .5 * p.r && p.x > 3.8, "#3d6f66", "#527f70", { glanz: .55, saum: ["#6b6d85", .16] }],
    [p => p.s > .74, "#66737f", "#73808c"],
    [p => p.v > .28, "#6f7b89", "#7a8693"],
    [p => p.x > 0 && p.y > 8.0, "#90818e", "#9b8b96"],
    [p => p.x < -5, "#8a95a2", "#95a0ac"],
    [immer, "#87929f", "#929dab"]], .58),
  schwinge: schwingen({
    HS: saum("#2a2d34", "#70767f", .05), HD: "#3b404a",
    AS: { c: t => t > .66 ? "#333944" : "#8d99a9" },
    TF: { c: (t, q) => t > .5 && t < .66 && q > -.1 ? "#16181d" : t > .78 ? "#444b57" : "#8793a2" },
    GD: (i, n) => i > n * .55 ? { c: (t, q) => t > .48 && t < .70 && q > -.2 ? "#16181d" : "#93a0b0" } : ["#8e9bab", "#97a3b2"],
    MD: ["#8b97a7", "#94a0af"], KD: ["#828d9c", "#8c97a6"], SF: ["#76818f", "#808a98"],
    ST: { c: t => t > .70 ? "#24272e" : t > .66 ? "#5b626d" : "#7f8b9a" }, x: ["#7c8796", "#87929f"],
  }, { HS: "#656b74", AS: "#7b8591", ST: { c: t => t > .70 ? "#2c2f36" : "#7a8490" }, x: "#8f99a6" }),
  schwanz: { laengen: [10.6, 10.6, 10.5, 10.4, 10.2, 9.8] },
}));
