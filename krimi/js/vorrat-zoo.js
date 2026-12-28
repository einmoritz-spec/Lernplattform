// Vorrat: Zoo und Dschungel (Forschungslager am alten Tempel). Aufbau siehe krimi/VORRAT.md
{ const Kr = typeof Krimi != 'undefined' ? Krimi : require('./zeichnen.js'), { R, E, P, L, G, K, F, blatt, HOLZ, HOLZD, HOLZT } = Kr.stift;
const T = '#33263f';                                                    // Augen
const seil = (d, c, w = 4.5) => L(d, '', w + 5) + L(d, c, w);           // frei stehende farbige Linie
const auge = (x, y, r = 3.6) => E(x, y, r, r * 1.2, T, 0) + `<circle cx="${x - r * .3}" cy="${y - r * .45}" r="${r * .36}" fill="#fff"/>`;
// verkleinert um den Fußpunkt, damit nichts unter die Wand ragt
const enger = (s, z, w = 1, h = 1) => () => G(Math.round(w * 500 * (1 - s)) / 10, Math.round((h * 100 - 9) * 10 * (1 - s)) / 10, s, z());
Kr.dazu({
  boeden: {
    steppe: ['#ecd08c', () => '', '#c79a4c', ({ X, Y, z, rc, st, t, F, d, n1 }) => rc(0, 0, 100.5, 100.5, .12) + Array.from({ length: 3 }, () => `<ellipse cx="${n1(X + 20 + z() * 60)}" cy="${n1(Y + 18 + z() * 64)}" rx="${n1(12 + z() * 12)}" ry="${n1(6 + z() * 6)}" fill="${t(.15 + z() * .35)}"/>`).join('')
      + Array.from({ length: 4 }, () => { const x = n1(X + 10 + z() * 80), y = n1(Y + 16 + z() * 78); return st(`M${x - 6} ${y - 8}L${x} ${y}l0-12M${x} ${y}l6-9`, .5, 2.2) }).join('') + Array.from({ length: 4 }, () => `<circle cx="${n1(X + 4 + z() * 92)}" cy="${n1(Y + 4 + z() * 92)}" r="${n1(1.4 + z() * 1.8)}" fill="${F(d)}"/>`).join('')],
    poleis: ['#e6f4fa', () => '', '#a3cfe2', ({ X, Y, z, rc, st, t, n1 }) => { const a = n1(30 + z() * 40), b = n1(30 + z() * 40); return rc(0, 0, 100.5, 100.5, .1) + `<path d="M${X} ${Y}h${a}L${X + b} ${Y + 52}L${X} ${Y + 62}z" fill="${t(.02 + z() * .3)}"/><path d="M${X + 100.5} ${Y + 100.5}V${Y + 40}L${X + b} ${Y + 52}L${X + a} ${Y + 100.5}z" fill="${t(.1 + z() * .4)}"/>`
      + st(`M${X + a} ${Y}L${X + b} ${Y + 52}L${X} ${Y + 62}M${X + b} ${Y + 52}L${X + 100} ${Y + 40}M${X + b} ${Y + 52}L${X + a} ${Y + 100}`, .32, 2) + [0, 1].map(() => { const x = n1(X + 8 + z() * 70), y = n1(Y + 14 + z() * 74); return `<path d="M${x} ${y}l12-6M${x + 5} ${y + 5}l7-3.5" stroke="#fff" stroke-opacity=".9" stroke-width="3" stroke-linecap="round"/>` }).join('') }],
    laubboden: ['#a98a5c', () => '', '#74603c', ({ X, Y, z, rc, st, F, n1, t }) => rc(0, 0, 100.5, 100.5, .25) + Array.from({ length: 3 }, () => `<ellipse cx="${n1(X + 22 + z() * 56)}" cy="${n1(Y + 20 + z() * 60)}" rx="${n1(12 + z() * 10)}" ry="${n1(8 + z() * 8)}" fill="${t(.05 + z() * .5)}"/>`).join('')
      + Array.from({ length: 8 }, (_, i) => { const x = n1(X + 12 + (i % 3) * 30 + z() * 16), y = n1(Y + 14 + (i / 3 | 0) * 30 + z() * 16), a = Math.round(z() * 360); return `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 9C-8 4-7-6 0-10 7-6 8 4 0 9Z" fill="${F(['#8fa657', '#c98a4a', '#b9a24e', '#7c9450'][z() * 4 | 0])}"/><path d="M0 12V-5" stroke="${F('#5c4a30')}" stroke-opacity=".6" stroke-width="1.6"/></g>` }).join('')],
    moosplatten: ['#cbc9b4', () => '', '#96957f', ({ X, Y, z, rc, st, F, n1 }) => rc(0, 0, 100.5, 100.5, 1.15) + [[0, 0, 58, 48], [60, 0, 40, 48], [0, 50, 38, 50], [40, 50, 60, 50]].map(([x, y, w, h]) => rc(x + 1.5, y + 1.5, w - 3, h - 3, z() * .55, 5)).join('')
      + st(`M${X + 12} ${n1(Y + 12 + z() * 20)}l8 6-2 8M${X + 72} ${n1(Y + 66 + z() * 14)}l9-4 5 5`, .4, 2) + [[59, 49], [39, 50], [0, 49], [100, 49]].filter(() => z() < .7).map(([x, y]) => [0, 1, 2, 3].map(() => { const r = n1(4 + z() * 5); return `<circle cx="${n1(X + Math.max(r, Math.min(100 - r, x - 9 + z() * 18)))}" cy="${n1(Y + y - 6 + z() * 12)}" r="${r}" fill="${F(z() < .5 ? '#8bab5c' : '#7a9c50')}"/>` }).join('')).join('')],
  },
  dinge: {
    // ---------- Zoo ----------
    elefant: { n: 'Elefant', ort: 'zoo', w: 2, h: 2, wo: ['', '', 'Elefanten', 'neben dem'], z: enger(.95, () => {
      const g = '#93a8c0', d = '#7489a3';
      return seil('M174 78q20 10 14 46', d, 5) + P('M189 116q10 12 2 28-14-6-10-24z', '#5c6b82')
        + R(108, 126, 34, 58, 10, d) + R(140, 126, 30, 58, 10, d)
        + P('M92 74Q112 38 144 46 178 56 179 106L177 180q0 9-9 9h-23q-9 0-9-9v-26q-8 4-15 3v23q0 9-9 9H87q-9 0-9-9V110z', g)
        + [[86, 187], [98, 187], [110, 187], [143, 187], [155, 187], [167, 187]].map(([x, y]) => P(`M${x - 6} ${y + 2}q0-10 6-10t6 10z`, '#f4ead8')).join('')
        + L('M17 116Q12 104 17 94', '', 8) + L('M17 116Q12 104 17 94', '#4aa84a', 4)
        + [0, 72, 144, 216, 288].map((a) => E(0, -9, 6.5, 8, '#ffd23f', 1, `transform="translate(18 86) rotate(${a})"`)).join('') + E(18, 86, 6, 6, '#f2872f')
        + P('M84 26C114 26 126 52 122 80 118 104 100 114 82 112 72 114 68 126 62 142 54 162 36 170 20 161 6 152 4 134 9 122 13 113 27 115 27 125 26 136 29 142 35 138 41 131 40 118 41 104 38 92 38 74 43 58 50 38 64 26 84 26Z', g)
        + P('M72 104q-4 18-24 20 2-12 8-22z', '#fffaf0')
        + P('M106 44C128 20 168 34 166 74 164 106 138 122 122 110 106 98 96 64 106 44Z', g) + P('M115 52C130 36 156 46 155 74 153 96 136 107 126 99 114 88 108 64 115 52Z', '#e8a9a6', 0)
        + auge(70, 66, 5) + L('M60 52q8-7 17-3') + E(86, 86, 8, 5.5, '#e8a9a6', 0) + L('M72 98q10 6 18-2')
        + L('M46 112l8 3M43 126l7 3M32 147l5 7', d, 3) + L('M78 26q-2-12-10-14M86 26q0-12 4-16') }, 2, 2) },
    giraffe: { n: 'Giraffe', ort: 'zoo', h: 2, wo: ['', '', 'Giraffe', 'neben der'], z: enger(.94, () => {
      const g = '#f4c763', d = '#d9a544', b = '#b56f38', f = (p) => P(p, b, 0);
      return seil('M86 108q12 12 8 36', d) + E(93, 148, 5, 9, '#7a4a2c')
        + R(42, 136, 14, 52, 5, d) + R(64, 136, 14, 52, 5, d) + P('M42 178h14v8q0 4-4 4h-6q-4 0-4-4zM64 178h14v8q0 4-4 4h-6q-4 0-4-4z', '#7a4a2c')
        + P('M58 30q12 2 10 16 6 10 4 22 6 10 6 26l-14 8-8-60z', '#8c5230')
        + P('M34 36H60C61 66 62 86 72 98 88 100 94 112 92 130L89 184q0 6-6 6h-6q-6 0-6-6L68 154Q54 160 44 154L42 184q0 6-6 6h-6q-6 0-6-6L22 126C20 104 36 82 34 36Z', g)
        + f('M41 54l12-3 4 12-9 6-8-5zM38 76l9-2 5 11-8 8-9-6zM56 72l5 1 3 16-9-2-2-9zM28 102l11-4 7 10-6 12-13-3zM54 94l10 6 1 11-12 4-5-11zM76 106l9 3 2 14-10 3-7-10zM50 124l12-3 7 11-8 11-13-5zM28 128l10-2 4 14-8 6-7-6zM76 136l10-2-1 17-8-1z')
        + P('M24.5 176h18l-.5 8q0 6-6 6h-6q-6 0-6-6zM70.5 176h19l-.5 8q0 6-6 6h-6q-6 0-6-6z', '#7a4a2c')
        + seil('M42 10V-3M56 10l3-12', g, 5) + E(42, -5, 5.5, 5, '#7a4a2c') + E(60, -4, 5.5, 5, '#7a4a2c')
        + blatt(66, 20, 8, 22, 72, g) + L('M10 48q-6 8-3 16', '', 9) + L('M10 48q-6 8-3 16', '#4aa84a', 4) + blatt(8, 60, 7, 17, 150, '#6cc24a') + blatt(6, 58, 6, 14, 222, '#6cc24a')
        + P('M40 8C56 0 72 10 70 28 68 42 54 48 44 48 36 58 10 60 7 46 5 34 20 30 26 22 30 14 34 11 40 8Z', g)
        + P('M20 29C32 30 38 42 33 53 22 58 8 56 7 46 6 36 14 33 20 29Z', '#fbe6b4') + E(14, 40, 2, 2.6, T, 0) + L('M14 50q9 3 16-3')
        + auge(45, 24, 4.6) + L('M39 14q6-4 11 0', '', 3) + f('M56 28l7-2 2 8-7 5-5-5z') }, 1, 2) },
    pinguin: { n: 'Pinguin', ort: 'zoo', wo: ['', '', 'Pinguin', 'neben einem'], z: enger(.94, () => {
      const s = '#3d4a68';
      return E(35, 87, 13, 6, '#f2a03a') + E(65, 87, 13, 6, '#f2a03a')
        + P('M24 40Q4 52 6 72q8 4 14-2l8-14zM76 40q20 12 18 32-8 4-14-2l-8-14z', '#2f3a54')
        + P('M50 0C72 0 80 16 80 34 88 50 88 72 80 82 72 90 28 90 20 82 12 72 12 50 20 34 20 16 28 0 50 0Z', s)
        + P('M50 44C70 40 78 56 74 72 70 86 30 86 26 72 22 56 30 40 50 44Z', '#fffaf0')
        + P('M50 18C56 6 74 10 73 26 72 40 60 46 50 46 40 46 28 40 27 26 26 10 44 6 50 18Z', '#fffaf0')
        + auge(38, 25, 4.4) + auge(62, 25, 4.4) + P('M41 32q9-6 18 0-2 9-9 9t-9-9z', '#f2a03a') + E(32, 35, 4, 2.8, '#f0a9a4', 0) + E(68, 35, 4, 2.8, '#f0a9a4', 0)
        + P('M58 48h14l4 24-14 3z', '#c4424c') + P('M20 40Q50 56 80 40l2 9Q50 66 18 49z', '#e0574f') + L('M66 66l9-2M34 47l-2 8M50 50v8', '#ffd9a0', 3.5) }) },
    affe: { n: 'Affe', ort: 'zoo', wo: ['', '', 'Affen', 'neben dem'], z: enger(.91, () => {
      const f = '#a5673c', d = '#8a5230', h = '#f3d2a4';
      return P('M42 70h18l4 21H38z', HOLZT) + seil('M70 70Q70 90 84 88 94 84 89 75', d, 6)
        + R(3, 66, 94, 13, 6, HOLZD) + L('M12 72h16M78 71h10', HOLZT, 3) + blatt(6, 68, 8, 22, -20, '#4aa84a') + blatt(10, 70, 7, 18, 28, '#6cc24a')
        + E(50, 54, 20, 19, f) + E(50, 57, 12, 13, h, 0)
        + seil('M34 48q-14 6-8 18', f, 8) + E(35, 70, 11, 7, h) + E(65, 70, 11, 7, h)
        + E(24, 24, 11, 12, f) + E(76, 24, 11, 12, f) + E(24, 25, 5.5, 6.5, h, 0) + E(76, 25, 5.5, 6.5, h, 0)
        + P('M50-6q8 0 10 3 16 6 16 24 0 24-26 24T24 21Q24 3 40-3q-3-5 2-7 3 5 8 4z', f)
        + P('M50 14C54 4 70 6 69 20 74 40 60 42 50 42 40 42 26 40 31 20 30 6 46 4 50 14Z', h)
        + auge(41, 20, 4) + auge(59, 20, 4) + E(50, 28, 3.5, 2.2, d, 0) + L('M41 33q9 7 18 0')
        + P('M88 14q12 22-6 38-8 4-10 0 14-12 10-36z', '#ffd23f') + P('M81 17l6-5 4 5-6 4z', '#8c5630') + seil('M64 48q10 6 16-4', f, 8) }) },
    loewe: { n: 'Löwe', ort: 'zoo', w: 2, wo: ['', '', 'Löwen', 'neben dem'], z: enger(.94, () => {
      const f = '#f0b95c', d = '#d99a3f', m = '#b9642f';
      return seil('M166 78q24 2 22-32', f, 6) + P('M188 50q-14-10-6-24 4-10 10-14 6 12 5 22-1 12-9 16z', m)
        + P('M70 40Q106 26 138 32 174 38 176 66 177 88 160 88H70z', f) + P('M122 88q-4-32 20-34 26 0 28 34z', f) + R(106, 76, 50, 13, 6.5, f) + L('M115 79v6M123 79v6')
        + Array.from({ length: 13 }, (_, i) => { const a = i / 13 * 6.283; return E(Math.round((56 + Math.cos(a) * 32) * 10) / 10, Math.round((42 + Math.sin(a) * 30) * 10) / 10, 15, 15, m) }).join('') + E(56, 42, 36, 34, m, 0)
        + E(32, 20, 9, 9, f) + E(80, 20, 9, 9, f) + E(32, 21, 4, 4, '#e8a08a', 0) + E(80, 21, 4, 4, '#e8a08a', 0)
        + P('M56 14C78 14 86 28 84 44 82 64 68 70 56 70 44 70 30 64 28 44 26 28 34 14 56 14Z', f)
        + R(14, 74, 36, 15, 7.5, f) + R(62, 74, 36, 15, 7.5, f) + L('M22 77v6M30 77v6M82 77v6M90 77v6')
        + E(48, 57, 10, 8, '#fdeccb', 0) + E(64, 57, 10, 8, '#fdeccb', 0) + P('M49 46h14q-1 8-7 9-6-1-7-9z', '#7a3f35') + L('M56 55v4q-6 6-11 1M56 59q6 6 11 1')
        + L('M34 40q6 6 12 0M66 40q6 6 12 0', '', 3.5)
        + G(-8, 4, 1, P('M134 30q-2-16 12-17 10 0 12 9l8-3-3 9q-4 10-16 8-9 0-13-6z', '#5fa3c4') + P('M134 20l-7 3 7 4z', '#f2a03a') + E(141, 20, 2, 2.4, T, 0)) }, 2, 1) },
    flamingo: { n: 'Flamingo', ort: 'zoo', wo: ['', '', 'Flamingo', 'neben einem'], z: enger(.92, () => {
      const p = '#f28fa0', d = '#dc6a80';
      return E(52, 86, 40, 7, '#8fcbe2') + L('M28 87h14M62 88h14', '#ffffff', 3) + seil('M54 60V84', d, 4) + seil('M62 60l13 9-17 7', d, 4)
        + P('M84 32Q100 40 92 54L72 62z', d)
        + P('M36 46Q46 30 70 32 88 34 92 46 84 66 58 66 36 66 36 46Z', p) + P('M52 44Q70 38 90 46 80 60 64 58 52 56 52 44Z', d) + L('M64 48q8 2 15 0', p, 3)
        + L('M43 54Q26 46 36 30 48 14 34 4 24-2 18 8', '', 17) + L('M43 54Q26 46 36 30 48 14 34 4 24-2 18 8', p, 11) + E(46, 53, 8, 8, p, 0)
        + P('M12 2Q24-8 34 2 36 14 26 18 18 20 12 14z', p) + P('M15 5Q4 8 5 20 6 28 12 28 12 20 20 17z', '#fff1dc') + P('M5 19Q6 29 12 29 12 23 15 19z', T)
        + E(25, 7, 2.8, 3.4, T, 0) }) },
    schildkroete: { n: 'Schildkröte', ort: 'zoo', wo: ['', '', 'Schildkröte', 'neben einer'], z: enger(.94, () => {
      const h = '#a9c46c', p = '#8a7a3e', q = '#c2a552';
      return P('M86 70l12 6-12 4z', h) + R(24, 66, 18, 22, 8, h) + R(66, 66, 18, 22, 8, h) + R(38, 68, 14, 17, 7, '#87a34f', 1) + R(54, 68, 14, 17, 7, '#87a34f', 1)
        + P('M34 72Q18 78 12 66 2 62 4 46 6 32 20 32 34 34 33 48 32 58 42 60z', h) + auge(16, 45, 3.8) + L('M8 56q6 4 12 0') + E(24, 53, 3.5, 2.5, '#e8a08a', 0)
        + P('M24 66Q22 18 58 16 94 18 94 66 94 74 86 74H34q-9 0-10-8z', p)
        + P('M48 28h20l9 15-9 15H48l-9-15z', q) + P('M42 25l-10 13 2 4M75 26l10 13-3 4M36 56l-7 4M80 56l9 4', 'none') + P('M24 62q34 9 70 0-1 12-8 12H34q-9 0-10-12z', '#d9c37e')
        + G(66, 14, .62, [0, 72, 144, 216, 288].map((a) => E(0, -11, 8, 9, '#f0716a', 1, `transform="rotate(${a})"`)).join('') + E(0, 0, 7, 7, '#ffd23f')) }) },
    zooaquarium: { n: 'Aquarium', kl: 'aquarium', ort: 'zoo', w: 2, licht: 1, wo: ['', '', 'Aquarium', 'neben dem', 'n'], z: enger(.95, () => R(18, 66, 164, 24, 5, HOLZD) + L('M100 70v17', '', 3) + E(92, 79, 3, 3, '#ffd23f') + E(108, 79, 3, 3, '#ffd23f')
      + R(8, 4, 184, 64, 9, '#e8f6fa') + R(14, 12, 172, 50, 5, '#5fb6da') + P('M15.5 52Q50 44 90 52T184.5 50V56q0 4.5-5 4.5H20q-4.5 0-4.5-4.5z', '#f2d48a', 0)
      + [[26, -8, 32], [34, 10, 24], [170, 8, 34], [162, -12, 22]].map(([x, a, l], i) => blatt(x, 58, 6, l, a, i % 2 ? '#6cc24a' : '#3f9a55')).join('')
      + P('M106 60q0-18 8-18t6 8q2-16 9-16t7 16q2-8 8-6t4 16z', '#f0716a')
      + P('M84 36l16-10v20zM52 36q8-14 22-12 12 3 14 12-2 10-14 12-14 2-22-12z', '#f2872f') + P('M67 24q6 12 0 24l8-.5q5-11 0-23z', '#fffaf0', 0) + E(59, 34, 2.6, 3, T, 0)
      + P('M122 22l-11-8v17zM146 23q-6-9-16-8-9 2-10 8 1 7 10 8 10 1 16-8z', '#ffd23f') + E(139, 21, 2.2, 2.6, T, 0)
      + [[44, 26, 3.5], [48, 17, 2.5], [156, 26, 3.5], [153, 18, 2.5]].map(([x, y, r]) => E(x, y, r, r, '#e8f6fa', 0)).join('') + L('M22 34V20h8', '#ffffff', 4) + R(4, 0, 192, 9, 4, '#4d6f8c'), 2, 1) },
    zookasse: { n: 'Kassenhäuschen', ort: 'zoo', wo: ['', '', 'Kassenhäuschen', 'neben dem', 'n'], z: enger(.89, () => R(12, 24, 76, 66, 4, '#5f9f8f') + R(20, 34, 60, 30, 4, '#33475a')
      + E(38, 50, 13, 12, '#ffd23f') + E(38, 50, 4.5, 4, '#33475a') + P('M50 46l22 5-3 12-21-3z', '#fff1dc') + L('M63 50l-2 9', '#e0574f', 3.5)
      + R(8, 62, 84, 9, 3, HOLZ) + E(50, 80, 6, 5, '#fff1dc', 0) + [[41, 75], [47, 72], [53, 72], [59, 75]].map(([x, y]) => E(x, y, 2.6, 3, '#fff1dc', 0)).join('')
      + [0, 1, 2, 3, 4, 5].map((i) => P(`M${14 + i * 12} 8h12L${i < 2 ? 21 + i * 15.2 - 0 : 20 + i * 15.2} 28q-7.5 9-15 0z`, i % 2 ? '#fff1dc' : '#e0574f')).join('') + R(12, 2, 76, 9, 4, '#c4424c')
      + L('M50 2V-9') + P('M50-9l15 4.5-15 4.5z', '#ffd23f')) },
    // begehbar
    kletterfels: { n: 'Kletterfelsen', ort: 'zoo', s: 1, wo: ['stand', 'auf dem', 'Kletterfelsen', 'neben dem'], z: enger(.95, () => P('M4 82Q2 60 16 52 16 30 32 22 48 14 66 18 82 22 84 42 98 52 96 78 96 90 84 90H16Q4 90 4 82Z', '#b98d5f') + P('M18 50Q18 26 36 18 50 10 66 14 82 18 84 34 80 46 60 46 50 46 44 54 32 62 18 50Z', '#ecca98')
      + P('M62 90Q58 70 70 62 86 54 96 66V80Q96 90 84 90Z', '#cfa574') + P('M64 70Q66 58 84 56 94 58 96 68 88 76 76 74 68 76 64 70Z', '#ecca98') + L('M20 66l6 7M50 60l-4 6', '#8a6440', 3.5)
      + P('M22 78l8-6 7 5-3 7h-9z', '#e0574f') + E(48, 78, 6, 5, '#ffd23f') + P('M32 62q6-6 11 0-1 7-7 6-5-1-4-6z', '#5fa3c4') + P('M60 54l8-3 3 6-7 4z', '#6cc24a')
      + blatt(10, 90, 5, 16, -8, '#6cc24a') + blatt(15, 91, 5, 14, 24, '#4aa84a')) },
    reifenschaukel: { n: 'Reifenschaukel', ort: 'zoo', s: 1, wo: ['saß', 'auf der', 'Reifenschaukel', 'neben der'], z: enger(.9, () => seil('M20 4L8 88M80 4L92 88', HOLZD, 6) + R(8, -4, 84, 11, 5, HOLZ)
      + seil('M34 6L34 44M66 6L66 44', '#f0d49a', 3.5) + P('M21 58a29 25 0 1 1 58 0a29 25 0 1 1-58 0zM36 57a14 11 0 1 0 28 0a14 11 0 1 0-28 0z', '#4a4658', 1, 'fill-rule="evenodd"') + L('M29 48q8-10 21-11', '#8a86a0', 4)
      + [200, 250, 290, 340, 20, 70, 110, 160].map((a) => { const c = Math.cos(a / 57.3), s = Math.sin(a / 57.3), n = (v) => Math.round(v * 10) / 10; return L(`M${n(50 + c * 23)} ${n(58 + s * 19.5)}L${n(50 + c * 26)} ${n(58 + s * 22)}`, '#8a86a0', 3) }).join('') + R(28, 36, 12, 9, 3, '#e0574f') + R(60, 36, 12, 9, 3, '#e0574f')) },
    bollerwagen: { n: 'Bollerwagen', ort: 'zoo', s: 1, wo: ['saß', 'im', 'Bollerwagen', 'neben dem'], z: enger(.94, () => seil('M20 62L6 30', '#5c5470', 5) + seil('M-1 31l14-5', '#e0574f', 6)
      + P('M20 30H92L88 46H22Z', HOLZT) + P('M30 42Q28 28 42 28H72Q86 28 84 44Z', '#5fa3c4') + E(57, 36, 3, 2.5, '#ffd23f')
      + R(16, 42, 78, 13, 4, HOLZ) + R(18, 57, 74, 12, 4, HOLZ) + R(24, 38, 9, 34, 3, HOLZD) + R(77, 38, 9, 34, 3, HOLZD)
      + [32, 78].map((x) => E(x, 76, 14, 14, '#4a4658') + E(x, 76, 9, 9, '#e0574f') + E(x, 76, 3, 3, '#fff1dc')).join('')) },
    zooturm: { n: 'Aussichtsturm', ort: 'zoo', s: 1, wo: ['stand', 'auf dem', 'Aussichtsturm', 'neben dem'], z: () => P('M22 58h13L30 91H15zM78 58H65l5 33h15z', HOLZD) + L('M42 60V89M58 60V89', '', 9) + L('M42 69h16M42 80h16', '', 8) + L('M42 60V89M58 60V89M42 69h16M42 80h16', '#f5d6a0', 4)
      + R(20, 20, 60, 24, 2, '#5c4a42') + R(17, 18, 9, 30, 3, HOLZD) + R(74, 18, 9, 30, 3, HOLZD) + P('M50 3L93 19Q94 27 86 27H14Q6 27 7 19Z', '#3f9a55') + L('M40 14L28 20', '#8fd05f', 4)
      + R(11, 39, 78, 18, 3, HOLZ) + L('M30 41v14M70 41v14', HOLZT, 3) + R(7, 55, 86, 9, 4, '#f0c184') + E(50, 50.5, 5.4, 4, '#fff1dc', 0) + [[42, 46.5], [47, 43.6], [53, 43.6], [58, 46.5]].map(([x, y]) => E(x, y, 2.3, 2.6, '#fff1dc', 0)).join('') },
    sitzstumpf: { n: 'Baumstumpf', ort: 'zoo', s: 1, wo: ['saß', 'auf einem', 'Baumstumpf', 'neben einem'], z: () => P('M22 32Q26 60 6 82 10 92 24 86 32 80 38 88 48 96 58 87 66 80 76 86 92 92 95 82 76 60 78 32Z', '#a5714a') + L('M34 56q2 10-3 18M52 58v16M67 54q0 12 5 18', HOLZT, 3.5)
      + E(50, 32, 30, 17, '#f5d6a0') + E(50, 32, 19, 10, 'none') + E(50, 32, 8, 4, HOLZ) + R(76, 68, 8, 15, 3, '#fff1dc') + P('M66 70q2-14 14-14t14 14q-14 5-28 0z', '#e0574f') + E(76, 63, 2.5, 2, '#fffaf0', 0) + E(85, 65, 2.5, 2, '#fffaf0', 0) + blatt(12, 88, 5, 18, -10, '#6cc24a') },
    tuempel: { n: 'Planschtümpel', ort: 'zoo', s: 1, flach: 1, wo: ['stand', 'im', 'Planschtümpel', 'neben dem'], z: () => E(50, 50, 38, 34, '#5fb0d2') + E(50, 53, 30, 25, '#8fd0e8', 0) + L('M28 50q7-6 14 0t14 0M52 66q6-5 12 0', '#ffffff', 3.5)
      + [[50, 13, 11, 8], [70, 18, 11, 9], [86, 32, 9, 10], [90, 51, 8, 10], [85, 69, 10, 10], [69, 83, 12, 8], [48, 87, 11, 7], [28, 83, 11, 9], [13, 69, 9, 10], [9, 50, 8, 10], [15, 31, 10, 10], [31, 18, 11, 9]].map(([x, y, a, b], i) => E(x, y, a, b, ['#c9b79c', '#b3a08a', '#d8c8ae'][i % 3])).join('')
      + P('M66 32a11 9 0 1 1-10 5l10 4z', '#6cc24a') + G(68, 39, .5, [0, 72, 144, 216, 288].map((a) => E(0, -8, 6, 8, '#f7a7c0', 1, `transform="rotate(${a})"`)).join('') + E(0, 0, 5, 5, '#ffd23f')) },
    pinguinscholle: { n: 'Eisscholle', kl: 'eisscholle', ort: 'zoo', s: 1, flach: 1, wo: ['stand', 'auf einer', 'Eisscholle', 'neben einer'], z: () => P('M6 46L14 74 34 88 62 84 88 88 96 62V46L80 22 52 14 24 20Z', '#7fbfdc') + P('M6 42L24 16 52 10 80 18 96 44 86 72 62 70 34 76 14 64Z', '#f2fafd') + L('M26 26l22-7M20 34l5-5', '#a9d6e8', 4) + L('M86 40L74 43 68 52 72 60', '#a9d6e8', 3.5)
      + [[28, 56, 40], [41, 44, 40], [56, 35, 50]].map(([x, y, a]) => P('M0 7L-7-4-2.5-1.5 0-7 2.5-1.5 7-4Z', '#6d8aa5', 0, `transform="translate(${x} ${y}) rotate(${a})"`)).join('') },
    // ---------- Dschungel ----------
    urwaldpalme: { n: 'Palme', ort: 'dschungel', wo: ['', '', 'Palme', 'neben einer'], z: enger(.91, () => P('M54 34Q62 60 48 88H34Q48 62 44 34Z', '#b97a41') + L('M46 48l11-2M46 60l11 0M43 72l11 2', HOLZT, 3.5) + P('M26 91q2-10 15-9 15-1 17 9z', '#6cc24a')
      + P('M50 26Q66 14 84 24 98 34 95 56 86 48 80 50 80 42 70 44 70 36 50 30Z', '#3f9a55') + P('M48 26Q32 14 16 24 2 34 5 56 14 48 20 50 20 42 30 44 30 36 48 30Z', '#3f9a55')
      + P('M50 26Q48 4 68-4 88-8 96 8 86 8 82 16 74 12 70 20 62 18 50 26Z', '#6cc24a') + P('M48 26Q50 4 30-4 12-8 4 8 14 8 18 16 26 12 30 20 38 18 48 26Z', '#6cc24a') + L('M56 18Q66 4 84 2M42 18Q32 4 16 2', '#a6e07f', 3)
      + E(40, 35, 7.5, 7.5, '#8c5630') + E(59, 35, 7.5, 7.5, '#8c5630') + E(49, 41, 7.5, 7.5, '#a5714a')) },
    riesenfarn: { n: 'Riesenfarn', ort: 'dschungel', wo: ['', '', 'Riesenfarn', 'neben einem'], z: enger(.94, () => blatt(46, 86, 10, 38, -82, '#3f9a55') + blatt(54, 86, 10, 38, 82, '#3f9a55')
      + [[44, 70, -50, 14], [44, 58, -56, 14], [45, 46, -62, 13], [51, 72, 48, 14], [50, 58, 54, 13], [36, 62, 40, 11], [21, 74, -62, 11], [68, 70, -30, 11], [80, 62, 20, 11]].map(([x, y, a, l], i) => blatt(x, y, 6, l, a, i % 2 ? '#6cc24a' : '#4aa84a')).join('')
      + seil('M44 86Q40 66 32 54 22 40 11 48 5 58 13 65 22 67 24 58 21 54 17 56', '#6cc24a', 6.5) + seil('M56 86Q62 70 70 60 82 48 91 58 95 70 86 75 77 74 78 65 82 63 84 65', '#6cc24a', 6.5)
      + seil('M50 86Q44 58 47 38 51 8 70 10 85 14 82 30 76 42 64 36 59 27 66 23 71 23 71 27', '#8fd05f', 8) + blatt(42, 90, 9, 26, -48, '#6cc24a') + blatt(58, 90, 9, 26, 48, '#6cc24a') + blatt(50, 91, 9, 24, 0, '#4aa84a')) },
    steinfrosch: { n: 'Steinfrosch', ort: 'dschungel', wo: ['', '', 'Steinfrosch', 'neben dem'], z: enger(.92, () => {
      const g = '#aeb5ab', d = '#8d968c', m = '#7fae58';
      return K(6, 74, 88, 6, 12, '#cdd1c6', d, 4) + P('M12 74Q4 54 20 48 28 48 30 74ZM88 74Q96 54 80 48 72 48 70 74Z', d) + P('M26 74Q20 44 50 44T74 74Z', g) + E(50, 62, 14, 11, '#cdd1c6', 0)
        + P('M10 30Q8 16 22 14 24 2 36 4 44 6 45 14H55Q56 6 64 4 76 2 78 14 92 16 90 30 88 50 50 50T10 30Z', g) + E(33, 14, 7, 7, '#f2ead2') + E(67, 14, 7, 7, '#f2ead2') + E(33, 15, 3, 3.6, T, 0) + E(67, 15, 3, 3.6, T, 0) + L('M20 32Q50 48 80 32') + L('M46 24v1M54 24v1', '', 4)
        + P('M24 76v-8q5-6 10 0v8M66 76v-8q5-6 10 0v8', g) + P('M69 74Q68 58 74 50 84 44 92 58 88 60 86 58 84 66 78 64 78 72 69 74Z', m) + P('M72 86q0-12 8-13h14v8q-5 0-6 6-3 5-6-1-4 6-10 0z', m) + blatt(54, 6, 5, 16, 30, '#6cc24a') + blatt(50, 6, 5, 14, -24, '#4aa84a') }) },
    kartentisch: { n: 'Kartentisch', ort: 'dschungel', wo: ['', '', 'Kartentisch', 'neben dem'], z: enger(.94, () => L('M22 56L78 90M78 56L22 90', '', 12) + L('M22 56L78 90M78 56L22 90', HOLZT, 6.5) + R(3, 18, 94, 44, 6, HOLZ) + R(3, 54, 94, 9, 4, HOLZD)
      + P('M14 20q12 5 24 0t24 0 24 0v34l-2 20q-11 5-22 0t-24 0-24 0z', '#fbeec8') + L('M15 53q12 4 24 0t24 0 23 0', '#d9bd84', 3) + P('M20 30q8-6 16-2 4 8-4 14-12 2-12-12z', '#8dc06c', 0) + L('M46 26q-8 10 4 16t2 22', '#5fa9cc', 5)
      + L('M24 62q8-8 16-4M60 60q8-2 8-12', '#8c5630', 3.5) + L('M66 32l11 10M77 32l-11 10', '#d63d4e', 5) + E(88, 22, 9, 7, '#e8b64c') + E(88, 21, 5, 3.5, '#fffaf0', 0)) },
    wasserfall: { n: 'Wasserfall', ort: 'dschungel', h: 2, wo: ['', '', 'Wasserfall', 'neben dem'], z: enger(.96, () => P('M4 188Q0 150 8 120 2 90 10 62 6 24 22 12 34 2 50 6 68 0 82 12 96 26 91 62 98 90 92 120 100 150 96 188Z', '#9a8f86') + P('M8 62Q6 24 22 12L30 10 28 60 16 72ZM92 62Q95 26 82 12L70 8 72 56 82 70Z', '#bcb1a4') + P('M8 120q14-12 20 2l-2 34-20 4zM92 118q-14-8-20 4l2 34 22 2z', '#bcb1a4')
      + P('M28 14Q50 6 72 14L78 164H22Z', '#5fb0d2') + P('M34 13q8-3 14-3l-2 154H30zM58 11l8 2 6 151H60z', '#a5dcee', 0) + L('M40 34v30M52 48v44M64 30v26M38 92v34M66 84v36M52 116v26', '#ffffff', 4)
      + E(50, 176, 46, 15, '#5fb0d2') + [[24, 164, 10], [40, 168, 12], [59, 168, 12], [76, 164, 10]].map(([x, y, a]) => E(x, y, a, a * .8, '#f4fbfd')).join('') + E(50, 172, 28, 6, '#f4fbfd', 0) + L('M18 180q6-4 12 0M62 184q6-4 14 0', '#ffffff', 3)
      + P('M4 34Q0 14 16 6 26 0 34 10 30 18 24 18 24 28 16 28 14 40 4 34ZM96 34Q100 14 84 6 74 0 66 10 70 18 76 18 76 28 84 28 86 40 96 34Z', '#6cc24a') + blatt(12, 116, 6, 22, -30, '#4aa84a') + blatt(16, 118, 6, 22, 20, '#6cc24a') + blatt(88, 98, 6, 20, 24, '#4aa84a')
      + G(86, 160, .6, [0, 72, 144, 216, 288].map((a) => E(0, -9, 7, 9, '#f0716a', 1, `transform="rotate(${a})"`)).join('') + E(0, 0, 6, 6, '#ffd23f')), 1, 2) },
    riesenblume: { n: 'Riesenblume', ort: 'dschungel', wo: ['', '', 'Riesenblume', 'neben der'], z: enger(.94, () => blatt(36, 72, 14, 32, -84, '#3f9a55') + blatt(64, 72, 14, 32, 84, '#3f9a55') + blatt(44, 68, 12, 32, -138, '#6cc24a') + blatt(56, 68, 12, 32, 138, '#6cc24a')
      + [0, 72, 144, 216, 288].map((a) => `<g transform="translate(50 44) scale(.92 .86) rotate(${a})">${P('M-8-10Q-30-26-20-44-10-54 0-46 10-54 20-44 30-26 8-10Z', '#e0574f')}${E(-9, -35, 4, 4, '#ffd9a0', 0)}${E(8, -38, 3.5, 3.5, '#ffd9a0', 0)}${E(1, -25, 3.5, 3.5, '#ffd9a0', 0)}</g>`).join('')
      + E(50, 44, 20, 17, '#f2a03a') + E(50, 45, 12, 9.5, '#8c3f45') + [[44, 44], [50, 41], [56, 44], [50, 48]].map(([x, y]) => E(x, y, 2.2, 2.2, '#ffd23f', 0)).join('')) },
    bananenstaude: { n: 'Bananenstaude', ort: 'dschungel', wo: ['', '', 'Bananenstaude', 'neben einer'], z: enger(.9, () => P('M42 90L45 30H57L62 90Z', '#a9b556') + L('M50 44v14M54 64v20', '#7d8a3a', 3.5)
      + [[-104, 44, '#3f9a55'], [104, 44, '#3f9a55'], [-58, 50, '#6cc24a'], [58, 50, '#6cc24a'], [0, 39, '#4aa84a']].map(([a, l, c]) => `<g transform="translate(51 34) rotate(${a})">${P(`M0 0C-16-10-17 ${-l * .8} 0 ${-l} 17 ${-l * .8} 16-10 0 0Z`, c)}${L(`M0-8V${-l + 10}M-11 ${-l * .5}l6 5M11 ${-l * .62}l-6 5`, '#c9e79a', 2.5)}</g>`).join('')
      + seil('M58 36q14 0 14 14', '#7d8a3a') + [[-34, 52], [0, 50], [34, 52], [-24, 66], [24, 66], [0, 68]].map(([a, y]) => `<g transform="translate(${72 + a * .32} ${y}) rotate(${-a * .5})">${P('M-6-1Q-11 14-1 25 4 25 5 20 2 10 6-1Z', '#ffd23f')}</g>`).join('') + E(72, 51, 8, 5, '#7d8a3a')) },
    ara: { n: 'Ara', ort: 'dschungel', wo: ['', '', 'Ara', 'neben dem'], z: enger(.93, () => R(22, 84, 40, 8, 4, HOLZT) + R(38, 62, 8, 26, 3, HOLZD) + P('M56 60L76 92 86 88 72 50z', '#4f7fc4') + P('M50 60l12 32 10 0-6-40z', '#e0574f')
      + P('M20 26Q18-2 46-4 70-4 74 26 80 48 68 64 54 70 40 62 22 50 20 26Z', '#e0574f') + P('M52 24Q74 16 80 36 86 60 74 78 56 66 50 46 48 32 52 24Z', '#ffd23f') + P('M56 38Q78 34 81 46 82 62 74 78 62 70 55 54Z', '#4f7fc4') + L('M64 50l5 14M72 46l3 14', '#a9c8ff', 3)
      + P('M24 14Q30 6 42 10 46 22 38 30 28 32 22 28z', '#fffaf0') + auge(35, 18, 4) + P('M26 10Q8 10 8 26 8 36 16 40 16 32 26 30z', '#f5cf94') + P('M8 26Q8 36 16 40 15 34 18 30z', T) + L('M30 26h8', '#e0574f', 2)
      + R(12, 62, 66, 9, 4.5, HOLZ) + R(42, 58, 7, 11, 3.5, '#8a86a0') + R(53, 58, 7, 11, 3.5, '#8a86a0')) },
    // begehbar
    haengematte: { n: 'Hängematte', ort: 'dschungel', s: 1, w: 2, wo: ['lag', 'in der', 'Hängematte', 'neben der'], z: enger(.92, () => [10, 178].map((x) => P(`M${x - 6} 90l3-88h${x < 99 ? 14 : 14}l3 88z`, HOLZD)).join('') + L('M12 40v30M184 36v32', HOLZT, 3) + blatt(12, 6, 9, 26, 62, '#6cc24a') + blatt(10, 6, 8, 18, 10, '#4aa84a') + blatt(188, 6, 9, 26, -62, '#6cc24a') + blatt(188, 6, 8, 18, -10, '#4aa84a')
      + seil('M18 26L42 34M18 26L38 46M182 26L158 34M182 26L162 46', '#f5d6a0', 3) + R(8, 20, 14, 10, 3, '#f5d6a0') + R(178, 20, 14, 10, 3, '#f5d6a0')
      + P('M38 30Q100 62 162 30 170 40 164 52 140 86 100 86T36 52Q30 40 38 30Z', '#e0574f') + P('M55 38q9 4 17 6l-1 37q-10-4-18-10zM91 47h18v39H91zM128 44q9-2 17-6l2 33q-8 6-18 10z', '#ffd23f', 0) + P('M73 44q9 3 18 3v39q-10-1-20-5zM109 47q10 0 19-3l1 37q-10 4-20 5z', '#3aa6a0', 0)
      + P('M38 30Q100 62 162 30 170 40 164 52 140 86 100 86T36 52Q30 40 38 30Z', 'none') + P('M50 24Q66 18 78 30 80 44 70 50 52 48 44 36 44 26 50 24Z', '#fff1dc'), 2, 1) },
    steinstufen: { n: 'Steintreppe', ort: 'dschungel', s: 1, wo: ['saß', 'auf der', 'Steintreppe', 'neben der'], z: enger(.95, () => K(62, 8, 33, 14, 20, '#e6e2ce', '#a09f8e', 4) + K(34, 34, 61, 14, 20, '#e6e2ce', '#a09f8e', 4) + K(5, 60, 90, 14, 17, '#e6e2ce', '#a09f8e', 4)
      + L('M78 24v8M56 50v8M34 76v13M66 76v13', '#6f7064', 3.5) + P('M95 12Q95 8 90 8H70q0 8 8 8 2 8 9 6 1 8 8 7zM34 38q0-4 4-4h20q-2 8-9 7-3 7-9 4-2 8-6 5z', '#7fae58') + blatt(20, 66, 6, 22, -24, '#6cc24a') + blatt(23, 66, 6, 24, 8, '#4aa84a') + blatt(26, 66, 5, 16, 44, '#6cc24a')) },
    haengebruecke: { n: 'Hängebrücke', ort: 'dschungel', s: 1, w: 2, flach: 1, wo: ['stand', 'auf der', 'Hängebrücke', 'neben der'], z: enger(.95, () => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => { const y = [0, 3, 1, 4, 0, 2, 4, 1, 3][i]; return R(10 + i * 20.3, 16 + y, 17, 64, 4, i == 5 ? '#5fa3c4' : i % 2 ? HOLZ : HOLZD) + L(`M${18 + i * 20.3} ${36 + y}v${14 + i % 3 * 6}`, i == 5 ? '#9ccbe0' : HOLZT, 3) }).join('')
      + seil('M4 24Q100 34 196 24M4 74Q100 64 196 74', '#f5d6a0', 5) + [[8, 24], [192, 24], [8, 74], [192, 74]].map(([x, y]) => E(x, y, 9, 9, HOLZT) + E(x, y, 4, 4, HOLZ, 0)).join(''), 2, 1) },
    kanu: { n: 'Kanu', ort: 'dschungel', s: 1, w: 2, wo: ['saß', 'im', 'Kanu', 'neben dem', 'n'], z: enger(.93, () => `<ellipse cx="100" cy="80" rx="88" ry="11" fill="${F('#ffffff')}" opacity=".45"/>` + P('M8 22Q14 20 20 30 60 44 100 44T180 30Q186 20 192 22 198 60 176 78 170 84 156 84H44Q30 84 24 78 2 60 8 22Z', '#3aa6a0') + P('M20 30Q60 16 100 16T180 30Q140 48 100 48T20 30Z', '#8c5630') + R(58, 20, 14, 24, 3, HOLZ) + R(126, 20, 14, 24, 3, HOLZ)
      + P('M8 52q46 16 92 16t92-16q-2 8-6 14-40 15-86 15T14 66q-4-6-6-14z', '#ffd23f', 0)
      + P('M8 22Q14 20 20 30 60 44 100 44T180 30Q186 20 192 22 198 60 176 78 170 84 156 84H44Q30 84 24 78 2 60 8 22Z', 'none') + blatt(164, 58, 7, 20, -40, '#ffd23f') + blatt(164, 58, 7, 20, 40, '#ffd23f') + blatt(164, 60, 7, 22, 0, '#e0574f') + seil('M82 30L146 4', HOLZ, 5) + `<g transform="translate(148 3) rotate(68)">${R(-8, -20, 16, 26, 8, HOLZ)}</g>`, 2, 1) },
    lianenschaukel: { n: 'Lianenschaukel', ort: 'dschungel', s: 1, wo: ['saß', 'auf der', 'Lianenschaukel', 'neben der'], z: enger(.88, () => P('M4 90Q12 60 6 20L4-2 22-4Q24 4 34 4 70 6 96-2L97 10Q70 20 36 18 24 20 24 34 22 64 28 90Z', HOLZD) + L('M13 30q4 20 0 40', HOLZT, 3.5)
      + seil('M42 10Q36 40 42 68M84 8Q90 40 84 68', '#4aa84a', 5) + [[39, 26, -66], [39, 44, 62], [87, 24, 60], [87, 42, -62], [40, 54, -66], [87, 56, 60]].map(([x, y, a], i) => blatt(x, y, 6, 14, a, i % 2 ? '#6cc24a' : '#a6d26a')).join('')
      + K(32, 64, 62, 9, 8, '#f0c184', HOLZD, 4) + L('M42 60v14M84 60v14', '', 10) + L('M42 60v14M84 60v14', '#4aa84a', 5) + P('M0 6Q-2-5 12-6 20-10 28-5 40-8 44 1 48 10 38 12 32 18 24 14 14 20 8 14 0 16 0 6Z', '#6cc24a') + L('M12 3q6-5 13-3', '#a6e07f', 3)
      + G(84, 8, .62, [0, 72, 144, 216, 288].map((a) => E(0, -10, 8, 9, '#f28fa0', 1, `transform="rotate(${a})"`)).join('') + E(0, 0, 6, 6, '#ffd23f'))) },
    sitztrommel: { n: 'Trommel', ort: 'dschungel', s: 1, wo: ['saß', 'auf einer', 'Trommel', 'neben einer'], z: () => P('M12 28Q8 56 24 86 50 96 76 86 92 56 88 28Z', '#c9682f') + P('M20 70q30 12 60 0l-5 16q-25 10-50 0z', '#8c4a2c') + L('M14 42L28 78 38 48 50 82 62 48 72 78 86 42', '', 8) + L('M14 42L28 78 38 48 50 82 62 48 72 78 86 42', '#fff1dc', 4)
      + P('M10 26q0 22 40 22t40-22v8q0 20-40 20T10 34z', '#3aa6a0') + E(50, 25, 40, 17, '#f7e6c4') + E(50, 25, 27, 10, '#ecd2a0', 0) },
    bodenmosaik: { n: 'Bodenmosaik', ort: 'dschungel', s: 1, flach: 1, wo: ['stand', 'auf dem', 'Bodenmosaik', 'neben dem', 'n'], z: () => E(50, 50, 44, 42, '#d8cdb0') + E(50, 50, 37, 35, '#3f8f9a') + Array.from({ length: 12 }, (_, i) => `<g transform="translate(50 50) scale(1 .955) rotate(${i * 30})">${P('M-6-26L0-37 6-26 0-21Z', i % 2 ? '#fff1dc' : '#ffd23f', 0)}${L('M10-37.5l1.3-4.5')}</g>`).join('')
      + Array.from({ length: 8 }, (_, i) => `<g transform="translate(50 50) scale(1 .955) rotate(${i * 45})">${P('M0-5Q-9-12 0-24 9-12 0-5Z', i % 2 ? '#f2a03a' : '#e0574f')}</g>`).join('') + E(50, 50, 8, 7.6, '#ffd23f') },
    gelaendewagen: { n: 'Geländewagen', ort: 'dschungel', s: 1, w: 2, wo: ['saß', 'im', 'Geländewagen', 'neben dem'], z: enger(.93, () => R(172, 28, 14, 34, 6, '#4a4658') + L('M150 42V-2H72L58 34', '', 10) + L('M150 42V-2H72L58 34', '#fff1dc', 5) + P('M62 30L74 2 78 2 72 32z', '#bfe3ee')
      + R(88, 18, 26, 30, 8, HOLZD) + R(122, 18, 26, 30, 8, HOLZD) + seil('M66 36L80 24', '#4a4658', 4)
      + P('M10 48Q10 36 24 36L70 32 78 42H172Q182 42 182 52V72H10Z', '#8fa253') + P('M82 42h36v28H88q-6 0-6-8z', '#a9bb6c') + L('M107 50h6', '', 4) + L('M20 46h34', '#c6d58e', 4)
      + R(4, 64, 184, 10, 4, '#5c5470') + E(17, 53, 7, 7, '#ffe48a') + G(-41, 7, 1, E(140, 55, 5.5, 4.5, '#fff1dc', 0) + [[132, 50], [137, 46], [143, 46], [148, 50]].map(([x, y]) => E(x, y, 2.4, 2.8, '#fff1dc', 0)).join('')) + [46, 152].map((x) => P(`M${x - 26} 70q2-24 26-24t26 24z`, '#6f8040') + E(x, 73, 18, 18, '#4a4658') + E(x, 73, 9, 9, '#d8cdb0') + E(x, 73, 3, 3, T, 0)).join(''), 2, 1) },
  },
  orte: {
    zoo: { n: 'Zoo', welt: 'zoo', raeume: `
      Eingang|am Eingang|hof|#d9c39a||zookasse bollerwagen zooturm bank busch
      Elefantenwiese|auf der Elefantenwiese|gras|#a9c97a||elefant tuempel strohballen baum
      Giraffenhaus|im Giraffenhaus|halle|#e0b070|#f0d9a8|giraffe strohballen sitzstumpf fass pflanze
      Affenwald|im Affenwald|gras|#8fbf74||affe reifenschaukel kletterfels tanne
      Löwenfelsen|am Löwenfelsen|steppe|#e2bd72||loewe stamm strohballen busch stein
      Pinguinbucht|in der Pinguinbucht|poleis|#b9dcea||pinguin pinguinscholle reifen stein fass
      Flamingoteich|am Flamingoteich|sand|#f0c9b0||flamingo tuempel boot bank1 schilf
      Aquarienhaus|im Aquarienhaus|bad|#8fc4d8|#6fa9c4|zooaquarium schildkroete hocker kissen pflanze` },
    dschungel: { n: 'Dschungel', welt: 'dschungel', raeume: `
      Forscherlager|im Forscherlager|laubboden|#a9925c||haengematte feuer sitztrommel fotostativ
      Kartenzelt|im Kartenzelt|zelt|#e0b878|#d9c08a|kartentisch hocker schlafsack kiste stehlampe
      Tempeltreppe|an der Tempeltreppe|moosplatten|#a9b58a||steinstufen ara hochsitz riesenfarn
      Tempelhalle|in der Tempelhalle|moosplatten|#c9b98a|#a8a88c|steinfrosch bodenmosaik kissen amphore
      Wasserfall|am Wasserfall|gras|#7fb58c||wasserfall kanu pfuetze schilf stein
      Schlucht|an der Schlucht|laubboden|#b08a5c||haengebruecke sitzstumpf urwaldpalme tukan
      Blütengarten|im Blütengarten|gras|#a3c472||riesenblume bananenstaude lianenschaukel decke
      Wagenplatz|auf dem Wagenplatz|sand|#dcb87a||gelaendewagen fass urwaldpalme kiste` },
  },
  sachen: {
    straussenei: { ort: 'zoo', t: ['Straußenei', 'Das Straußenei', 'dem Straußenei', 'Wer hat das Straußenei mitgenommen?', 'Im Nest liegt nur noch Stroh.', 'hat es mitgenommen', 'Es sah so kalt aus. Ich habe ihm nur eine Mütze gestrickt.'], z: () => P('M8 62Q50 46 92 62L86 74H14Z', '#c08a34')
      + P('M50 4C72 4 84 34 84 54 84 74 68 84 50 84S16 74 16 54C16 34 28 4 50 4Z', '#fbf1d8') + [[36, 28, 5, 4], [62, 22, 4, 3.5], [54, 40, 6, 5], [30, 48, 4, 3.5], [72, 46, 4.5, 4]].map(([x, y, a, b]) => E(x, y, a, b, '#c9a06a', 0)).join('') + L('M30 34q4-14 12-18', '#ffffff', 4)
      + P('M4 60Q16 72 50 72T96 60Q98 82 82 90 50 98 18 90 2 82 4 60Z', '#f2cf6b') + L('M14 74l14 8M34 78l16 4M40 90l18-6M62 80l16-6M72 88l12-8M22 88l8-2', '#b98426', 3.5) + seil('M8 62l-6-8M90 62l8-6', '#f2cf6b', 3) },
    maehnenkamm: { ort: 'zoo', t: ['Mähnenkamm', 'Der Mähnenkamm', 'dem Mähnenkamm', 'Wer hat den Mähnenkamm gemopst?', 'Der Löwe sieht heute aus wie ein Wischmopp.', 'hat ihn gemopst', 'Meine Haare waren heute noch wilder als seine.'], z: () => `<g transform="rotate(-10 50 50)">` + [0, 1, 2, 3, 4, 5].map((i) => R(6 + i * 15.6, 40, 10, i % 5 ? 46 : 42, 5, '#6fd0c6')).join('')
      + P('M3 32Q8 8 50 8T97 32V46Q97 53 90 53H10Q3 53 3 46Z', '#3aa6a0') + L('M14 28q12-10 26-11', '#a9ebe2', 4) + E(50, 39, 9, 7, '#ffd23f') + [[36, 30], [45, 22], [55, 22], [64, 30]].map(([x, y]) => E(x, y, 4, 4.6, '#ffd23f')).join('')
      + seil('M88 58Q80 70 70 63 60 58 52 67 42 74 35 67 32 60 39 58', '#d0702f', 6) + '</g>' },
    fischeis: { ort: 'zoo', t: ['Fischeis', 'Das Fischeis', 'dem Fischeis', 'Wer hat das Fischeis geschleckt?', 'Die Pinguine warten auf ihr Eis. Doch da liegt nur noch der Stiel.', 'hat es geschleckt', 'Ich dachte, es ist Zitrone. War es aber nicht.'], z: () => R(37, 58, 15, 40, 7, '#f0c184') + P('M40 14Q50-2 64 8L62 18Z', '#5fa3c4')
      + P('M4 40Q18 10 48 11 70 13 80 30L96 16Q90 38 97 62L80 50Q70 70 46 71 18 68 4 40Z', '#8fd0e8') + P('M10 50Q18 46 26 54T42 54 56 54 70 52 80 50Q70 70 46 71 22 69 10 50Z', '#ffd35c') + L('M52 22q8 6 1 13M65 25q7 6 1 13M88 32v14', '#5fa3c4', 4.5) + L('M20 25q8-7 18-7', '#ffffff', 4.5)
      + auge(27, 34, 5) + L('M8 42q6 6 12 2') + P('M68 76q8 9 1 14-9 0-1-14z', '#ffd35c') + E(38, 42, 4.5, 3, '#f0a9a4', 0) },
    goldfrosch: { ort: 'dschungel', t: ['Goldener Frosch', 'Der goldene Frosch', 'dem goldenen Frosch', 'Wer hat den goldenen Frosch genommen?', 'Auf dem Sockel im Tempel sitzt nur noch eine Fliege.', 'hat ihn genommen', 'Er sah so aus, als wollte er endlich mal baden gehen.'], z: () => { const g = '#f2c14e', d = '#d99f33'; return R(12, 82, 76, 14, 4, '#a8a897') + L('M22 89h20', '#dcd9c6', 4)
      + P('M14 82Q2 58 20 52 32 52 34 82ZM86 82Q98 58 80 52 68 52 66 82Z', d) + P('M28 82Q22 50 50 50T72 82Z', g) + E(50, 70, 12, 10, '#fbe08a', 0) + P('M26 84v-6q6-8 12 0v6zM62 84v-6q6-8 12 0v6z', g)
      + P('M10 36Q8 20 22 18 24 4 36 6 46 8 46 18H54Q54 8 64 6 76 4 78 18 92 20 90 36 88 58 50 58T10 36Z', g) + E(34, 17, 8, 8, '#5fbf8a') + E(66, 17, 8, 8, '#5fbf8a') + E(34, 18, 3.5, 4, T, 0) + E(66, 18, 3.5, 4, T, 0) + L('M20 38Q50 56 80 38') + L('M46 29v1M54 29v1', '', 4) + L('M17 30q2-6 8-7', '#fff2b8', 4) + P('M92 2q1 8 7 10-6 2-7 9-2-7-8-9 6-2 8-10z', '#fff2b8') } },
    forscherkompass: { ort: 'dschungel', t: ['Kompass', 'Der Kompass', 'dem Kompass', 'Wer hat den Kompass eingesteckt?', 'Das ganze Forscherlager läuft im Kreis.', 'hat ihn eingesteckt', 'Ich wollte nur wissen, in welcher Richtung das Abendessen liegt.'], z: () => seil('M50 12Q30-4 14 6 0 20 8 36', '#c4424c', 5) + E(50, 9, 8, 7, '#d99f33') + E(52, 56, 41, 40, '#f2c14e') + E(52, 56, 31, 30, '#fff8e4')
      + [0, 90, 180, 270].map((a) => `<path d="M0-26v6" transform="translate(52 56) rotate(${a})" fill="none" stroke="${F('#5c5470')}" stroke-width="4" stroke-linecap="round"/>`).join('') + `<g transform="translate(52 56) rotate(38)">${P('M-7 0L0-24 7 0Z', '#e0574f')}${P('M-7 0L0 24 7 0Z', '#5fa3c4')}</g>` + E(52, 56, 4, 4, '#ffd23f') + L('M19 46q5-16 18-23', '#fff2b8', 4) },
    forscherfernglas: { ort: 'dschungel', t: ['Fernglas', 'Das Fernglas', 'dem Fernglas', 'Wer hat das Fernglas geborgt?', 'Alle wollen den Ara sehen, aber das Fernglas ist weg.', 'hat es geborgt', 'Ich wollte den Ara vor allen anderen sehen.'], z: () => seil('M22 24Q30-2 50 2 70-2 78 24', '#c98a4e', 5) + R(38, 34, 24, 26, 5, '#4a4658') + E(50, 40, 6, 5, '#f2c14e')
      + [0, 1].map((i) => { const x = i ? 74 : 26; return P(`M${x - 13} 22h26l6 44h-38z`, '#7a8f4e') + R(x - 14, 14, 28, 12, 4, '#4a4658') + E(x, 72, 22, 20, '#4a4658') + E(x, 72, 15, 13.5, '#8fd0e8') + L(`M${x - 8} 70q2-6 8-7`, '#ffffff', 4) }).join('') },
  },
  welten: { zoo: ['Zoo', '#a9bf8a', '#dfe6c2', '#cbd8a6', 'zoopfote'], dschungel: ['Dschungel', '#7fa58a', '#c9dcc0', '#aecba6', 'urwaldblatt'] },
  muster: {
    zoopfote: (c) => `<g fill="${c}"><ellipse cx="10" cy="13" rx="4" ry="3.2"/><circle cx="4.5" cy="9.5" r="1.7"/><circle cx="8" cy="6.5" r="1.8"/><circle cx="12" cy="6.5" r="1.8"/><circle cx="15.5" cy="9.5" r="1.7"/></g>`,
    urwaldblatt: (c) => `<path d="M10 18C2 15 1 7 5 3l2 4 1-6h4l1 6 2-4c4 4 3 12-5 15z" fill="${c}"/><path d="M10 20V6" stroke="#fff" stroke-opacity=".5" stroke-width="1.2"/>`,
  },
}); }
