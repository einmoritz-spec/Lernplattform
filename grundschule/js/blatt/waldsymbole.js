/* Wald-Symbole – eigener, einheitlicher Satz für Wald-Bingo, Sinneskarten, Waldalphabet und die Exkursionskarten
   Raster 100 × 100, Kontur 3,4 in Tinte, flache Flächen aus einer Naturfarbfamilie.
   Zwei Darstellungen: farbig und „Umriss“ (Flächen weiß, zum Ausmalen; Glanzlichter fallen weg).
   Quelle der Formen: selbst gezeichnet (keine Fremdgrafik). Läuft im Browser (AB.WALDSYM) und in Node (Vorschau, Themenbilder). */
(() => {
"use strict";
const S = ' stroke="@k" stroke-width="3.4"', D = ' stroke="@k" stroke-width="2.4"', N = ' stroke="none"';
const FARBEN = {
  k: "#26332d",                         // Tinte
  moos: "#8fbf72", gruen: "#5c9a5e", dgruen: "#3f7a52", hgruen: "#c3dc96",
  holz: "#d6a464", rinde: "#9c6c48", drinde: "#6b4a34", sand: "#efe2c4",
  rost: "#d9824a", ocker: "#e6b552", rot: "#cf5a4a", rosa: "#eba7a0", haut: "#f3d3b8",
  stein: "#aab3ae", hstein: "#d2d8d4", blau: "#8fb8cc", hblau: "#cfe3ec",
  dunkel: "#3c4a5c", weiss: "#ffffff", hl: "#ffffff",
};

/* [Name, Artikel, Gruppe, Zeichnung] – Gruppe für die Auswahl im Baustein */
const SYM = {
  /* ---------- Pflanzen und Früchte ---------- */
  eichel: ["Eichel", "die", "pflanze", `
    <path d="M50 14c1 6-1 11-5 15"${S} fill="none"/>
    <path d="M33 47c0 22 8 37 17 40 9-3 17-18 17-40z" fill="@holz"${S}/>
    <path d="M41 56c0 9 2 17 6 23" fill="none" stroke="@hl" stroke-width="3.4" stroke-opacity=".6" stroke-linecap="round"/>
    <path d="M26 50c0-14 11-22 24-22s24 8 24 22c-6 3-14 4-24 4s-18-1-24-4z" fill="@rinde"${S}/>
    <path d="M35 41l4 4 4-4M46 38l4 4 4-4M57 41l4 4 4-4" fill="none"${D}/>`],
  buchecker: ["Buchecker", "die", "pflanze", `
    <path d="M50 90V74" fill="none"${S}/>
    <path d="M48 74C36 72 22 62 14 46c8-2 20 4 30 16M52 74c12-2 26-12 34-28-8-2-20 4-30 16" fill="@rinde"${S}/>
    <path d="M46 72C36 62 30 46 32 28c8 4 14 18 16 36M54 72c10-10 16-26 14-44-8 4-14 18-16 36" fill="@rinde"${S}/>
    <path d="M17 44l-4-5M22 49l-6-1M83 44l4-5M78 49l6-1M33 26l-1-6M67 26l1-6M28 34l-5-2M72 34l5-2" fill="none"${D}/>
    <path d="M40 68l-4-34 12-8 2 42z" fill="@drinde"${S}/>
    <path d="M60 68l4-34-12-8-2 42z" fill="@drinde"${S}/>
    <path d="M41 40l2 16M58 40l-1 14" fill="none" stroke="@hl" stroke-width="3" stroke-opacity=".45" stroke-linecap="round"/>`],
  zapfen: ["Zapfen", "der", "pflanze", `
    <path d="M50 8v10" fill="none"${S}/>
    <path d="M50 17c14 0 22 16 22 36S62 92 50 92 28 73 28 53s8-36 22-36z" fill="@rinde"${S}/>
    <path d="M33 37c5 4 12 4 17 0 5 4 12 4 17 0M30 51c6 5 14 5 20 0 6 5 14 5 20 0M31 65c6 5 13 5 19 0 6 5 13 5 19 0M37 79c4 4 9 4 13 0 4 4 9 4 13 0M42 26c3 3 5 3 8 0 3 3 5 3 8 0" fill="none"${D}/>
    <path d="M37 44v6M50 44v6M63 44v6M40 58v6M50 58v6M60 58v6" fill="none" stroke="@hl" stroke-width="2.6" stroke-opacity=".35" stroke-linecap="round"/>`],
  ahornsamen: ["Ahornsamen", "der", "pflanze", `
    <path d="M46 66C38 50 24 34 12 28 6 26 4 32 6 38c4 14 18 26 32 33" fill="@ocker"${S}/>
    <path d="M54 66c8-16 22-32 34-38 6-2 8 4 6 10-4 14-18 26-32 33" fill="@ocker"${S}/>
    <path d="M41 64C33 54 22 43 13 35M59 64c8-10 19-21 28-29M38 68C30 62 22 54 15 45M62 68c8-6 16-14 23-23" fill="none"${D}/>
    <ellipse cx="42" cy="70" rx="9" ry="7.5" transform="rotate(30 42 70)" fill="@holz"${S}/>
    <ellipse cx="58" cy="70" rx="9" ry="7.5" transform="rotate(-30 58 70)" fill="@holz"${S}/>
    <path d="M50 74v14" fill="none"${S}/>`],
  eichenblatt: ["Eichenblatt", "das", "pflanze", `
    <path d="M50 90V77" fill="none"${S}/>
    <path d="M50 78c-6 0-10-4-9-9-8 2-13-3-10-8-7 0-10-6-5-10-6-2-7-9-1-11-4-5-1-11 5-10-1-7 5-11 10-8 1-7 7-10 10-10s9 3 10 10c5-3 11 1 10 8 6-1 9 5 5 10 6 2 5 9-1 11 5 4 2 10-5 10 3 5-2 10-10 8 1 5-3 9-9 9z" fill="@gruen"${S}/>
    <path d="M50 75V18M50 64l-15-3M50 54l-19-3M50 44l-18-4M50 34l-13-4M50 64l15-3M50 54l19-3M50 44l18-4M50 34l13-4" fill="none"${D}/>`],
  buchenblatt: ["Buchenblatt", "das", "pflanze", `
    <g transform="rotate(-28 50 50)">
    <path d="M50 92V80" fill="none"${S}/>
    <path d="M50 80c-15-2-25-16-24-34 1-14 10-28 24-38 14 10 23 24 24 38 1 18-9 32-24 34z" fill="@rost"${S}/>
    <path d="M50 78V14M50 66l-16-8M50 55l-19-9M50 44l-17-9M50 33l-12-8M50 66l16-8M50 55l19-9M50 44l17-9M50 33l12-8" fill="none"${D}/></g>`],
  farn: ["Farn", "der", "pflanze", `
    <path d="M50 92C50 64 52 36 62 12" fill="none"${S}/>
    ${[[52, 80, 15, 1], [52.5, 68, 15, .95], [54, 56, 14, .85], [56, 44, 12, .72], [59, 32, 10, .58], [61.5, 22, 7, .42]].map(([x, y, l]) =>
      `<path d="M${x} ${y}c-${l * .4} -${l * .55} -${l} -${l * .5} -${l * 1.15} -${l * .2} ${l * .25} ${l * .45} ${l * .8} ${l * .6} ${l * 1.15} ${l * .2}z" fill="@gruen"${D}/>` +
      `<path d="M${x} ${y}c${l * .4} -${l * .55} ${l} -${l * .5} ${l * 1.15} -${l * .2} -${l * .25} ${l * .45} -${l * .8} ${l * .6} -${l * 1.15} ${l * .2}z" fill="@gruen"${D}/>`).join("")}
    <path d="M62 12c3-3 7-2 7 2-1 3-4 3-5 1" fill="none"${D}/>`],
  moos: ["Moos", "das", "pflanze", `
    <path d="M12 80c0-12 12-22 38-22s38 10 38 22c0 5-6 8-14 8H26c-8 0-14-3-14-8z" fill="@stein"${S}/>
    <path d="M18 70c-3-6 1-12 7-12 0-7 8-11 13-7 3-6 12-7 16-1 5-5 14-3 15 4 7-1 12 6 9 12-2 3-6 5-10 5H26c-4 0-7-0-8-1z" fill="@moos"${S}/>
    <path d="M27 64v4M33 66v4M46 60v4M52 62v4M62 64v4M68 66v4M40 70v4" fill="none" stroke="@dgruen" stroke-width="2.4" stroke-linecap="round"/>
    ${[[30, 51, 32, -12], [45, 46, 34, 10], [60, 48, 30, -8], [72, 56, 22, 14]].map(([x, y, t, r]) => `<path d="M${x} ${y}c0-6 1-11 ${r > 0 ? 3 : -3} -${t - 18}" fill="none" stroke="@k" stroke-width="2"/><ellipse cx="${x + (r > 0 ? 3 : -3)}" cy="${y - t + 15}" rx="2.4" ry="4" transform="rotate(${r} ${x + (r > 0 ? 3 : -3)} ${y - t + 15})" fill="@rinde" stroke="@k" stroke-width="2"/>`).join("")}`],
  pilz: ["Pilz", "der", "pflanze", `
    <path d="M40 56c-2 12-3 22-1 31h22c2-9 1-19-1-31z" fill="@sand"${S}/>
    <path d="M16 56c0-22 16-38 34-38s34 16 34 38c-8 4-20 6-34 6s-26-2-34-6z" fill="@rinde"${S}/>
    <path d="M28 40c4-8 11-13 19-15" fill="none" stroke="@hl" stroke-width="4" stroke-opacity=".45" stroke-linecap="round"/>
    <path d="M42 70c1 5 1 9 1 13" fill="none" stroke="@hl" stroke-width="3" stroke-opacity=".6" stroke-linecap="round"/>
    <path d="M12 88h76" fill="none"${S}/>`],
  blume: ["Blume", "die", "pflanze", `
    <path d="M50 52c0 14-2 26-4 38" fill="none"${S}/>
    <path d="M47 76c-10-2-17-8-19-16 9-1 16 4 19 16z" fill="@gruen"${S}/>
    ${[0, 72, 144, 216, 288].map(r => `<ellipse cx="50" cy="20" rx="10" ry="13" transform="rotate(${r} 50 37)" fill="@weiss"${S}/>`).join("")}
    <circle cx="50" cy="37" r="9" fill="@ocker"${S}/>
    <path d="M45 33c2-3 5-4 8-3" fill="none" stroke="@hl" stroke-width="3" stroke-opacity=".6" stroke-linecap="round"/>`],
  zweig: ["Zweig", "der", "pflanze", `
    <path d="M12 88C30 74 52 54 80 20" fill="none" stroke="@k" stroke-width="9" stroke-linecap="round"/>
    <path d="M12 88C30 74 52 54 80 20" fill="none" stroke="@rinde" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M44 60c2-12 8-20 16-26" fill="none" stroke="@k" stroke-width="7" stroke-linecap="round"/>
    <path d="M44 60c2-12 8-20 16-26" fill="none" stroke="@rinde" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M60 34c4-12 14-18 24-16-2 12-12 18-24 16z" fill="@hgruen"${S}/>
    <path d="M60 34c8-4 14-8 18-12" fill="none"${D}/>
    <path d="M64 44c12-2 22 4 24 14-12 2-20-4-24-14z" fill="@hgruen"${S}/>
    <path d="M64 44c8 2 14 6 18 10" fill="none"${D}/>
    <path d="M30 72c-12-2-20-10-20-20 12 0 18 8 20 20z" fill="@hgruen"${S}/>
    <path d="M30 72c-4-6-10-12-16-16" fill="none"${D}/>
    <path d="M80 20l6-8" fill="none"${S}/><ellipse cx="88" cy="9" rx="3.4" ry="5" transform="rotate(38 88 9)" fill="@rinde"${D}/>`],
  rinde: ["Rinde", "die", "pflanze", `
    <path d="M26 12h48c4 24 4 52 0 76H26c-4-24-4-52 0-76z" fill="@rinde"${S}/>
    <path d="M38 14c-3 12 3 20 0 32s4 18 1 30l1 10M52 14c3 10-2 18 1 28s-2 18 0 28l-1 16M64 14c-2 9 2 15 0 24s3 16 0 26 1 14 1 20" fill="none"${D}/>
    <path d="M45 22c-2 6 2 10 0 15" fill="none" stroke="@hl" stroke-width="3" stroke-opacity=".3" stroke-linecap="round"/>`],
  stein: ["Stein", "der", "pflanze", `
    <path d="M12 76c-2-14 8-26 26-28 18-2 32 8 32 22 0 10-8 16-28 16-16 0-28-3-30-10z" fill="@stein"${S}/>
    <path d="M62 80c0-10 8-16 16-16s14 6 14 12c0 6-6 10-15 10-9 0-15-2-15-6z" fill="@hstein"${S}/>
    <path d="M24 60c5-5 12-7 18-7" fill="none" stroke="@hl" stroke-width="4" stroke-opacity=".55" stroke-linecap="round"/>
    <path d="M40 70l6 4 5-3 6 2" fill="none"${D}/>
    <path d="M8 88h84" fill="none"${S}/>`],
  laubbaum: ["Laubbaum", "der", "pflanze", `
    <path d="M42 90c2-10 2-20 1-30h14c-1 10-1 20 1 30z" fill="@rinde"${S}/>
    <path d="M30 64c-12 0-20-9-18-20 1-9 9-15 17-15 1-12 11-20 21-20s20 8 21 20c8 0 16 6 17 15 2 11-6 20-18 20z" fill="@gruen"${S}/>
    <path d="M36 24c3-5 8-8 14-8" fill="none" stroke="@hl" stroke-width="4" stroke-opacity=".45" stroke-linecap="round"/>
    <path d="M50 64V52M50 58l-9-8M50 56l8-9" fill="none"${S}/>
    <path d="M26 90h48" fill="none"${S}/>`],
  nadelbaum: ["Nadelbaum", "der", "pflanze", `
    <path d="M45 76h10v14H45z" fill="@rinde"${S}/>
    <path d="M50 8 30 34h10L22 56h12L16 78h68L66 56h12L60 34h10z" fill="@dgruen"${S}/>
    <path d="M44 22l-6 8M40 42l-8 10" fill="none" stroke="@hl" stroke-width="3" stroke-opacity=".4" stroke-linecap="round"/>
    <path d="M28 90h44" fill="none"${S}/>`],
  baumstumpf: ["Baumstumpf", "der", "pflanze", `
    <path d="M22 40v34c-6 2-10 6-12 12h22l4-6 6 6h20l6-6 4 6h18c-2-6-6-10-12-12V40z" fill="@rinde"${S}/>
    <ellipse cx="50" cy="40" rx="28" ry="10" fill="@holz"${S}/>
    <ellipse cx="50" cy="40" rx="17" ry="5.6" fill="none"${D}/><ellipse cx="50" cy="40" rx="7" ry="2.2" fill="none"${D}/>
    <path d="M32 54v14M44 58v18M58 56v12M68 52v14" fill="none"${D}/>`],
  ahornblatt: ["Ahornblatt", "das", "pflanze", `
    <path d="M50 82v12" fill="none"${S}/>
    <path d="M50 84 44 74 30 80l3-12-15 2 6-12-14-6 12-6-8-14 16 4 2-10 8 8 2-16 6 6 2-16 2 16 6-6 2 16 8-8 2 10 16-4-8 14 12 6-14 6 6 12-15-2 3 12-14-6z" fill="@rot"${S}/>
    <path d="M50 80V16M50 60 18 36M50 60l32-24M50 66 22 64M50 66l28-2" fill="none"${D}/>`],
  /* ---------- Tiere und Tierspuren ---------- */
  kaefer: ["Käfer", "der", "tier", `
    <path d="M30 42l-12-6M28 56H14M30 70l-12 8M70 42l12-6M72 56h14M70 70l12 8M44 22l-6-10M56 22l6-10" fill="none"${S}/>
    <circle cx="50" cy="28" r="9" fill="@dunkel"${S}/>
    <path d="M50 34c-14 0-22 12-22 26 0 16 9 28 22 28s22-12 22-28c0-14-8-26-22-26z" fill="@dunkel"${S}/>
    <path d="M50 36v52M29 48h42" fill="none"${D}/>
    <path d="M38 52c-2 6-2 14 1 20" fill="none" stroke="@hl" stroke-width="3.4" stroke-opacity=".5" stroke-linecap="round"/>`],
  ameise: ["Ameise", "die", "tier", `
    <path d="M40 58l-8 16-6 4M48 60l2 16 4 6M56 58l12 12 8 0M40 56l-14-6-6 4M56 56l14-8 8 2" fill="none"${S}/>
    <path d="M72 40c4-8 10-12 16-10M74 36c0-8 2-14 6-16" fill="none"${S}/>
    <ellipse cx="24" cy="58" rx="14" ry="11" fill="@rot"${S}/>
    <ellipse cx="48" cy="56" rx="10" ry="7" fill="@rot"${S}/>
    <circle cx="68" cy="46" r="9" fill="@rot"${S}/>
    <circle cx="71" cy="44" r="2" fill="@k" stroke="none"/>
    <path d="M18 52c3-3 7-4 10-3" fill="none" stroke="@hl" stroke-width="3" stroke-opacity=".5" stroke-linecap="round"/>`],
  schmetterling: ["Schmetterling", "der", "tier", `
    <path d="M47 22c-3-6-8-10-13-10M53 22c3-6 8-10 13-10" fill="none"${S}/>
    <path d="M47 44C38 22 14 18 12 32c-2 12 14 20 35 18z" fill="@ocker"${S}/>
    <path d="M53 44c9-22 33-26 35-12 2 12-14 20-35 18z" fill="@ocker"${S}/>
    <path d="M47 52C30 54 18 66 24 78c6 10 20 2 23-20z" fill="@rost"${S}/>
    <path d="M53 52c17 2 29 14 23 26-6 10-20 2-23-20z" fill="@rost"${S}/>
    <circle cx="26" cy="32" r="5" fill="@weiss"${D}/><circle cx="74" cy="32" r="5" fill="@weiss"${D}/>
    <path d="M50 24c-4 0-5 6-5 14v32c0 6 2 10 5 10s5-4 5-10V38c0-8-1-14-5-14z" fill="@drinde"${S}/>`],
  schnecke: ["Schnecke", "die", "tier", `
    <path d="M10 82h50c10 0 18-4 22-12l4-14" fill="@sand"${S}/>
    <path d="M86 56c-2-6-1-14 3-18M82 60c-6-4-9-12-7-18" fill="none"${S}/>
    <circle cx="89" cy="37" r="2.6" fill="@k" stroke="none"/><circle cx="75" cy="41" r="2.6" fill="@k" stroke="none"/>
    <circle cx="42" cy="56" r="26" fill="@ocker"${S}/>
    <path d="M42 56c0-4 4-6 7-5 5 1 7 7 4 12-4 6-13 6-17 0-6-8-1-19 8-22 12-4 23 5 23 17" fill="none"${D}/>
    <path d="M26 44c3-6 9-10 16-11" fill="none" stroke="@hl" stroke-width="3.4" stroke-opacity=".5" stroke-linecap="round"/>`],
  regenwurm: ["Regenwurm", "der", "tier", `
    <path d="M14 70c10-16 22-16 30-4s20 14 28-2 14-26 16-28" fill="none" stroke="@k" stroke-width="15" stroke-linecap="round"/>
    <path d="M14 70c10-16 22-16 30-4s20 14 28-2 14-26 16-28" fill="none" stroke="@rosa" stroke-width="8.4" stroke-linecap="round"/>
    <path d="M22 62l4 5M34 58l0 6M46 68l-4 4M58 74l0-6M70 66l-5-3M78 52l-5-2" fill="none"${D}/>`],
  assel: ["Assel", "die", "tier", `
    <path d="M30 72l-8 6M40 76l-4 8M60 76l4 8M70 72l8 6M30 44l-8-6M70 44l8-6" fill="none"${D}/>
    <path d="M22 54c0-18 12-28 28-28s28 10 28 28-12 24-28 24-28-6-28-24z" fill="@stein"${S}/>
    <path d="M26 42c8 4 40 4 48 0M23 52c8 4 46 4 54 0M24 62c8 4 44 4 52 0M28 71c8 3 36 3 44 0" fill="none"${D}/>
    <path d="M40 26c-4-6-10-8-14-6M60 26c4-6 10-8 14-6" fill="none"${D}/>`],
  spinnennetz: ["Spinnennetz", "das", "tier", `
    <path d="M50 8v84M8 50h84M20 20l60 60M80 20 20 80" fill="none" stroke="@k" stroke-width="1.8"/>
    ${[13, 24, 35].map(r => { const P = i => { const a = i * Math.PI / 4 - Math.PI / 2; return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]; }, Q = i => { const a = (i + .5) * Math.PI / 4 - Math.PI / 2, q = r * .8; return [50 + q * Math.cos(a), 50 + q * Math.sin(a)]; }, f = ([x, y]) => x.toFixed(1) + " " + y.toFixed(1);
      return `<path d="M${f(P(0))}${[...Array(8)].map((_, i) => `Q${f(Q(i))} ${f(P(i + 1))}`).join("")}z" fill="none" stroke="@k" stroke-width="1.8"/>`; }).join("")}
    <path d="M66 34v-26" fill="none" stroke="@k" stroke-width="1.4"/>
    <path d="M60 30l-5-3M60 36l-6 1M72 30l5-3M72 36l6 1M61 39l-4 4M71 39l4 4" fill="none"${D}/>
    <circle cx="66" cy="35" r="5.5" fill="@dunkel"${D}/><circle cx="66" cy="28" r="3.2" fill="@dunkel"${D}/>`],
  feder: ["Feder", "die", "tier", `
    <path d="M80 12C64 14 50 26 42 42c-6 12-8 24-6 36 12-2 24-8 32-18 12-14 16-32 12-48z" fill="@stein"${S}/>
    <path d="M80 12C66 30 50 54 22 90" fill="none"${S}/>
    <path d="M52 48l-11 1M60 38l-9-1M66 30l12 3M58 52l12 2" fill="none"${D}/>
    <path d="M48 30c6-8 14-12 22-14" fill="none" stroke="@hl" stroke-width="3" stroke-opacity=".55" stroke-linecap="round"/>`],
  vogel: ["Vogel", "der", "tier", `
    <path d="M44 74l-4 12M56 74l2 12M36 86h8M54 86h8" fill="none"${S}/>
    <path d="M30 58 10 48l6 16z" fill="@rinde"${S}/>
    <path d="M28 56c0-16 12-26 28-26 6-8 22-8 26 4 2 6 0 12-4 16 0 14-12 26-28 26-14 0-22-8-22-20z" fill="@rinde"${S}/>
    <path d="M56 50c6 4 14 4 20 0 0 12-10 22-22 22" fill="@sand"${D}/>
    <path d="M80 36l10 4-10 3z" fill="@ocker"${D}/>
    <circle cx="72" cy="36" r="3" fill="@k" stroke="none"/>
    <path d="M38 48c6 6 14 8 20 6" fill="none"${D}/>`],
  spuren: ["Tierspuren", "die", "tier", `
    ${[[34, 64], [64, 30]].map(([x, y]) => `<g transform="translate(${x} ${y}) rotate(-14)">
      <path d="M-2 -16c-8 2-12 12-10 22 1 6 4 10 9 10 3-8 3-22 1-32z" fill="@k" stroke="none"/>
      <path d="M2 -16c8 2 12 12 10 22-1 6-4 10-9 10-3-8-3-22-1-32z" fill="@k" stroke="none"/></g>`).join("")}`],
  baumhoehle: ["Baumhöhle", "die", "tier", `
    <path d="M30 6c-3 30-3 58 0 88h40c3-30 3-58 0-88z" fill="@rinde"${S}/>
    <ellipse cx="50" cy="44" rx="11" ry="14" fill="@drinde"${S}/>
    <path d="M42 50c4 4 12 4 16 0" fill="none"${D}/>
    <path d="M38 12v16M62 66v20M40 72v14M60 14v12" fill="none"${D}/>`],
  eichhoernchen: ["Eichhörnchen", "das", "tier", `
    <path d="M56 86c16 2 30-6 32-22 2-14-6-24-10-34-4-12 4-22 12-18-8-12-28-8-30 10-2 12 8 22 8 34 0 10-6 16-14 18z" fill="@rost"${S}/>
    <path d="M30 86c-6-10-4-26 6-34-4-2-7-6-7-11 0-6 4-11 9-13l1-10 6 8c8 1 13 8 12 16-1 6-4 10-9 12 8 6 12 16 10 26l-2 6z" fill="@rost"${S}/>
    <path d="M38 60c5 4 8 12 8 22" fill="none"${D}/>
    <path d="M40 54c4 4 8 6 12 6" fill="none" stroke="@hl" stroke-width="3" stroke-opacity=".0"/>
    <circle cx="38" cy="34" r="2.8" fill="@k" stroke="none"/>
    <path d="M29 42h-2" fill="none"${D}/>
    <circle cx="35" cy="53" r="6" fill="@holz"${D}/><path d="M33 47l1-3" fill="none"${D}/>
    <path d="M24 88h40" fill="none"${S}/>`],
  /* ---------- Sonstiges ---------- */
  muell: ["Müll", "der", "sonst", `
    <g transform="rotate(-32 50 50)">
    <path d="M44 12h12v8H44z" fill="@blau"${S}/>
    <path d="M44 20c-1 6-8 8-8 16v44c0 4 3 7 7 7h14c4 0 7-3 7-7V36c0-8-7-10-8-16z" fill="@hblau"${S}/>
    <path d="M36 50h28M36 62l10 4 18-4" fill="none"${D}/>
    <path d="M42 40v32" fill="none" stroke="@hl" stroke-width="3.4" stroke-opacity=".8" stroke-linecap="round"/></g>`],
  /* ---------- Sinne (Sinneskarten, Tüten) ---------- */
  auge: ["Sehen", "", "sinn", `
    <path d="M8 50c10-16 25-26 42-26s32 10 42 26c-10 16-25 26-42 26S18 66 8 50z" fill="@weiss"${S}/>
    <circle cx="50" cy="50" r="17" fill="@gruen"${S}/>
    <circle cx="50" cy="50" r="7.5" fill="@k" stroke="none"/>
    <circle cx="56" cy="44" r="3.6" fill="@hl" stroke="none"/>`],
  ohr: ["Hören", "", "sinn", `
    <path d="M30 40c0-18 13-30 28-30s26 12 26 28c0 12-6 18-12 24-6 6-8 10-8 18 0 8-6 14-14 14S36 88 34 82C29 70 27 54 30 40z" fill="@haut"${S}/>
    <path d="M44 40c0-8 6-14 14-14s14 6 14 13c0 8-6 10-10 16-2 4 0 8 0 8" fill="none"${S}/>
    <path d="M52 44c4 0 6 2 6 5" fill="none"${D}/>
    <path d="M14 34c-4 8-4 18 0 26M20 40c-2 4-2 10 0 14" fill="none"${D}/>`],
  nase: ["Riechen", "", "sinn", `
    <path d="M50 8c-2 20-12 36-24 50-6 8-2 17 8 18 4 0 8-3 12-3 5 0 9 4 15 2 6-2 8-6 7-11 6-6 6-20 2-34-3-10-8-18-8-22z" fill="@haut"${S}/>
    <path d="M38 66c3 3 8 3 10 0" fill="none"${D}/>
    <path d="M80 32c6 4 6 10 2 14s-4 10 2 14M90 26c6 4 6 10 2 14s-4 10 2 14" fill="none"${D}/>`],
  hand: ["Tasten", "", "sinn", `
    <path d="M36 88c-8-6-14-16-16-28l-4-14c-1-5 6-8 9-3l7 12V20c0-5 7-5 7 0v26-32c0-5 8-5 8 0v32-28c0-5 8-5 8 0v28-22c0-5 7-5 7 0v38c0 16-6 26-14 30z" fill="@haut"${S}/>
    <path d="M42 48v-4M50 48v-4M58 48v-4" fill="none"${D}/>`],
  stern: ["Extra", "", "sinn", `
    <path d="M50 10l11 25 27 3-20 18 6 27-24-14-24 14 6-27-20-18 27-3z" fill="@ocker"${S}/>
    <path d="M42 34l-6 1" fill="none" stroke="@hl" stroke-width="3.4" stroke-opacity=".6" stroke-linecap="round"/>`],
  koerper: ["Körper", "", "sinn", `
    <path d="M8 86h84" fill="none"${S}/>
    <path d="M22 78h56v8H22z" fill="@rinde"${S}/>
    <circle cx="50" cy="17" r="8.5" fill="@haut"${S}/>
    <path d="M14 40l22-6h28l22 6" fill="none" stroke="@k" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M14 40l22-6h28l22 6" fill="none" stroke="@haut" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M38 30h24l-3 28H41z" fill="@gruen"${S}/>
    <path d="M44 58l-2 20M56 58l12 10" fill="none" stroke="@k" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M44 58l-2 20M56 58l12 10" fill="none" stroke="@blau" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`],
  fuss: ["Fuß", "der", "sinn", `
    <path d="M50 92c-12 0-18-10-16-24 1-8 4-14 3-22-1-8 5-14 14-14s16 6 16 16c0 8-3 12-2 20 1 14-4 24-15 24z" fill="@haut"${S}/>
    <ellipse cx="38" cy="20" rx="7" ry="8.5" fill="@haut"${S}/>
    <ellipse cx="51" cy="14" rx="5" ry="6" fill="@haut"${S}/>
    <ellipse cx="61" cy="17" rx="4.4" ry="5.2" fill="@haut"${S}/>
    <ellipse cx="69" cy="24" rx="3.8" ry="4.4" fill="@haut"${S}/>
    <ellipse cx="74" cy="32" rx="3.2" ry="3.8" fill="@haut"${S}/>
    <path d="M44 48c-2 6-3 12-3 18" fill="none" stroke="@hl" stroke-width="3" stroke-opacity=".5" stroke-linecap="round"/>`],
};

/* Farbig oder als Umriss (Flächen weiß, Glanz weg); g = Kantenlänge in Zieleinheiten */
function sym(id, x, y, g, o = {}) {
  const s = SYM[id]; if (!s) return "";
  const farbig = o.farbig !== false;
  let t = s[3].replace(/@(\w+)/g, (m, n) => {
    if (n === "k") return o.tinte || FARBEN.k;
    if (n === "hl") return farbig ? FARBEN.hl : "none";
    if (!farbig) return n === "k" ? FARBEN.k : "#ffffff";
    return FARBEN[n] || m;
  });
  if (!farbig) t = t.replace(/fill="#ffffff" stroke="none"/g, 'fill="none" stroke="none"');
  const k = g / 100;
  return `<g transform="translate(${+x.toFixed(2)} ${+y.toFixed(2)}) scale(${+k.toFixed(4)})" stroke-linecap="round" stroke-linejoin="round">${t}</g>`;
}
/* Tierspuren und Pupille sind auch im Umriss dunkel (fill="@k") – bleiben erhalten. */
const LISTE = Object.entries(SYM).map(([id, s]) => ({ id, name: s[0], artikel: s[1], gruppe: s[2] }));
const API = { SYM, FARBEN, sym, LISTE };
if (typeof window !== "undefined") { window.AB = window.AB || {}; window.AB.WALDSYM = API; }
if (typeof module !== "undefined") module.exports = API;
})();
