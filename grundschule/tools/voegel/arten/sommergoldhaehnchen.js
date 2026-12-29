/* braucht: wintergoldhaehnchen */
/* Sommergoldhähnchen. 9 cm, Spannweite 15 cm. So winzig wie das Wintergoldhähnchen, aber mit weißem Überaugenstreif, schwarzem Augenstrich, orangem Scheitel
   zwischen schwarzen Streifen, goldbronzenem Schulterfleck, sattgrünem Rücken und fast weißer Unterseite */
{
  const a = ARTEN.wintergoldhaehnchen;
  art("sommergoldhaehnchen", abart(a, {
    name: "Sommergoldhähnchen", latein: "Regulus ignicapilla", laenge: 9,
    farbe: zonen([
      [p => p.ky > .66 && p.kx > -1.0 && p.kx < .85 && p.kz < .30, "#e6691a", "#f28a1e", { glanz: .5 }],
      [p => p.ky > .50 && p.kx > -1.15 && p.kx < .92 && p.kz < .62, "#121313", "#202222"],
      [strich([[1.0, .40], [.55, .46], [.0, .42], [-.55, .28]], .11), "#f2f2ec", "#ffffff", { l: .75 }],
      [strich([[1.05, -.02], [.45, .08], [-.20, .02], [-.62, -.10]], .11), "#141514", "#222322", { l: .75 }],
      [strich([[.82, -.34], [.46, -.22], [.05, -.30]], .09), "#e4e5de", "#efefe8", { l: .75 }],
      [strich([[.95, -.46], [.55, -.50], [.15, -.60]], .07), "#2e2f2a", "#3b3c36", { l: .75 }],
      [p => p.s > .55 && p.s < .76 + .03 * p.r && p.v > -.18 && p.v < .42 && p.x < 1.4, "#b4901f", "#cba22e", { glanz: .35 }],
      [p => p.v > .16 + .15 * p.r && p.ky < .7, "#667a26", "#77892f"],
      [p => p.kx > -1.3 && p.ky > -.45 && p.kx < .1, "#8d927f", "#9a9f8b"],
      [immer, "#dcddd4", "#e9eae2", { l: 1.4, b: .28 }]], .5),
  }));
}
