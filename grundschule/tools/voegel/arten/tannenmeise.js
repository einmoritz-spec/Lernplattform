/* Tannenmeise. 11 cm, Spannweite 19 cm. Kleine Meise mit großem Kopf, weißem Nackenfleck und zwei weißen Flügelbinden */
art("tannenmeise", singvogel(vergroessert(KLEINVOGEL, .93), {
  name: "Tannenmeise", latein: "Periparus ater", laenge: 11, groesse: 38, nah: 4.6, singt: true,
  farbe: zonen([
    [p => p.kx < -.72 && p.kx > -1.9 && p.ky > -.75 && p.ky < .62 && p.kz < .5, "#dcdfdd", "#eceeea"],
    [feld([[.42, -.10], [.0, .02], [-.5, .06], [-1.0, -.2], [-1.35, -.95], [-.9, -1.25], [-.2, -.9], [.25, -.55]]), "#dcdfdd", "#eceeea"],
    [p => p.kx > -1.5 && p.ky > .05 || p.kx > -.75 && p.ky > -1.55, "#15181d", "#232830", { glanz: .4 }],
    [p => p.v > .22 + .15 * p.r, "#5d6a72", "#6c7a81"],
    [p => p.x < -.8 || p.z > .9 && p.y < 4, "#b9a083", "#c8b196", { l: 1.4, b: .27 }],
    [immer, "#d5cbb8", "#e1d9c8", { l: 1.4, b: .27 }],
  ]),
  schwinge: schwingen({ HS: (i) => ({ c: (t, q) => q < -.4 ? "#8b979c" : "#343a40" }), AS: saum("#3a4147", "#87928f", .14), TF: saum("#3a4147", "#b9beb4", .14), GD: spitze("#414a51", "#e8eae5"), MD: spitze("#4c575f", "#eceeea", .7), ST: saum("#3b434a", "#67747b", .1), HD: "#3f474d", x: ["#5a6770", "#687680"] }, { x: "#d3cdbf" }),
  schwanz: { laengen: [4.3, 4.4, 4.45, 4.4, 4.3, 4.1] },
}));
