/* Der Schreibtisch auf der Startseite: Was darauf liegt, richtet sich nach der Jahreszeit, das Licht nach der Uhrzeit.
   Zeichenstil: grundschule/plan/THEMENBILDER.md, Licht von links oben. Farben, Licht, Lage und Größe: sudoku.css (data-jahr, data-zeit) */
window.SudokuTisch = (() => {
"use strict";
const svg = (klasse, b, h, inhalt) => `<svg class="${klasse}" viewBox="0 0 ${b} ${h}" aria-hidden="true">${inhalt}</svg>`;
const lege = (x, y, r, s, inhalt) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${inhalt}</g>`;
const kreis = (x, y, r, f, mehr = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${mehr}/>`;
const strich = (d, farbe, b, mehr = "") => `<path d="${d}" fill="none" stroke="${farbe}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"${mehr}/>`;

/* ---------- oben links: was draußen wächst ---------- */
const laub = (a, b) => `<path d="M0 0C34-30 46-92 0-168C-46-92-34-30 0 0Z" fill="${a}"/><path d="M0 0C34-30 46-92 0-168Z" fill="${b}"/>${strich("M0 24V-146M0-34L22-56M0-66L25-90M0-98L19-119M0-34L-22-56M0-66L-25-90M0-98L-19-119", "#bfe3b4", 2.6, ' stroke-opacity=".55"')}`;
const bluete = (a = "#ffc2d4", b = "#f79db8") => [0, 72, 144, 216, 288].map(w => `<g transform="rotate(${w})"><path d="M0 2C-20-8-22-34-7-40L0-34L7-40C22-34 20-8 0 2Z" fill="${a}"/><path d="M0 2C20-8 22-34 7-40L0-34Z" fill="${b}" opacity=".55"/></g>`).join("") + [20, 92, 164, 236, 308].map(w => `<g transform="rotate(${w})">${strich("M0 0V-13", "#d9517c", 1.8)}${kreis(0, -15, 2.4, "#ffd23f")}</g>`).join("") + kreis(0, 0, 5, "#d9517c");
const AHORN = "L13-72L27-80L24-42L48-60L54-46L84-44L72-28L78-16L40 8L46 22L4 16", spiegel = AHORN.replace(/L(-?\d+)(-\d+| \d+)/g, (_, x, y) => `L${-x}${y}`);
const ahorn = (a, b, ader) => strich("M0 10Q2 40 10 62", b, 5) + `<path d="M0-100${AHORN}H0Z" fill="${b}"/><path d="M0-100${spiegel}H0Z" fill="${a}"/>` + strich("M0 14V-78M0 6L52-36M0 6L-52-36M0 8L30 12M0 8L-30 12", ader, 2.4, ' stroke-opacity=".6"');
/* Tannenzweig: spitze Nadeln links hell, rechts dunkel, dazu Seitenzweige */
function nadeln(lang, a, b) {
  let l = "", r = ""; for (let i = 0; i <= lang; i += 7) { const n = Math.min(1, .5 + (lang - i) / 80) * (i % 2 ? 27 : 32), x = Math.round(n), y = -Math.round(i + n * 1.05); l += `M0 ${3 - i}L${-x} ${y}L0 ${-i - 4}Z`; r += `M0 ${3 - i}L${x} ${y}L0 ${-i - 4}Z`; }
  return `<path d="${l}M-3 ${-lang}L0 ${-lang - 34}V${-lang}Z" fill="${a}"/><path d="${r}M3 ${-lang}L0 ${-lang - 34}V${-lang}Z" fill="${b}"/>` + strich(`M0 0V${-lang}`, "#8a5c3c", 4);
}
const tanne = (lang, a, b) => [.2, .5].map(t => lege(0, -lang * t, -48, 1, nadeln(lang * (.62 - t * .5), a, b)) + lege(0, -lang * (t + .1), 48, 1, nadeln(lang * (.56 - t * .5), a, b))).join("") + nadeln(lang, a, b);
const beeren = kreis(0, 0, 13, "#d63a3a") + kreis(22, 8, 12, "#c02c33") + kreis(8, 22, 13, "#d63a3a") + kreis(-4, -5, 3.5, "#ffb3a8") + kreis(18, 4, 3, "#f79a92") + kreis(4, 17, 3.5, "#ffb3a8");
const PFLANZE = {
  fruehling: strich("M-20-10C60 30 110 60 160 130C190 172 200 210 206 262M70 34C120 26 170 34 232 20M118 78C100 120 70 150 62 214", "#8a5f4a", 11) + strich("M-20-14C60 26 110 56 160 126", "#a87a60", 4)
    + [[150, 84, 60], [96, 128, 200], [212, 206, 130]].map(([x, y, r]) => lege(x, y, r, .28, laub("#8ccf6e", "#6bb556"))).join("")
    + [[40, 20, 10, 1.05], [108, 46, 40, 1.15], [172, 26, 5, 1], [240, 22, 55, .85], [138, 108, 20, 1.2], [84, 150, 60, 1.05], [60, 212, 15, .9], [186, 168, 45, 1.1], [30, 92, 33, .9]].map(([x, y, r, s], i) => lege(x, y, r, s, i % 3 === 1 ? bluete("#fff0f4", "#ffc9d8") : bluete())).join("") + kreis(207, 262, 10, "#f79db8") + kreis(204, 258, 6, "#ffc2d4"),
  sommer: [[40, 30, 152, 1.35, "#2f8f63", "#23764f"], [10, 60, 178, 1.5, "#3ba271", "#2c8a5d"], [70, 10, 118, 1.4, "#2b8059", "#1f6946"], [30, 20, 205, 1, "#4cb381", "#38996b"], [60, -10, 90, 1.15, "#3ba271", "#2c8a5d"], [50, 40, 135, 1.02, "#5cc08e", "#45a777"]].map(([x, y, r, s, a, b]) => lege(x, y, r, s, laub(a, b))).join(""),
  herbst: [[42, 196, 200, 1.05, "#b8402e", "#982f27"], [212, 50, 95, 1.05, "#e0702c", "#c4561f"], [128, 128, 140, 1.15, "#d8452f", "#b8352a"], [44, 78, 170, 1.15, "#f0a22e", "#d98620"], [120, 28, 60, .95, "#8f2f3a", "#74232f"]].map(([x, y, r, s, a, b]) => lege(x, y, r, s, ahorn(a, b, "#ffe0a8"))).join(""),
  winter: lege(-20, 0, 100, 1.15, tanne(235, "#2f8059", "#1f5f45")) + lege(4, -20, 173, 1.15, tanne(225, "#2f8059", "#1f5f45")) + lege(-14, -14, 137, 1.2, tanne(185, "#55b184", "#358c66")) + lege(88, 74, 0, 1.05, beeren) + lege(168, 22, 60, .8, beeren),
};

/* ---------- oben rechts: etwas zu trinken ---------- */
const tasse = (hell, dunkel, innen, glanz, trank, trank2, drauf) => kreis(166, 166, 136, "#fdf6e8") + '<path d="M262.200 69.800A136 136 0 0 1 69.800 262.200A150 150 0 0 0 262.200 69.800Z" fill="#e9dcc3"/>' + kreis(166, 166, 104, "none", ' stroke="#e9dcc3" stroke-width="3"')
  + kreis(174, 180, 80, "#0f1f55", ' opacity=".13"') + strich("M146 236L126 296", "#0f1f55", 25, ' opacity=".13"') + strich("M138 222L116 284", dunkel, 25) + strich("M133 222L111 283", hell, 15) + strich("M127 243L113 282", glanz, 4)
  + kreis(160, 160, 80, hell) + `<path d="M216.600 103.400A80 80 0 0 1 103.400 216.600A92 92 0 0 0 216.600 103.400Z" fill="${dunkel}"/>` + kreis(160, 160, 68, innen) + kreis(162, 163, 63, trank) + `<path d="M225 163A63 63 0 0 1 118 208A74 74 0 0 0 225 163Z" fill="${trank2}"/>` + drauf + strich("M92 140a71 71 0 0 1 40-46", glanz, 6);
const TRINKEN = {
  fruehling: tasse("#ffcf4a", "#e8ab22", "#d99a1c", "#fff0b8", "#c98a35", "#dca654", lege(150, 156, 20, .72, bluete("#fff0f4", "#ffc9d8")) + strich("M196 128a50 50 0 0 1 8 30", "#f3cf94", 6)),
  sommer: kreis(166, 166, 128, "#d9a05f") + kreis(166, 166, 128, "none", ' stroke="#c08748" stroke-width="7"') + [[96, 100], [230, 92], [250, 200], [84, 226], [180, 272], [66, 160]].map(([x, y]) => kreis(x, y, 4, "#b97f42")).join("")
    + kreis(174, 180, 92, "#0f1f55", ' opacity=".13"') + kreis(162, 162, 92, "#eaf7ff") + kreis(162, 162, 80, "#ffe07a") + '<path d="M242 162A80 80 0 0 1 106 219A92 92 0 0 0 242 162Z" fill="#ffcf4d"/>'
    + lege(192, 140, 18, 1, '<rect x="-24" y="-24" width="48" height="48" rx="11" fill="#fff" opacity=".6"/><path d="M-14-10V-14H2" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>') + lege(176, 202, -24, .85, '<rect x="-24" y="-24" width="48" height="48" rx="11" fill="#fff" opacity=".55"/><path d="M-14-10V-14H2" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>')
    + lege(126, 144, 10, 1, kreis(0, 0, 42, "#ffc21f") + kreis(0, 0, 36, "#fff6cf") + [0, 45, 90, 135, 180, 225, 270, 315].map(w => `<path transform="rotate(${w})" d="M0-5L-10-29Q0-35 10-29Z" fill="#ffd84f"/>`).join(""))
    + strich("M170 186L72 292", "#0f1f55", 17, ' opacity=".13" transform="translate(9 10)"') + strich("M170 186L72 292", "#fff", 17) + strich("M170 186L72 292", "#ef5a4c", 17, ' stroke-dasharray="1 26" stroke-linecap="butt"').replace('stroke-linecap="round" ', "").replace('"1 26"', '"13 14"') + strich("M86 130a84 84 0 0 1 44-46", "#fff", 7),
  herbst: tasse("#2f8f8c", "#1f706f", "#1a5c5c", "#a5e0d6", "#a5673a", "#b97a49", lege(160, 172, 0, 1, '<path d="M0 40C-46 14-44-18-22-24C-10-27-2-18 0-10C2-18 10-27 22-24C44-18 46 14 0 40Z" fill="#f6dfba"/><path d="M0 24C-26 8-26-8-14-11C-6-12-2-6 0 0C2-6 6-12 14-11C26-8 26 8 0 24Z" fill="#a5673a"/><path d="M0 14C-12 6-12-2-6-3C-2-3 0 0 0 3C0 0 2-3 6-3C12-2 12 6 0 14Z" fill="#f6dfba"/>')),
  winter: tasse("#e75c40", "#c9432c", "#a83522", "#ffb29c", "#7a4327", "#94573a", [[140, 140, 12], [184, 150, -20], [156, 188, 30], [196, 190, 5]].map(([x, y, r], i) => lege(x, y, r, 1, `<rect x="-17" y="-15" width="38" height="36" rx="11" fill="#5d301b" opacity=".45"/><rect x="-19" y="-18" width="37" height="35" rx="11" fill="${i % 2 ? "#ffe3e6" : "#fffaf0"}"/><path d="M-10-10H4" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`)).join("")),
};

/* ---------- unten links: etwas Kleines ---------- */
const kastanie = kreis(0, 0, 42, "#8a4524") + '<path d="M36-22A42 42 0 0 1-20 37A50 50 0 0 0 36-22Z" fill="#6b3219"/><path d="M-30 26Q0 8 30 26Q18 42 0 42T-30 26Z" fill="#e3bd8c"/>' + strich("M-26-14Q-20-28-6-32", "#d08a5c", 6);
const stern = r => `M${Array.from({ length: 12 }, (_, i) => { const w = i * Math.PI / 6, q = i % 2 ? r * .62 : r; return `${(q * Math.sin(w)).toFixed(1)} ${(-q * Math.cos(w)).toFixed(1)}`; }).join("L")}Z`;
const zimtstern = `<path d="${stern(66)}" fill="#a8683c" stroke="#a8683c" stroke-width="16" stroke-linejoin="round"/><path d="${stern(56)}" fill="#e7dfd6" stroke="#e7dfd6" stroke-width="14" stroke-linejoin="round" transform="translate(2 2)"/><path d="${stern(55)}" fill="#fffaf2" stroke="#fffaf2" stroke-width="11" stroke-linejoin="round"/>`;
const KLEIN = {
  fruehling: strich("M146 92C128 150 104 200 56 262", "#5aa04c", 13) + strich("M142 96C124 150 100 198 53 258", "#7cc267", 5) + '<path d="M112 190C70 180 44 140 40 96C80 110 112 146 112 190Z" fill="#6bb556"/><path d="M112 190C92 160 70 130 40 96C80 110 112 146 112 190Z" fill="#57a045"/>'
    + lege(158, 58, 22, 1, '<path d="M0 46C-44 42-50-4-38-44L-16-22L0-50L16-22L38-44C50-4 44 42 0 46Z" fill="#f06a8c"/><path d="M0 46C44 42 50-4 38-44L16-22L6-40C22 0 18 30 0 46Z" fill="#d44a72"/><path d="M0 46C-24 30-22-10 0-50C22-10 24 30 0 46Z" fill="#f98aa6"/>' + strich("M-29-20Q-34 6-24 24", "#ffc0cf", 5))
    + lege(196, 196, 40, 1, strich("M-13-14L-22-20M-15 0H-25M-12 13L-21 20M13-14L22-20M15 0H25M12 13L21 20", "#2a2438", 3) + '<path d="M-10-17A10 10 0 0 1 10-17Z" fill="#2a2438"/><ellipse cx="0" cy="2" rx="17" ry="20" fill="#e2402f"/><path d="M0-18A17 20 0 0 1 0 22Z" fill="#c02f26"/><path d="M0-18V22" stroke="#2a2438" stroke-width="2.500"/>' + kreis(-8, -5, 3.6, "#2a2438") + kreis(8, -5, 3.6, "#2a2438") + kreis(-7, 9, 3.6, "#2a2438") + kreis(7, 9, 3.6, "#2a2438")),
  sommer: lege(126, 126, -14, 1, '<path d="M0-108L112 56Q0 128-112 56Z" fill="#2f8f55"/><path d="M0-108L104 45Q0 112-104 45Z" fill="#d8f0b4"/><path d="M0-108L96 33Q0 96-96 33Z" fill="#f2525a"/><path d="M0-108L96 33Q50 63 6 64Q30-20 0-108Z" fill="#dd3d4c"/><path d="M112 56Q60 90 4 92V84Q58 82 107 49Z" fill="#23764f"/>'
    + [[0, -48, 0], [-22, -14, 14], [22, -12, -12], [-46, 22, 24], [0, 24, 0], [46, 20, -22], [-22, 46, 10], [24, 46, -10]].map(([x, y, r]) => lege(x, y, r, 1, '<path d="M0-9C7-2 7 8 0 9C-7 8-7-2 0-9Z" fill="#3b1d28"/>')).join("") + strich("M-12-70L-54-8", "#ff9a98", 6)),
  herbst: lege(92, 92, 0, 1, `<path d="M${Array.from({ length: 44 }, (_, i) => { const w = i * Math.PI / 22, q = i % 2 ? 66 : 84; return `${(q * Math.sin(w)).toFixed(1)} ${(-q * Math.cos(w)).toFixed(1)}`; }).join("L")}Z" fill="#8fae3e"/>` + kreis(0, 0, 58, "#f4e6c4") + '<path d="M52-26A58 58 0 0 1-30 50A66 66 0 0 0 52-26Z" fill="#dcc794"/>') + lege(90, 90, -14, 1, kastanie) + lege(192, 158, 24, .92, kastanie) + lege(118, 212, -40, .74, kastanie),
  winter: lege(92, 150, 8, 1.06, zimtstern) + lege(190, 72, -12, .8, zimtstern) + kreis(196, 168, 5, "#a8683c") + kreis(212, 186, 3.5, "#c98a58") + kreis(182, 190, 3, "#fffaf2"),
};

/* ---------- rechts: der Stift ---------- */
const stift = (hell, mitte, dunkel, kappe = "#f08c94", kappe2 = "#d96a76") => svg("ding stift", 700, 88, `<path d="M30 18H52V66H30Q12 66 12 42T30 18Z" fill="${kappe}"/><path d="M12 42Q12 66 30 66H52V50H13Z" fill="${kappe2}"/><rect x="50" y="16" width="46" height="52" fill="#c9d2e2"/><rect x="50" y="50" width="46" height="18" fill="#98a4bd"/><path d="M60 16V68M72 16V68M84 16V68" stroke="#7f8ca8" stroke-width="3"/><rect x="50" y="22" width="46" height="6" fill="#fff" opacity=".7"/>
  <path d="M556 18L640 42L556 66Z" fill="#f3d3a2"/><path d="M556 50L640 42L556 66Z" fill="#dcb179"/><path d="M612 34L640 42L612 50Q607 42 612 34Z" fill="#28345c"/><path d="M94 18H556Q568 26 556 34Q572 42 556 50Q568 58 556 66H94Z" fill="${mitte}"/><path d="M94 18H556Q568 26 556 34H94Z" fill="${hell}"/><path d="M94 50H556Q568 58 556 66H94Z" fill="${dunkel}"/>`);
const GELB = ["#ffdc72", "#ffc531", "#e59a12"], STIFT = { fruehling: GELB, sommer: ["#ff9a86", "#ef6a55", "#cf4a3c"], herbst: ["#6f98ee", "#416fd8", "#2f55b4"], winter: GELB };

/* ---------- Licht: Das Fenster mit neun Scheiben fällt als Sudoku-Block auf den Tisch, davor zeigt sich, was draußen los ist ---------- */
const flocke = strich([0, 60, 120].map(w => { const x = Math.sin(w * Math.PI / 180) * 20, y = Math.cos(w * Math.PI / 180) * 20; return `M${x.toFixed(1)} ${y.toFixed(1)}L${(-x).toFixed(1)} ${(-y).toFixed(1)}`; }).join(""), "#0f1f55", 5);
const DRAUSSEN = {
  fruehling: lege(76, 560, 0, 1.25, '<path d="M-44 8C-30-6-22-28 2-30C8-44 30-46 36-30L52-24L37-19C36 6 14 22-10 18L-46 34L-34 16Z"/>' + strich("M4 18V30M14 16V30", "#0f1f55", 3)) + lege(925, 330, 30, .5, '<path d="M0 0C34-30 46-92 0-168C-46-92-34-30 0 0Z"/>'),
  sommer: lege(80, 560, -22, 1.2, '<path d="M0 4C-8-34-52-44-54-18C-56 4-26 10-4 8C-28 12-38 40-18 42C-6 42 0 24 0 12C0 24 6 42 18 42C38 40 28 12 4 8C26 10 56 4 54-18C52-44 8-34 0 4Z"/>') + lege(930, 345, 24, .6, '<path d="M0 4C-8-34-52-44-54-18C-56 4-26 10-4 8C-28 12-38 40-18 42C-6 42 0 24 0 12C0 24 6 42 18 42C38 40 28 12 4 8C26 10 56 4 54-18C52-44 8-34 0 4Z"/>'),
  herbst: [[70, 540, 40, .62], [118, 660, -30, .42], [930, 340, 200, .5], [520, 972, 110, .5], [480, 34, 20, .45]].map(([x, y, r, s]) => lege(x, y, r, s, `<path d="M0-100${AHORN}L0 60L-4 16${spiegel.match(/L-?\d+(-\d+| \d+)/g).reverse().join("")}Z"/>`)).join(""),
  winter: [[50, 470, 0, 1], [110, 560, 20, .7], [62, 650, 10, .85], [930, 330, 12, .95], [880, 400, 0, .55], [400, 40, 5, .8], [560, 60, 25, .6], [480, 965, 8, .9], [640, 975, 15, .6], [300, 975, 0, .6]].map(([x, y, r, s]) => lege(x, y, r, s, flocke)).join(""),
};
const scheiben = Array.from({ length: 9 }, (_, i) => `<rect x="${i % 3 * 212}" y="${Math.floor(i / 3) * 212}" width="196" height="196" rx="4"/>`).join("");
const fenster = jahr => `<svg class="licht" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g class="scheiben">${scheiben}</g><g class="draussen" fill="#0f1f55">${DRAUSSEN[jahr]}</g></svg>`;
const gluehwuermchen = '<div class="funken" aria-hidden="true">' + "<i></i>".repeat(7) + "</div>";

/* ---------- Welcher Tisch? ---------- */
const JAHR = ["winter", "winter", "fruehling", "fruehling", "fruehling", "sommer", "sommer", "sommer", "herbst", "herbst", "herbst", "winter"];
/* Sonnenauf- und -untergang in Stunden der Geräteuhr, gerechnet für die Mitte Deutschlands (51° Nord, 10° Ost), auf einige Minuten genau */
function sonne(d) {
  const tag = Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / 864e5), rad = Math.PI / 180, neigung = -23.44 * Math.cos(rad * 360 / 365 * (tag + 10)), b = rad * 360 / 365 * (tag - 81);
  const halb = Math.acos((Math.sin(-.83 * rad) - Math.sin(51 * rad) * Math.sin(neigung * rad)) / (Math.cos(51 * rad) * Math.cos(neigung * rad))) / rad / 15, mittag = 12 - d.getTimezoneOffset() / 60 - 10 / 15 - (9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b)) / 60;
  return { auf: mittag - halb, unter: mittag + halb };
}
/* → { jahr, zeit }: Der Morgen reicht von der Dämmerung bis zwei Stunden nach Sonnenaufgang, der Abend beginnt anderthalb Stunden vor Sonnenuntergang */
function wann(d = new Date()) {
  const { auf, unter } = sonne(d), h = d.getHours() + d.getMinutes() / 60;
  return { jahr: JAHR[d.getMonth()], zeit: h < auf - .6 || h >= unter + .6 ? "nacht" : h < auf + 2 ? "morgen" : h < unter - 1.5 ? "tag" : "abend" };
}
/* Tisch mit dem Blatt in der Mitte */
const zeichne = ({ jahr, zeit }, blatt) => `<section class="tisch" data-jahr="${jahr}" data-zeit="${zeit}" aria-label="Weiter geht es hier">${fenster(jahr)}${svg("ding pflanze", 330, 340, PFLANZE[jahr])}${svg("ding klein", 260, 250, KLEIN[jahr])}${svg("ding trinken", 340, 340, TRINKEN[jahr])}${jahr === "sommer" && zeit === "nacht" ? gluehwuermchen : ""}${blatt}${stift(...STIFT[jahr])}</section>`;
return { wann, sonne, zeichne };
})();
