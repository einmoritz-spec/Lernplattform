// Vorrat: Winterdorf und Bahnhof. Aufbau: krimi/VORRAT.md
{ const Kr = typeof Krimi != 'undefined' ? Krimi : require('./zeichnen.js'), { R, E, P, L, G, K, blatt, HOLZ, HOLZD, HOLZT } = Kr.stift;
const Z = (d, c, w = 5, t = 10) => L(d, '', t) + L(d, c, w); // Rohr, Seil oder Stiel mit Tintenrand
const T = (q, w, i) => G((50 - 50 * q) * w, 92 - 92 * q, q, i); // Hohes etwas kleiner, damit die Rückwand nichts abschneidet
const SCHNEE = '#fbfdff', FROST = '#c3dbee';
Kr.dazu({
  boeden: {
    schnee: ['#f3f8fc', () => '', '#bcd2e6', ({ X, Y, z, rc, st, t, n1 }) => { let s = rc(0, 0, 100.5, 100.5, .12);
      for (let i = 0; i < 3; i++) s += `<ellipse cx="${n1(X + 20 + z() * 60)}" cy="${n1(Y + 14 + i * 32 + z() * 8)}" rx="${n1(12 + z() * 8)}" ry="${n1(5 + z() * 4)}" fill="${t(.02 + z() * .04)}"/>`;
      for (let i = 0; i < 2; i++) { const x = n1(X + 6 + z() * 26), y = n1(Y + 28 + i * 42 + z() * 12), w = n1(34 + z() * 24); s += st(`M${x} ${y}q${n1(w * .4)}-11 ${w} ${n1(z() * 6 - 1)}`, .2, 3); }
      for (let i = 0; i < 5; i++) s += `<circle cx="${n1(X + 5 + z() * 90)}" cy="${n1(Y + 5 + z() * 90)}" r="${n1(1.4 + z() * 1.4)}" fill="${t(.75)}"/>`;
      return s; }],
    eisflaeche: ['#d3ebf6', () => '', '#8fc3de', ({ X, Y, z, rc, st, n1 }) => { let s = rc(0, 0, 100.5, 100.5, .2);
      const hell = (p, a, w) => `<path d="${p}" stroke="#fff" stroke-opacity="${a}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
      const a = n1(X + 12 + z() * 40), b = n1(Y + 60 + z() * 26); s += hell(`M${a} ${b}l26-30`, .55, 7) + hell(`M${n1(a + 15)} ${b}l16-18`, .45, 4);
      for (let i = 0; i < 2; i++) { const x = n1(X + 4 + z() * 12), y = n1(Y + 18 + i * 44 + z() * 18), h = n1(z() * 30 - 15); s += st(`M${x} ${y}q36 ${h} ${n1(66 + z() * 12)} ${n1(z() * 20 - 10)}`, .3, 2) + hell(`M${x} ${n1(y + 4)}q36 ${h} 62 0`, .6, 2); }
      const x = n1(X + 24 + z() * 40), y = n1(Y + 20 + z() * 40); return s + st(`M${x} ${y}q22-8 20 9t-19 6q-10-7 4-12`, .24, 2); }],
    bahnsteig: ['#dcd5cb', () => '', '#b3a796', ({ X, Y, z, rc, st, n1 }) => { let s = rc(0, 0, 100.5, 100.5, .85);
      for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) s += rc(i * 50 + 1.5, j * 50 + 1.5, 47, 47, .1 + z() * .4, 3) + `<path d="M${X + i * 50 + 5} ${Y + j * 50 + 44}v-39h39" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none"/>`;
      for (let i = 0; i < 3; i++) { const x = n1(X + 8 + z() * 74), y = n1(Y + 10 + z() * 80); s += st(`M${x} ${y}l${n1(4 + z() * 6)} ${n1(z() * 4 - 2)}`, .35, 2.4); } return s; }],
    gleise: ['#d3c8ba', () => '', '#9c8c7a', ({ X, Y, z, rc, F, n1, mix }) => { let s = rc(0, 0, 100.5, 100.5, .3);
      for (let i = 0; i < 26; i++) s += `<ellipse cx="${n1(X + 4 + z() * 92)}" cy="${n1(Y + 4 + z() * 92)}" rx="${n1(3 + z() * 3)}" ry="${n1(2.4 + z() * 2)}" fill="${F(mix('#d3c8ba', '#8f7f6e', z() * .8))}"/>`;
      for (let i = 0; i < 3; i++) s += `<rect x="${n1(X + 8 + i * 33.3)}" y="${Y + 12}" width="17" height="76" rx="3" fill="${F(mix('#b08a66', '#8c6a4c', z() * .7))}" stroke="${F('#5f4735')}" stroke-opacity=".5" stroke-width="2"/>`;
      for (const y of [27, 67]) s += `<rect x="${X}" y="${Y + y}" width="100.5" height="8" fill="${F('#7d8796')}"/><rect x="${X}" y="${Y + y}" width="100.5" height="3" fill="${F('#d5dce6')}"/>`;
      return s; }],
  },
  dinge: {
    schlitten: { n: 'Schlitten', ort: 'winter', s: 1, wo: ['saß', 'auf einem', 'Schlitten', 'neben einem'], z: () =>
      R(40, 56, 9, 28, 2, HOLZT) + R(76, 56, 9, 28, 2, HOLZT) + Z('M95 86H26Q4 86 4 58 4 32 20 32 31 33 29 46', '#f0b878', 7, 13)
      + P('M38 34H92L97 64H24Z', '#f0b878') + L('M34 44H93M29 54H95', HOLZT, 4) + P('M38 34H92L97 64H24Z', 'none') + R(22, 61, 76, 8, 4, HOLZD)
      + P('M54 26Q66 20 80 26L84 62Q82 72 76 74H54Q48 72 48 62Z', '#d9483f') + L('M61 28L56 72M73 28l3 44', '#ffe2a8', 4.5) + L('M53 78v-3M61 79v-4M69 79v-4M77 78v-3', '', 4) },
    schaukelstuhl: { n: 'Schaukelstuhl', ort: 'winter', s: 1, wo: ['saß', 'auf einem', 'Schaukelstuhl', 'neben einem'], z: () => T(.94, 1,
      Z('M34 58L26 84M74 60L80 82', HOLZD, 6, 12) + Z('M8 78Q50 102 95 74', HOLZ, 6, 12)
      + P('M12 8Q22-2 36 4L50 52 30 58Z', HOLZD) + P('M17 12Q25 5 33 9L43 47 31 50Z', '#3f8f8a') + L('M23 17l14 26M30 13l10 28', '#8fd0c6', 3.5)
      + Z('M38 34Q60 28 76 34V54', HOLZ, 6, 12) + R(26, 50, 60, 13, 6, HOLZ) + R(32, 43, 50, 12, 6, '#e8b04a')
      + P('M10 6Q22-6 38 4L43 20Q28 14 15 24Z', '#d9483f') + L('M17 14Q28 6 39 11', '#ffe2a8', 4)) },
    sessellift: { n: 'Sessellift', ort: 'winter', s: 1, w: 2, wo: ['saß', 'in einem', 'Sessellift', 'neben einem'], z: () => T(.92, 2,
      L('M4 -6H196', '', 6) + R(88, -12, 24, 13, 5, '#5c6675') + Z('M100 2V14M36 62V24Q36 14 48 14H152Q164 14 164 24V62', '#8a95a6', 6, 12)
      + R(26, 24, 148, 13, 6, HOLZ) + R(26, 40, 148, 13, 6, HOLZ) + R(16, 55, 168, 16, 8, '#d9483f') + L('M72 56v14M128 56v14', '', 3)
      + Z('M22 60V46Q22 40 14 40M178 60V46Q178 40 186 40', '#8a95a6', 5, 11)
      + Z('M58 72V88H142V72', '#8a95a6', 5, 11) + R(48, 83, 104, 8, 4, '#f2c14e')
      + P('M130 20h20v52h-20z', '#3f8f8a') + L('M132 30h16M132 58h16', '#f7efe0', 5) + L('M134 73v5M140 73v5M146 73v5', '', 3.5)) },
    rodelreifen: { n: 'Rodelreifen', ort: 'winter', s: 1, flach: 1, wo: ['saß', 'auf einem', 'Rodelreifen', 'neben einem'], z: () => {
      let s = Z('M78 22Q96 14 94 4', '#f7efe0', 4, 9) + E(48, 52, 42, 38, '#7a5bd0');
      for (let i = 0; i < 6; i++) s += P('M-9-41Q0-43 9-41L5-20Q0-21-5-20Z', '#f2c14e', 0, `transform="translate(48 52) scale(1 .905) rotate(${i * 60 + 30})"`);
      return s + E(48, 52, 42, 38, 'none') + E(48, 52, 20, 18, '#4a3a8c') + P('M48 40l3.600 7.600 8.400 1-6.200 5.700 1.700 8.200-7.500-4.200-7.500 4.200 1.700-8.200-6.200-5.700 8.400-1z', '#f7efe0', 0)
        + R(6, 42, 10, 22, 5, '#d9483f') + R(80, 42, 10, 22, 5, '#d9483f') + L('M22 32Q32 20 46 18', '#d8ccff', 4); } },
    eisscholle: { n: 'Eisscholle', ort: 'winter', s: 1, flach: 1, wo: ['stand', 'auf einer', 'Eisscholle', 'neben einer'], z: () =>
      P('M3 52Q2 24 22 14 48 2 74 8 96 16 98 44 100 72 82 86 54 98 26 90 4 80 3 52Z', '#4f9fc4') + L('M14 72q3 8 11 10M80 82q8-5 9-13M12 32q3-8 9-10', '#d3eefa', 3.5)
      + P('M14 40V52L30 74 58 82 82 68 89 48V38z', '#8cc3dd') + P('M14 40L30 20 54 22 72 15 89 38 82 57 58 71 30 63z', '#f4fafd')
      + L('M54 22l-7 14 9 11-6 9M56 47l14-5', '#7db8d6', 4) + L('M30 68v4M58 74v5M74 66v5', '#e4f5fc', 4)
      + P('M66 56q-6-6 0-10 8-3 13 2-1 7-13 8z', '#d6e8f4', 0) + L('M26 40l8-9M30 47l4-4', '#c3dbee', 4) },
    felldecke: { n: 'Felldecke', ort: 'winter', s: 1, flach: 1, wo: ['lag', 'auf einer', 'Felldecke', 'neben einer'], z: () => {
      // Umriss eines Schaffells, rundum mit Löckchen, eine Ecke umgeschlagen
      const p = [[38, 11], [50, 4], [62, 11], [74, 14], [87, 10], [95, 20], [89, 32], [80, 41], [79, 53], [84, 63], [62, 89], [50, 92], [38, 88], [27, 85], [13, 87], [6, 75], [15, 65], [20, 54], [20, 41], [11, 32], [5, 20], [13, 10], [26, 14]];
      return P(p.map(([x, y], i) => !i ? `M${x} ${y}` : i == 10 ? `L${x} ${y}` : `A7.500 7.500 0 0 1 ${x} ${y}`).join('') + 'A7.500 7.500 0 0 1 38 11Z', '#fdf4e0')
        + P('M84 63Q68 56 55 62 52 76 62 89Z', '#c98a4e') + L('M78 66Q68 62 61 66', '#f0c184', 4)
        + [[31, 28, 1], [68, 28, -1], [43, 49, 1], [31, 71, -1]].map(([x, y, q]) => `<g transform="translate(${x} ${y}) scale(${q} 1)">${L('M-8 4q-2-12 8-12 10 1 8 9-3 7-9 4', '#cfa671', 4)}</g>`).join(''); } },
    schneeengel: { n: 'Schneeengel', ort: 'winter', s: 1, flach: 1, wo: ['lag', 'in einem', 'Schneeengel', 'neben einem'], z: () =>
      P('M50 2Q70 2 72 18 90 14 96 34 100 54 86 60 92 78 78 88 50 96 22 88 8 78 14 60 0 54 4 34 10 14 28 18 30 2 50 2Z', SCHNEE)
      + P('M42 30Q14 16 11 38 10 54 36 52L22 80Q50 90 78 80L64 52Q90 54 89 38 86 16 58 30Z', '#9fc4e0') + E(50, 20, 13, 12, '#9fc4e0')
      + L('M20 34q10 2 16 10M80 34q-10 2-16 10M34 78l6-18M66 78l-6-18M50 80V62', '#d9eaf6', 3.5)
      + P('M78 70q-3-12 5-13 7 0 7 7 5-2 6 2-1 6-7 7l-1 6-10-1z', '#d9483f') },
    schneemann: { n: 'Schneemann', ort: 'winter', wo: ['', '', 'Schneemann', 'neben einem'], z: () => T(.9, 1,
      Z('M28 48L8 34M12 37l-3-9M72 48L92 32M88 35l6 3', HOLZD, 4, 8) + E(50, 72, 31, 21, SCHNEE) + E(50, 48, 23, 18, SCHNEE) + E(50, 23, 18, 17, SCHNEE)
      + E(50, 58, 3, 3, '#33263f', 0) + E(50, 70, 3, 3, '#33263f', 0) + E(43, 20, 2.8, 3.2, '#33263f', 0) + E(57, 20, 2.8, 3.2, '#33263f', 0)
      + P('M50 23L74 28 50 31q-4-4 0-8z', '#f2872f') + P('M32 34q18 10 36 0l2 9q-20 10-40 0z', '#d9483f') + P('M58 42l12-3 5 22-12 3z', '#d9483f') + L('M61 53l11-3', '#ffe2a8', 4)
      + P('M36-12h28l-1 18H37z', '#3b3a55') + R(37, 0, 26, 6, 0, '#3aa6a0', 0) + R(28, 5, 44, 7, 3.5, '#3b3a55')) },
    kachelofen: { n: 'Kachelofen', ort: 'winter', licht: 1, wo: ['', '', 'Kachelofen', 'neben dem'], z: () => T(.94, 1,
      R(22, -4, 56, 48, 5, '#3f8f8a') + R(16, -9, 68, 11, 5, '#6fc0b4') + [0, 1, 2].map((i) => R(27 + i * 16, 8, 14, 14, 3, i % 2 ? '#6fc0b4' : '#8fd6c8') + R(27 + i * 16, 25, 14, 14, 3, i % 2 ? '#8fd6c8' : '#6fc0b4')).join('')
      + R(8, 42, 84, 46, 5, '#3f8f8a') + R(4, 38, 92, 11, 5, '#6fc0b4') + [[13, 53], [13, 69], [73, 53], [73, 69]].map(([x, y], i) => R(x, y, 14, 13, 3, i % 3 ? '#8fd6c8' : '#6fc0b4')).join('')
      + P('M32 84V68Q32 53 50 53T68 68V84Z', '#4a2f33') + P('M50 57q3 7 9 12 5 8-1 14H42q-6-6-1-13 2 2 4 2 0-9 5-15z', '#f2872f', 0) + P('M51 69q1 5 5 8 1 4-1 6h-9q-3-4 0-8 2 1 3 0z', '#ffd23f', 0) + R(4, 83, 92, 9, 4, '#a5683a')
      + P('M74 38h13v14l8 4q3 7-5 8l-16-5z', '#d9483f') + L('M75 43h11', '#ffe2a8', 4)) },
    iglu: { n: 'Iglu', ort: 'winter', w: 2, wo: ['', '', 'Iglu', 'neben einem', 'n'], z: () => T(.94, 2,
      P('M10 88V72Q22 2 92 2T174 72v16z', '#e3f0f9') + L('M27 36Q92 26 157 36M14 60Q60 53 104 55M70 6L64 31M118 6l6 25M48 33L40 57M88 30v24M54 57l-2 30M22 60v27M134 32l5 14', '#8fb5d3', 4)
      + P('M88 88V68Q90 38 128 38T190 66V88Z', '#f6fbff') + P('M112 88V70Q114 50 136 50T162 70V88Z', '#3d5f86') + L('M104 45l9 15M136 39v10M170 47l-11 12M89 70h22M163 70h26', '#8fb5d3', 4)
      + P('M10 88Q8 76 22 78 34 70 46 80 60 76 66 88Z', SCHNEE) + Z('M92 4V-7', HOLZD, 4, 9) + P('M94-9l22 5-22 7z', '#d9483f') + P('M112 88q24-14 50 0z', '#c98a4e')) },
    schneetanne: { n: 'Schneetanne', ort: 'winter', wo: ['', '', 'Schneetanne', 'neben einer'], z: () => T(.95, 1,
      R(43, 72, 14, 18, 3, HOLZT) + [['M50 34L92 74Q88 82 78 78 50 88 22 78 12 82 8 74Z', 'M50 34L84 66Q80 74 72 66 66 78 58 68 50 80 42 69 34 78 28 67 20 74 16 66Z', '#2f8a5b'], ['M50 14L82 50Q78 58 70 54 50 62 30 54 22 58 18 50Z', 'M50 14L75 42Q70 51 64 43 57 54 50 44 42 54 36 43 29 51 25 42Z', '#3aa06b'], ['M50 -8L73 25Q68 33 61 29 50 34 39 29 32 33 27 25Z', 'M50 -8L68 18Q63 26 57 18 50 29 43 18 36 26 32 18Z', '#52b981']].map(([a, s, c]) => P(a, c) + P(s, SCHNEE)).join('')
      + P('M20 92Q24 82 38 86 50 78 62 86 76 82 80 92Z', SCHNEE) + P('M66 60q0-12 11-12 8 0 9 6l6 3-6 3q-2 9-11 9l-12 3z', '#a5683a') + E(78, 61, 6, 5, '#e2623c', 0) + E(80, 54, 2, 2, '#2b2030', 0)) },
    skistaender: { n: 'Skiständer', ort: 'winter', wo: ['', '', 'Skiständer', 'neben einem'], z: () => {
      const ski = (x, c, d) => P(`M${x - 5} 82V2Q${x - 5}-10 ${x}-10T${x + 5} 2V82Z`, c) + R(x - 5, 14, 10, 8, 0, d, 0) + R(x - 5, 60, 10, 8, 0, d, 0) + L(`M${x - 5} 82V2Q${x - 5}-10 ${x}-10T${x + 5} 2V82Z`, '');
      return T(.92, 1, R(8, 24, 8, 64, 3, HOLZT) + R(84, 24, 8, 64, 3, HOLZT) + ski(27, '#d9483f', '#ffe2a8') + ski(38, '#d9483f', '#ffe2a8') + ski(54, '#3aa6a0', '#f7efe0')
        + ski(65, '#3aa6a0', '#f7efe0') + Z('M77 2V80', '#f2c14e', 4, 9) + R(73, -4, 8, 14, 3, '#33263f') + L('M71 74h12', '', 4) + R(4, 34, 92, 12, 5, HOLZ) + R(4, 74, 92, 14, 5, HOLZD) + L('M12 39h30', '#f7d3a0', 3)); } },
    schneehaufen: { n: 'Schneeballhaufen', ort: 'winter', wo: ['', '', 'Schneeballhaufen', 'neben einem'], z: () => T(.92, 1,
      [[34, 58], [66, 58], [18, 75], [50, 76], [82, 75], [50, 36]].map(([x, y]) => E(x, y, 17, 16, SCHNEE) + L(`M${x - 5} ${y + 9}q9 2 13-7`, FROST, 5)).join('')
      + P('M40 21L41 6Q42-4 52-3 61-2 61 8L61 11Q67 5 71 10 74 16 67 21L60 27Q50 30 40 26Z', '#d9483f') + R(37, 20, 25, 9, 4, '#ffe2a8')) },
    kakaostand: { n: 'Kakaostand', ort: 'winter', wo: ['', '', 'Kakaostand', 'neben einem'], z: () => T(.92, 1,
      R(11, 12, 7, 46, 2, HOLZT) + R(82, 12, 7, 46, 2, HOLZT) + P('M16 24h68v30H16z', '#6b4636') + E(29, 45, 8, 11, '#8a95a6') + L('M29 33v-5', '', 4)
      + Z('M75 38q12 0 8 7-3 5-10 4', '#f2c14e', 4, 9) + P('M46 37h30l-2 17H48z', '#f2c14e') + E(61, 38, 15, 5, '#8c5630') + R(51, 29, 10, 9, 2, SCHNEE) + R(61, 31, 9, 8, 2, SCHNEE)
      + R(8, 62, 84, 27, 4, HOLZD) + P('M50 82C36 74 40 66 46 68 49 69 50 72 50 72 50 72 51 69 54 68 60 66 64 74 50 82Z', '#d9483f') + R(3, 53, 94, 12, 5, '#f0b878')
      + P('M4 20L14-2H86L96 20Q88 30 81 20 73 30 65 20 58 30 50 20 42 30 35 20 27 30 19 20 12 30 4 20Z', '#3f8f8a') + P('M19 20L27-2H39L35 20Q27 30 19 20ZM50 20V-2H62L65 20Q58 30 50 20ZM81 20L74-2H86L96 20Q88 30 81 20Z', '#f7efe0', 0) + L('M4 20L14-2H86L96 20Q88 30 81 20 73 30 65 20 58 30 50 20 42 30 35 20 27 30 19 20 12 30 4 20Z', '')
      + P('M10 1Q14-10 28-7 40-13 52-8 66-13 76-7 88-9 90 1 80 6 72 1 62 7 52 2 40 7 32 2 20 6 10 1Z', SCHNEE)) },
    vogelhaus: { n: 'Vogelhäuschen', ort: 'winter', wo: ['', '', 'Vogelhäuschen', 'neben einem', 'n'], z: () => T(.92, 1,
      R(44, 60, 12, 30, 3, HOLZT) + P('M24 92Q30 82 42 85 54 79 62 86 74 84 78 92Z', SCHNEE) + P('M22 26L50 4 78 26V60H22Z', HOLZ) + P('M33 58V40Q34 28 50 28T67 40V58Z', '#5a3a2e')
      + E(41, 56, 8, 5, '#e8c25c', 0) + R(12, 57, 76, 9, 4, HOLZD) + P('M6 26L50-10 94 26 88 34 50 6 12 34Z', '#a83c34') + P('M8 23L50-12 92 23Q86 30 80 22 72 26 68 14 58 14 50 5 44 12 36 12 32 24 24 20 18 30 8 23Z', SCHNEE)
      + P('M46 50Q46 38 58 37 69 37 70 46L86 50 70 56Q62 61 54 58 47 56 46 50Z', '#4f8fb5') + P('M47 49q8 10 18 7-8 5-14 1z', '#f2c14e', 0) + E(54, 45, 2.4, 2.6, '#1c1520', 0) + P('M47 46l-8 3 8 3z', '#f2872f')) },
    winterlaterne: { n: 'Laterne', kl: 'strassenlaterne', ort: 'winter', licht: 1, wo: ['', '', 'Laterne', 'neben einer'], z: () => T(.92, 1,
      R(45, 40, 10, 44, 2, '#4a5568') + R(41, 56, 18, 7, 3, '#5c6a80') + P('M32 90L36 80H64L68 90Z', '#4a5568') + P('M29 2H71L64 40H36Z', '#ffd86b') + P('M50 10q9 10 8 17-1 7-8 7t-8-7q0-8 8-17z', '#fff6d0', 0) + L('M43 3l3 36M57 3l-3 36', '', 3) + R(33, 38, 34, 7, 3, '#4a5568')
      + P('M24 4Q28-8 42-7 50-15 60-7 74-8 76 4 68 9 62 4 54 10 46 5 36 10 24 4Z', SCHNEE) + P('M14 92Q18 82 30 86 36 80 46 87 60 80 68 87 82 82 86 92Z', SCHNEE)
      + P('M50 53L43 74H34L40 54ZM50 53L57 74H66L60 54Z', '#b93a35') + P('M50 53Q34 40 28 46 26 58 32 62 42 62 50 53ZM50 53Q66 40 72 46 74 58 68 62 58 62 50 53Z', '#d9483f') + E(50, 53, 6, 6, '#e8655a')) },
    abteilsitz: { n: 'Abteilsitz', ort: 'bahn', s: 1, wo: ['saß', 'auf einem', 'Abteilsitz', 'neben einem'], z: () => T(.9, 1,
      Z('M10 4V-6M90 4V-6', '#e8b64c', 4, 9) + R(5, -2, 90, 8, 4, '#e8b64c') + R(14, 8, 72, 60, 12, '#a8404a') + P('M14 34V18Q14 8 26 8 30 24 24 38ZM86 34V18Q86 8 74 8 70 24 76 38Z', '#c9535b')
      + P('M32 8H68V26Q59 32 50 26 41 32 32 26Z', '#fff6e2') + [[38, 42], [62, 42]].map(([x, y]) => E(x, y, 3, 3, '#7a2a35', 0)).join('')
      + R(20, 54, 60, 18, 8, '#c9535b') + R(18, 70, 64, 18, 4, HOLZD) + L('M28 79h44', HOLZT, 4) + R(6, 42, 16, 46, 6, HOLZD) + R(78, 42, 16, 46, 6, HOLZD) + R(4, 38, 20, 11, 5, HOLZ) + R(76, 38, 20, 11, 5, HOLZ)
      + P('M56-3Q56-13 66-13T76-3Z', '#4f8fb5')) },
    reisekoffer: { n: 'Koffer', ort: 'bahn', s: 1, wo: ['saß', 'auf einem', 'Koffer', 'neben einem'], z: () =>
      Z('M38 24V16Q38 10 44 10H56Q62 10 62 16V24', HOLZT, 5, 11) + K(6, 22, 88, 20, 46, '#c98a4e', '#a5683a', 9) + R(22, 21, 11, 67, 2, '#f0c184') + R(67, 21, 11, 67, 2, '#f0c184') + R(20, 48, 15, 11, 3, '#f2c14e') + R(65, 48, 15, 11, 3, '#f2c14e')
      + E(50, 63, 12, 12, '#7fc4d8') + P('M40 68q6-9 11-3 5-4 10 1-3 8-11 8-7 0-10-6z', '#4f9f5a', 0) + E(54, 58, 3.4, 3.4, '#ffd23f', 0) + E(50, 63, 12, 12, 'none') },
    schlafwagenbett: { n: 'Schlafwagenbett', ort: 'bahn', s: 1, w: 2, wo: ['lag', 'in einem', 'Schlafwagenbett', 'neben einem', 'n'], z: () => T(.94, 2,
      R(4, -8, 192, 98, 8, HOLZD) + R(14, 2, 172, 62, 6, '#3f4f7a') + E(70, 18, 3, 3, '#ffe2a8', 0) + E(112, 13, 2.6, 2.6, '#ffe2a8', 0) + E(140, 24, 3, 3, '#ffe2a8', 0) + P('M96 16a11 11 0 1 0 6 17 9 9 0 0 1-6-17z', '#ffe2a8', 0)
      + R(14, 44, 172, 22, 5, '#fff6e2') + R(34, 32, 46, 24, 10, '#ffffff') + P('M76 50Q100 36 128 40T186 46V66H76Z', '#d9483f') + P('M76 50Q82 46 92 43L94 66H76Z', '#ffe2a8')
      + P('M14 2H40Q42 26 30 34 36 48 34 64H14Z', '#5b8fc4') + L('M22 6q2 18-1 26M31 6q1 14-5 24', '#3f6fa0', 3.5) + P('M186 2H162Q160 26 172 34 166 48 168 64H186Z', '#5b8fc4') + L('M178 6q-2 18 1 26M169 6q-1 14 5 24', '#3f6fa0', 3.5)
      + R(14, 32, 20, 7, 3, '#f2c14e') + R(167, 32, 19, 7, 3, '#f2c14e') + R(4, -10, 192, 13, 5, HOLZ) + R(4, 62, 192, 28, 5, HOLZ) + R(18, 70, 76, 14, 3, HOLZD) + R(106, 70, 76, 14, 3, HOLZD) + E(56, 77, 4, 3, '#f2c14e') + E(144, 77, 4, 3, '#f2c14e')) },
    wartebank: { n: 'Wartebank', ort: 'bahn', s: 1, w: 2, wo: ['saß', 'auf einer', 'Wartebank', 'neben einer'], z: () =>
      P('M14 26Q14 2 34 4 66 10 100 0 134 10 166 4 186 2 186 26V52H14Z', '#4f9a80') + L('M36 14V50M58 16V50M80 14V50M120 14V50M142 16V50M164 14V50', '#2f6e5c', 4) + E(100, 24, 13, 13, '#f2c14e') + P('M100 15l3 6 6 1-4.500 4.500 1 6.500-5.500-3-5.500 3 1-6.500-4.500-4.500 6-1z', '#fff6e2', 0)
      + R(22, 64, 10, 25, 3, '#33404f') + R(95, 64, 10, 25, 3, '#33404f') + R(168, 64, 10, 25, 3, '#33404f') + R(8, 48, 184, 12, 5, '#6fc0a4') + R(5, 57, 190, 13, 5, '#4f9a80')
      + [14, 186].map((x) => Z(`M${x} 60V38Q${x} 30 ${x + (x > 100 ? 5 : -5)} 32`, '#5c6a80', 5, 11)).join('') + P('M128 42l34 6-3 11-35-6z', '#fff6e2') + L('M134 48l20 4', '#8a95a6', 3) },
    gepaeckwagen: { n: 'Gepäckwagen', ort: 'bahn', s: 1, wo: ['saß', 'auf einem', 'Gepäckwagen', 'neben einem'], z: () => T(.94, 1,
      Z('M14 62V6Q14-2 22-2H34Q42-2 42 6V44', '#e8b64c', 6, 12) + L('M17 24h22', '', 11) + L('M17 24h22', '#e8b64c', 5) + E(28, 80, 7, 7, '#33404f') + E(84, 72, 6, 6, '#33404f')
      + K(6, 42, 90, 24, 12, HOLZ, '#c9483f', 5) + L('M9 50h84M9 58h84', HOLZD, 3) + [24, 78].map((x) => E(x, 80, 11, 11, '#33404f') + E(x, 80, 4, 4, '#f2c14e')).join('')
      + L('M36 26q8 4 9 9', '', 3) + P('M41 34l9-3 7 14-10 5z', '#fff6e2')) },
    draisine: { n: 'Draisine', ort: 'bahn', s: 1, w: 2, wo: ['stand', 'auf einer', 'Draisine', 'neben einer'], z: () => T(.95, 2,
      R(2, 85, 196, 6, 2, '#8a95a6') + P('M84 58L96 18H104L116 58Z', '#5c6a80') + P('M94 52l6-20 6 20z', '#cfd8e6') + Z('M36 34L164 8', '#e8b64c', 7, 13) + Z('M36 24V44M164-2V18', HOLZ, 7, 13) + E(100, 21, 7, 7, '#33404f')
      + K(14, 52, 172, 13, 13, HOLZ, '#c9483f', 5) + L('M48 53v11M82 53v11M116 53v11M150 53v11', HOLZD, 3) + [46, 154].map((x) => E(x, 75, 15, 15, '#5c6a80') + E(x, 75, 8, 8, '#cfd8e6') + E(x, 75, 3, 3, '#33404f', 0)).join('')
      + R(88, 68, 24, 8, 3, '#f2c14e')) },
    gepaeckwaage: { n: 'Gepäckwaage', ort: 'bahn', s: 1, wo: ['stand', 'auf einer', 'Gepäckwaage', 'neben einer'], z: () => T(.9, 1,
      R(40, 36, 20, 36, 3, '#4f9a80') + L('M50 48v18', '#8fd0b8', 4) + E(50, 17, 29, 28, '#4f9a80') + E(50, 17, 22, 21, '#fff6e2') + L('M33 17h3M67 17h-3M50 0v3M38 5l2 2M62 5l-2 2', '', 3.5) + L('M50 17l9-9', '#d9483f', 5) + E(50, 17, 4, 4, '#33404f', 0)
      + K(6, 62, 88, 18, 10, '#cfd8e6', '#5c6a80', 5) + L('M18 68h64M18 74h64', '#94a1b3', 3) + R(14, 88, 14, 5, 2, '#33404f') + R(72, 88, 14, 5, 2, '#33404f')) },
    dampflok: { n: 'Dampflok', ort: 'bahn', w: 2, wo: ['', '', 'Dampflok', 'neben der'], z: () => T(.94, 2,
      E(120, -3, 9, 6, '#f1f4f8') + E(136, -3, 13, 8, '#f1f4f8') + P('M144 30L140 8H166L162 30Z', '#33404f') + R(136, 4, 34, 8, 3, '#d9483f') + E(106, 28, 11, 11, '#e8b64c') + Z('M88 26v-8', '#e8b64c', 5, 10)
      + R(64, 26, 116, 38, 14, '#3f7a6a') + L('M84 27v36M122 27v36', '#e8b64c', 5) + E(178, 45, 11, 19, '#33404f') + E(186, 40, 7, 7, '#ffd86b')
      + R(12, 14, 58, 52, 4, '#3f7a6a') + P('M5 14Q6 2 18 2H64Q76 2 77 14Z', '#d9483f') + R(22, 22, 36, 24, 5, '#cdeaf6') + L('M28 38l10-11', '#ffffff', 4)
      + R(6, 62, 172, 12, 3, '#d9483f') + P('M172 66H182L198 88H164Z', '#e8b64c') + L('M178 74l-2 12M185 78l2 8', '', 3) + [34, 74, 114].map((x) => E(x, 74, 16, 16, '#33404f') + E(x, 74, 10, 10, '#d9483f') + E(x, 74, 3, 3, '#ffe2a8')).join('') + E(148, 80, 10, 10, '#33404f') + E(148, 80, 4, 4, '#d9483f')
      + Z('M34 78H114', '#cfd8e6', 4, 9)) },
    bahnhofsuhr: { n: 'Bahnhofsuhr', ort: 'bahn', wo: ['', '', 'Bahnhofsuhr', 'neben der'], z: () => T(.9, 1,
      R(45, 50, 10, 34, 2, '#33586e') + P('M30 91L36 80H64L70 91Z', '#33586e') + R(40, 60, 20, 7, 3, '#e8b64c') + L('M50 58Q34 60 30 48M50 58Q66 60 70 48', '', 9) + L('M50 58Q34 60 30 48M50 58Q66 60 70 48', '#e8b64c', 4)
      + E(50, 23, 35, 34, '#33586e') + E(50, 23, 27, 26, '#fff9ea') + L('M50 1v5M50 40v5M28 23h5M67 23h5', '', 5) + L('M50 23L40 15', '', 6) + L('M50 23L62 9', '', 4.5) + E(50, 23, 4, 4, '#d9483f') + R(44, -13, 12, 6, 3, '#e8b64c')) },
    signal: { n: 'Signal', ort: 'bahn', wo: ['', '', 'Signal', 'neben einem', 'n'], z: () => T(.93, 1,
      R(46, -6, 10, 90, 3, '#cfd8e6') + R(46, 12, 10, 12, 0, '#d9483f') + R(46, 52, 10, 12, 0, '#d9483f') + P('M34 91L40 80H62L68 91Z', '#5c6a80') + L('M56 50h12M56 62h12M56 74h12', '', 5) + L('M68 44v38', '', 5)
      + P('M42 6L6-8 2 6 40 22Z', '#d9483f') + P('M31 2L24-1 20 13 28 16Z', '#fff6e2') + E(11, 0, 11, 11, '#d9483f') + E(11, 0, 5, 5, '#fff6e2')
      + R(59, 0, 24, 40, 9, '#33404f') + E(71, 11, 7, 7, '#7fcf6a') + E(71, 29, 7, 7, '#8a3a3f') + E(51, 14, 5, 5, '#33404f')) },
    schranke: { n: 'Schranke', ort: 'bahn', w: 2, wo: ['', '', 'Schranke', 'neben der'], z: () => T(.9, 2,
      L('M70 40v20M94 40v20M118 40v20M142 40v20M166 40v20', '', 4) + L('M66 60H172', '', 5) + R(176, 44, 9, 44, 3, '#5c6a80') + P('M172 36v10h17V36', 'none')
      + R(4, 24, 192, 18, 6, '#fff6e2') + [62, 96, 130, 164].map((x) => P(`M${x} 24h17l-7 18h-17z`, '#d9483f', 0)).join('') + '' + R(4, 24, 192, 18, 6, 'none') + R(2, 18, 24, 32, 5, '#33404f')
      + R(32, 6, 22, 82, 5, '#f2c14e') + R(26, 78, 34, 12, 4, '#5c6a80') + E(43, 33, 7, 7, '#33404f') + E(43, -1, 12, 11, '#d9483f') + L('M37 -3q1-4 5-4', '#ffc2b5', 4) + R(36, 52, 14, 18, 3, '#fff6e2') + P('M39 65l4-9 4 9z', '#d9483f', 0)) },
    fahrkartenautomat: { n: 'Fahrkartenautomat', ort: 'bahn', wo: ['', '', 'Fahrkartenautomaten', 'neben dem'], z: () => T(.93, 1,
      K(14, -8, 72, 12, 88, '#e8655a', '#c9483f', 7) + R(22, 9, 40, 31, 4, '#cdeaf6') + P('M29 32V21Q29 16 35 16H52L56 24V32Z', '#3f7a6a') + R(33, 20, 7, 6, 1, '#fff6e2', 0) + R(43, 20, 6, 6, 1, '#fff6e2', 0) + E(35, 33, 3, 3, '#33404f', 0) + E(49, 33, 3, 3, '#33404f', 0)
      + [[73, 14, '#f2c14e'], [73, 25, '#7fcf6a'], [73, 36, '#7fc4d8']].map(([x, y, c]) => E(x, y, 5, 4.5, c)).join('') + [0, 1, 2, 3, 4, 5].map((i) => R(24 + i % 3 * 11, 46 + (i > 2 ? 10 : 0), 8, 7, 2, '#fff6e2')).join('') + R(65, 47, 14, 17, 3, '#5c6a80') + L('M72 51v8', '#fff6e2', 3)
      + R(22, 69, 56, 13, 4, '#33404f') + P('M36 73h26l3 16-28 3z', '#ffe2a8') + L('M43 82l14-1', '#d9483f', 4)) },
    speisetisch: { n: 'Speisewagentisch', ort: 'bahn', wo: ['', '', 'Speisewagentisch', 'neben einem'], z: () => T(.92, 1,
      R(43, 68, 14, 18, 3, HOLZT) + P('M26 92L34 83H66L74 92Z', HOLZT) + R(3, 32, 94, 32, 9, '#fff9ea') + P('M4 48H96V70L84 64 73 74 62 65 50 75 38 65 27 74 16 64 4 70Z', '#7fb5d3') + R(3, 28, 94, 28, 9, '#fff9ea')
      + E(30, 42, 20, 9, '#e3eaf2') + P('M14 40Q16 22 30 22T46 40Z', '#cfd8e6') + E(30, 20, 4, 4, '#f2c14e') + L('M21 35q2-6 7-8', '#ffffff', 4) + E(74, 47, 11, 5, '#e8b64c') + L('M74 46V20', '', 9) + L('M74 46V20', '#e8b64c', 4) + P('M64-2H84L94 22H54Z', '#d9483f') + L('M66 3l-4 14', '#ffb0a0', 4)) },
    kohlenwagen: { n: 'Kohlenwagen', ort: 'bahn', wo: ['', '', 'Kohlenwagen', 'neben einem'], z: () =>
      R(0, 66, 12, 8, 3, '#8a95a6') + R(88, 66, 12, 8, 3, '#8a95a6') + P('M12 36L20 18 34 20 42 6 58 8 66 18 80 16 90 36Z', '#3a3a48') + L('M34 20l8 10M58 8l-4 14 10 8M80 16l-6 12M24 30l6-4', '#7b7b90', 3.5)
      + P('M5 32H95L88 68H12Z', '#a5683a') + L('M9 46H91M11 57H89', HOLZT, 3.5) + R(3, 28, 94, 10, 4, '#c98a4e') + P('M26 38h9l2 30h-9zM65 38h9l-2 30h-9z', '#5c6a80') + R(8, 65, 84, 10, 3, '#5c6a80')
      + [28, 72].map((x) => E(x, 78, 13, 13, '#33404f') + E(x, 78, 6, 6, '#d9483f')).join('') },
    prellbock: { n: 'Prellbock', ort: 'bahn', wo: ['', '', 'Prellbock', 'neben dem'], z: () => T(.96, 1,
      R(2, 82, 96, 8, 3, '#8a95a6') + Z('M26 34L14 82M74 34L86 82', HOLZD, 9, 15) + R(20, 20, 12, 64, 3, HOLZT) + R(68, 20, 12, 64, 3, HOLZT) + R(8, 60, 84, 11, 3, HOLZD) + E(50, 10, 13, 13, '#d9483f') + E(50, 10, 6, 6, '#fff6e2')
      + R(4, 26, 92, 24, 4, '#fff6e2') + P('M42 27h13L47 49H34zM66 27h13L71 49H58z', '#d9483f', 0) + R(4, 26, 92, 24, 4, 'none') + [20, 80].map((x) => E(x, 38, 14, 14, '#33404f') + E(x - 1, 37, 8, 8, '#8a95a6')).join('')) },
    blumenkuebel: { n: 'Blumenkübel', ort: 'bahn', wo: ['', '', 'Blumenkübel', 'neben einem'], z: () =>
      [[-58, 34], [58, 34], [-30, 40], [30, 40]].map(([a, l]) => blatt(50, 52, 12, l, a, '#4f9f5a')).join('') + Z('M50 50V24M34 50L26 30M66 50L74 30', '#4f9f5a', 4, 9)
      + [[23, 27, '#d9483f'], [77, 27, '#d9483f'], [50, 11, '#f28aa0']].map(([x, y, c]) => P([0, 1, 2, 3, 4, 5, 6].map((k) => { const w = k * 2 * Math.PI / 7 - 1.571, q = (v) => Math.round(v * 10) / 10; return (k ? 'A8 8 0 0 1 ' : 'M') + q(x + 16 * Math.cos(w)) + ' ' + q(y + 15 * Math.sin(w)); }).join('') + `A8 8 0 0 1 ${x} ${y - 15}Z`, c) + [[-7, -5], [7, -4], [0, 7]].map(([a, b]) => E(x + a, y + b, 3.6, 3.6, '#ffe2a8', 0)).join('')).join('')
      + blatt(34, 62, 9, 24, -96, '#6cc24a') + blatt(66, 62, 9, 24, 96, '#6cc24a') + P('M14 56H86L78 86Q77 91 72 91H28Q23 91 22 86Z', HOLZ) + L('M36 58l3 31M50 58v31M64 58l-3 31', HOLZD, 3.5) + P('M18 68H82L80 76H20Z', '#5c6a80') + R(9, 48, 82, 13, 5, '#f0b878') },
  },
  orte: {
    winter: { n: 'Winterdorf', welt: 'winter', raeume: `
      Skihütte|in der Skihütte|dielen|#b5652f|#e8b48a|kachelofen schaukelstuhl felldecke tisch hocker
      Schlafkammer|in der Schlafkammer|holz|#a8713f|#9fc0d8|bett felldecke schrank hocker stehlampe
      Skikeller|im Skikeller|hof|#7a86a0|#c9b79c|skistaender schlitten rodelreifen spind kiste
      Eisbahn|auf der Eisbahn|eisflaeche|#6fa3c4||bank kakaostand winterlaterne schlitten
      Schneewiese|auf der Schneewiese|schnee|#8fb0d0||schneemann schneeengel schneehaufen schlitten schneetanne
      Rodelhang|am Rodelhang|schnee|#7f9fcf||rodelreifen schlitten vogelhaus schneetanne stamm
      Seilbahn|an der Seilbahn|schnee|#8aa4b8||sessellift skistaender winterlaterne bank1 kakaostand
      Eissee|auf dem Eissee|eisflaeche|#5f9cc0||iglu eisscholle schneehaufen schlitten schneemann` },
    bahn: { n: 'Bahnhof', welt: 'bahn', raeume: `
      Bahnsteig|auf dem Bahnsteig|bahnsteig|#b08a5c||wartebank bahnhofsuhr reisekoffer fahrkartenautomat blumenkuebel
      Abteil|im Abteil|teppichboden|#8c4a5c|#e0b070|abteilsitz reisekoffer teppich stehlampe
      Speisewagen|im Speisewagen|holz|#b5652f|#d98f7a|speisetisch stuhl hocker kommode pflanze
      Schlafwagen|im Schlafwagen|teppichboden|#5a6aa0|#9fb0dc|schlafwagenbett waschbecken reisekoffer teppich
      Gepäckraum|im Gepäckraum|dielen|#a07a4c|#c9b08a|gepaeckwagen gepaeckwaage reisekoffer regal kiste
      Lokschuppen|im Lokschuppen|gleise|#8a7a70|#c98f74|dampflok draisine kohlenwagen fass
      Abstellgleis|auf dem Abstellgleis|gleise|#94836c||draisine prellbock signal kohlenwagen gepaeckwagen
      Bahnschranke|an der Bahnschranke|gras|#5f8c4a||schranke signal bank1 stamm busch` },
  },
  sachen: {
    moehrennase: { ort: 'winter', t: ['Möhrennase', 'Die Möhrennase', 'der Möhrennase', 'Wer hat dem Schneemann die Nase geklaut?', 'Gestern hatte der Schneemann noch eine Möhre im Gesicht.', 'hat sie stibitzt', 'Er hat genickt, als ich gefragt habe. Glaube ich.'], z: () =>
      G(1, 6, .94, blatt(74, 26, 7, 30, 8, '#4f9f5a') + blatt(76, 27, 7, 28, 78, '#4f9f5a') + blatt(75, 26, 8, 32, 43, '#6cc24a') + P('M56 20Q74 12 84 22 94 34 84 48 62 74 12 94 5 95 7 88 26 42 56 20Z', '#f2872f') + P('M86 26Q92 36 84 48 62 74 12 94 52 66 86 26Z', '#d96f22', 0)
      + L('M66 60l-10-9M35 45l9 8M42 77l-7-7M22 67l6 5', '#b9571c', 4) + P('M36 36Q38 22 52 18 60 8 74 14 88 14 90 26 88 36 78 32 72 42 62 36 54 46 46 40 38 44 36 36Z', SCHNEE) + L('M48 32q8 3 14-3', FROST, 4)) },
    schneekugel: { ort: 'winter', t: ['Schneekugel', 'Die Schneekugel', 'der Schneekugel', 'Wer hat die Schneekugel versteckt?', 'Oma wollte es heute im Wohnzimmer schneien lassen.', 'hat sie versteckt', 'Drinnen soll es auch mal Sommer sein.'], z: () =>
      E(50, 40, 38, 37, '#a9d6ea') + P('M14 50Q30 42 48 50T86 48Q80 76 50 77T14 50Z', SCHNEE, 0) + P('M34 54V38L49 26 64 38V54Z', '#d9483f') + P('M28 41L49 22 70 41 64 44 49 31 34 44Z', SCHNEE) + R(44, 42, 10, 12, 2, '#ffd86b') + P('M73 28l10 26H64z', '#2f8a5b')
      + [[26, 26], [38, 14], [58, 13], [76, 22], [20, 38]].map(([x, y]) => E(x, y, 3, 3, '#ffffff', 0)).join('') + E(50, 40, 38, 37, 'none') + L('M20 30q4-10 12-15', '#ffffff', 5) + P('M22 70H78L86 90Q87 95 82 95H18Q13 95 14 90Z', HOLZD) + R(18, 68, 64, 9, 4, HOLZ) + P('M50 80l2.700 4.300 5 .7-3.700 3 .9 4.500-4.900-2.200-4.900 2.200.9-4.500-3.700-3 5-.7z', '#f2c14e', 0) },
    pudelmuetze: { ort: 'winter', t: ['Pudelmütze', 'Die Pudelmütze', 'der Pudelmütze', 'Wer hat die Pudelmütze stibitzt?', 'Dario hat kalte Ohren und keine Ahnung, warum.', 'hat sie genommen', 'Der Bommel hat mich so nett angeschaut.'], z: () =>
      P('M12 72Q10 24 50 22T88 72Z', '#3f8f8a') + P('M15 50Q18 40 22 36 50 44 78 36 82 40 85 50 50 60 15 50Z', '#f7efe0', 0) + L('M20 45l7 5 7-4 8 6 8-4 8 4 8-6 7 4 7-5', '#d9483f', 5) + P('M12 72Q10 24 50 22T88 72Z', 'none') + R(6, 66, 88, 22, 9, '#d9483f') + L('M19 72v10M32 72v10M45 72v10M58 72v10M71 72v10M83 72v10', '#a83244', 4)
      + P('M50 2q7-4 10 3 8 0 7 8 6 5 0 10-1 8-9 6-4 6-10 1-8 3-10-5-7-3-3-10-2-8 6-9 4-8 9-4z', '#ffe2a8') + L('M42 13q4-4 8-3M52 21q5 0 7-4', '#cfa671', 3.5) },
    reisewecker: { ort: 'bahn', t: ['Reisewecker', 'Der Reisewecker', 'dem Reisewecker', 'Wer hat den Reisewecker verstellt?', 'Um vier Uhr früh standen alle am Bahnsteig, nur der Zug nicht.', 'hat ihn verstellt', 'Ich wollte eben auf keinen Fall zu spät kommen.'], z: () =>
      Z('M28 82L18 94M72 82L82 94', '#8a95a6', 6, 12) + Z('M50 20V8M42 6H58', '#8a95a6', 5, 10) + `<g transform="rotate(-32 28 20)">${P('M10 24Q10 6 28 6T46 24Z', '#f2c14e')}</g><g transform="rotate(32 72 20)">${P('M54 24Q54 6 72 6T90 24Z', '#f2c14e')}</g>`
      + E(50, 56, 37, 36, '#d9483f') + E(50, 56, 28, 27, '#fff9ea') + L('M50 33v4M50 75v4M27 56h4M69 56h4', '', 5) + L('M50 56V41', '', 6) + L('M50 56L62 63', '', 5) + E(50, 56, 4, 4, '#d9483f') + L('M20 44q4-12 14-18', '#ffb0a0', 5) + L('M41 67q9 6 18 0', '#d9483f', 3.5) },
    abfahrtskelle: { ort: 'bahn', t: ['Abfahrtskelle', 'Die Abfahrtskelle', 'der Abfahrtskelle', 'Wer hat die Abfahrtskelle versteckt?', 'Ohne grüne Kelle bleibt der Zug einfach stehen.', 'hat sie versteckt', 'Der Speisewagen hatte noch Pudding. Da fährt man doch nicht los!'], z: () =>
      `<g transform="rotate(16 50 50)">` + Z('M50 88q16 14 21 1t-14-12', '#d9483f', 4, 9) + R(42, 56, 16, 42, 7, HOLZD) + L('M47 72v20', HOLZ, 4) + E(50, 31, 32, 31, '#fff9ea') + E(50, 31, 24, 23, '#4f9f5a') + P('M50 14L65 31H56V46H44V31H35Z', '#fff9ea') + L('M25 24q3-9 10-13', '#c3dbee', 4.5) + R(38, 60, 24, 9, 4, '#e8b64c') + '</g>' },
    proviantkorb: { ort: 'bahn', t: ['Proviantkorb', 'Der Proviantkorb', 'dem Proviantkorb', 'Wer hat den Proviantkorb leer gefuttert?', 'Der Zug war noch nicht einmal losgefahren.', 'hat ihn leer gefuttert', 'Reisen macht hungrig. Warten auch.'], z: () =>
      Z('M18 52Q18 6 50 6T82 52', '#c98a4e', 6, 12) + `<g transform="rotate(-24 34 40)">${R(25, 8, 18, 60, 9, '#e0a566')}${L('M29 20l10 5M29 32l10 5', '#8c5630', 4)}</g>` + E(66, 42, 15, 15, '#d9483f') + L('M66 29q0-6 5-8', '', 4) + L('M58 38q2-4 6-5', '#ffb0a0', 4)
      + P('M10 52H90L82 88Q81 94 75 94H25Q19 94 18 88Z', '#c98a4e') + L('M16 65H84M19 78H81M30 56l3 36M50 56v36M70 56l-3 36', '#8c5630', 4) + R(5, 45, 90, 12, 6, '#f0b878') + P('M34 42H76L74 62 65 75 55 64 45 75 36 62Z', '#fff9ea') + L('M36 50H74M38 60H72M48 45v22M62 45v22', '#7fb5d3', 5) + P('M34 42H76L74 62 65 75 55 64 45 75 36 62Z', 'none') + L('M13 51h12M84 51h4', HOLZD, 3.5) },
  },
  welten: { winter: ['Winterdorf', '#aac4d8', '#dbe8f1', '#bfd5e5', 'flocke'], bahn: ['Bahnhof', '#c3a98f', '#ead9c3', '#d6bfa3', 'schiene'] },
  muster: {
    flocke: (c) => `<path d="M10 3v14M4 6.500l12 7M4 13.500l12-7M8 4l2 2 2-2M8 16l2-2 2 2" stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
    schiene: (c) => `<path d="M3 3h4v14H3zM13 3h4v14h-4z" fill="${c}" fill-opacity=".75"/><path d="M0 7h20M0 13h20" stroke="${c}" stroke-width="1.8"/>`,
  },
}); }
