/* braucht: gartenbaumlaeufer */
/* Waldbaumläufer. 12,5 cm, Spannweite 19 cm. Wie der Gartenbaumläufer, aber wärmer braun mit helleren Tropfen, langem breitem weißem Überaugenstreif,
   rein weißer Unterseite, rostigem Bürzel und etwas kürzerem Schnabel */
art("waldbaumlaeufer", abart(ARTEN.gartenbaumlaeufer, {
  name: "Waldbaumläufer", latein: "Certhia familiaris",
  schnabel: { ...ARTEN.gartenbaumlaeufer.schnabel, laenge: ARTEN.gartenbaumlaeufer.schnabel.laenge * .84, bogen: -.13 },
  farbe: zonen([
    [strich([[1.0, .34], [.45, .50], [-.25, .48], [-.8, .30], [-1.25, .12]], .15), "#efede4", "#faf9f2", { l: .8 }],
    [p => p.kx > -1.3 && p.ky > -.12, "#6a4a30", "#80603f", p => p.w > .45 ? { muster: ["#e2d6bd", 1, .24] } : {}],
    [p => p.x < -1.7 && p.v > .15, "#a8713f", "#b88250"],
    [p => p.v > .24, "#6d4c31", "#866241", p => ({ muster: [p.w > .3 ? "#e6dcc4" : "#2e2016", p.w > .3 ? 4 : 1, p.w > .3 ? .3 : .3] })],
    [p => p.x < -2.6, "#d8cdb6", "#e2d8c2"],
    [immer, "#eeede8", "#fbfaf6", { l: 1.15, b: .3 }]], .55),
  schwinge: schwingen({ HS: { c: t => t > .4 && t < .55 ? "#d5b684" : t > .93 ? "#e8ddc4" : "#46362a" }, AS: { c: t => t > .45 && t < .62 ? "#d5b684" : t > .92 ? "#e8ddc4" : "#46362a" }, TF: spitze("#57432f", "#cdbd9d", .86), GD: spitze("#533e2c", "#d8c8a6", .86), MD: spitze("#6b5036", "#d8c8a6", .82), ST: saum("#7d5c3c", "#a47e55", .1), x: ["#6d4c31", "#866241", { muster: ["#e2d6bd", 4, .28] }] }, { x: "#eceae2" }),
}));
/* Das Bild x1 (gereckt am Stamm) stammt vom großen Buntspecht; seine Mittellinie hier auf die Größe des Baumläufers bringen, sonst reißt der Hals auf */
{
  const a = ARTEN.waldbaumlaeufer, alt = a.bilder;
  a.bilder = function (l) { return alt.call(this, l).map(b => b.id === "x1" ? { ...b, haltung: { ...b.haltung, kette: b.haltung.kette.map(p => p && [p[0] * .52, p[1] * .52]) } } : b); };
}
