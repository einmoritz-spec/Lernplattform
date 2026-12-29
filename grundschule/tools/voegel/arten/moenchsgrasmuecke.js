/* braucht: gartenrotschwanz */
/* Mönchsgrasmücke. 14 cm, Spannweite 22 cm. Schlicht grau mit schwarzer Kappe, Weibchen mit rotbrauner Kappe */
{
  const kleid = (a, b, r) => zonen([[p => p.ky > .30 && p.kx > -.98, a, b], [p => p.kx > -1.3 && p.ky > -.35, "#8d918f", "#9b9f9c"], [p => p.v > .15 + .15 * p.r, ...r], [p => p.ky > -1.5 && p.kx > -.6, "#b4b5b0", "#c1c2bc"], [p => p.z > .95 || p.x > 1.2, "#a5a59e", "#b2b2aa"], [immer, "#cbcac2", "#d8d7d0"]]);
  art("moenchsgrasmuecke", nach(ARTEN.gartenrotschwanz, 1, {
    name: "Mönchsgrasmücke", latein: "Sylvia atricapilla", laenge: 14, bein: { farbe: "#5b6066", hoseFarbe: "#b9b8b0" }, bilder: undefined, farbe: kleid("#161719", "#26282b", ["#6f716a", "#7e8078"]),
    schwinge: schwingen({ HS: saum("#45443f", "#77766c", .12), AS: saum("#4a4943", "#7f7e73", .14), TF: saum("#4b4a44", "#85847a", .16), ST: saum("#4c4b46", "#6d6c64", .1), x: ["#6f716a", "#7e8078"] }, { x: "#cac9c2" }), schwanz: { winkel: 24 },
  }));
  art("moenchsgrasmuecke-w", { ...ARTEN.moenchsgrasmuecke, name: "Mönchsgrasmücke, Weibchen", farbe: kleid("#6b3f29", "#7b4c34", ["#75705f", "#847e6c"]) });
}
