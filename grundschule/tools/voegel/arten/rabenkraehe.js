/* Rabenkrähe. 47 cm, Spannweite 96 cm. Ganz schwarz mit blauviolettem Schimmer, kräftiger gebogener Schnabel */
art("rabenkraehe", singvogel(vergroessert(RABENVOGEL, .95), {
  name: "Rabenkrähe", latein: "Corvus corone", laenge: 47, groesse: 78, nah: 5.4, singt: true,
  farbe(p) { const { w, r } = p; return flaum(M(M("#17181d", "#20222a", w), "#1c1d2b", r * .5), { glanz: .7 }); },
  schwinge(g, i, n, seite) {
    if (seite === "u") return { c: g === "HS" || g === "AS" ? "#3d3e43" : "#26272b" };
    return g === "HS" || g === "HD" ? { c: "#1b1d22", saum: ["#2f3239", .08], glanz: .6 } : { c: M("#181a22", "#21232e", i % 4 / 4), saum: ["#32353f", .07], glanz: .9 };
  },
}));
