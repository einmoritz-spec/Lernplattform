/* Amsel. 25 cm, Spannweite 37 cm. Männchen schwarz mit gelbem Schnabel, Weibchen (amsel-w) dunkelbraun */
art("amsel", singvogel(DROSSEL, {
  name: "Amsel", latein: "Turdus merula", laenge: 25, groesse: 60, nah: 5, singt: true,
  schnabel: { farbe: t => M("#c9801c", "#d49226", t) },
  auge: { farbe: "#d08f2c", ring: "#b87a22", pupille: .52, r: .20, vor: -.05 },
  farbe(p) { const { w, r } = p; return flaum(M("#17181b", "#25262a", w * .7 + r * .3), { glanz: .35 }); },
  schwinge(g, i, n, seite) {
    if (seite === "u") return { c: g === "HS" || g === "AS" ? "#4b4a4b" : "#29292c" };
    return g === "HS" ? { c: "#232326", saum: ["#3a3a3d", .1] } : g === "ST" ? { c: "#18191c", glanz: .3 } : { c: M("#1b1c1f", "#27282c", i % 4 / 4), saum: ["#34353a", .08], glanz: .3 };
  },
  bein: { hoseFarbe: "#1c1d20" }, schwanz: { winkel: 8 },
}));
art("amsel-w", { ...ARTEN.amsel, name: "Amsel, Weibchen",
  schnabel: { ...ARTEN.amsel.schnabel, farbe: (t, h, z, ob) => ob ? M("#6b5130", "#4a3a28", t) : "#94713a" }, auge: { ...ARTEN.amsel.auge, farbe: "#7b6138", ring: "#5b4a34" }, bein: { ...ARTEN.amsel.bein, hoseFarbe: "#54463a" },
  farbe(p) {
    const { y, v, kx, ky, w, r } = p;
    if (kx > -.8 && ky < -.35 && ky > -2.6 && p.z < 1.7 && v < .5) return flaum(M("#8d7a64", "#a08d76", r), w > .5 ? { muster: ["#4a3a2c", 1, .45], b: .3 } : {});
    if (v < .1 && y < 8.6) return flaum(M("#5e4d3e", "#74614f", w), w > .6 ? { muster: ["#43362b", 4, .3], b: .32 } : {});
    return flaum(M("#43382f", "#54473b", w * .7 + r * .3));
  },
  schwinge(g, i, n, seite) { if (seite === "u") return { c: g === "HS" || g === "AS" ? "#76695c" : "#8a6d52" }; return g === "ST" ? { c: "#3a322b" } : { c: M("#443930", "#514539", i % 4 / 4), saum: ["#6b5b4b", .09] }; },
});
