/* braucht: schwarzspecht buntspecht_jung */
/* Junger Schwarzspecht: rußig statt glänzend schwarz, Schwingen und Schwanz graubraun, rote Kopfplatte fleischfarben matt, Schnabel elfenbeinfarben, Iris dunkel */
{
  const A = ARTEN["schwarzspecht"];
  art("schwarzspecht-jung", Vogel.jung(A, { name: "Schwarzspecht, Jungvogel",
    schnabel: { ...A.schnabel, laenge: 5.9, farbe: t => M("#d8d0ba", "#8a8880", weich(.55, 1, t)) }, auge: { ...A.auge, farbe: "#2b2826", ring: "#8e8a80", pupille: .55 },
    farbe: zonen([[p => p.ky > .42 && p.kx > -1.25 && p.kz < .85 && p.kx < .95, "#a9514a", "#96463f", p => ({ heb: .16, l: 1.08 })],
      [p => p.s > .66 && p.kx > .1 && p.ky < -.45, "#4a4540", "#57514a"],
      [immer, "#2b2826", "#35312e", p => ({ l: 1.08, b: .38 })]], .55),
    schwinge: schwingen({ x: ["#2c2825", "#37322d"], HS: "#3d3731", ST: "#3b342e" }, { HS: "#5b564f", AS: "#5b564f", ST: "#40393a", x: "#35302c" }),
  }));
}
