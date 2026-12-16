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
  function kind(x, y, s, { haut = 0, haar = 0, hemd = 0, frisur = "kurz", blick = 0, mund = "" } = {}) {
    const h = F.haut[haut], hr = F.haar[haar], sh = F.hemd[hemd];
    let o = `<g transform="translate(${n(x)} ${n(y)}) scale(${s})">`;
    if (frisur === "lang") o += `<path d="M-14 -11 Q-15 -27 0 -27 Q15 -27 14 -11 V5 Q7 8 0 8 Q-7 8 -14 5Z" fill="${hr}"/>`;
    o += `<path d="M-21 27 V13 Q-21 1 -8 1 H8 Q21 1 21 13 V27Z" fill="${sh}"/>`;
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
    plenum: ["Klassen­gespräch", "sozial", svg("sozial",
      rund(24, 22, 72, 42, 6, "#3f6f5c") + rund(28, 26, 64, 34, 4, "#4c8370") + `<path d="M36 36h26M36 44h38M36 52h18" stroke="#e9f3ee" stroke-width="2.6" stroke-linecap="round"/>` + rund(55, 64, 10, 4, 1.5, "#2f5547")
      + hinten(30, 92, .9, { haar: 1, hemd: 2 }) + hinten(60, 96, .95, { haar: 3, hemd: 0, frisur: "zopf" }) + hinten(90, 92, .9, { haar: 2, hemd: 3, frisur: "lang" }))],
    /* ---------- Lautstärke (Stimmstufen 0–3) ---------- */
    stille: ["Stille", "laut", svg("laut",
      gesicht(`<path d="M50 62 h20" stroke="${F.augen}" stroke-width="3" stroke-linecap="round"/>` + rund(56.6, 52, 6.8, 26, 3.4, F.haut[1]) + rund(57.6, 53.2, 4.8, 3.6, 1.8, "#f7dfca") + `<rect x="51" y="74" width="18" height="14" rx="6" fill="${F.haut[1]}"/>`)
      + stufe(0))],
    fluestern: ["Flüstern", "laut", svg("laut",
      gesicht(`<ellipse cx="60" cy="62" rx="3.6" ry="3" fill="#8a3b2e"/>`) + welle(95, 50, 5, BEREICH.laut[1])
      + stufe(1))],
    leise: ["Leise sprechen", "laut", svg("laut",
      gesicht(`<path d="M52 59 Q60 69 68 59Z" fill="#8a3b2e"/>`) + welle(95, 50, 5, BEREICH.laut[1]) + welle(95, 50, 10, BEREICH.laut[1])
      + stufe(2))],
    vortrag: ["Laut und deutlich", "laut", svg("laut",
      gesicht(`<path d="M49 57 Q60 75 71 57Z" fill="#8a3b2e"/><path d="M53.5 65.5 Q60 71 66.5 65.5 Q60 62 53.5 65.5Z" fill="#f08a78"/>`) + welle(95, 50, 5, BEREICH.laut[1]) + welle(95, 50, 10, BEREICH.laut[1]) + welle(95, 50, 15, BEREICH.laut[1])
      + stufe(3))],
    /* ---------- Weiteres ---------- */
    melden: ["Melden", "weiter", svg("weiter",
      kind(54, 70, 1.25, { haut: 0, haar: 4, hemd: 2, frisur: "zopf", blick: 1 })
      + `<path d="M74 80 Q80 56 80 34" stroke="${F.hemd[2]}" stroke-width="10" stroke-linecap="round" fill="none"/>`
      + `<path d="M74 34 V19 Q74 13 80 13 Q86 13 86 19 V34 Z" fill="${F.haut[0]}"/><path d="M74 27 Q69 25 69.5 21 Q70.5 18 74 21" fill="${F.haut[0]}"/>`
      + `<path d="M77.8 14 v8 M82.2 14 v8" stroke="#e2b893" stroke-width="1.2" stroke-linecap="round"/>`
      + `<path d="M93 22 l6 -4 M95 33 l7 0 M90 12 l3 -6" stroke="${BEREICH.weiter[1]}" stroke-width="3" stroke-linecap="round"/>`)],
    zuhoeren: ["Zuhören", "weiter", svg("weiter",
      kind(52, 64, 1.35, { haut: 1, haar: 0, hemd: 5, frisur: "kurz", blick: 1 }) + kreis(71, 50, 6.5, F.haut[1]) + `<path d="M66 44 q5 -3 9 1" stroke="${F.haut[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>`
      + `<path d="M84 44 q5 6 0 12 M91 39 q9 11 0 22 M98 34 q13 16 0 32" fill="none" stroke="${BEREICH.weiter[1]}" stroke-width="3.2" stroke-linecap="round"/>`)],
    schauen: ["Nach vorn schauen", "weiter", svg("weiter",
      `<path d="M20 60 Q60 22 100 60 Q60 98 20 60Z" fill="#ffffff"/>` + kreis(60, 60, 17, "#5aa9c9") + kreis(60, 60, 8.5, F.augen) + kreis(64, 55, 3.6, "#ffffff")
      + `<path d="M20 60 Q60 22 100 60" fill="none" stroke="${F.augen}" stroke-width="3.4" stroke-linecap="round"/>`
      + `<path d="M34 39 l-5 -7 M60 31 v-9 M86 39 l5 -7" stroke="${F.augen}" stroke-width="3" stroke-linecap="round"/>`)],
    aufraeumen: ["Auf­räumen", "weiter", svg("weiter",
      rund(36, 30, 20, 26, 2.5, F.hemd[0], ` transform="rotate(-14 46 43)"`) + `<path d="M40 30 v24" stroke="#4778cf" stroke-width="2.4" transform="rotate(-14 46 43)"/>`
      + kreis(74, 42, 11, F.hemd[1]) + `<path d="M63.5 42 h21 M74 31 q5 11 0 22" stroke="#ffffff" stroke-width="2" fill="none"/>` + stift(52, 58, 22, 8)
      + `<path d="M26 62 H94 L89 99 Q88.5 103 84 103 H36 Q31.5 103 31 99Z" fill="#7fbf9b"/>` + rund(24, 58, 72, 10, 4, "#5aa880")
      + `<path d="M50 80 h20" stroke="#4e9b73" stroke-width="3" stroke-linecap="round"/>` + `<path d="M97 22 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="${F.hemd[3]}"/>`)],
  };
  window.KL_BILDER = BILDER;
})();
