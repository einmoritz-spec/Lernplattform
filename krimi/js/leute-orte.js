// Figuren, die zu den Orten gehören, dazu ihre Hüte, Kleider und Tiere. Aufbau wie in leute.js, dort steht die feste Besetzung.
// Zusätzliche Angaben: hf = Farbe der Kopfbedeckung, hb = Farbe von Band oder Abzeichen. Wer an welchen Ort gehört, steht in BESETZUNG am Ende.
{ const Le = typeof Leute != 'undefined' ? Leute : require('./leute.js'), { P, L, C, E, sp, dk, lt, mx, I, H, augen, VOR, HINT } = Le.stift;
const GOLD = '#e0b04a', CREME = '#f7f1e6', ROT = '#c9474f';
const stern = (x, y, r, c) => P(Array.from({ length: 10 }, (_, i) => { const w = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .46 : r; return `${i ? 'L' : 'M'}${(x + Math.cos(w) * q).toFixed(1)} ${(y + Math.sin(w) * q).toFixed(1)}`; }).join('') + 'Z', c);
const rand = 'M0-19.500a38 6.800 0 0 1 0 13.600z';   // rechte, dunklere Hälfte einer Krempe
const zu = (m) => m?.startsWith('ertappt');
// Mund der Tiere: offen beim Freuen, sonst ein Lächeln
const mund = (m, y, b = 6) => m == 'froh' ? P(`M${-b} ${y}h${2 * b}q0 ${b + 2}-${b} ${b + 2}t-${b}-${b + 2}z`, '#7c2f45') : zu(m) ? L(`M${-b} ${y + 2}q${b / 2}-3 ${b} 0t${b} 0`, I, 2.300) : L(`M${-b} ${y}q${b} 5 ${2 * b} 0`, I, 2.300);

Le.dazu({
hint: {
  lockenlang: (s) => [[-23, -14], [-28, -1], [-29, 13], [-31, 27], [-28, 39], [23, -14], [28, -1], [29, 13], [31, 27], [28, 39], [-12, -25], [2, -29], [14, -25]].map(([x, y]) => C(x, y, 10.500, s)).join(''),
  schwanz: (s) => P('M6-30C30-46 48-28 40-4 37 8 40 14 44 20 28 22 24 4 26-8Z', s) + P('M10-32l9-6 7 7-6 8z', ROT),
  dreads: (s) => sp((a) => [[25, 30], [31, 24], [20, 34]].map(([x, y], i) => L(`M${a * (14 + i * 3)}-18Q${a * (x + 3)}-4 ${a * x} ${y}`, i % 2 ? lt(s, .12) : s, 6.500)).join('')),
  busch: (s, p) => p.lang ? P('M-25-8H25L30 34Q22 42 15 36H-15Q-22 42-30 34Z', s) : '',
  dienst: (s, p) => p.lang ? P('M-25-8H25L29 26Q24 34 17 30H-17Q-24 34-29 26Z', s) : '',
  matrose: (s, p) => P('M20-16Q40-8 34 14L27 12Q30-2 18-8Z', '#2f4a73') + (p.lang ? P('M-25-8H25L29 24Q24 32 17 28H-17Q-24 32-29 24Z', s) : ''),
  kapuze: (s, p) => C(0, 0, 38, p.hf || '#c9474f') + C(0, 1, 33.500, '#efe3d2') + C(0, 1, 29, dk(p.hf || '#c9474f', .45)),
  diadem: (s) => P('M-26-8C-30-42 30-42 26-8 26 8 40 24 36 44 24 50 18 40 10 42H-10C-18 40-24 50-36 44-40 24-26 8-26-8Z', s),
  spitz: (s, p) => p.lang ? P('M-26-8H26C28 12 35 26 34 44 24 46 20 38 14 38H-14C-20 38-24 46-34 44-35 26-28 12-26-8Z', s) : '',
  clown: (s) => sp((a) => [[25, -14], [32, -2], [28, 11], [36, -14]].map(([x, y], i) => C(a * x, y, 9.500, i % 2 ? lt(s, .2) : s)).join('')),
  bandana: (s, p) => P('M22-12q16-2 18 10-8 0-12-3 2 8-2 14-8-8-8-18z', dk(p.hf || ROT, .15)) + (p.lang ? P('M-25-8H25L30 30Q22 40 15 34H-15Q-22 40-30 30Z', s) : ''),
  hoererhaar: (s, p) => p.lang ? P('M-26-6C-30-40 30-40 26-6L30 30Q22 38 15 33H-15Q-22 38-30 30Z', s) : '',
  waermer: (s) => P('M-28-2C-32-42 32-42 28-2L31 26Q24 36 16 31H-16Q-24 36-31 26Z', s)
},
vor: {
  lockenlang: (s) => [[-20, -15], [-10, -22], [2, -24], [13, -21], [21, -13]].map(([x, y]) => C(x, y, 7.500, s)).join('') + C(-7, -25, 3, lt(s, .25)),
  wuschel: (s) => [[-23, -8], [-20, -20], [-10, -28], [2, -31], [13, -27], [21, -18], [24, -7], [-8, -20], [5, -21], [15, -17]].map(([x, y]) => C(x, y, 7.500, s)).join('') + L('M-12-29q8-6 16-4', lt(s, .25), 2.400),
  schwanz: (s) => P('M-26 1C-32-38 32-38 26 1 24-9 14-16 0-17-14-16-24-9-26 1Z', s) + P('M-14-26q14-8 26 1-13-2-26-1z', lt(s, .25)),
  dreads: (s, p) => P('M-26-1C-31-39 31-39 26-1 23-10 14-16 0-18-14-16-23-10-26-1Z', s) + L('M-19-10Q-17-22-8-27M-9-15Q-8-24-4-29M9-15Q8-24 4-29M19-10Q17-22 8-27', lt(s, .16), 1.500) + (p.hf ? L('M-25-13Q0-27 25-13', p.hf, 5) : ''),
  seite: (s) => P('M-24 0Q-28-20-20-24-10-42 14-35 32-28 25 0 24-9 20-12 6-10-6-20-12-12-20-11-23-8-24 0Z', s) + P('M-8-31q16-6 26 6-12-5-26-6z', lt(s, .22)),
  busch: (s, p) => { const f = p.hf || '#b99a5f'; return P('M-24 2Q-26-14-20-17H20Q26-14 24 2 21-7 15-10H-15Q-21-7-24 2Z', s) + P('M-21-15Q-23-45 0-45T21-15Z', f) + P('M5-45Q23-42 21-15H9Q14-31 5-45Z', dk(f, .16)) + P('M-21.500-18Q-21-24-20.700-26 0-32 20.700-26L21.500-18Q0-24-21.500-18Z', p.hb || '#6b4a3a') + E(0, -13, 38, 6.800, f) + P(rand, dk(f, .16)) + (p.blatt ? P('M12-24q4-20 20-22-2 18-16 24z', '#6fae52') + L('M14-25q6-9 14-17', '#4c7d36', 1.600) : ''); },
  dienst: (s, p) => { const f = p.hf || '#2f4a73', b = p.hb || GOLD; return P('M-23 2q-2-14 4-18h38q6 4 4 18-3-8-7-12-16-4-32 0-4 4-7 12z', s) + P('M-23-17Q-34-33-21-38 0-46 21-38 34-33 23-17Z', f) + P('M4-43q9 1 17 5 13 5 2 21H9Q16-31 4-43Z', dk(f, .18)) + P('M-23.500-23Q0-31 23.500-23V-14Q0-22-23.500-14Z', dk(f, .38)) + L('M-23-22.500Q0-30.500 23-22.500', b, 2.200) + P('M-24-15Q0-23 24-15L25-9Q0-1-25-9Z', '#24223a') + C(0, -32, 4.800, b) + C(-1, -33, 2.200, lt(b, .5)); },
  baske: (s, p) => { const f = p.hf || '#8c3f45'; return P('M-25 2Q-28-12-22-17H22Q28-12 25 2 21-8 14-11H-14Q-21-8-25 2Z', s) + P('M-27-12Q-42-32-12-41 24-47 32-26 33-14 25-12 0-22-27-12Z', f) + P('M6-43Q28-42 32-26 33-14 25-12 18-16 10-17 18-30 6-43Z', dk(f, .16)) + L('M2-43q-1-5 3-7', dk(f, .2), 3) + L('M-26-28q6-7 16-8', lt(f, .2), 2.400); },
  flieger: (s) => P('M-16-16q8 8 16 2 8 6 16-2l-3-4h-26z', s) + P('M-29 14Q-34-45 0-45T29 14L22 16Q26-13 13-17H-13Q-26-13-22 16Z', '#8a5a38') + P('M5-45Q33-41 29 14L22 16Q26-13 13-17 18-32 5-45Z', '#6f4529') + L('M-29-23Q0-36 29-23', '#3b2a24', 5) + sp((a) => `<ellipse cx="${a * 11}" cy="-29" rx="10.500" ry="8" fill="#a9dbe8" stroke="${GOLD}" stroke-width="3.400"/>` + L(`M${a * 11 - 5}-30l4-4`, '#fff', 2.200)) + sp((a) => C(a * 25, 11, 2.200, GOLD)),
  narr: (s) => P('M-24 1Q-27-13-20-16H20Q27-13 24 1 20-9 13-12H-13Q-20-9-24 1Z', s) + P('M-25-13C-46-18-46-42-34-46-30-34-14-42 0-32V-14Z', ROT) + P('M25-13C46-18 46-42 34-46 30-34 14-42 0-32V-14Z', '#3e8e88') + P('M-13-19C-14-40-4-50 2-57 6-48 14-38 13-19Z', GOLD) + P('M2-57C6-48 14-38 13-19H4Q8-38 2-57Z', '#c98a2f') + L('M-25-13Q0-23 25-13', '#5b4a86', 6) + [[-34, -47], [34, -47], [2, -57]].map(([x, y]) => C(x, y, 4.200, '#f0c14e') + C(x, y + 1.500, 1.300, I)).join(''),
  clown: (s) => P('M-15-26L-11-47H13L16-26Z', '#3e8e88') + P('M4-47h9l3 21H6Z', '#2f6f6b') + P('M-14.500-29H15.500L16.200-25H-15Z', '#f0c14e') + E(0, -24, 24, 4.500, '#469e97') + [0, 1, 2, 3, 4].map((i) => C(-8 + 4 * Math.cos(i * 1.257), -39 + 4 * Math.sin(i * 1.257), 3, '#fbf7ee')).join('') + C(-8, -39, 2.400, '#f0c14e') + C(0, 6.500, 6.500, '#e0483f') + C(-2, 4.500, 1.800, '#ffb9ad') + sp((a) => C(a * 14, 12, 4.600, '#f0a08c')),
  baecker: (s) => P('M-24 2Q-26-14-20-18H20Q26-14 24 2 21-7 14-11H-14Q-21-7-24 2Z', s) + P('M-25-23Q-37-36-22-42 0-50 22-42 37-36 25-23Z', '#fbf7ee') + P('M5-47Q14-46 22-42 37-36 25-23H12Q18-36 5-47Z', '#e2d8d0') + P('M-24-25Q0-32 24-25V-14Q0-21-24-14Z', '#f7f1e6') + P('M12-27.500Q20-26.500 24-25V-14Q18-16 12-17Z', '#ddd3ca') + L('M-14-40l2 9M0-43v10M14-40l-2 9', '#ddd3ca', 2),
  bandana: (s, p) => { const f = p.hf || ROT; return P('M-26 3Q-28-10-22-14H22Q28-10 26 3 22-6 14-9H-14Q-22-6-26 3Z', s) + P('M-27-9Q-30-39 0-39T27-9Q0-23-27-9Z', f) + P('M5-39Q29-36 27-9 20-13 13-15 17-28 5-39Z', dk(f, .16)) + [[-17, -20], [-9, -30], [-3, -22], [6, -31], [10, -22], [19, -20]].map(([x, y]) => C(x, y, 2.100, '#fbf7ee')).join(''); },
  matrose: (s) => P('M-24 2Q-26-14-20-18H20Q26-14 24 2 21-7 14-11H-14Q-21-7-24 2Z', s) + P('M-24-19Q-32-36-18-39 0-44 18-39 32-36 24-19Z', '#fbf7ee') + P('M4-42q8 0 14 3 14 3 6 20H10Q16-32 4-42Z', '#ddd6cf') + P('M-25-24Q0-32 25-24V-13Q0-22-25-13Z', '#2f4a73') + L('M-24-18Q0-26 24-18', '#fbf7ee', 1.800) + C(0, -42, 4, ROT),
  badekappe: (s, p) => { const f = p.hf || '#e8a53a'; return P('M-28 0Q-31-41 0-41T28 0Q22-17 0-19-22-17-28 0Z', f) + P('M5-41Q31-38 28 0 23-13 15-16 18-31 5-41Z', dk(f, .15)) + L('M-26-11Q-14-26-4-39M-12-19Q-4-28 6-40', p.hb || '#fbf7ee', 4) + L('M-28-1Q-22-17 0-19T28-1', lt(f, .35), 2.400); },
  hoererhaar: (s) => P('M-25 0q-5-31 25-31t25 31q-3-10-8-13-17-6-34 0-5 3-8 13z', s) + L('M-28-2C-32-46 32-46 28-2', '#33304a', 5) + sp((a) => P(`M${a * 25}-7h${a * 5}q${a * 5} 0 ${a * 5} 6v8q0 6 ${-a * 5} 6h${-a * 5}z`, ROT)) + L('M-31 12Q-28 24-13 21', '#33304a', 2.600) + C(-12, 21, 3.400, '#33304a'),
  waermer: (s, p) => { const f = p.hf || '#d98292'; return P('M-28 3C-31-38 31-38 28 3 25-8 15-15 0-15-15-15-25-8-28 3Z', s) + L('M-29-4C-32-45 32-45 29-4', dk(f, .2), 5) + sp((a) => C(a * 30, 3, 9.500, f) + C(a * 30 - 2, 0, 4, lt(f, .35))); },
  diadem: (s) => P('M-25 2C-30-36 30-36 25 2 23-9 12-18 0-22-12-18-23-9-25 2Z', s) + P('M-20-18L-17-31-8-25 0-39 8-25 17-31 20-18Q0-28-20-18Z', '#f0c14e') + C(0, -29, 3, '#d9606a') + sp((a) => C(a * 17, -32, 2.200, '#fbf7ee')) + C(0, -40, 2.400, '#fbf7ee'),
  spitz: (s, p) => { const f = p.hf || '#33386e'; return P('M-24 2Q-27-13-20-16H20Q27-13 24 2 21-8 14-11H-14Q-21-8-24 2Z', s) + P('M-21-15L-3-59Q3-62 6-58L21-15Q0-23-21-15Z', f) + P('M2-60Q5-60 6-58L21-15 9-18.500Q12-40 2-60Z', dk(f, .2)) + stern(-5, -30, 6, '#f0c14e') + stern(5, -45, 4, '#f0c14e') + stern(9, -26, 3, '#f0c14e') + E(0, -13, 35, 6.500, lt(f, .1)) + P('M0-19.500a35 6.500 0 0 1 0 13z', dk(f, .12)); },
  wache: (s) => P('M-24 4Q-27-12-20-15H20Q27-12 24 4 21-7 14-10H-14Q-21-7-24 4Z', s) + P('M-23-16Q-24-46 0-46T23-16Z', '#b9c2ce') + P('M5-46Q25-43 23-16H11Q16-32 5-46Z', '#97a2b1') + L('M0-46V-20', '#d5dbe3', 4) + E(0, -14, 35, 7, '#a7b1bf') + P('M0-21a35 7 0 0 1 0 14z', '#8c97a6') + sp((a) => C(a * 17, -18, 1.800, '#6d7787')),
  kapuze: (s, p) => P('M-25-1q-4-28 20-29 26 1 28 28-5-12-14-15-12 8-24 3-7 4-10 13z', s) + (p.brillehoch ? L('M-27-17Q0-31 27-17', '#33304a', 4.500) + P('M-19-31Q0-37 19-31 22-22 15-19 8-18 0-21-8-18-15-19-22-22-19-31Z', '#5fb0c6') + L('M-13-28q5-3 11-3', '#fff', 2.200) : ''),
  labor: (s) => VOR.seite(s) + L('M-26-13Q0-29 26-13', '#33304a', 4.500) + sp((a) => `<rect x="${a * 11 - 9.500}" y="-31" width="19" height="13" rx="5" fill="#cfeaf0" fill-opacity=".92" stroke="#3e8e88" stroke-width="3"/>`),
  flaum: (s) => L('M0-29Q-9-36-2-42 6-45 6-38 4-34 0-36', s, 3.600) + L('M-8-28q-3-4-7-4M9-27q3-4 7-4', s, 2.600)
},
kleid: {
  forscher: (o) => P('M-13 33L0 47-13 55-22 38ZM13 33L0 47 13 55 22 38Z', lt(o, .3)) + sp((a) => P(`M${a * 40} 80C${a * 41} 52 ${a * 31} 43 ${a * 19} 37L${a * 11} 80Z`, '#a98a55') + P(`M${a * 17} 60h${a * 14}v14h${-a * 15}z`, '#8c6f40') + L(`M${a * 17} 64h${a * 14}`, '#c9ab74', 2)) + L('M-15 36Q-9 58-6 62M15 36Q9 58 6 62', '#4a3a34', 2.600) + sp((a) => P(`M${a * 1} 60h${a * 9}l${a * 3} 14h${-a * 12}z`, '#33304a') + E(a * 7, 75, 6.500, 4, '#7fb7cc')),
  kamera: (o) => P('M-13 33L0 47-13 55-22 38ZM13 33L0 47 13 55 22 38Z', lt(o, .28)) + L('M-17 37L-12 58M17 37L12 58', '#4a3a34', 3.400) + P('M-17 56h9l3-5h10l3 5h9v19h-34z', '#33304a') + C(0, 66, 7.500, '#d5dbe3') + C(0, 66, 5, '#4d79b8') + C(-1.500, 64.500, 1.600, '#fff') + C(12, 60, 1.800, ROT),
  schwimm: (o) => P('M-13 35q13 10 26 0l4 3q-17 14-34 0z', lt(o, .3)) + sp((a) => P(`M${a * 33} 80Q${a * 34} 50 ${a * 20} 38L${a * 9} 47 ${a * 2.500} 80Z`, '#f2872f') + L(`M${a * 29} 57Q${a * 18} 60 ${a * 5} 58`, '#f8f2b0', 5)) + L('M0 50V80', '#a84f1a', 2.200) + P('M-7 66H7v6H-7z', '#33304a'),
  parka: (o) => P('M-24 40Q-20 25-8 29H8Q20 25 24 40 14 56 0 56-14 56-24 40Z', '#efe3d2') + P('M-13 33Q0 47 13 33L10 28H-10Z', dk(o, .4)) + L('M-22 41q4 3 7 7M22 41q-4 3-7 7M-9 51l3-5M9 51l-3-5', '#d3c2ab', 2.400) + L('M0 56V80', dk(o, .35), 2.600) + sp((a) => L(`M${a * 14} 70h${a * 14}`, dk(o, .3), 2.600)) + P('M20 57h11v7H20z', '#f7f1e6') + C(25.500, 60.500, 2.200, '#4d79b8'),
  frack: (o) => P('M-13 33L0 70 13 33Z', CREME) + P('M-13 33L-1 70-12 78-27 42ZM13 33L1 70 12 78 27 42Z', '#33304a') + P('M0 42l-10-6v12zM0 42l10-6v12z', GOLD) + C(0, 42, 2.800, '#c98a2f') + [56, 65].map((y) => sp((a) => L(`M${a * 21} ${y}h${a * 9}`, GOLD, 2.800))).join('') + sp((a) => L(`M${a * 30} 45L${a * 40} 53`, GOLD, 5)),
  uniform: (o) => P('M-13 33L0 60 13 33Z', CREME) + P('M0 41l4 5-3 20h-2l-3-20z', dk(o, .3)) + P('M-14 33L0 62-9 70-25 41ZM14 33L0 62 9 70 25 41Z', lt(o, .16)) + C(0, 72, 2.300, GOLD) + P('M18 57h12v3.500H18z', GOLD),
  ranger: (o) => P('M-13 33L0 46-13 55-22 38ZM13 33L0 46 13 55 22 38Z', lt(o, .24)) + L('M0 47V80', dk(o), 2) + [-28, 13].map((x) => P(`M${x} 60h15v13q-7 4-15 0z`, dk(o, .13)) + L(`M${x} 62h15`, dk(o, .3), 2)).join('') + stern(21, 53, 5, GOLD),
  schurz: (o) => P('M-13 35q13 10 26 0l4 3q-17 14-34 0z', lt(o, .3)) + P('M-16 52H16L21 80H-21Z', '#fbf7ee') + P('M4 52H16L21 80H8Z', '#e2d8d0') + L('M-15 53L-19 39M15 53L19 39', '#fbf7ee', 4) + L('M-8 68q8 5 16 0', '#cfc3b8', 2.200),
  clown: () => [[-26, 58, '#f0c14e'], [-31, 73, '#3e8e88'], [27, 57, '#3e8e88'], [31, 73, '#f0c14e'], [-15, 74, '#d9606a'], [15, 74, '#d9606a']].map(([x, y, c]) => C(x, y, 4, c)).join('') + [-22, -11, 0, 11, 22].map((x, i) => E(x, 41 - Math.abs(x) * .18, 7.500, 8, i % 2 ? '#fbf7ee' : '#a9c8ff')).join('') + C(0, 58, 5, '#f0c14e') + C(0, 72, 5, '#f0c14e'),
  narr: (o) => P('M0 34V80H44Q46 48 13 34Z', '#3e8e88') + [-30, -15, 0, 15, 30].map((x, i) => P(`M${x - 9} ${38 + Math.abs(x) * .16}h18l-9 17z`, i % 2 ? GOLD : '#5b4a86') + C(x, 56 + Math.abs(x) * .16, 2.700, '#f0c14e')).join('') + P('M-17 33Q0 44 17 33L30 42Q0 52-30 42Z', '#5b4a86'),
  glitzer: (o, h) => P('M-44 80C-46 48-28 40-14 33L-9 47-20 80ZM44 80C46 48 28 40 14 33L9 47 20 80Z', h) + P('M27 44C39 50 44 60 44 80H33Q36 58 27 44Z', dk(h, .16)) + L('M-17 37L-12 52M17 37L12 52', o, 7) + stern(0, 62, 8, '#f8d777') + [[-13, 56], [13, 56], [-15, 72], [15, 72], [0, 76]].map(([x, y]) => C(x, y, 1.800, '#fbf7ee')).join(''),
  massband: (o) => P('M-13 26Q0 33 13 26L15 40Q0 48-15 40Z', lt(o, .16)) + L('M-17 36Q-22 56-17 80M17 36Q22 54 19 70', '#f0c14e', 7) + [46, 54, 62, 70].map((y) => L(`M-22 ${y}h4`, I, 1.500) + (y < 66 ? L(`M19 ${y}h4`, I, 1.500) : '')).join(''),
  halstuch: (o) => L('M0 50V80', dk(o), 2) + P('M18 60h13v13q-6 4-13 0z', dk(o, .14)) + P('M-22 36Q0 50 22 36L25 43Q10 58 0 58T-25 43Z', ROT) + P('M0 58l-9 17 7 1 3-13 5 12 6-4z', '#a83244') + C(0, 57, 4.600, GOLD),
  trainer: (o) => P('M-14 32Q0 42 14 32L16 41Q0 52-16 41Z', lt(o, .35)) + L('M0 47V80', CREME, 2.400) + sp((a) => L(`M${a * 25} 42Q${a * 38} 54 ${a * 39} 80`, CREME, 3) + L(`M${a * 31} 43Q${a * 42} 56 ${a * 43} 80`, CREME, 2)) + L('M-12 36Q-8 56 2 60M12 36Q10 54 2 60', '#33304a', 2) + C(3, 64, 5, GOLD) + P('M3 59h9v5H3z', GOLD) + C(3, 64, 1.800, '#8c5630'),
  bad: (o, h) => P('M-44 80C-46 48-28 40-14 33L-10 46Q-14 60-16 80ZM44 80C46 48 28 40 14 33L10 46Q14 60 16 80Z', h) + P('M-14 33Q0 44 14 33L11 52Q0 58-11 52Z', h) + P('M28 45Q37 52 38 80H31Q34 58 28 45Z', dk(h, .16)) + L('M-16 37L-12 56M16 37L12 56', o, 6) + L('M-12 66q6-4 12 0t12 0', CREME, 2.600),
  muster: (o) => P('M-13 26Q0 33 13 26L15 41Q0 49-15 41Z', lt(o, .16)) + L('M-34 57Q0 65 34 57M-37 73Q0 80 37 73', CREME, 2.400) + [-27, -18, -9, 0, 9, 18, 27].map((x, i) => P(`M${x} ${61 - Math.abs(x) * .1}l3.500 4.500-3.500 4.500-3.500-4.500z`, i % 2 ? GOLD : CREME)).join(''),
  kittel: (o) => P('M-12 34L0 68 12 34Z', o == '#f4f2ee' ? '#3e8e88' : lt(o, .3)) + P('M-14 33L0 68-10 74-25 40ZM14 33L0 68 10 74 25 40Z', '#ded7d3') + P('M15 60h15v14H15z', '#e6dfda') + L('M19 60v-6M24 60v-7', ROT, 2.600) + L('M29 60v-5', '#4d79b8', 2.600) + L('M0 70V80', '#cfc7c2', 2),
  koller: (o) => P('M-17 33Q0 44 17 33 30 38 36 50 0 64-36 50-30 38-17 33Z', '#c98a2f') + L('M-34 51Q0 64 34 51', '#8c5630', 2.400) + L('M-5 46l10 9M5 46l-10 9', '#fbf7ee', 2) + P('M-9 64h18v10q-9 8-18 0z', '#f0c14e'),
  spucktuch: (o) => P('M-19 36Q0 26 19 36 24 58 0 62-24 58-19 36Z', '#fbf7ee') + P('M8 32q6 1 11 4 5 22-19 26 12-12 8-30z', '#e2d8d0') + C(-5, 47, 4, '#f0a08c') + C(5, 49, 3, '#8fd0b8') + C(0, 55, 2.200, '#f0c14e'),
  ballkleid: (o, h) => P('M-32 46C-24 41-18 38-13 34Q0 44 13 34C18 38 24 41 32 46Q14 60 0 60T-32 46Z', h) + L('M-33 47Q-14 61 0 61T33 47', CREME, 5) + [-16, -8, 0, 8, 16].map((x) => C(x, 47 - Math.abs(x) * .25, 2.300, '#fbf7ee')).join('') + stern(0, 72, 5, GOLD),
  schiene: (o) => P('M-13 33L0 47-13 55-22 38ZM13 33L0 47 13 55 22 38Z', CREME) + sp((a) => P(`M${a * 40} 80C${a * 40} 52 ${a * 29} 43 ${a * 18} 37L0 62V80Z`, dk(o, .14))) + C(0, 68, 2.200, GOLD) + C(0, 76, 2.200, GOLD) + L('M4 70Q14 78 24 68', GOLD, 2.200) + P('M20 60h11v5H20z', dk(o, .35))
},
tier: {
  affe: (m) => P('M-36 80Q-36 36 0 34T36 80Z', '#7a4f37') + P('M-19 80Q-20 50 0 47T19 80Z', '#e6bd92') + sp((s) => C(s * 30, -4, 11, '#7a4f37') + C(s * 30, -3, 6.500, '#e6bd92')) + P('M-29-2C-30-40 30-40 29-2 30 24 16 36 0 36S-30 24-29-2Z', '#8a5a3f') + P('M5-30C24-27 29-14 29-2 30 24 16 36 4 36 24 18 20-14 5-30Z', '#74482f') + P('M0-14C6-24 24-20 22-2 28 18 16 32 0 32S-28 18-22-2C-24-20-6-24 0-14Z', '#f0cda4') + P('M-7-29q2-9 8-12 0 5 3 7 4-4 8-3-3 5-4 9z', '#74482f') + augen(10, -3, 3.400, m) + C(-3, 8, 1.400, '#8a5a3f') + C(3, 8, 1.400, '#8a5a3f') + mund(m, 17, 9) + sp((s) => E(s * 17, 11, 4, 3, '#eea08c')),
  faultier: (m) => P('M-38 80Q-38 36 0 33T38 80Z', '#a08a6c') + P('M8 35Q38 42 38 80H22Q26 54 8 35Z', '#86714f') + P('M-31 0C-32-37 32-37 31 0 31 25 17 35 0 35S-31 25-31 0Z', '#b39b7a') + P('M5-27C26-24 31-12 31 0 31 25 17 35 4 35 26 18 22-12 5-27Z', '#99825f') + E(0, 4, 25, 22, '#f0dfbf') + sp((s) => `<g transform="rotate(${s * 24} ${s * 13} 3)">${E(s * 13, 3, 12, 6.500, '#6b543d')}</g>`) + sp((s) => m == 'froh' ? L(`M${s * 12 - 4} 3q4-5 8 0`, '#fbf7ee', 2.500) : zu(m) ? C(s * 12, 1, 5.600, '#fffaf0') + C(s * 12 + 2, 1.500, 3, I) : C(s * 12, 1, 3.600, I) + C(s * 12 - 1, 0, 1.100, '#fff')) + E(0, 9, 6, 4.300, I) + mund(m, 17, 8) + P('M-18-26q6-8 14-7-2 3 0 6 6-6 13-3-4 3-4 7z', '#86714f') + P('M14-24q4-14 16-15-2 14-12 18z', '#6fae52'),
  eule: (m) => P('M-37 80Q-38 34 0 32T37 80Z', '#8a6446') + P('M-20 80Q-21 48 0 45T20 80Z', '#e9d2a8') + [[-9, 58], [0, 62], [9, 58], [-5, 70], [5, 70]].map(([x, y]) => L(`M${x - 3} ${y}q3 4 6 0`, '#b98f5f', 2.200)).join('') + P('M-29-18L-32-41-12-30H12L32-41 29-18Z', '#74523a') + P('M-31 0C-32-38 32-38 31 0 31 25 17 35 0 35S-31 25-31 0Z', '#9c7351') + P('M5-28C26-25 31-12 31 0 31 25 17 35 4 35 25 18 22-12 5-28Z', '#835d40') + sp((s) => C(s * 13, 0, 15, '#f0dfbf') + C(s * 13, 0, 9.500, '#f0c14e')) + sp((s) => m == 'froh' ? C(s * 13, 0, 9.500, '#f0dfbf') + L(`M${s * 13 - 6} 2q6-8 12 0`, I, 2.800) : C(s * 13 + (zu(m) ? 3 : 0), 0, 5.400, I) + C(s * 13 - 1.800 + (zu(m) ? 3 : 0), -2, 1.800, '#fff')) + P('M-6 7Q0 3 6 7L0 20Z', '#e8a53a') + P('M0 5q4 0 6 2L0 20Z', '#c98a2f') + sp((s) => `<circle cx="${s * 13}" cy="0" r="15" fill="none" stroke="#4a5578" stroke-width="2.600"/>`),
  roboter: (m) => P('M-34 80V50Q-34 40-22 40H22Q34 40 34 50V80Z', '#8fa6bd') + P('M16 40h6q12 0 12 10V80H22V50Q22 42 16 40Z', '#7389a1') + P('M-18 54h36v20h-36z', '#33405c') + L('M-14 66h6l3-7 5 11 4-7h10', '#8fe3c4', 2.400) + P('M-10 30h20v10h-20z', '#5d6b85') + L('M0-34V-45', '#5d6b85', 4) + C(0, -48, 5.500, ROT) + C(-1.500, -50, 1.700, '#ffc9c4') + sp((s) => P(`M${s * 31}-12h${s * 7}v18h${-s * 7}z`, '#f0c14e')) + `<rect x="-32" y="-34" width="64" height="66" rx="15" fill="#c3d2e0"/><path d="M8-34h9q15 0 15 15v36q0 15-15 15H8q14-6 14-20v-26q0-14-14-20z" fill="#a4b7c9"/><rect x="-25" y="-21" width="50" height="27" rx="10" fill="#33405c"/>` + sp((s) => m == 'froh' ? L(`M${s * 11 - 5}-4q5-8 10 0`, '#8fe3f2', 3.400) : zu(m) ? C(s * 11, -8, 7, '#8fe3f2') + C(s * 11 + 2.500, -7, 3, '#33405c') : `<rect x="${s * 11 - 4.500}" y="-14" width="9" height="12" rx="4.500" fill="#8fe3f2"/>`) + (m == 'froh' ? P('M-12 13h24q-1 12-12 12t-12-12z', '#33405c') + P('M-10 13h20v3.500h-20z', '#fff') : zu(m) ? L('M-10 19l5-4 5 4 5-4 5 4', '#33405c', 2.800) : L('M-10 16q10 7 20 0', '#33405c', 2.800)),
  alien: (m) => P('M-30 80Q-30 40 0 36T30 80Z', '#6f58a8') + P('M6 37Q30 42 30 80H18Q22 54 6 37Z', '#584489') + P('M-14 36Q0 48 14 36L18 44Q0 58-18 44Z', '#f0c14e') + sp((s) => L(`M${s * 11}-26Q${s * 13}-40 ${s * 21}-46`, '#5fa35a', 4) + C(s * 22, -48, 5.500, '#f0c14e')) + sp((s) => P(`M${s * 26}-6L${s * 42}-14 ${s * 29} 12Z`, '#5fa35a')) + P('M-31-4C-32-40 32-40 31-4 30 20 14 36 0 36S-30 20-31-4Z', '#8ccf7e') + P('M5-31C26-27 31-15 31-4 30 20 14 36 4 36 24 14 22-14 5-31Z', '#74b867') + sp((s) => m == 'froh' ? L(`M${s * 13 - 6} 2q6-9 12 0`, I, 3.200) : `<g transform="rotate(${s * 14} ${s * 13} -1)">${E(s * 13, -1, 9, 11, '#fffaf0') + E(s * 13 + (zu(m) ? 3 : 0), 0, 5, 7, I) + C(s * 13 - 1.500 + (zu(m) ? 3 : 0), -4, 2, '#fff')}</g>`) + mund(m, 19, 7) + [[-20, -20], [21, -18], [-24, 12], [16, -24]].map(([x, y], i) => C(x, y, 2 + i % 2, '#5fa35a')).join(''),
  krake: (m) => [-33, -19, 19, 33].map((x) => L(`M${x * .5} 26Q${x * 1.300} 40 ${x} 54T${x * 1.150} 82`, '#c4587a', 11) + C(x * 1.060, 64, 2.400, '#f7c3d0')).join('') + [-7, 7].map((x) => L(`M${x} 28Q${x * 1.800} 50 ${x} 82`, '#d96a8c', 12) + [48, 60, 72].map((y) => C(x * 1.300, y, 2.400, '#f7c3d0')).join('')).join('') + P('M-33-4C-34-48 34-48 33-4 33 24 18 38 0 38S-33 24-33-4Z', '#e07b9a') + P('M6-37C27-33 33-19 33-4 33 24 18 38 4 38 27 16 23-20 6-37Z', '#cb6485') + E(-15, -26, 6, 4, '#f0a3ba') + C(-6, -31, 2.200, '#f0a3ba') + augen(13, 0, 4.400, m) + mund(m, 14, 7) + sp((s) => E(s * 22, 11, 5, 3.400, '#f4b0c0')),
  elch: (m) => P('M-34 80Q-34 38 0 36T34 80Z', '#7a553d') + P('M-20 38Q0 50 20 38 25 45 20 51 0 62-20 51-25 45-20 38Z', '#4d79b8') + L('M-12 43l-3 12M1 46v13M13 43l3 12', CREME, 3.200) + sp((s) => P(`M${s * 12}-24Q${s * 22}-30 ${s * 20}-44 ${s * 24}-52 ${s * 28}-44 ${s * 33}-55 ${s * 37}-43 ${s * 45}-50 ${s * 45}-36 ${s * 42}-20 ${s * 17}-15Z`, '#d9b98a') + P(`M${s * 21}-14Q${s * 38}-16 ${s * 38}-4 ${s * 28} 2 ${s * 20}-5Z`, '#6b4833')) + P('M-22-6C-24-34 24-34 22-6 24 4 26 14 22 26 16 38-16 38-22 26-26 14-24 4-22-6Z', '#96694b') + P('M4-27C18-26 22-16 22-6 24 4 26 14 22 26 18 34 10 35 4 35 18 14 14-16 4-27Z', '#7f573d') + E(0, 22, 21, 14, '#c9a27c') + sp((s) => E(s * 8, 17, 2.600, 3.400, '#5b3d2c')) + augen(11, -5, 3.300, m) + mund(m, 25, 8) + P('M-9-27q3-9 10-9-1 4 2 6 4-3 7 1-4 2-5 5z', '#6b4833'),
  hamster: (m) => P('M-37 80Q-39 38 0 34T37 80Z', '#dd9a4e') + P('M-22 80Q-23 50 0 47T22 80Z', '#fbf1dd') + sp((s) => C(s * 23, -24, 9.500, '#c9833c') + C(s * 23, -23, 5, '#f3b3a4')) + P('M-34 6C-36-36 36-36 34 6 36 26 18 35 0 35S-36 26-34 6Z', '#e8a85c') + P('M5-26C28-23 34-10 34 6 36 26 18 35 4 35 28 20 24-10 5-26Z', '#d4914a') + P('M0-27Q7-10 5 0 26 0 28 14 24 32 0 32T-28 14Q-26 0-5 0-7-10 0-27Z', '#fbf1dd') + augen(14, -5, 3.600, m) + P('M-4 7h8l-4 5z', '#d9606a') + L('M0 12v4', I, 2) + (m == 'froh' ? P('M-6 16h12q0 9-6 9t-6-9z', '#7c2f45') : L('M0 16Q-5 20-9 16M0 16Q5 20 9 16', I, 2.200)) + P('M-3 16.500h6v4h-6z', '#fff') + sp((s) => E(s * 21, 13, 5.500, 4, '#f5b9a8')) + sp((s) => E(s * 11, 55, 6, 5, '#f3b3a4')) + E(0, 54, 6, 8, '#e0b04a') + L('M0 48v12', '#a87a2a', 1.500),
  ferkel: (m) => P('M-36 80Q-36 38 0 36T36 80Z', '#ee9fa6') + P('M7 37Q36 42 36 80H22Q26 54 7 37Z', '#dd868f') + P('M-19 38Q0 50 19 38L22 45Q0 60-22 45Z', '#6d9a4c') + sp((s) => P(`M${s * 11}-26L${s * 32}-40Q${s * 36}-22 ${s * 26}-10Z`, '#e08a93') + P(`M${s * 17}-24L${s * 29}-33Q${s * 31}-22 ${s * 25}-15Z`, '#f6bcc0')) + P('M-31 1C-32-37 32-37 31 1 31 25 17 35 0 35S-31 25-31 1Z', '#f4b0b5') + P('M5-27C26-24 31-11 31 1 31 25 17 35 4 35 25 18 22-12 5-27Z', '#e89aa1') + augen(13, -4, 3.400, m) + E(0, 11, 12.500, 9, '#e58690') + sp((s) => E(s * 4.500, 11, 2.200, 3.400, '#a84f5e')) + mund(m, 23, 7) + sp((s) => E(s * 22, 9, 4.500, 3, '#ec8a94')),
  kuh: (m) => P('M-37 80Q-37 38 0 36T37 80Z', '#fbf7ee') + P('M12 38Q37 46 37 80H16Q28 58 12 38Z', '#4a4458') + P('M-37 76q8-18 18-12 4 8-2 16h-16z', '#4a4458') + L('M-17 40Q0 52 17 40', ROT, 6) + P('M-7 48h14l4 14h-22z', GOLD) + C(0, 63, 3, '#a87a2a') + sp((s) => P(`M${s * 12}-26Q${s * 14}-40 ${s * 26}-42 ${s * 24}-30 ${s * 20}-22Z`, '#e6cfa0') + P(`M${s * 22}-16Q${s * 42}-22 ${s * 43}-8 ${s * 32} 2 ${s * 21}-6Z`, s < 0 ? '#4a4458' : '#e8ded2') + P(`M${s * 26}-13Q${s * 37}-16 ${s * 37}-8 ${s * 31}-3 ${s * 25}-7Z`, '#f3b3b0')) + P('M-25-4C-27-36 27-36 25-4 27 8 26 34 0 34S-27 8-25-4Z', '#fbf7ee') + P('M-25-4C-26-28-10-29-3-28-2-14-4 6-16 8-25 8-25 2-25-4Z', '#4a4458') + P('M12-26C22-23 25-14 25-4 27 8 26 34 4 34 22 18 20-10 12-26Z', '#e2d8d0') + E(0, 21, 22, 13, '#f3b3b0') + sp((s) => E(s * 8, 17, 2.600, 3.400, '#b9656c')) + (m == 'froh' ? sp((s) => L(`M${s * 12 - 4}-3q4-6 8 0`, s < 0 ? CREME : I, 2.600)) : sp((s) => zu(m) ? C(s * 12, -4, 5.800, '#fffaf0') + C(s * 12 + 2, -3.500, 3, I) : E(s * 12, -4, 4.400, 5, '#fffaf0') + C(s * 12, -3.500, 3.300, I) + C(s * 12 - 1, -5, 1.100, '#fff'))) + mund(m, 25, 8) + P('M-8-28q4-8 9-8 0 4 3 5 4-2 6 2-4 1-6 4z', '#4a4458'),
  ente: (m) => P('M-36 80Q-36 38 0 34T36 80Z', '#f7f1e6') + P('M8 36Q36 42 36 80H22Q26 54 8 36Z', '#ded4c9') + P('M-18 36Q0 48 18 36L22 43Q0 58-22 43Z', '#4d79b8') + P('M0 48l-12-7v14zM0 48l12-7v14z', '#4d79b8') + C(0, 48, 3.600, '#36598c') + P('M-27 0C-28-38 28-38 27 0 27 24 15 34 0 34S-27 24-27 0Z', '#fbf7ee') + P('M5-28C22-25 27-13 27 0 27 24 15 34 4 34 21 18 19-12 5-28Z', '#e4dad0') + L('M-3-28q-6-9 0-14M2-28q2-10 9-11', '#fbf7ee', 4.500) + augen(11, -5, 3.500, m) + (m == 'froh' ? P('M-17 8Q0 0 17 8 14 12 0 12T-17 8Z', '#f2a03a') + P('M-13 12Q0 14 13 12 9 25 0 25T-13 12Z', '#c2761f') + P('M-7 20q7-5 14 0-3 5-7 5t-7-5z', '#e2707f') : P('M-17 9Q-8-1 0 1 8-1 17 9 10 19 0 19T-17 9Z', '#f2a03a') + L('M-16 9.500Q0 15 16 9.500', '#c2761f', 2.400)) + sp((s) => C(s * 3.500, 4, 1.200, '#a85f14') + E(s * 19, 5, 4, 3, '#f5c0b0')),
  fuchs: (m) => P('M-33 80Q-33 36 0 34T33 80Z', '#d9722f') + P('M-16 80Q-18 50 0 46T16 80Z', '#fbf1dd') + P('M-19 36Q0 48 19 36L22 43Q0 58-22 43Z', '#3e8e88') + P('M10 48l10 20 6-6-8-17z', '#2f6f6b') + sp((s) => P(`M${s * 29}-4L${s * 30}-44 ${s * 5}-24Z`, '#d9722f') + P(`M${s * 25}-15L${s * 26}-35 ${s * 13}-23Z`, '#4a3040')) + P('M-30-4C-28-34 28-34 30-4 26 16 10 34 0 34S-26 16-30-4Z', '#e8853c') + P('M5-26C22-24 29-16 30-4 26 16 10 34 3 34 18 14 18-14 5-26Z', '#d0702c') + P('M-30-3Q-14 0-6 10 0 14 6 10 14 0 30-3 25 17 10 32 0 37-10 32-25 17-30-3Z', '#fbf1dd') + augen(12, -4, 3.400, m) + E(0, 19, 5.500, 4.200, I) + C(-1.500, 17.800, 1.200, '#fff') + (m == 'froh' ? P('M-5 25h10q0 7-5 7t-5-7z', '#7c2f45') : L('M0 23Q-4 28-8 25M0 23Q4 28 8 25', I, 2.200)),
  drache: (m) => sp((s) => P(`M${s * 20} 50Q${s * 30} 22 ${s * 48} 24 ${s * 43} 34 ${s * 47} 42 ${s * 39} 44 ${s * 40} 54L${s * 30} 56Z`, '#d9772f')) + P('M-30 80Q-32 38 0 36T30 80Z', '#4f9a86') + P('M-17 80Q-18 52 0 48T17 80Z', '#f3dc9a') + L('M-13 60q13 5 26 0M-15 71q15 5 30 0', '#d9b765', 2.200) + sp((s) => P(`M${s * 11}-24Q${s * 12}-40 ${s * 23}-45 ${s * 25}-32 ${s * 21}-20Z`, '#f3dc9a') + P(`M${s * 24}-8L${s * 42}-15 ${s * 38} 0 ${s * 26} 5Z`, '#3f806f')) + P('M-7-27L0-41 7-27Z', '#d9772f') + P('M-28-6C-29-36 29-36 28-6 30 4 30 14 25 22 18 36-18 36-25 22-30 14-30 4-28-6Z', '#63b39d') + P('M5-29C24-26 28-16 28-6 30 4 30 14 25 22 20 32 10 33 4 33 24 14 20-16 5-29Z', '#529c88') + E(0, 18, 21, 12, '#8ccdb8') + sp((s) => E(s * 7, 12, 2.400, 3, '#2f6f60')) + augen(12, -6, 4, m) + mund(m, 21, 9) + (m == 'froh' ? '' : P('M5 23l3 5 2.500-5.500z', '#fff')) + sp((s) => E(s * 22, 6, 4, 3, '#f0a08c')),
  robbe: (m) => P('M-38 80Q-40 40 0 34T38 80Z', '#9fb0c2') + P('M-22 80Q-24 52 0 47T22 80Z', '#dfe7ee') + P('M8 36Q38 42 38 80H24Q28 54 8 36Z', '#8697ab') + P('M-32 2C-33-36 33-36 32 2 32 26 18 35 0 35S-32 26-32 2Z', '#b4c3d2') + P('M5-26C27-23 32-10 32 2 32 26 18 35 4 35 27 18 23-12 5-26Z', '#9dafc1') + augen(14, -3, 5, m) + sp((s) => E(s * 7.500, 15, 10, 8, '#e9eff4')) + E(0, 8, 6, 4.500, I) + C(-1.500, 6.700, 1.300, '#fff') + L('M0 12v5', I, 2) + (m == 'froh' ? P('M-5 20q5 3 10 0 0 8-5 8t-5-8z', '#d9606a') : L('M0 17Q-5 22-10 18M0 17Q5 22 10 18', I, 2.200)) + L('M-16 13L-31 10M-16 18L-30 20M16 13L31 10M16 18L30 20', '#6d7d90', 1.700) + [[-20, -15], [-13, -20], [18, -17]].map(([x, y]) => C(x, y, 2, '#8ea0b3')).join(''),
  delfin: (m) => P('M-34 80Q-36 40 0 34T34 80Z', '#5b9cc4') + P('M-19 80Q-20 52 0 47T19 80Z', '#e2f0f5') + P('M8 36Q34 42 34 80H22Q26 54 8 36Z', '#4884ab') + P('M-5-28Q0-50 20-48 12-40 14-26Z', '#4884ab') + P('M-29-2C-30-36 30-36 29-2 29 24 16 35 0 35S-29 24-29-2Z', '#6cafd6') + P('M5-28C24-25 29-14 29-2 29 24 16 35 4 35 24 16 20-14 5-28Z', '#5799c0') + P('M-26 8Q-14 4-10 10-4 5 0 5T10 10Q14 4 26 8 22 35 0 35T-26 8Z', '#e2f0f5') + augen(16, -3, 3.700, m) + P('M-17 12Q-14 3 0 3T17 12Q17 21 0 21T-17 12Z', '#7dbce0') + P('M4 3Q15 4 17 12 17 20 4 21 13 13 4 3Z', '#5fa6cd') + (m == 'froh' ? P('M-15 15Q0 21 15 15 11 30 0 30T-15 15Z', '#7c2f45') + P('M-8 24q8-5 16 0-3 6-8 6t-8-6z', '#e2707f') : L('M-17 13Q0 25 17 13', '#2f5f80', 2.500)) + sp((s) => E(s * 22, 8, 4, 2.800, '#f0b3b0'))
},
eng: 'forscher schwimm parka frack ranger glitzer bad muster kittel clown narr schiene ballkleid massband kamera halstuch trainer uniform',
// n Name, r Rolle, k Kind, h Haut (H[0] bis H[3]), s Haarfarbe, o Kleidung
leute: {
  // Dschungel
  amaya: { n: 'Amaya', r: 'Vogelforscherin', h: H[2], s: '#2f2329', o: '#5f8f7a', haar: 'busch', hf: '#c2a468', hb: '#8c3f45', lang: 1, kl: 'forscher' },
  bente: { n: 'Bente', r: 'Kanuführerin', h: H[0], s: '#b5602f', o: '#4d79b8', haar: 'schwanz', spross: 1, kl: 'schwimm' },
  cosmo: { n: 'Cosmo', r: 'Pflanzenforscher', h: H[3], s: '#2b2030', o: '#6d9a4c', haar: 'busch', hf: '#7a8f4e', hb: '#f0c14e', blatt: 1, brille: '#e0b04a', kl: 'kragen' },
  daya: { n: 'Daya', r: 'Kartenzeichnerin', h: H[1], s: '#33242a', o: '#c98a2f', haar: 'lockenlang', brille: '#3e8e88', kl: 'halstuch' },
  enzo: { n: 'Enzo', r: 'Tierfotograf', h: H[0], s: '#4a2c26', o: '#3e8e88', haar: 'wuschel', bart: 'voll', kl: 'kamera' },
  coco: { n: 'Coco', r: 'Affe', tier: 'affe' }, flora: { n: 'Flora', r: 'Faultier', tier: 'faultier' },
  // Zoo und Tierpraxis
  ayla: { n: 'Ayla', r: 'Tierpflegerin', h: H[1], s: '#4a2c26', o: '#6d9a4c', haar: 'schwanz', kl: 'latz' },
  boris: { n: 'Boris', r: 'Zoodirektor', h: H[0], s: '#8d8089', o: '#7a5a3c', haar: 'glatze', bart: 'voll', brille: '#2b2030', kl: 'fliege' },
  elias: { n: 'Elias', r: 'Tierpfleger', h: H[3], s: '#2b2030', o: '#5f8f4e', haar: 'dreads', hf: '#f0c14e', kl: 'ranger' },
  bommel: { n: 'Bommel', r: 'Hamster', tier: 'hamster' },
  // Zirkus
  arturo: { n: 'Arturo', r: 'Akrobat', h: H[2], s: '#2b2030', o: '#4d79b8', haar: 'seite', bart: 'zwirbel', kl: 'glitzer' },
  bella: { n: 'Bella', r: 'Jongleurin', h: H[3], s: '#2b2030', o: '#d9772f', haar: 'hoch', kl: 'ringel' },
  carlo: { n: 'Carlo', r: 'Clown', h: H[0], s: '#e8853c', o: '#c9474f', haar: 'clown', kl: 'clown' },
  dunja: { n: 'Dunja', r: 'Seiltänzerin', h: H[0], s: '#7a4a2c', o: '#8f3f6e', haar: 'dutt', kette: 1, kl: 'glitzer' },
  ella: { n: 'Ella', r: 'Einradfahrerin', k: 1, h: H[1], s: '#b5602f', o: '#3e8e88', haar: 'zoepfe', kl: 'glitzer' },
  hella: { n: 'Hella', r: 'Zirkusdirektorin', h: H[2], s: '#2f2329', o: '#c9474f', haar: 'zylinder', kette: 1, kl: 'frack' },
  // Theater
  aurelia: { n: 'Aurelia', r: 'Schauspielerin', h: H[0], s: '#8c3a2c', o: '#5b4a86', haar: 'lockenlang', kette: 1, kl: 'ballkleid' },
  balduin: { n: 'Balduin', r: 'Regisseur', h: H[1], s: '#4a2c26', o: '#4a5578', haar: 'baske', bart: 'schnauz', kl: 'schal' },
  clemens: { n: 'Clemens', r: 'Dirigent', h: H[3], s: '#cfc7cf', o: '#33304a', haar: 'wuschel', kl: 'fliege' },
  dana: { n: 'Dana', r: 'Kostümschneiderin', h: H[2], s: '#2f2329', o: '#d98292', haar: 'hoch', brille: '#5b4a86', kl: 'massband' },
  edgar: { n: 'Edgar', r: 'Beleuchter', h: H[0], s: '#ddb04f', o: '#3a4058', haar: 'kappe', hf: '#33304a', bart: 'voll', kl: 'latz' },
  // Burg und Zauberhaus
  arthur: { n: 'Arthur', r: 'Knappe', k: 1, h: H[3], s: '#2b2030', o: '#36598c', haar: 'wuschel', kl: 'koller' },
  bertram: { n: 'Bertram', r: 'König', h: H[1], s: '#cfc7cf', o: '#8c3f45', haar: 'krone', bart: 'voll', kl: 'koenig' },
  cornelius: { n: 'Cornelius', r: 'Hofnarr', h: H[2], s: '#2f2329', o: '#c9474f', haar: 'narr', kl: 'narr' },
  diana: { n: 'Diana', r: 'Prinzessin', k: 1, h: H[1], s: '#33242a', o: '#3e8e88', haar: 'diadem', kl: 'ballkleid' },
  eckbert: { n: 'Eckbert', r: 'Burgwache', h: H[0], s: '#b5602f', o: '#8c3f45', haar: 'wache', bart: 'schnauz', kl: 'ritter' },
  dido: { n: 'Dido', r: 'Kleiner Drache', tier: 'drache' },
  alba: { n: 'Alba', r: 'Zauberschülerin', k: 1, h: H[2], s: '#4a2c26', o: '#6f58a8', haar: 'spitz', hf: '#6f58a8', lang: 1, kl: 'stern' },
  balthasar: { n: 'Balthasar', r: 'Zaubermeister', h: H[3], s: '#efe9e4', o: '#33386e', haar: 'spitz', hf: '#33386e', bart: 'voll', brille: '#e0b04a', kl: 'stern' },
  eulalia: { n: 'Eulalia', r: 'Eule', tier: 'eule' },
  // Weltraum
  blip: { n: 'Blip', r: 'Roboter', tier: 'roboter' }, duu: { n: 'Duu', r: 'Außerirdischer', tier: 'alien' },
  cosima: { n: 'Cosima', r: 'Pilotin', h: H[1], s: '#b5602f', o: '#d9772f', haar: 'astro', kl: 'astro' },
  emmi: { n: 'Emmi', r: 'Mechanikerin', h: H[0], s: '#c9642f', o: '#4d79b8', haar: 'labor', spross: 1, kl: 'latz' },
  falk: { n: 'Falk', r: 'Sternforscher', h: H[2], s: '#2b2030', o: '#f4f2ee', haar: 'seite', brille: '#4d79b8', kl: 'kittel' },
  // Unterwasser und Schiff
  arne: { n: 'Arne', r: 'Taucher', h: H[0], s: '#ddb04f', o: '#2f4a73', haar: 'taucher', bart: 'voll', kl: 'rolli' },
  bruna: { n: 'Bruna', r: 'Meeresforscherin', h: H[3], s: '#2b2030', o: '#3e8e88', haar: 'dreads', kl: 'forscher' },
  carina: { n: 'Carina', r: 'U-Boot-Kapitänin', h: H[2], s: '#2f2329', o: '#2f4a73', haar: 'dienst', hf: '#fbf7ee', lang: 1, kl: 'uniform' },
  delia: { n: 'Delia', r: 'Delfin', tier: 'delfin' }, egon: { n: 'Egon', r: 'Krake', tier: 'krake' },
  britta: { n: 'Britta', r: 'Steuerfrau', h: H[0], s: '#ddb04f', o: '#c9474f', haar: 'bandana', hf: '#36598c', lang: 1, kl: 'ringel' },
  fiete: { n: 'Fiete', r: 'Matrose', h: H[1], s: '#7a4a2c', o: '#4d79b8', haar: 'matrose', kl: 'ringel' },
  ebba: { n: 'Ebba', r: 'Kind an Bord', k: 1, h: H[3], s: '#2b2030', o: '#36598c', haar: 'matrose', lang: 1, kl: 'ringel' },
  // Winter und Antarktis
  anni: { n: 'Anni', r: 'Skilehrerin', h: H[1], s: '#4a2c26', o: '#c9474f', haar: 'waermer', hf: '#4d79b8', kl: 'muster' },
  bjarne: { n: 'Bjarne', r: 'Schlittenbauer', h: H[0], s: '#b5602f', o: '#4d7a5c', haar: 'muetze', bart: 'voll', kl: 'muster' },
  eike: { n: 'Eike', r: 'Kind', k: 1, h: H[2], s: '#2f2329', o: '#6f58a8', haar: 'waermer', hf: '#f0c14e', kl: 'schal' },
  egil: { n: 'Egil', r: 'Elch', tier: 'elch' },
  astrid: { n: 'Astrid', r: 'Eisforscherin', h: H[0], s: '#ddb04f', o: '#c9474f', haar: 'kapuze', hf: '#c9474f', kl: 'parka' },
  bilal: { n: 'Bilal', r: 'Stationskoch', h: H[2], s: '#2b2030', o: '#fbf7ee', haar: 'bandana', hf: '#3e8e88', bart: 'voll', kl: 'koch' },
  camilo: { n: 'Camilo', r: 'Flugzeugpilot', h: H[1], s: '#4a2c26', o: '#7a5a3c', haar: 'flieger', bart: 'schnauz', kl: 'schal' },
  dorota: { n: 'Dorota', r: 'Wetterforscherin', h: H[1], s: '#7a4a2c', o: '#4d79b8', haar: 'kapuze', hf: '#4d79b8', brillehoch: 1, kl: 'parka' },
  enno: { n: 'Enno', r: 'Funker', h: H[3], s: '#2b2030', o: '#c98a2f', haar: 'hoererhaar', kl: 'muster' },
  fanny: { n: 'Fanny', r: 'Robbe', tier: 'robbe' },
  // Bahn und Stadt
  agathe: { n: 'Agathe', r: 'Reisende', h: H[2], s: '#cfc7cf', o: '#3e8e88', haar: 'baske', hf: '#c98a2f', brille: '#8c3f45', kette: 1, kl: 'jacke' },
  benita: { n: 'Benita', r: 'Lokführerin', h: H[1], s: '#33242a', o: '#36598c', haar: 'dienst', hf: '#36598c', lang: 1, kl: 'halstuch' },
  caspar: { n: 'Caspar', r: 'Schaffner', h: H[0], s: '#8d8089', o: '#8c3f45', haar: 'dienst', hf: '#8c3f45', bart: 'schnauz', kl: 'schiene' },
  emir: { n: 'Emir', r: 'Kellner', h: H[1], s: '#2f2329', o: '#33304a', haar: 'seite', bart: 'schnauz', kl: 'fliege' },
  achim: { n: 'Achim', r: 'Bäcker', h: H[0], s: '#7a4a2c', o: '#d9a441', haar: 'baecker', bart: 'schnauz', kl: 'schurz' },
  bahar: { n: 'Bahar', r: 'Busfahrerin', h: H[1], s: '#33242a', o: '#36598c', haar: 'bob', kl: 'uniform' },
  cihan: { n: 'Cihan', r: 'Polizist', h: H[2], s: '#2b2030', o: '#2f4a73', haar: 'dienst', hf: '#2f4a73', hb: '#d5dbe3', kl: 'uniform' },
  // Schwimmbad
  ahmet: { n: 'Ahmet', r: 'Kioskverkäufer', h: H[1], s: '#2b2030', o: '#d9606a', haar: 'kappe', hf: '#f0c14e', bart: 'schnauz', kl: 'schurz' },
  basti: { n: 'Basti', r: 'Bademeister', h: H[0], s: '#ddb04f', o: '#c9474f', haar: 'strubbel', kl: 'trainer' },
  charlotte: { n: 'Charlotte', r: 'Schwimmlehrerin', h: H[3], s: '#2b2030', o: '#3e8e88', haar: 'badekappe', hf: '#3e8e88', kl: 'bad' },
  dina: { n: 'Dina', r: 'Kind', k: 1, h: H[1], s: '#33242a', o: '#6f58a8', haar: 'badekappe', hf: '#e8a53a', kl: 'bad' },
  // Museum und Schule
  albert: { n: 'Albert', r: 'Museumswächter', h: H[1], s: '#cfc7cf', o: '#4a5578', haar: 'dienst', hf: '#4a5578', bart: 'schnauz', kl: 'uniform' },
  bianca: { n: 'Bianca', r: 'Dinoforscherin', h: H[2], s: '#7a4a2c', o: '#b98a4a', haar: 'labor', kl: 'forscher' },
  cyrus: { n: 'Cyrus', r: 'Schatzforscher', h: H[1], s: '#8d8089', o: '#5f8f7a', haar: 'busch', hf: '#8f6040', bart: 'voll', kl: 'kragen' },
  anja: { n: 'Anja', r: 'Sportlehrerin', h: H[0], s: '#ddb04f', o: '#4d79b8', haar: 'schwanz', kl: 'trainer' },
  david: { n: 'David', r: 'Kunstlehrer', h: H[3], s: '#2b2030', o: '#d9772f', haar: 'baske', hf: '#3e8e88', brille: '#f0c14e', kl: 'latz' },
  // Bauernhof
  alwin: { n: 'Alwin', r: 'Bauer', h: H[1], s: '#8d8089', o: '#4d7a5c', haar: 'busch', hf: '#e8c878', hb: '#3e8e88', bart: 'voll', kl: 'latz' },
  carlchen: { n: 'Carlchen', r: 'Ferkel', tier: 'ferkel' }, dora: { n: 'Dora', r: 'Kuh', tier: 'kuh' }, emma: { n: 'Emma', r: 'Ente', tier: 'ente' },
  // Rummel
  alina: { n: 'Alina', r: 'Losverkäuferin', h: H[1], s: '#b5602f', o: '#8f3f6e', haar: 'hoch', kette: 1, kl: 'schuerze' },
  bodo: { n: 'Bodo', r: 'Karussellbesitzer', h: H[0], s: '#8d8089', o: '#36598c', haar: 'hut', bart: 'zwirbel', kl: 'frack' },
  conny: { n: 'Conny', r: 'Zuckerbäckerin', h: H[3], s: '#d98292', o: '#d98292', haar: 'schiffchen', kl: 'schurz' },
  // Zeltplatz
  brigitte: { n: 'Brigitte', r: 'Försterin', h: H[1], s: '#cfc7cf', o: '#4d7a5c', haar: 'busch', hf: '#4d7a5c', hb: '#e0b04a', lang: 1, kl: 'ranger' },
  carsten: { n: 'Carsten', r: 'Angler', h: H[3], s: '#cfc7cf', o: '#5d86ad', haar: 'busch', hf: '#c2a468', bart: 'voll', kl: 'schwimm' },
  dennis: { n: 'Dennis', r: 'Pfadfinder', k: 1, h: H[0], s: '#b5602f', o: '#b99a5f', haar: 'strubbel', spross: 1, kl: 'halstuch' },
  emilia: { n: 'Emilia', r: 'Pfadfinderin', k: 1, h: H[2], s: '#2f2329', o: '#b99a5f', haar: 'busch', hf: '#7a5a3c', lang: 1, kl: 'halstuch' },
  ferdi: { n: 'Ferdi', r: 'Fuchs', tier: 'fuchs' },
  // Zuhause
  bobo: { n: 'Bobo', r: 'Baby', k: 1, h: H[2], s: '#2f2329', o: '#8fd0b8', haar: 'flaum', kl: 'spucktuch' },
  daniel: { n: 'Daniel', r: 'Papa', h: H[2], s: '#2b2030', o: '#4d79b8', haar: 'kurz', bart: 'voll', kl: 'karo' },
  elena: { n: 'Elena', r: 'Mama', h: H[1], s: '#4a2c26', o: '#d9a441', haar: 'lockenlang', kl: 'rolli' },
  // Paris
  adele: { n: 'Adele', r: 'Bäckerin', h: H[3], s: '#2b2030', o: '#4d79b8', haar: 'baecker', kl: 'schurz' },
  basile: { n: 'Basile', r: 'Buchhändler', h: H[0], s: '#8d8089', o: '#4d7a5c', haar: 'wuschel', brille: '#2b2030', kl: 'jacke' },
  camille: { n: 'Camille', r: 'Museumsführerin', h: H[1], s: '#b5602f', o: '#8f3f6e', haar: 'bob', kl: 'uniform' },
  djibril: { n: 'Djibril', r: 'Métrofahrer', h: H[2], s: '#2b2030', o: '#3e8e88', haar: 'kurz', bart: 'voll', kl: 'schiene' },
  estelle: { n: 'Estelle', r: 'Gärtnerin', h: H[0], s: '#ddb04f', o: '#6d9a4c', haar: 'stroh', kl: 'latz' },
  // Kairo
  amr: { n: 'Amr', r: 'Restaurator', h: H[2], s: '#2b2030', o: '#f4f2ee', haar: 'labor', kl: 'kittel' },
  basma: { n: 'Basma', r: 'Buchhändlerin', h: H[1], s: '#4a2c26', o: '#8c3f45', haar: 'lockenlang', brille: '#33304a', kl: 'rolli' },
  dalia: { n: 'Dalia', r: 'Metrofahrerin', h: H[1], s: '#6f58a8', o: '#36598c', haar: 'tuch', kl: 'schiene' },
  emad: { n: 'Emad', r: 'Koch', h: H[2], s: '#4a2c26', o: '#c9474f', haar: 'kurz', bart: 'schnauz', kl: 'schurz' },
  // Nairobi
  achieng: { n: 'Achieng', r: 'Roboterlehrerin', h: H[3], s: '#2b2030', o: '#4d79b8', haar: 'dutt', brille: '#f0c14e', kl: 'kittel' },
  baraka: { n: 'Baraka', r: 'Parkranger', h: H[3], s: '#2b2030', o: '#7a8f4e', haar: 'busch', hf: '#7a8f4e', kl: 'ranger' },
  chebet: { n: 'Chebet', r: 'Cafébesitzerin', h: H[2], s: '#2b2030', o: '#d9a441', haar: 'dreads', kette: 1, kl: 'schurz' },
  daudi: { n: 'Daudi', r: 'Busfahrer', h: H[3], s: '#2b2030', o: '#c9474f', haar: 'kappe', hf: '#4d79b8', kl: 'hoodie' },
  esther: { n: 'Esther', r: 'Roboterbauerin', k: 1, h: H[3], s: '#2b2030', o: '#6f58a8', haar: 'perlen', kl: 'kragen' },
  // Tokio
  akari: { n: 'Akari', r: 'Frau vom Fundbüro', h: H[0], s: '#2b2030', o: '#4a5578', haar: 'bob', kl: 'uniform' },
  chiyo: { n: 'Chiyo', r: 'Lehrerin', h: H[1], s: '#8d8089', o: '#8f6fae', haar: 'dutt', brille: '#33304a', kl: 'jacke' },
  daichi: { n: 'Daichi', r: 'Nudelkoch', h: H[1], s: '#2b2030', o: '#33304a', haar: 'bandana', hf: '#4d79b8', kl: 'schurz' },
  emi: { n: 'Emi', r: 'Kind', k: 1, h: H[0], s: '#2b2030', o: '#d9772f', haar: 'zoepfe', kl: 'hoodie' }
} });
/* ---------- BESETZUNG: Wer gehört an welchen Ort? Je Buchstabe A bis H mindestens eine Figur.
   Genutzt vom Baustein (fertige Rätsel, Vorschläge bei „Figur“) und beim Würfeln neuer Fälle. Schlüssel wie bei den Orten im Vorrat ---------- */
Le.REISENDE = 'ada alma aki bela berta bruno bo cem carla chiara curt dario doris dilan elif edda emil finn fatou fred greta hanna hugo henry'.split(' ');   // Reisegruppe der Weltreise
Le.ORT = Object.fromEntries(Object.entries({
  haus: 'ada alma aki bela bruno bobo cem cleo caruso chiara dario daniel dilan elif elena emil finn fatou greta hanna henry',
  familie: 'ada alma aki bela bruno birte cem cleo caruso chiara dario daniel dilan dora elif elena emma finn fatou greta hanna henry hoppel',
  schule: 'ada aki anja bela berta bo cem chiara cleo dario david dilan elif edda emil finn fred fatou greta hanna hugo henry',
  spielplatz: 'ada aki alma anja bela bo bruno cem chiara dario dilan elif eike emil finn fatou greta gino hanna henry',
  zelt: 'ada aki alma bela bo brigitte carsten caruso chiara dennis dilan emilia erna ferdi fatou finn greta hanna henry',
  museum: 'albert ada alma bianca bela berta cyrus cem chiara dario dilan doris edda elif emil fatou fred greta hanna hugo',
  zirkus: 'arturo ada bella bo carlo caruso dunja doris ella elif fabius fatou greta hella hoppel',
  theater: 'aurelia alma balduin bo clemens carla dana dario edgar elif fabius fatou greta hanna hugo',
  rummel: 'alina ada bodo bela conny caruso chiara dario dilan elif emil fatou finn gino greta hanna henry',
  bad: 'ahmet ada alma basti bruno bela charlotte cem dina dilan emil elif finn fatou greta hanna henry',
  schiff: 'anton ada britta bela curt dodo dario ebba fiete greta goldi hanna henry',
  unterwasser: 'arne anton bruna carina curt delia egon ebba fiete finn greta hanna henry',
  hof: 'alwin alma birte benno carlchen caruso cleo dora dario emma elif erna ferdi fatou greta hoppel hanna',
  burg: 'arthur bertram cornelius diana dido eckbert frida fred gustav goldi hedi hugo',
  zauber: 'alba balthasar cleo dido eulalia erna fabius fips greta goldi hedi hoppel',
  stadt: 'achim alma bahar bela cihan carla caruso dragan dilan esra emil finn fatou gino greta hanna henry',
  praxis: 'ayla ada bommel bela cleo caruso doris dario erna elif flora fatou greta goldi hoppel hanna',
  weltraum: 'amina ada blip bela cosima chiara duu dilan emmi falk finn greta hanna henry',
  winter: 'anni alma bjarne bela carla caruso dilan dario egil eike emil fanny finn fatou greta gerda hanna henry',
  bahn: 'agathe alma benita bruno caspar cem carla dario dilan emir emil fred fatou greta hanna henry',
  zoo: 'ayla ada boris bo coco cem doris dilan elias elif flora fatou gerda greta hanna henry',
  dschungel: 'amaya aki bente bela cosmo coco daya dilan enzo emil flora fips fatou greta hanna henry',
  // Weltreise: Menschen, die dort arbeiten oder wohnen. Die Reisegruppe kommt dazu
  paris: 'adele basile camille djibril estelle',
  kairo: 'amr basma dalia emad',
  nairobi: 'achieng baraka chebet daudi esther',
  tokio: 'akari chiyo daichi emi',
  antarktis: 'astrid bilal camilo dorota enno',
}).map(([k, t]) => [k, [...t.split(' '), ...(/^(paris|kairo|nairobi|tokio|antarktis)$/.test(k) ? Le.REISENDE : [])]]));
}
