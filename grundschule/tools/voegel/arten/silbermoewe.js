/* braucht: lachmoewe */
/* Silbermöwe. 58 cm, Spannweite 138 cm. Unsere bekannteste Großmöwe: hellgrauer Rücken, gelber Schnabel mit rotem Fleck, fleischfarbene Beine; im Winter Kopf gestrichelt */
{
  const b = { mantel: ["#a5adb3", "#b0b7bc"], saum: "#c0c6ca", ab: .60 }, e = { latein: "Larus argentatus", laenge: 58, groesse: 72, schnabel: { laenge: 5.6, form: [[0, .95, -.82, .55, -.1], [.35, .86, -.74, .42, -.1], [.62, .84, -.86, .34, -.1], [.85, .50, -.72, .20, -.16], [1, -.38, -.46, .05, -.4]], farbe: (t, h, z, ob) => !ob && t > .60 && t < .80 ? "#b23a22" : M("#d3b13f", "#dcc06a", t) }, bein: { farbe: "#c9948c" }, auge: { farbe: "#dccf86", ring: "#c98a3a", pupille: .36, r: .13 } };
  art("silbermoewe", moewe(1.5, b, { name: "Silbermöwe", ...e }));
  art("silbermoewe-winter", moewe(1.5, { ...b, zone: [[p => p.s > .60 && p.w > .42 && p.ky > -1.6, "#b3a898", "#c4baab", { b: .2, l: 1.3 }]] }, { name: "Silbermöwe im Winter", ...e }));
}
Vogel.kuehl("silbermoewe", "silbermoewe-winter"); Vogel.moewenkante("silbermoewe", "silbermoewe-winter");
