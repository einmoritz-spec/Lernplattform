/* braucht: lachmoewe */
/* Heringsmöwe. 52 cm, Spannweite 126 cm. Schlanker als die Silbermöwe, schiefergrauer Rücken, gelbe Beine; folgt Fischkuttern */
{
  const b = { mantel: ["#4b525a", "#575f67"], saum: "#666e76", ab: .50, dunkel: true }, e = { latein: "Larus fuscus", laenge: 52, groesse: 70, schnabel: { laenge: 4.9, form: [[0, .95, -.82, .55, -.1], [.35, .86, -.74, .42, -.1], [.62, .84, -.86, .34, -.1], [.85, .50, -.72, .20, -.16], [1, -.38, -.46, .05, -.4]], farbe: (t, h, z, ob) => !ob && t > .60 && t < .80 ? "#b23a22" : M("#d3b13f", "#dcc06a", t) }, bein: { farbe: "#cfab3a" }, auge: { farbe: "#dccf86", ring: "#b8432e", pupille: .36, r: .13 } };
  art("heringsmoewe", moewe(1.36, b, { name: "Heringsmöwe", ...e }));
  art("heringsmoewe-winter", moewe(1.36, { ...b, zone: [[p => p.s > .60 && p.w > .42 && p.ky > -1.6, "#b3a898", "#c4baab", { b: .2, l: 1.3 }]] }, { name: "Heringsmöwe im Winter", ...e }));
}
Vogel.kuehl("heringsmoewe", "heringsmoewe-winter"); Vogel.moewenkante("heringsmoewe", "heringsmoewe-winter");
