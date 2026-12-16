/* Piktogramme für die Tafelansicht des Klassenlebens (js/kl-tafel.js): eine Figur im Stil von Sport-Piktogrammen –
   runder Kopf, dicke runde Glieder, eine Farbe; Bewegungszeichen (Schwung, Klatschen, Pfeile) in der Akzentfarbe.
   Alle Zeichen auf 100 × 100. Farbe über CSS: .klf (Figur) = currentColor, .klf-a (Akzent) = var(--w). */
(() => {
  const G = 'stroke-linecap="round" stroke-linejoin="round" fill="none"';
  const svg = inhalt => `<svg class="klf" viewBox="0 0 100 100" aria-hidden="true">${inhalt}</svg>`;
  const kopf = (x, y, r = 8.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;
  const punkt = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;
  const glied = (d, w = 8) => `<path d="${d}" stroke="currentColor" stroke-width="${w}" ${G}/>`;
  const a = (d, w = 4.5) => `<path class="klf-a" d="${d}" stroke-width="${w}" ${G}/>`;
  const spitze = (x, y, winkel) => `<path class="klf-a" d="M0 0l-9 -6M0 0l-9 6" transform="translate(${x} ${y}) rotate(${winkel})" stroke-width="4.5" ${G}/>`;
  const boden = (y = 92) => `<path d="M8 ${y}H92" stroke="currentColor" stroke-width="3" opacity=".22" ${G}/>`;

  /* stehend von vorn: Kopf, Rumpf von hals bis 64, Arme und Beine frei */
  const vorn = (armL, armR, beine = "M46 64L43 92M54 64L57 92", ky = 17, hals = 31) => kopf(50, ky) + glied(`M50 ${hals}V64`) + glied(armL) + glied(armR) + glied(beine);
  /* stehend von der Seite (Blick nach rechts) */
  const seite = (arme, beine = "M42 62L37 92M42 62L48 92", k = [42, 17], rumpf = "M42 31V62") => kopf(...k) + glied(rumpf) + arme.map(d => glied(d)).join("") + glied(beine);
  /* sitzend von der Seite */
  const sitzt = arm => kopf(43, 18) + glied("M42 31L40 58H66V86") + glied(arm) + `<path d="M28 60V90M28 60h26" stroke="currentColor" stroke-width="3" opacity=".25" ${G}/>`;
  /* Pfeilspitze als gefülltes Dreieck (Spitze bei x|y, Richtung in Grad) und Strahlen um einen Punkt */
  const spitz = (x, y, grad, l = 13) => `<path class="klf-af" d="M0 0L${-l} ${-l * .62}L${-l} ${l * .62}z" transform="translate(${x} ${y}) rotate(${grad})"/>`;
  const strahlen = (x, y, r1, r2, winkel) => winkel.map(w => { const c = Math.cos(w * Math.PI / 180), s = Math.sin(w * Math.PI / 180); return `M${(x + r1 * c).toFixed(1)} ${(y + r1 * s).toFixed(1)}L${(x + r2 * c).toFixed(1)} ${(y + r2 * s).toFixed(1)}`; }).join("");
  /* Drehen: kleine Figur, zwei Bogenpfeile darum (wie das bekannte Dreh-Zeichen) */
  const drehFigur = `<g transform="translate(50 54) scale(.74) translate(-50 -52)"><g class="klf-dreh">${vorn("M43 37L33 52", "M57 37L67 52", "M46 62L44 86M54 62L56 86")}</g></g>`
    + a("M12 36A42 42 0 0 1 82 20", 5.5) + spitz(87, 25, 48) + a("M88 68A42 42 0 0 1 18 84", 5.5) + spitz(13, 79, 228);

  /* Hände als Umrisszeichnung: Form aus dicken Linien, erst dunkel (Rand), dann hell darüber – ergibt eine saubere Kontur */
  const form = (wege, w, rand = 4) => (rand ? wege.map(d => `<path d="${d}" stroke="currentColor" stroke-width="${w + 2 * rand}" ${G}/>`).join("") : "")
    + wege.map(d => `<path class="klf-h" d="${d}" stroke-width="${w}" ${G}/>`).join("");
  /* mehrere Teile zu einer Form mit gemeinsamer Kontur */
  const verein = teile => teile.map(([p, w]) => p.map(d => `<path d="${d}" stroke="currentColor" stroke-width="${w + 6.8}" ${G}/>`).join("")).join("") + teile.map(([p, w]) => form(p, w, 0)).join("");
  const TELLER = ["M-4 7H6", "M-3 15H4"];
  const hand = (x, y, rot, sp, kl) => `<g class="${kl}"><g transform="translate(${x} ${y}) rotate(${rot}) scale(${sp} 1)">${form(TELLER, 17)}${form(["M-10.5 -4V-24", "M-3.5 -7V-31", "M3.5 -7V-29", "M10.5 -4V-21", "M-12 10L-22 -3"], 5.4)}${form(TELLER, 17, 0)}</g></g>`;

  const profil = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})">${form(["M0 14V-18"], 22)}${form(["M10 14L20 -2"], 8.5)}${form(["M0 14V-18"], 22, 0)}<path d="M-4 -28V-15M3.5 -28V-15" stroke="currentColor" stroke-width="2.6" ${G}/></g>`;

  const F = {
    /* ---------- Klatsch-Yoga ---------- */
    /* zwei Hände von der Seite, die aufeinanderschlagen (wie das Klatsch-Emoji) */
    klatschen: svg(a("M14 30q-8 8-6 20", 4) + `<g class="klf-l">${profil(40, 58, -38)}</g><g class="klf-r">${profil(56, 66, -20)}</g>` + `<g class="klf-funke">${a("M66 18l4-10M78 27l9-6M83 41h11")}</g>`),
    /* Faust von vorn: der Daumen steht hoch, der Mittelfinger liegt quer davor und berührt ihn – gleich schnippt es */
    schnipsen: svg('<g transform="translate(7 6) scale(.86)"><path class="klf-hf" d="M28 47L25 39Q23 32 29 28L36 24Q42 21 45 26Q47 30 44 34" stroke="currentColor" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><path class="klf-hf" d="M25 45Q19 47 19 55V58Q19 66 24 72L34 84L37 97H64L62 86L69 80Q76 74 78 67L80 58L63 46L40 38Z" stroke="none"/><path fill="none" d="M25 45Q19 47 19 55V58Q19 66 24 72L34 84L37 97M64 97L62 86L69 80Q76 74 78 67L80 58" stroke="currentColor" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><g class="klf-finger"><path class="klf-hf" d="M25 48L49 32Q56 28 60 34Q62 40 57 43L34 58" stroke="currentColor" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/></g><path class="klf-hf" d="M64 52L63 31Q63 22 70 22Q78 22 78 31L77 45Q80 51 80 58" stroke="currentColor" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><path fill="none" d="M35 68L53 57Q59 54 62 59Q64 64 59 67M42 79L54 72Q59 70 61 74Q62 78 58 80" stroke="currentColor" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><g class="klf-funke"><path class="klf-a" fill="none" d="M53 16l-5-9M65 12l1-10M77 15l7-8" stroke-width="4.6" stroke-linecap="round"/></g></g>'),
    klatschenFigur: svg(seite(["M42 35L56 41L70 38", "M42 38L54 53L70 46"]) + punkt(71, 42, 5.5) + a("M80 30l5-5M84 42h8M80 54l5 5")),
    drehen: svg(drehFigur),
    sagen: n => svg(`<path d="M18 20h64a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H48L30 88V72H18a8 8 0 0 1-8-8V28a8 8 0 0 1 8-8z" stroke="currentColor" stroke-width="5.5" ${G}/>
      <text x="50" y="60" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="40" fill="currentColor">${n}</text>`),

    /* ---------- Pferderennen ---------- */
    galopp: svg(sitzt("M42 35L50 49L60 54") + a("M56 42l-2-6M64 44l2-6M60 41v-7", 3.5)),
    gerade: svg(sitzt("M42 35L50 49L60 54") + a("M56 42l-2-6M64 44l2-6M60 41v-7", 3.5) + a("M6 34h16M2 46h18M6 58h14")),
    rechts: svg(`<g transform="rotate(16 50 64)">${vorn("M43 37L36 54", "M57 37L64 54")}</g>` + a("M30 12C48 2 72 6 82 24") + spitze(82, 24, 62)),
    links: svg(`<g transform="rotate(-16 50 64)">${vorn("M43 37L36 54", "M57 37L64 54")}</g>` + a("M70 12C52 2 28 6 18 24") + spitze(18, 24, 118)),
    huerde: svg(kopf(50, 13) + glied("M50 27V54") + glied("M43 32L33 14") + glied("M57 32L67 14") + glied("M45 54L38 68L46 76M55 54L62 68L54 76") + a("M24 94V82M76 94V82M20 82h60")),
    bruecke: svg(vorn("M43 37L33 46L44 48", "M57 37L67 46L56 48") + punkt(45, 47, 4.5) + punkt(55, 47, 4.5) + a("M30 40l-7-3M30 50l-8 1M70 40l7-3M70 50l8 1", 4)),
    wasser: svg(`<circle cx="44" cy="44" r="30" stroke="currentColor" stroke-width="5.5" ${G}/><path d="M32 58q6 5 12 0" stroke="currentColor" stroke-width="5" ${G}/>`
      + glied("M44 52V82") + punkt(34, 38, 3.6) + punkt(54, 38, 3.6)
      + `<circle class="klf-a" cx="70" cy="58" r="5" stroke-width="3.5" fill="none"/><circle class="klf-a" cx="82" cy="46" r="7" stroke-width="3.5" fill="none"/><circle class="klf-a" cx="84" cy="66" r="3.5" stroke-width="3" fill="none"/>`),
    jubel: svg(seite(["M42 42L56 36L66 20", "M42 45L60 44L72 26"], "M42 68L37 94M42 68L48 94", [42, 25], "M42 39V68") + punkt(70, 21, 5.5) + a("M76 8l4-6M82 18h8M80 30l6 4")),
    ziel: svg(vorn("M43 36L32 22L28 10", "M57 36L68 22L72 10") + a("M20 6l3 6M80 6l-3 6M14 22l6 2M86 22l-6 2", 4)),

    /* ---------- Kopf, Schultern, Arme ---------- */
    kopfHaende: svg(vorn("M43 37L31 24L42 10", "M57 37L69 24L58 10")),
    schultern: svg(vorn("M43 37L32 50L42 36", "M57 37L68 50L58 36")),
    armeSeite: svg(vorn("M43 37H14", "M57 37H86")),

    /* ---------- Sonnengruß (von der Seite) ---------- */
    sgBrust: svg(vorn("M43 37L37 48L50 45", "M57 37L63 48L50 45") + boden()),
    sgHoch: svg(kopf(52, 26) + glied("M51 40L50 64V90") + glied("M50 42L40 26L36 8") + boden()),
    sgVorbeuge: svg(glied("M44 90V54") + glied("M44 54L62 70") + kopf(66, 80, 7.5) + glied("M60 68L62 90") + boden()),
    sgAusfall: svg(glied("M64 90V72L50 66") + glied("M50 66L32 80L14 88") + glied("M50 66L58 42") + kopf(62, 30, 8) + glied("M57 46L68 90") + boden()),
    sgBrett: svg(glied("M14 86L70 62") + kopf(80, 56, 8) + glied("M68 64L68 90") + boden()),
    sgKnie: svg(glied("M12 88L32 89L42 74L64 86") + kopf(76, 84, 7.5) + glied("M62 84L56 72L66 90", 7) + boden()),
    sgKobra: svg(glied("M10 88H46C56 88 62 78 64 64") + kopf(68, 50, 8) + glied("M64 64L62 90") + boden()),
    sgHund: svg(glied("M22 90L48 44L74 90") + kopf(66, 76, 7.5) + boden()),

    /* ---------- Bewegungs-ABC ---------- */
    abc: {
      A: svg(kopf(50, 30) + glied("M50 44V66") + glied("M44 48H22M56 48H78") + glied("M50 66L36 74L38 92M50 66L64 74L62 92") + boden()),
      B: svg(kopf(48, 15) + glied("M48 29L52 58") + glied("M44 34L36 22L44 12M54 32L62 42L48 64") + glied("M52 58L50 92M52 58L44 66L40 56") + a("M34 48a12 12 0 0 0 12 10", 4)),
      C: svg(vorn("M43 37L30 30L26 16", "M57 37L70 44L80 38", "M46 64L36 88M54 64L62 76L74 82", 17) + a("M84 14q4 6 0 12M90 10q6 10 0 20", 3.5)),
      D: svg(vorn("M43 37L36 50", "M57 37L64 50", "M46 64L44 80M54 64L56 80", 12, 26) + a("M36 90h10M54 90h10", 4)),
      E: svg(kopf(48, 56, 8) + glied("M52 63L62 78") + glied("M54 66L44 80L56 86M60 72L66 86M62 78L52 90L66 90") + boden() + a("M30 40v12M26 48l4 4 4-4M70 40v12M66 48l4 4 4-4", 3.5)),
      F: svg(seite(["M42 36L52 46L58 36", "M42 36L34 48L28 42"], "M42 62L54 70L50 86M42 62L36 76L26 82") + a("M64 58h12M68 68h10", 4)),
      G: svg(vorn("M43 37L32 52L26 64", "M57 37L68 52L74 64") + a("M18 56l-6 4M18 66l-6-2M82 56l6 4M82 66l6-2M36 6q-4 6 0 10M64 6q4 6 0 10", 4)),
      H: svg(vorn("M43 37L36 30L44 22", "M57 37L74 32L88 30") + punkt(89, 30, 5.5) + punkt(45, 21, 5.5) + a("M80 18l4-5M80 42l5 4", 4)),
      I: svg(vorn("M43 37L26 30", "M57 37L74 30") + a("M8 30a18 18 0 1 0 18-18M92 30a18 18 0 1 1-18-18") + spitze(26, 12, 0) + spitze(74, 12, 180)),
      J: svg(`<rect x="26" y="50" width="48" height="32" rx="14" fill="currentColor"/>` + glied("M43 50V40M57 50V40", 9) + a("M36 30a14 9 0 1 1 6 7") + spitze(42, 37, 150)),
      K: svg(glied("M50 46V92") + glied("M43 54L32 74M57 54L68 74") + kopf(32, 30, 11) + `<circle cx="68" cy="30" r="11" fill="currentColor" opacity=".18"/>` + a("M36 50Q50 62 64 50") + spitze(64, 50, -40)),
      L: svg(vorn("M43 37L34 50", "M57 37L66 50", "M46 64L44 84M54 64L62 74L70 70", 12, 26) + a("M36 92h16", 4)),
      M: svg(kopf(50, 40, 18) + glied("M28 60L20 76M72 60L80 76") + punkt(30, 40, 7) + punkt(70, 40, 7) + a("M16 28q-6 6 0 12M84 28q6 6 0 12M16 44q-6 6 0 12M84 44q6 6 0 12", 3.5)),
      N: svg(vorn("M43 37L26 30L14 42", "M57 37L74 30L86 42") + a("M10 26q6-12 18-10M90 26q-6-12-18-10", 4) + a("M14 60q6 5 12 0t12 0M62 60q6 5 12 0t12 0", 3.5)),
      O: svg(glied("M30 92L48 50L66 92") + glied("M48 50L52 70") + kopf(52, 79, 8) + glied("M46 56L40 70M50 56L58 66")),
      P: svg(`<circle cx="50" cy="50" r="34" stroke="currentColor" stroke-width="5.5" ${G}/><path d="M30 54h40v2a20 20 0 0 1-40 0z" fill="currentColor"/>` + punkt(38, 36, 4) + punkt(62, 36, 4)
        + `<path class="klf-a" d="M32 54l3 5 3-5 3 5 3-5 3 5 3-5 3 5 3-5 3 5 3-5 3 5 3-5" stroke-width="2.5" fill="none" stroke-linejoin="round"/>`),
      Q: svg(vorn("M43 37L32 50", "M57 37L68 50", "M46 64L44 92M54 64L62 70L64 84") + a("M54 92h22M58 86l-6-6M74 86l6-6", 4)),
      R: svg(vorn("M43 37L36 54", "M57 37L64 54") + a("M28 32a10 10 0 1 1 10 10M72 32a10 10 0 1 0-10 10", 4)),
      S: svg(vorn("M43 36L28 22L22 8", "M57 36L72 22L78 8", "M46 64L32 92M54 64L68 92") + a("M10 30l8 2M90 30l-8 2M24 96h10M66 96h10", 4)),
      T: svg(hand(31, 74, 10, 1, "") + hand(69, 74, -10, -1, "") + a("M8 40l-5-3M6 54H0M92 40l5-3M94 54h6M50 30v-8", 3.5)),
      U: svg(vorn("M43 37L28 44", "M57 37L72 44", "M46 64L48 92M54 64L64 76L56 84") + boden()),
      V: svg(glied("M44 90V52") + glied("M44 52L64 70") + kopf(68, 80, 7.5) + glied("M60 66L50 90") + boden()),
      W: svg(vorn("M43 37L34 52L40 64", "M57 37L66 52L60 64", "M46 64L44 84M54 64L56 84", 14, 28) + a("M40 64C18 66 18 96 50 94C82 96 82 66 60 64", 3.5)),
      X: svg(vorn("M43 37L34 52", "M57 37L66 52", "M46 64L44 92M54 64L66 78L62 90") + a("M74 74l6-4M74 84h7M70 94l5 3", 4)),
      Y: svg(drehFigur),
      Z: svg(vorn("M43 34L40 16L40 2", "M57 34L60 16L60 2", "M47 64L46 96M53 64L54 96") + a("M20 30v-14M15 21l5-5 5 5M80 30v-14M75 21l5-5 5 5", 3.5)),
    },

    /* ---------- Figur zum Zeigen von Körperteilen (Pinker Zeh) ---------- */
    koerper: svg(kopf(50, 15, 10) + glied("M50 31V62") + glied("M43 35L31 50L25 64") + glied("M57 35L69 50L75 64") + glied("M45 62L42 78L40 91L33 92M55 62L58 78L60 91L67 92")),
  };
  /* Stellen am Körper (passend zu F.koerper) */
  const STELLEN = { Nase: [50, 16], Ohr: [39.5, 15], Kinn: [50, 24], Stirn: [50, 8], Schulter: [57, 34], Ellenbogen: [69, 50], Hand: [75, 64],
    Bauch: [50, 50], Knie: [58, 78], Fuß: [61, 92], Zeh: [68, 92] };
  window.KLFig = { F, STELLEN, svg };
})();
