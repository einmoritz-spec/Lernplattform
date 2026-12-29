/* braucht: gartenrotschwanz */
/* Blaukehlchen (Weißsterniges). 14 cm, Spannweite 21 cm. Leuchtend blaue Kehle mit weißem Stern, darunter schwarzes, weißes und rostrotes Band; Weibchen mit heller Kehle und dunkler Fleckenkette */
{
  const ob = ["#5f4f3e", "#6e5d4a"], gem = [[strich([[1, .34], [.4, .48], [-.4, .42], [-.95, .25]], .09), "#cbc0a9", "#d8cfba"], [p => p.x < -1.9 && p.v > 0, "#8a5030", "#99603e"], [p => p.kx > -1.35 && p.ky > .02, "#57493a", "#665645"], [p => p.kx > -1.2 && p.ky > -.38, "#7c6a55", "#8a7862"]], unten = [[p => p.v > .15 + .15 * p.r, ...ob], [p => p.z > 1, "#b9a88f", "#c6b69e"], [immer, "#d3cabb", "#dfd8ca"]];
  const schwinge = schwingen({ HS: saum("#43382d", "#7a6853", .14), AS: saum("#473b2f", "#80705a", .16), TF: saum("#4a3e32", "#83725c", .16), ST: (i) => i < 1 ? { c: "#3d322a" } : spitze("#a05a32", "#2c2521", .5), x: ob }, { x: "#cfc2ad", ST: "#a5673f" });
  const h = p => p.y - p.x * .30;                                                                    // Höhe quer zur Brust, damit die Bänder schräg liegen
  art("blaukehlchen", nach(ARTEN.gartenrotschwanz, 1, {
    name: "Blaukehlchen", latein: "Luscinia svecica", laenge: 14, schwinge, bein: { farbe: "#3a332f", hoseFarbe: "#cfc4b2" }, bilder: wippend(16, 42),
    farbe: zonen([...gem, [p => Math.hypot((p.x - 2.35) / .62, (p.y - 5.75) / .5) < 1 && p.z < 1.05, "#e6e8ea", "#f2f3f3"], [p => p.x > .2 && p.v < .42 && h(p) > 4.72, "#1f5fb0", "#2f78c9", { glanz: .5 }], [p => p.x > .2 && p.v < .42 && h(p) > 4.42, "#17181c", "#25262b"], [p => p.x > .2 && p.v < .4 && h(p) > 4.24, "#dcd9d2", "#e8e5de"], [p => p.x > .2 && p.v < .36 && h(p) > 3.72, "#a6542c", "#b5633a"], ...unten], .5),
  }));
  art("blaukehlchen-w", { ...ARTEN.blaukehlchen, name: "Blaukehlchen, Weibchen", farbe: zonen([...gem, [strich([[.75, -.45], [.25, -.8], [-.15, -1.35], [-.1, -2.0]], .15), "#2f2a27", "#3e3733"], [p => p.x > .8 && p.v < .3 && h(p) > 4.42 && h(p) < 4.95 + p.r * .3, "#3a332f", "#5a5a6a"], [p => p.x > .3 && p.v < .35 && h(p) > 4.6, "#d9d0bf", "#e5ddcd"], ...unten], .5) });
}
