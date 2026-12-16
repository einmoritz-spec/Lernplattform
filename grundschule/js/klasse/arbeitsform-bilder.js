/* Bilder für das Klassenwerkzeug Arbeitsform: ein einheitlicher, flacher Piktogramm-Stil.
   Gestaltungsregeln (Piktogramme für Kinder): auf das Wesentliche reduziert, ohne Text verständlich, klare Formen,
   keine schweren Konturen, je Bereich eine Farbfamilie, jedes Bild auf einem hellen Kreis.
   Lautstärke zusätzlich mit Stufenanzeige (0–3 Balken), damit Kinder die Stufe auf einen Blick erkennen. */
(() => {
  const F = {
    haut: ["#f6d3b5", "#e8b58c", "#c98f62", "#8f5c3c"],
    haar: ["#3b2a22", "#7a4a2a", "#d6a23f", "#1f1a17", "#b5542f"],
    hemd: ["#5f93ee", "#f08a78", "#55bd86", "#f3bd4a", "#a68ae6", "#4bb3cc"],
    tisch: "#e6bf92", tischKante: "#cf9f6c", augen: "#2a2f37", papier: "#ffffff",
  };
  const BEREICH = { sozial: ["#e6eefc", "#5f93ee"], laut: ["#fdf1d8", "#eba72e"], weiter: ["#e2f4ea", "#43a874"] };
  const n = v => +v.toFixed(2);
  const rund = (x, y, b, h, r, f, extra = "") => `<rect x="${n(x)}" y="${n(y)}" width="${n(b)}" height="${n(h)}" rx="${r}" fill="${f}"${extra}/>`;
  const kreis = (x, y, r, f, extra = "") => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}"${extra}/>`;
  let nr = 0;
  const svg = (bereich, inhalt) => { const id = "klb" + (++nr);
    return `<svg viewBox="0 0 120 120" aria-hidden="true" style="stroke:none"><defs><clipPath id="${id}"><circle cx="60" cy="60" r="57"/></clipPath></defs>${kreis(60, 60, 57, BEREICH[bereich][0])}<g clip-path="url(#${id})">${inhalt}</g></svg>`; };

  /* Kind von vorn: Körper (Schultern), Kopf, Frisur, Augen (blick: -1 links, 0 geradeaus, 1 rechts) */
  function kind(x, y, s, { haut = 0, haar = 0, hemd = 0, frisur = "kurz", blick = 0, mund = "", gross = false } = {}) {
    const h = F.haut[haut], hr = F.haar[haar], sh = F.hemd[hemd];
    let o = `<g transform="translate(${n(x)} ${n(y)}) scale(${s})">`;
    if (frisur === "lang") o += `<path d="M-14 -11 Q-15 -27 0 -27 Q15 -27 14 -11 V5 Q7 8 0 8 Q-7 8 -14 5Z" fill="${hr}"/>`;
    if (frisur === "dutt") o += kreis(0, -26, 6.5, hr);
    o += gross ? `<path d="M-22 40 V14 Q-22 1 -8 1 H8 Q22 1 22 14 V40Z" fill="${sh}"/>` : `<path d="M-21 27 V13 Q-21 1 -8 1 H8 Q21 1 21 13 V27Z" fill="${sh}"/>`;
    o += `<path d="M-5 1 Q0 6 5 1Z" fill="${h}" opacity=".9"/>`;
    o += kreis(0, -11, 12.5, h);
    if (frisur === "zopf") o += kreis(13.5, -19, 5.2, hr);
    o += `<path d="M-12.9 -9.5 Q-14 -25 0 -25 Q14 -25 12.9 -9.5 Q10 -17 2 -17.5 Q-6 -18 -9.5 -13 Q-11 -11.5 -12.9 -9.5Z" fill="${hr}"/>`;
    const bx = blick * 1.4;
    o += kreis(-4.6 + bx, -9.5, 1.7, F.augen) + kreis(4.6 + bx, -9.5, 1.7, F.augen);
    o += `<ellipse cx="-7.5" cy="-5" rx="2.3" ry="1.4" fill="#f08a78" opacity=".28"/><ellipse cx="7.5" cy="-5" rx="2.3" ry="1.4" fill="#f08a78" opacity=".28"/>`;
    if (mund) o += mund;
    return o + "</g>";
  }
  /* Kind von hinten (für Gruppen und Tafel): nur Haare und Schultern */
  function hinten(x, y, s, { haar = 0, hemd = 0, frisur = "kurz" } = {}) {
    let o = `<g transform="translate(${n(x)} ${n(y)}) scale(${s})">`;
    o += `<path d="M-21 27 V13 Q-21 1 -8 1 H8 Q21 1 21 13 V27Z" fill="${F.hemd[hemd]}"/>`;
    o += kreis(0, -11, 13, F.haar[haar]);
    if (frisur === "lang") o += `<path d="M-13 -11 Q-13 6 0 7 Q13 6 13 -11Z" fill="${F.haar[haar]}"/>`;
    if (frisur === "zopf") o += kreis(0, 4, 4.5, F.haar[haar]);
    return o + "</g>";
  }
  /* Kind von oben (Sitzkreis): Schultern als Bogen, Kopf mit Haaren */
  function oben(x, y, winkel, { haar = 0, hemd = 0 } = {}) {
    return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(winkel)})"><rect x="-13" y="-6.5" width="26" height="13" rx="6.5" fill="${F.hemd[hemd]}"/>${kreis(0, 0, 7.8, F.haar[haar])}</g>`;
  }
  const tisch = (x1, x2, y, tiefe = 7) => rund(x1, y, x2 - x1, tiefe + 9, 4, F.tischKante) + rund(x1, y, x2 - x1, tiefe, 4, F.tisch);
  const blatt = (x, y, w, h, dreh = 0) => `<g transform="rotate(${dreh} ${n(x + w / 2)} ${n(y + h / 2)})">${rund(x, y, w, h, 1.6, F.papier)}<path d="M${n(x + 3)} ${n(y + 3)}h${n(w - 6)}M${n(x + 3)} ${n(y + 5.4)}h${n(w - 9)}" stroke="#c9d3e3" stroke-width="1" stroke-linecap="round"/></g>`;
  const stift = (x, y, laenge, dreh) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${dreh})">${rund(0, -2.2, laenge, 4.4, 1.6, "#f3bd4a")}<path d="M${laenge} -2.2 L${laenge + 5} 0 L${laenge} 2.2Z" fill="#f1d9b4"/><path d="M${laenge + 3.4} -.7 L${laenge + 5} 0 L${laenge + 3.4} .7Z" fill="#3a3f47"/>${rund(-2.5, -2.2, 3, 4.4, 1.2, "#f08a78")}</g>`;
  /* Gesicht für die Lautstärke-Bilder und Stufenanzeige (0–3) */
  const gesicht = mund => kreis(60, 50, 31, "#ffd36a") + kreis(60, 50, 31, "none", ` stroke="#f2bd45" stroke-width="2.5"`)
    + kreis(49, 45, 3.1, F.augen) + kreis(71, 45, 3.1, F.augen)
    + `<ellipse cx="42.5" cy="54" rx="4.6" ry="2.8" fill="#f08a78" opacity=".33"/><ellipse cx="77.5" cy="54" rx="4.6" ry="2.8" fill="#f08a78" opacity=".33"/>` + mund;
  /* Stufenanzeige wie ein Lautstärke-Symbol: drei Balken, gefüllt bis zur Stufe */
  const stufe = k => [0, 1, 2].map(i => rund(48.5 + i * 8.5, 106 - (i + 1) * 4.5, 6, (i + 1) * 4.5 + 2, 2, i < k ? BEREICH.laut[1] : "#efdcb0")).join("");
  /* Sprechblase mit Spitze nach unten links/rechts; inhalt: Punkte oder Linien */
  const blase = (x, y, w, h, spitze, inhalt = "punkte", f = "#ffffff") => {
    const sx = spitze === "links" ? x + w * .22 : x + w * .78, d = spitze === "links" ? -5 : 5;
    let o = rund(x, y, w, h, h / 2.4, f) + `<path d="M${n(sx - 4)} ${n(y + h - 1)} L${n(sx + d)} ${n(y + h + 7)} L${n(sx + 5)} ${n(y + h - 1)}Z" fill="${f}"/>`;
    if (inhalt === "punkte") o += [-1, 0, 1].map(i => kreis(x + w / 2 + i * w * .2, y + h / 2, Math.min(2.4, h * .12), "#9aa6bd")).join("");
    if (inhalt === "linien") o += `<path d="M${n(x + 7)} ${n(y + h * .38)}h${n(w - 14)}M${n(x + 7)} ${n(y + h * .66)}h${n(w - 22)}" stroke="#9aa6bd" stroke-width="2.4" stroke-linecap="round"/>`;
    return o;
  };
  /* kleine Stufenanzeige unten (0–3 Balken) als weißes Schild */
  const schild = k => rund(41, 96, 38, 16, 8, "#ffffff") + [0, 1, 2].map(i => rund(51 + i * 7, 108 - (i + 1) * 3, 4.6, (i + 1) * 3, 1.4, i < k ? BEREICH.laut[1] : "#ead7aa")).join("");
  const arm = (x1, y1, x2, y2, f, b = 6) => `<path d="M${n(x1)} ${n(y1)} L${n(x2)} ${n(y2)}" stroke="${f}" stroke-width="${b}" stroke-linecap="round"/>`;
  const MUND_AUF = `<ellipse cx="0" cy="-3.2" rx="3" ry="2.5" fill="#8a3b2e"/>`, MUND_LACH = `<path d="M-3.6 -4.6 Q0 0 3.6 -4.6Z" fill="#8a3b2e"/>`;
  const welle = (x, y, r, f) => `<path d="M${x} ${y - r} A${r} ${r} 0 0 1 ${x} ${y + r}" fill="none" stroke="${f}" stroke-width="3.2" stroke-linecap="round"/>`;

  const BILDER = {
    /* ---------- Sozialform ---------- */
    einzel: ["Einzel­arbeit", "sozial", svg("sozial",
      kind(60, 54, 1.25, { haut: 0, haar: 1, hemd: 0, frisur: "kurz" }) + tisch(22, 98, 84) + blatt(42, 79, 26, 10, -4) + stift(66, 82, 18, -32)
      + kreis(70, 84, 4.2, F.haut[0]))],
    partner: ["Partner­arbeit", "sozial", svg("sozial",
      kind(37, 56, 1.05, { haut: 1, haar: 0, hemd: 1, frisur: "lang", blick: 1 }) + kind(83, 56, 1.05, { haut: 0, haar: 2, hemd: 2, frisur: "kurz", blick: -1 })
      + tisch(12, 108, 84) + blatt(47, 79, 26, 10, 3))],
    gruppe: ["Gruppen­arbeit", "sozial", svg("sozial",
      kind(36, 46, .86, { haut: 2, haar: 3, hemd: 3, frisur: "kurz", blick: 1 }) + kind(60, 42, .86, { haut: 0, haar: 4, hemd: 4, frisur: "zopf" }) + kind(84, 46, .86, { haut: 1, haar: 1, hemd: 5, frisur: "lang", blick: -1 })
      + tisch(14, 106, 66, 14) + blatt(30, 69, 22, 8, -6) + blatt(66, 70, 22, 8, 5)
      + hinten(40, 98, .95, { haar: 0, hemd: 0 }) + hinten(80, 98, .95, { haar: 2, hemd: 1, frisur: "zopf" }))],
    kreis: ["Sitz­kreis", "sozial", svg("sozial",
      kreis(60, 60, 25, "#cfdcf8") + `<path d="M60 47 l3.4 7 7.6 1 -5.5 5.3 1.3 7.6 -6.8 -3.6 -6.8 3.6 1.3 -7.6 -5.5 -5.3 7.6 -1z" fill="#ffffff" opacity=".75"/>`
      + Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2 - Math.PI / 2, x = 60 + Math.cos(a) * 34, y = 60 + Math.sin(a) * 34; return oben(x, y, a * 180 / Math.PI + 90, { haar: i % 5, hemd: i % 6 }); }).join(""))],
    plenum: ["Klassen\u00adgespräch", "sozial", svg("sozial",
      rund(46, 16, 58, 32, 5, "#3f6f5c") + rund(49.5, 19.5, 51, 25, 3.5, "#4c8370") + `<path d="M56 27h22M56 35h32" stroke="#e9f3ee" stroke-width="2.4" stroke-linecap="round"/>`
      + kind(26, 62, 1.1, { gross: true, haut: 1, haar: 1, hemd: 4, frisur: "dutt", blick: 1, mund: MUND_LACH })
      + blase(60, 52, 24, 14, "links", "punkte", "#ffffff")
      + hinten(58, 104, .82, { haar: 0, hemd: 0 }) + arm(96, 92, 100, 66, F.hemd[1], 5.5) + kreis(100.5, 63, 4.2, F.haut[2]) + hinten(92, 102, .82, { haar: 3, hemd: 1, frisur: "zopf" }))],
    /* ---------- Lautstärke (Stimmstufen 0–3) ---------- */
    stille: ["Stille", "laut", svg("laut",
      kind(60, 70, 1.45, { haut: 0, haar: 2, hemd: 3, frisur: "kurz" })
      + `<path d="M50 66 h20" stroke="${F.augen}" stroke-width="2.6" stroke-linecap="round"/>`
      + rund(52.5, 74, 15, 17, 7, "#eebf99") + rund(57.2, 59.5, 5.6, 18, 2.8, "#eebf99") + rund(58.2, 60.5, 3.6, 3.4, 1.7, "#f8e2d0")
      + `<path d="M80 44 q6 -3 7 -9 M82 53 q8 -1 12 -6" stroke="${BEREICH.laut[1]}" stroke-width="2.8" stroke-linecap="round" fill="none"/>` + schild(0))],
    fluestern: ["Flüstern", "laut", svg("laut",
      kind(40, 76, 1.25, { haut: 1, haar: 0, hemd: 1, frisur: "lang", blick: 1 }) + kind(86, 78, 1.25, { haut: 0, haar: 2, hemd: 5, frisur: "kurz", mund: MUND_LACH })
      + arm(58, 86, 55, 74, F.hemd[1], 7) + `<ellipse cx="55.5" cy="67" rx="4.2" ry="7" fill="#e2ab80"/>`
      + kreis(70.6, 64.5, 3, "#f0c39e")
      + [[60.5, 63.5, 1.3], [63.6, 62.3, 1.6], [66.8, 61.6, 1.9]].map(([x, y, r]) => kreis(x, y, r, BEREICH.laut[1])).join("") + schild(1))],
    leise: ["Leise sprechen", "laut", svg("laut",
      kind(36, 72, 1.02, { haut: 2, haar: 3, hemd: 2, frisur: "kurz", blick: 1, mund: MUND_AUF }) + kind(84, 72, 1.02, { haut: 0, haar: 4, hemd: 4, frisur: "zopf", blick: -1, mund: MUND_LACH })
      + tisch(12, 108, 90) + blase(20, 22, 30, 17, "rechts") + blase(70, 28, 30, 17, "links") + schild(2))],
    vortrag: ["Laut und deutlich", "laut", svg("laut",
      kind(36, 64, 1.18, { haut: 1, haar: 1, hemd: 0, frisur: "kurz", blick: 1, mund: MUND_AUF }) + rund(46, 66, 15, 19, 2, F.papier, ` transform="rotate(8 53 75)"`) + kreis(47, 76, 3.6, F.haut[1])
      + blase(56, 16, 48, 26, "links", "linien") + welle(102, 60, 5, BEREICH.laut[1]) + welle(102, 60, 10, BEREICH.laut[1])
      + hinten(70, 104, .74, { haar: 2, hemd: 3 }) + hinten(93, 100, .74, { haar: 0, hemd: 1, frisur: "zopf" }) + schild(3))],
    /* ---------- Weiteres ---------- */
    melden: ["Melden", "weiter", svg("weiter",
      kind(54, 70, 1.25, { haut: 0, haar: 4, hemd: 2, frisur: "zopf", blick: 1 })
      + `<path d="M74 80 Q80 56 80 34" stroke="${F.hemd[2]}" stroke-width="10" stroke-linecap="round" fill="none"/>`
      + `<path d="M74 34 V19 Q74 13 80 13 Q86 13 86 19 V34 Z" fill="${F.haut[0]}"/><path d="M74 27 Q69 25 69.5 21 Q70.5 18 74 21" fill="${F.haut[0]}"/>`
      + `<path d="M77.8 14 v8 M82.2 14 v8" stroke="#e2b893" stroke-width="1.2" stroke-linecap="round"/>`
      + `<path d="M93 22 l6 -4 M95 33 l7 0 M90 12 l3 -6" stroke="${BEREICH.weiter[1]}" stroke-width="3" stroke-linecap="round"/>`)],
    zuhoeren: ["Zuhören", "weiter", svg("weiter",
      kind(32, 64, 1.12, { gross: true, haut: 0, haar: 1, hemd: 4, frisur: "dutt", blick: 1, mund: MUND_AUF })
      + `<path d="M52 50 q4 6 0 12 M58 46 q7 10 0 20 M64 42 q10 14 0 28" fill="none" stroke="${BEREICH.weiter[1]}" stroke-width="3" stroke-linecap="round"/>`
      + kind(91, 78, 1.18, { haut: 2, haar: 3, hemd: 2, frisur: "kurz", blick: -1 })
      + arm(80, 88, 75, 74, F.hemd[2], 6.5) + `<ellipse cx="74" cy="66" rx="4" ry="7.2" fill="#b07a4f" transform="rotate(-12 74 66)"/>`)],
    schauen: ["Nach vorn schauen", "weiter", svg("weiter",
      rund(46, 14, 58, 34, 5, "#3f6f5c") + rund(49.5, 17.5, 51, 27, 3.5, "#4c8370") + `<path d="M57 26h20M57 35h32" stroke="#e9f3ee" stroke-width="2.4" stroke-linecap="round"/>`
      + rund(14, 80, 96, 10, 4, F.tisch) + rund(14, 86, 96, 8, 3, F.tischKante)
      + `<path d="M34 70 L54 70 L100 48 L50 48 Z" fill="${BEREICH.weiter[1]}" opacity=".16"/>`
      + `<path d="M46 66 L72 52" stroke="${BEREICH.weiter[1]}" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="1 6.5"/><path d="M71 47.5 L78.5 49.5 L74.5 56" fill="none" stroke="${BEREICH.weiter[1]}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`
      + hinten(44, 100, 1.2, { haar: 4, hemd: 0, frisur: "zopf" }) + hinten(88, 104, .9, { haar: 0, hemd: 2 }))],
    aufraeumen: ["Auf\u00adräumen", "weiter", svg("weiter",
      rund(66, 24, 40, 76, 4, F.tischKante) + rund(69.5, 27.5, 33, 30, 2.5, "#f4e6d4") + rund(69.5, 61, 33, 35.5, 2.5, "#f4e6d4")
      + rund(72, 33, 6, 24.5, 1.5, F.hemd[0]) + rund(78.5, 36, 6, 21.5, 1.5, F.hemd[3]) + `<rect x="85" y="31" width="6" height="26" rx="1.5" fill="${F.hemd[4]}" opacity=".18" stroke="${F.hemd[4]}" stroke-width="1.2" stroke-dasharray="2 2"/>` + rund(92.5, 34, 6, 23.5, 1.5, F.hemd[2])
      + rund(72, 75, 28, 21.5, 3, "#7fbf9b") + rund(72, 75, 28, 6, 3, "#5aa880")
      + kind(30, 80, 1.1, { haut: 0, haar: 1, hemd: 1, frisur: "lang", blick: 1, mund: MUND_LACH })
      + arm(42, 86, 50, 72, F.hemd[1], 5.5) + rund(48, 56, 7, 20, 1.5, F.hemd[4], ` transform="rotate(14 51.5 66)"`) + kreis(51, 71, 3.6, F.haut[0])
      + `<path d="M54 50 Q66 34 82 38" fill="none" stroke="${BEREICH.weiter[1]}" stroke-width="2.8" stroke-linecap="round"/><path d="M77 33.5 L83 38 L77.5 42.5" fill="none" stroke="${BEREICH.weiter[1]}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`)],
  };
  window.KL_BILDER = BILDER;
})();
