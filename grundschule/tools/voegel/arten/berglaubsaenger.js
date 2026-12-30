/* braucht: zilpzalp */
/* Berglaubsänger. 10,5 bis 11,5 cm, Spannweite 18 cm. Unterseite seidig weiß bis zur Kehle, Kopf und Rücken matt graugrün, helles Gesicht ohne deutlichen Streif,
   Schwingen, Schwanzränder und Bürzel gelbgrün, Schirmfedern hell gesäumt */
art("berglaubsaenger", abart(ARTEN.zilpzalp, {
  name: "Berglaubsänger", latein: "Phylloscopus bonelli", laenge: 11, groesse: 38, singt: true,
  bein: { ...ARTEN.zilpzalp.bein, farbe: "#7d6452", hoseFarbe: "#e2e1d6" },
  schnabel: { ...ARTEN.zilpzalp.schnabel, farbe: (t, h) => h > .5 ? M("#6d5747", "#5d4a3d", t) : M("#dba57e", "#b98660", t) },
  fluegel: { ...ARTEN.zilpzalp.fluegel, spitze: [ARTEN.zilpzalp.fluegel.spitze[0] * 1.12, ARTEN.zilpzalp.fluegel.spitze[1] * .95], schirm: .62 },
  farbe: zonen([
    [p => p.s > .64 && p.kx > -1.5 - .3 * p.r && p.ky > -1.2, "#eeeeea", "#fbfbf8", p => { /* Kopf ohne harte Grenzen: oben matt graubraun, um das Auge heller, zur Kehle weiß */
      const [ax, ay] = ARTEN.zilpzalp.auge.ort, d = Math.hypot(p.kx - ax, p.ky - ay), hinten = weich(-.35, -1.25, p.kx), o = M("#776f55", "#867e63", p.w);
      let c = M(M("#f0f0ec", "#fafaf7", p.w), M("#a39b80", "#b1a98f", p.w), weich(-.85, -.10, p.ky + .20 * p.kx)); c = M(c, o, Math.max(weich(.12, .50, p.ky), hinten * weich(-1.1, -.5, p.ky)));
      c = M(c, "#8d8469", .5 * weich(.14, .04, Math.abs(p.ky - ay)) * weich(-.95, -.55, p.kx) * weich(ax - .2, ax - .4, p.kx)); return { c: M(c, "#e2dfd0", .75 * weich(.30, .20, d)), b: .3 }; }],
    [p => p.x < -1.7 && p.v > -.1, "#989a48", "#a6a856"],
    [p => p.v > .18 + .12 * p.r && !(p.s > .60 && p.ky < .10 && p.kx > -.9), "#777257", "#858065"],
    [immer, "#eeeeea", "#fbfbf8", { l: 1.2, b: .3 }]], .5),
  schwinge: schwingen({ HS: saum("#4a4837", "#a0a83c", .16), AS: saum("#4b4938", "#aab040", .22), TF: saum("#4c4838", "#cfccb2", .18), GD: saum("#5b583f", "#a0a350", .18), MD: ["#747050", "#807c5a"], KD: ["#7d7955", "#8a8560"], SF: ["#79745a", "#868167"], ST: saum("#4c4937", "#9da23f", .16), x: ["#747050", "#827e5c"] }, { x: "#e9e79c" }),
  bilder: undefined,
}));
