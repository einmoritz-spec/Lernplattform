/* braucht: lachmoewe */
/* Sturmmöwe. 43 cm, Spannweite 108 cm. Wie eine kleine, sanfte Silbermöwe: dunkles Auge, grünlich gelber Schnabel und Beine ohne Rot */
{
  const b = { mantel: ["#929ca4", "#9ea7ae"], saum: "#b3babf", ab: .58 }, e = { latein: "Larus canus", laenge: 43, groesse: 62, schnabel: { laenge: 3.6, farbe: () => "#c3b659" }, bein: { farbe: "#b3aa5c" }, auge: { farbe: "#2a1c14", ring: "#8a3a2a", pupille: .6, r: .15 } };
  art("sturmmoewe", moewe(1.12, b, { name: "Sturmmöwe", ...e }));
  art("sturmmoewe-winter", moewe(1.12, { ...b, zone: [[p => p.s > .60 && p.w > .42 && p.ky > -1.6, "#b3a898", "#c4baab", { b: .2, l: 1.3 }]] }, { name: "Sturmmöwe im Winter", ...e }));
}
Vogel.kuehl("sturmmoewe", "sturmmoewe-winter"); Vogel.moewenkante("sturmmoewe", "sturmmoewe-winter");
