// Vorrat: Paris (Weltreise). Aufbau: krimi/VORRAT.md
{ const Kr = typeof Krimi != 'undefined' ? Krimi : require('./zeichnen.js'), { R, E, P, L, G, K, blatt, HOLZ, HOLZD, HOLZT } = Kr.stift;
const STAHL = '#aeb9c9', EISEN = '#5c5470', CREME = '#fff6dc', ROT = '#e0574f', GELB = '#f2c14e', BLAU = '#5b8def', GRUEN = '#3f7f5c', HELLGRUEN = '#7fb58c';
const rohr = (d, c, w = 5) => L(d, '', w + 6) + L(d, c, w);
const hoernchen = (x, y, s, c = '#e0a04e') => G(x, y, s, P('M2 26Q0 8 16 4 30-2 44 4 60 8 58 26 56 34 48 30 46 20 30 20T12 30Q4 34 2 26Z', c) + L('M15 6l4 14M30 2v17M45 6l-4 14', '#a8662c', 3));
const segel = (x, y, s, c) => G(x, y, s, rohr('M0 34V-34', HOLZD, 3) + P('M4-32L28 22H4Z', c) + P('M-4-24L-22 22H-4Z', CREME) + P('M-28 28H32Q26 46 14 46H-12Q-24 44-28 28Z', ROT));
Kr.dazu({
  dinge: {
    kuchentheke: { n: 'Theke', ort: 'paris', w: 2, wo: ['', '', 'Theke', 'neben der'], z: () => P('M14 48V22Q14 10 28 10H172Q186 10 186 22V48Z', '#dff1f3') + R(16, 30, 168, 4, 0, '#ffffff', 0)
      + hoernchen(24, 15, .42) + hoernchen(54, 15, .42, '#d08a48') + hoernchen(24, 36, .42, '#d08a48') + hoernchen(54, 36, .42)
      + [[98, '#f7a7c0'], [116, '#a6cf8c'], [134, '#8c5630']].map(([x, c]) => E(x, 20, 8, 4, c) + E(x, 27, 8, 4, c)).join('') + [100, 126, 152].map((x) => P(`M${x - 10} 48l3-9h14l3 9z`, '#e0a04e') + E(x, 38, 8, 4, ROT)).join('') + P('M154 28q0-12 8-12t8 12z', '#fffaf0') + E(162, 15, 3, 3, ROT)
      + L('M24 40L46 14M34 44L56 18', '#ffffff', 3) + P('M12 56h176l-5 34H17z', '#7f97c9') + [48, 100, 152].map((x) => R(x - 20, 63, 40, 21, 4, '#a9bbe0')).join('') + R(6, 47, 188, 12, 5, '#f7f1e6') },
    metrositz: { n: 'Klappsitz', ort: 'paris', s: 1, wo: ['saß', 'auf einem', 'Klappsitz', 'neben einem'], z: () => R(12, 80, 76, 9, 3, EISEN) + R(42, 58, 16, 26, 2, STAHL) + R(16, 8, 68, 44, 10, '#3e8e88') + R(24, 15, 52, 30, 7, '#63b5ab') + L('M36 22v16M50 22v16M64 22v16', '#3e8e88', 4) + R(10, 50, 80, 17, 7, '#4f9f98') + L('M20 56h52', '#a6dcd4', 4) + R(74, 2, 8, 12, 3, GELB) },
    metroplan: { n: 'Netzplan', ort: 'paris', wo: ['', '', 'Netzplan', 'neben dem'], z: () => R(20, 62, 8, 28, 2, EISEN) + R(72, 62, 8, 28, 2, EISEN) + R(8, 6, 84, 62, 6, '#3b6a9c') + R(14, 12, 72, 50, 3, '#fffaf0')
      + L('M18 24H40L56 40H82', ROT, 4) + L('M18 50H36L60 24H82', BLAU, 4) + L('M48 14V34L34 48V60', GELB, 4) + L('M66 14V60', HELLGRUEN, 4) + [[44, 28], [66, 24], [56, 40], [30, 24], [66, 50], [34, 50]].map(([x, y]) => E(x, y, 3.6, 3.6, '#ffffff')).join('') },
    buecherkasten: { n: 'Bücherkasten', ort: 'paris', wo: ['', '', 'Bücherkasten', 'neben einem'], z: () => P('M4 88V74H96V88Z', '#cfc6b8') + L('M30 76v11M62 76v11', '#9d9285', 2.5) + P('M8 36L18 6H82L92 36Z', GRUEN) + P('M16 32l7-20h54l7 20z', HELLGRUEN) + rohr('M14 38l8-24M86 38l-8-24', '#2f5f45', 3)
      + ['#e0574f', '#f2c14e', '#5b8def', '#f7f1e6', '#8f6fae', '#d9772f', '#5fb0a6', '#f7a7c0'].map((c, i) => R(12 + i * 9.6, [32, 28, 34, 30, 33, 27, 32, 30][i], 9, 28, 1.5, c)).join('') + R(6, 52, 88, 26, 4, GRUEN) + L('M14 60h72', HELLGRUEN, 4) + `<g transform="rotate(-7 66 68)">${R(56, 58, 20, 15, 1, CREME)}${P('M60 70l5-8 4 5 3-3 2 6z', '#5b8def', 0)}</g>` },
    hausboot: { n: 'Hausboot', ort: 'paris', s: 1, w: 2, wo: ['war', 'auf dem', 'Hausboot', 'neben dem', 'n'], z: () => P('M4 52H188L196 44Q196 80 172 86H26Q6 82 4 52Z', '#3f5f8f') + L('M16 64H180', '#8fb0d8', 4) + R(34, 20, 104, 34, 5, CREME) + R(28, 14, 116, 9, 4, ROT) + [50, 78, 106].map((x) => R(x, 29, 18, 15, 7, '#8fcbe2')).join('') + R(58, 5, 7, 10, 2, EISEN)
      + P('M148 40h24l-3 12h-18z', '#c9713f') + E(153, 34, 7, 7, '#7fb950') + E(166, 34, 7, 7, '#7fb950') + E(160, 28, 7, 7, ROT) + [44, 72].map((x) => E(x, 74, 7, 7, '#ffffff') + E(x, 74, 3, 3, '#3f5f8f')).join('') + L('M8 90q14-7 28 0t28 0 28 0 28 0 28 0 28 0', '#ffffff', 4) },
    segelbecken: { n: 'Wasserbecken', ort: 'paris', wo: ['', '', 'Wasserbecken', 'neben dem', 'n'], z: () => P('M4 58v10q0 22 46 22t46-22V58z', '#c9c0b2') + E(50, 58, 46, 22, '#e6dfd2') + E(50, 58, 37, 16, '#74bfe0') + L('M22 60q6-5 12 0M64 66q6-5 12 0', '#ffffff', 3) + segel(38, 34, .62, GELB) + segel(70, 42, .44, '#8fb0ef') },
    parkstuhl: { n: 'Parkstuhl', ort: 'paris', s: 1, wo: ['saß', 'auf einem', 'Parkstuhl', 'neben einem'], z: () => rohr('M28 62L22 86M70 62L78 86', '#4f8a68', 5) + rohr('M22 56L26 12Q50 2 74 12L78 56', HELLGRUEN, 6) + [36, 50, 64].map((x) => rohr(`M${x} 14V52`, HELLGRUEN, 4)).join('') + rohr('M10 40H26M74 40H90', HELLGRUEN, 6) + R(14, 52, 72, 14, 6, '#a5d0ae') + L('M26 58h44', '#e2f3e2', 3) },
    schornstein: { n: 'Schornstein', ort: 'paris', wo: ['', '', 'Schornstein', 'neben einem'], z: () => [[24, 20], [50, 12], [76, 18]].map(([x, y]) => P(`M${x - 9} 46L${x - 7} ${y}h14l2 ${46 - y}z`, '#d98a5a') + R(x - 10, y - 4, 20, 7, 3, '#b9683f')).join('') + R(6, 40, 88, 10, 3, '#cfc6b8') + R(12, 50, 76, 40, 3, '#e9dcc4') + L('M22 60h20M52 60h26M16 72h22M48 72h20M26 83h24M62 83h18', '#b9a78c', 3) + P('M58 36q-2-14 10-16 2-8 9-6 5 2 4 7l6 2-7 3q0 12-10 12l-14 4z', '#a9a4c4') + E(77, 20, 1.8, 2, '#33263f', 0) },
    mobile: { n: 'Mobile', ort: 'paris', wo: ['', '', 'Mobile', 'neben dem', 'n'], z: () => P('M30 90L50 58 70 90Z', EISEN) + rohr('M50 66V22', EISEN, 4) + rohr('M12 30Q50 2 88 22', '#33304a', 3) + rohr('M12 30V42M88 22V44M66 44Q80 40 94 50', '#33304a', 2) + blatt(12, 70, 13, 30, 0, ROT) + E(70, 58, 9, 8, GELB) + E(91, 62, 6, 8, BLAU) + E(50, 20, 6, 6, ROT) },
    turmmodell: { n: 'Turmmodell', ort: 'paris', wo: ['', '', 'Turmmodell', 'neben dem', 'n'], z: () => R(12, 80, 76, 11, 3, HOLZD) + P('M46 14h8Q56 50 80 80H62Q60 66 50 66T38 80H20Q44 50 46 14Z', '#b98a5e') + L('M42 40l16 10M58 40L42 50M36 58l10-8M64 58l-10-8', '#6d4630', 3) + R(38, 34, 24, 6, 2, '#8c6240') + R(30, 54, 40, 6, 2, '#8c6240') + rohr('M50 14V6', '#b98a5e', 3) + R(40, 83, 20, 5, 1, GELB, 0) },
    sitzwuerfel: { n: 'Sitzwürfel', ort: 'paris', s: 1, wo: ['saß', 'auf einem', 'Sitzwürfel', 'neben einem'], z: () => P('M10 34L50 50V92L10 74Z', '#8a78b8') + P('M90 34L50 50V92L90 74Z', '#6f58a8') + P('M50 16L90 34 50 52 10 34Z', '#c5b6e6') + L('M30 34L50 25', '#ece4fa', 4) + P('M20 50l20 8v18l-20-8z', '#a797d0', 0) },
  },
  orte: { paris: { n: 'Paris', reise: 1, welt: 'paris', raeume: `
    Bäckerei|in der Bäckerei|kacheln|#c98a4e|#ffd9a0|kuchentheke brotregal cafestuhl tisch cafestuhl
    Métro|in der Métro|linoleum|#4f8a86|#cfe6d8|metrositz metroplan fahrkartenautomat metrositz drehkreuz
    Seine-Ufer|am Seine-Ufer|kopfstein|#a58f70||buecherkasten bank1 strassenlaterne stadtrad
    Seine|auf der Seine|wasser|#2f86b0||hausboot
    Park|im Park|gras|#4f8c4a||segelbecken parkstuhl baum beet parkstuhl
    Museum|im Museum|holz|#8f6a9c|#e6d3ec|mobile turmmodell sitzwuerfel staffelei sitzwuerfel
    Dachterrasse|auf der Dachterrasse|hof|#7f8a96||schornstein liege pflanze cafestuhl tisch` } },
  sachen: {
    croissant: { ort: 'paris', t: ['Croissant', 'Das Croissant', 'dem Croissant', 'Wer hat das letzte Croissant?', 'Auf dem Frühstückstisch liegen nur noch Krümel.', 'hat es gegessen', 'Es war so luftig. Fast nur Luft.'],
      z: () => P('M6 74Q0 38 28 24 50 10 74 24 100 38 94 74 90 88 78 80 76 58 50 56T22 80Q10 88 6 74Z', '#e0a04e') + P('M74 24Q100 38 94 74 90 88 78 80 77 62 62 57 74 44 74 24Z', '#cf8a3c', 0) + L('M27 25q10 14 10 34M50 17v39M73 24q-10 16-10 35M10 50q14 4 20 16M90 50q-14 4-20 16', '#a8662c', 4) + L('M34 30q8-6 12-6M14 62q0-12 6-18', '#f7d9a4', 4) + [[36, 90], [52, 82], [64, 92]].map(([x, y]) => E(x, y, 4, 3, '#cf8a3c', 0)).join('') },
    segelboot: { ort: 'paris', t: ['Segelboot', 'Das Segelboot', 'dem Segelboot', 'Wer hat das kleine Segelboot?', 'Auf dem Wasserbecken fahren heute nur Enten.', 'hat es genommen', 'Es wollte einmal auf den richtigen Fluss.'],
      z: () => rohr('M48 74V8', HOLZD, 4) + P('M53 10Q84 36 86 64H53Z', GELB) + P('M43 20Q24 42 18 64H43Z', CREME) + P('M53 40Q70 38 80 44 86 54 86 64H53Z', '#e0a53a', 0) + P('M8 70H92Q86 92 68 92H32Q14 90 8 70Z', ROT) + L('M20 78h54', '#f8b0a6', 4) + P('M48 8l16-4v9z', BLAU) },
  },
  welten: { paris: ['Paris', '#8fa3cf', '#dfe4f2', '#c6cfe6', 'hoernchen'] },
  muster: { hoernchen: (c) => `<path d="M2 9Q2 3 9 3T16 9Q15 11 13 10 13 7 9 7T5 10Q3 11 2 9Z" fill="${c}"/><path d="M15 13v5M12.500 15.500h5" stroke="${c}" stroke-width="1.800" stroke-linecap="round"/>` },
}); }
