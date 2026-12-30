/* braucht: lachmoewe */
/* Mantelmöwe. 68 cm, Spannweite 158 cm. Größte Möwe der Welt, fast schwarzer Rücken, wuchtiger Schnabel, blassrosa Beine */
{
  const b = { mantel: ["#303338", "#3b3f44"], saum: "#4b4f54", ab: .48, dunkel: true, kopf: 1.04 }, e = { latein: "Larus marinus", laenge: 68, groesse: 80, schnabel: { laenge: 6.8, form: [[0, .95, -.82, .55, -.1], [.35, .86, -.74, .42, -.1], [.62, .84, -.86, .34, -.1], [.85, .50, -.72, .20, -.16], [1, -.38, -.46, .05, -.4]], farbe: (t, h, z, ob) => !ob && t > .60 && t < .80 ? "#b23a22" : M("#d3b13f", "#dcc06a", t) }, bein: { farbe: "#cda49b" }, auge: { farbe: "#cfc48a", ring: "#b8432e", pupille: .4, r: .12 } };
  art("mantelmoewe", moewe(1.76, b, { name: "Mantelmöwe", ...e }));
  art("mantelmoewe-winter", moewe(1.76, { ...b, zone: [[p => p.s > .60 && p.w > .42 && p.ky > -1.6, "#b3a898", "#c4baab", { b: .2, l: 1.3 }]] }, { name: "Mantelmöwe im Winter", ...e }));
}
Vogel.kuehl("mantelmoewe", "mantelmoewe-winter"); Vogel.moewenkante("mantelmoewe", "mantelmoewe-winter");
