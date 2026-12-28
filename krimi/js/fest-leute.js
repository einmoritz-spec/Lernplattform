// Figuren der Weihnachtskampagne, Aufbau wie in leute-orte.js. Alle Kennungen beginnen mit fest_. Nur für js/fest*.js, nicht für die Auswahl im Baustein.
{ const Le = typeof Leute != 'undefined' ? Leute : require('./leute.js'), { P, L, C, E, sp, dk, lt, I, H, VOR, HINT } = Le.stift;
const GOLD = '#e0b04a', CREME = '#fbf7ee', ROT = '#c9474f';
const pony = (s) => P('M-25 2C-30-38 30-38 25 2L23-9H-23Z', s);
const stift = (w) => `<g transform="translate(0 -41) rotate(${w})">${P('M-3.300-29h6.600v52h-6.600z', '#f0c14e') + P('M1-29h2.300v52h-2.300z', '#d39d33') + P('M-3.300-29h6.600v6h-6.600z', '#e58690') + P('M-3.300-23h6.600v2.500h-6.600z', '#c9d2de') + P('M-3.300 23h6.600l-3.300 9z', '#f3dcb8') + P('M-1.200 28.700h2.400l-1.200 3.300z', '#33304a')}</g>`;
const torte = (y) => P(`M27 ${y}h20v8.500h-20z`, '#a8673a') + P(`M40 ${y}h7v8.500h-7z`, '#8c5230') + P(`M25.500 ${y + 2}V${y - 1}Q26 ${y - 4} 29 ${y - 4}H45Q48 ${y - 4} 48.500 ${y - 1}V${y + 2}q-2.900 3-5.750 0-2.900 3-5.750 0-2.900 3-5.750 0-2.900 3-5.750 0Z`, CREME) + C(37, y - 5.500, 2.500, ROT);

Le.dazu({
hint: {
  fest_asta: (s) => HINT.locken(s) + HINT.afro(s),
  fest_bosse: () => `<g transform="scale(.93 1)">${sp((a) => P(`M${a * 20}-18L${a * 45}-31Q${a * 51}-28 ${a * 49}-19L${a * 43}-6Q${a * 38} 0 ${a * 30}-1L${a * 20} 1Z`, a > 0 ? '#74482f' : '#8a5a3f') + L(`M${a * 46}-28L${a * 49}-20 ${a * 43}-7Q${a * 38}-1 ${a * 29}-1`, a > 0 ? '#dccab0' : '#efe0c8', 5) + L(`M${a * 40}-15L${a * 47}-9`, '#5b3826', 3) + C(a * 47.500, -8.500, 2.4, GOLD))}</g>`,
  fest_dilara: (s) => stift(-64) + stift(64) + C(0, -38, 12, s) + L('M-7-41q7-6 14 0M-6-35q6-4 12 0', lt(s, .22), 1.8),
  fest_ernst: (s) => P('M-25-8H25L26 12Q22 16 20 8H-20Q-22 16-26 12Z', s),
  fest_fenja: (s) => HINT.bob(s),
  fest_gloria: (s) => HINT.lang(s),
  fest_jon: () => C(0, 0, 39, '#e07a35') + P('M8-38A39 39 0 0 1 8 38Z', '#c4632a') + C(0, 1, 34, '#efe3d2') + C(0, 1, 29, '#7a3f24'),
  fest_lucy: () => `<g transform="rotate(28 34 30)">${P('M26-22Q34-32 42-22V56H26Z', '#d63f42') + P('M35-28Q40-27 42-22V56H35Z', '#b13138') + P('M26-8h16v5h-16zM26 14h16v5h-16z', CREME)}</g>`,
  fest_teretia: (s) => L('M-44 72V-57', '#8a7f8c', 3.4) + P('M-43-57L-9-51V-44L-43-38Z', '#f2872f') + P('M-34-55.400L-26-54V-41L-34-39.600ZM-18-52.600L-9-51V-44L-18-42.400Z', CREME) + E(-43, -47.5, 2.6, 9.5, '#b85f1e') + P('M-29-2C-31-42 31-42 29-2L31 20Q30 28 22 27H-22Q-30 28-31 20Z', s),
  fest_karim: () => ''
},
vor: {
  fest_asta: (s) => [[-22, -10], [-17, -20], [-7, -25], [5, -26], [16, -21], [22, -11]].map(([x, y]) => C(x, y, 8, s)).join('') + C(-9, -28, 3, lt(s, .22)) + C(4, -30, 2.6, lt(s, .22))
    + `<g transform="translate(2.500 2) scale(.9)">` + L('M28 20Q26 36 38 36 48 36 47 25 46 14 36 15 28 17 30 26', '#b9862f', 6.4) + L('M28 20Q26 36 38 36 48 36 47 25 46 14 36 15 28 17 30 26', '#f0c14e', 4) + L('M28 20Q28 4 35-7', '#f0c14e', 5) + P('M31-4L26-25Q37-31 49-19L39-2Q35 0 31-4Z', '#f0c14e') + P('M39-2L49-19Q46-23 42-25L35-1Z', '#cf9a35') + `<ellipse cx="37.500" cy="-23" rx="12.600" ry="5" transform="rotate(15 37.500 -23)" fill="#9c6f22"/></g>`,
  fest_bosse: (s) => P('M-26-6Q-29-46 0-46T26-6Q14-17 0-17T-26-6Z', '#8a5a3f') + P('M5-46Q28-42 26-6 20-12 13-15 18-32 5-46Z', '#74482f') + L('M0-46V-18', '#5b3826', 1.8) + P('M-27-4Q-25-24 0-24T27-4Q14-14 0-14T-27-4Z', '#efe0c8') + P('M8-23.500Q26-20 27-4 20-10 13-12Z', '#dccab0')
    + P('M-6 38h12l2 6H-8z', s) + C(0, 51, 9.5, s) + P('M2 41.700a9.500 9.500 0 0 1 0 18.600q7-9 0-18.600z', dk(s, .15)) + L('M-6 43q6 4 12 0', '#4d79b8', 3.4) + L('M-5 50q5 4 9 1M-3 55q4 2 7-1', dk(s, .2), 1.6),
  fest_corvin: (s) => VOR.tolle(s) + P('M-15-29Q-10-48 10-45 29-41 24-24 15-35 2-32-8-30-15-29Z', s) + P('M-6-36Q6-44 19-35 6-38-6-36Z', lt(s, .5)),
  fest_dilara: (s) => pony(s) + L('M-14-12v-9M-5-12v-11M5-12v-11M14-12v-9', lt(s, .16), 1.4),
  fest_ernst: (s) => P('M-24-1Q-26-14-20-17H20Q26-14 24-1 20-9 14-11H-14Q-20-9-24-1Z', s)
    + P('M-22-22Q-36-22-40-38L-47-42-42-48-33-43Q-31-33-20-34Z', '#d98a3c') + L('M22-39Q44-42 41-27 38-17 22-20', '#b86d28', 6)
    + P('M-26-12Q-31-50 0-50T26-12Q0-20-26-12Z', '#e39a48') + P('M6-50Q30-46 26-12 20-14 14-15 20-34 6-50Z', '#cb8034') + P('M-27.500-26Q0-35 27.500-26L27-20Q0-29-27-20Z', CREME) + L('M-20-39l4 4 4-5 4 4 4-5 4 5 4-4 4 5 4-4 4 4', '#8c3f45', 2.4) + P('M-27-15Q0-24 27-15V-8Q0-17-27-8Z', '#8c3f45') + C(0, -52, 5.5, '#8c3f45') + C(-1.5, -53.5, 1.8, '#c46a70'),
  fest_fenja: (s) => sp((a) => L(`M${a * 13}-28Q${a * 14}-42 ${a * 25}-54M${a * 15}-40Q${a * 27}-38 ${a * 34}-44M${a * 18}-46Q${a * 12}-52 ${a * 12}-56`, a > 0 ? '#a83244' : ROT, 7))
    + P('M-27 3C-31-39 31-39 27 3 25-7 18-13 3-17-4-12-17-10-22-6Z', s) + P('M-16-25q14-7 26 0-13-3-26 0z', lt(s, .22)) + P('M-28-13Q0-37 28-13L26.500-6Q0-29-26.500-6Z', ROT) + P('M8-25Q20-22 28-13L26.500-6Q18-15 8-18Z', '#a83244') + L('M20 14Q29 19 33 30M27 19q4-1 6 1', '#ecc65a', 2),
  fest_santa: (s) => sp((a) => P(`M${a * 19}-12Q${a * 29}-8 ${a * 25} 8L${a * 20} 4Z`, s)) + P('M-25-17Q-25-50 4-52 32-52 41-24 43-16 40-10 34-18 28-24L25-15Z', '#cf3f48') + P('M4-52Q32-52 41-24 43-16 40-10 34-18 28-24L25-15 12-19Q22-36 4-52Z', '#ab2f3c') + P('M-30-20Q-30-26-23-27 0-34 23-27 30-26 30-20T25-11Q0-20-25-11-30-13-30-20Z', CREME) + P('M10-30Q18-29 23-27 30-26 30-20T25-11Q18-14 10-15 16-22 10-30Z', '#ded6d0') + C(39, -5, 8, CREME) + C(41, -3, 5, '#ded6d0'),
  fest_gloria: (s) => VOR.lang(s) + L('M-27 0C-33-46 33-46 27 0', '#33304a', 5) + sp((a) => `<rect x="${a * 28 - 6}" y="-7" width="12" height="19" rx="5.500" fill="${a > 0 ? '#c79a34' : '#f0c14e'}"/>`) + L('M-28 12Q-26 25-12 24', '#33304a', 2.6) + E(-10, 23.5, 4.6, 3, '#33304a'),
  fest_jon: (s) => P('M-25 0Q-29-34 0-33 29-34 25 0 20-11 6-14-10-12-25 0Z', s) + `<path d="M0-31.500A32.500 32.500 0 1 0 .1-31.500Z" fill="none" stroke="#efe3d2" stroke-width="6"/>` + P('M-33-21Q-31-47 0-48 31-47 34-21 28-17 24-23 18-28 13-23 6-19 1-25-6-30-11-24-17-18-22-23-29-15-33-21Z', '#ffffff') + P('M8-47Q31-44 34-21 28-17 24-23 21-26 18-26 22-38 8-47Z', '#d5e2ee') + L('M-18-38q6-5 13-5', '#d5e2ee', 2.4) + P('M-16 36Q0 41 16 36L20 43Q0 57-20 43Z', '#b8571f'),
  fest_karim: (s) => VOR.kurz(s) + E(37, 42, 7, 5.5, H[2]) + P('M23 34h26v4.500h-26z', '#c98a4c') + P('M40 34h9v4.500h-9z', '#a86f38') + torte(25) + torte(13) + torte(1),
  fest_lucy: () => P('M-26 0Q-29-41 0-41T26 0Q18-15 0-15T-26 0Z', '#f0c14e') + P('M-26 0Q-29-41 0-41-9-30-9-14.200-20-10-26 0Z', '#d63f42') + P('M0-41Q29-41 26 0 20-10 9-14.200 9-30 0-41Z', '#b13138') + sp((a) => L(`M${a * 24}-2C${a * 24} 17 ${a * 15} 31 ${a * 5} 34`, CREME, 2.4)),
  fest_teretia: (s) => P('M-26 1C-31-38 31-38 26 1 22-10 12-15-8-20-14-12-22-9-26 1Z', s) + P('M-6-28q16-2 24 11-11-7-24-11z', lt(s, .5))
},
kleid: {
  fest_asta: (o) => P('M-13 33L0 46-12 54-21 38ZM13 33L0 46 12 54 21 38Z', lt(o, .3)) + L('M0 47V80', dk(o), 2) + L('M26 42L-22 82', '#8c5630', 7) + L('M26 42L-22 82', '#b0743f', 3),
  fest_bosse: (o) => P('M-16 32Q0 46 16 32L25 41Q12 58 0 58T-25 41Z', '#efe0c8') + L('M0 56V80', '#5b3826', 2.4),
  fest_corvin: (o) => P('M-13 34L0 74 13 34Z', CREME) + P('M-13 34L0 74-10 78-25 40ZM13 34L0 74 10 78 25 40Z', dk(o, .2))
    + P('M-3 46L-13 70-5 68-1 74 2 50ZM3 46L15 70 7 68 3 74-1 50Z', '#a83244') + P('M0 46Q-20 26-38 31-42 46-36 62-18 64 0 46Z', '#d9504f') + P('M0 46Q20 26 38 31 42 46 36 62 18 64 0 46Z', '#c03f47') + L('M-32 38Q-18 40-7 45M-31 54Q-18 53-8 48M32 38Q18 40 7 45M31 54Q18 53 8 48', '#f0c14e', 2.4) + `<rect x="-6.500" y="39.500" width="13" height="13" rx="4" fill="#e8696b"/>`,
  fest_fenja: (o) => P('M-13 26Q0 33 13 26L15 40Q0 48-15 40Z', '#ecd9b4') + P('M-24 42l7-3 4 20h26l4-20 7 3-2 40H-22z', '#7a5a3c') + C(-13, 60, 2.6, GOLD) + C(13, 60, 2.6, GOLD),
  fest_santa: () => P('M-13 33L0 46-12 53-21 38ZM13 33L0 46 12 53 21 38Z', '#e6ddd2') + sp((a) => L(`M${a * 25} 42L${a * 21} 80`, a > 0 ? '#a83244' : ROT, 6)) + [58, 70].map((y) => C(0, y, 2, '#b9aca4')).join(''),
  fest_gloria: (o) => P('M-13 33L0 48-13 56-22 38ZM13 33L0 48 13 56 22 38Z', '#a9c8e4') + P('M0 47l4 5-3 28h-2l-3-28z', '#33304a') + P('M-14 33L-1 72-10 78-27 41ZM14 33L1 72 10 78 27 41Z', lt(o, .14)) + P('M19 60h13v5H19z', GOLD),
  fest_jon: (o) => L('M0 40V80', CREME, 2.6) + L('M-40 66H40', '#f8f2b0', 5) + P('M-15 33Q0 46 15 33L17 40Q0 52-17 40Z', dk(o, .2)),
  fest_lucy: (o) => P('M-14 32L0 50-13 56-24 38ZM14 32L0 50 13 56 24 38Z', '#d63f42') + L('M-30 45V80', '#d63f42', 6) + L('M16 36L-24 80', '#33304a', 3),
  fest_teretia: (o) => P('M-13 33L0 47-13 55-22 38ZM13 33L0 47 13 55 22 38Z', lt(o, .3)) + L('M0 48V58', dk(o), 2) + L('M-15 38L-3 66M15 38L3 66', '#f0c14e', 2.4) + P('M-9 64h18v16h-18z', CREME) + C(0, 71, 3.4, '#5d86ad') + L('M-34 62q5-4 10 0t10 0', lt(o, .4), 2.6)
},
eng: 'fest_asta fest_jon fest_lucy fest_teretia fest_santa',
leute: {
  fest_asta: { n: 'Asta', r: 'Postmeisterin', h: H[3], s: '#2b2030', o: '#4d7a5c', haar: 'fest_asta', kl: 'fest_asta' },
  fest_bosse: { n: 'Bosse', r: 'lenkt den Schlitten', h: H[0], s: '#c2592c', o: '#7d523a', haar: 'fest_bosse', bart: 'voll', kl: 'fest_bosse' },
  fest_corvin: { n: 'Corvin', r: 'packt die Pakete', h: H[1], s: '#cfcbd6', o: '#4a5578', haar: 'fest_corvin', kl: 'fest_corvin' },
  fest_dilara: { n: 'Dilara', r: 'führt die Liste', h: H[2], s: '#33242a', o: '#6f58a8', haar: 'fest_dilara', kl: 'karo' },
  fest_ernst: { n: 'Ernst', r: 'Koch', h: H[0], s: '#7a4a2c', o: '#5d86ad', haar: 'fest_ernst', kl: 'schurz' },
  fest_fenja: { n: 'Fenja', r: 'lernt im Rentierstall', k: 1, h: H[1], s: '#5b3524', o: '#6d9a4c', haar: 'fest_fenja', spross: 1, kl: 'fest_fenja' },
  fest_santa: { n: 'Weihnachtsmann', r: 'der Chef', h: H[0], s: '#f4f0ec', o: '#f7f1e6', haar: 'fest_santa', bart: 'voll', brille: '#b9862f', kl: 'fest_santa' },
  fest_gloria: { n: 'Gloria', r: 'fährt die U-Bahn', h: H[1], s: '#7c2f2f', o: '#36598c', haar: 'fest_gloria', kl: 'fest_gloria' },
  fest_jon: { n: 'Jón', r: 'Bademeister', h: H[0], s: '#a9793f', o: '#e07a35', haar: 'fest_jon', bart: 'voll', kl: 'fest_jon' },
  fest_karim: { n: 'Karim', r: 'Bäcker', h: H[2], s: '#2b2030', o: '#3e8e88', haar: 'fest_karim', kl: 'schurz' },
  fest_lucy: { n: 'Lucy', r: 'Rettungsschwimmerin', h: H[3], s: '#2b2030', o: '#f0c14e', haar: 'fest_lucy', kl: 'fest_lucy' },
  fest_teretia: { n: 'Teretia', r: 'beobachtet das Wetter', h: H[2], s: '#c9c3cc', o: '#2f7f8a', haar: 'fest_teretia', kl: 'fest_teretia' }
}});
}
