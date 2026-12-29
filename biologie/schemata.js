// Eigene Schemata als SVG. Farben nur über die Variablen des Gerüsts, damit sie im dunklen Design passen.
// Stammbaum: leute [{ n, x, y, m: Mann?, k: krank?, t: Text }], paare [[a, b, [kinder]]]
export function stammbaumSvg(leute, paare, h) {
  const P = Object.fromEntries(leute.map((l) => [l.n, l])), r = 15, st = 'stroke="var(--linie-stark)" stroke-width="2"'; let s = '';
  for (const [a, b, kinder] of paare) {
    const A = P[a], B = P[b], m = (A.x + B.x) / 2, y = A.y, u = P[kinder[0]].y - 34;
    s += `<path d="M${A.x} ${y}H${B.x}M${m} ${y}V${u}M${Math.min(m, ...kinder.map((k) => P[k].x))} ${u}H${Math.max(m, ...kinder.map((k) => P[k].x))}${kinder.map((k) => `M${P[k].x} ${u}V${P[k].y}`).join('')}" fill="none" ${st}/>`;
  }
  for (const l of leute) {
    const f = `fill="${l.k ? 'var(--z-violett)' : 'var(--flaeche)'}" stroke="var(--text)" stroke-width="2"`;
    s += l.m ? `<rect x="${l.x - r}" y="${l.y - r}" width="${2 * r}" height="${2 * r}" ${f}/>` : `<circle cx="${l.x}" cy="${l.y}" r="${r + 1}" ${f}/>`;
    s += `<text x="${l.x + r + 4}" y="${l.y + 22}" font-size="13" font-weight="600" fill="var(--text)">${l.t ?? l.n}</text>`;
  }
  return `<svg style="max-width:460px;display:block;margin:0 auto" viewBox="0 0 360 ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">${s}</svg>`;
}
const legende = (svg, y) => svg.replace('</svg>', `<g font-size="13" fill="var(--grau)"><rect x="14" y="${y}" width="14" height="14" fill="none" stroke="var(--grau)" stroke-width="1.5"/><text x="33" y="${y + 12}">Mann</text><circle cx="96" cy="${y + 7}" r="7.5" fill="none" stroke="var(--grau)" stroke-width="1.5"/><text x="108" y="${y + 12}">Frau</text><rect x="158" y="${y}" width="14" height="14" fill="var(--z-violett)"/><text x="177" y="${y + 12}">betroffen</text></g></svg>`);
const L = (n, x, y, m, k, t) => ({ n, x, y, m: !!m, k: !!k, t });
export const stammbaum1 = { alt: 'Stammbaum über drei Generationen mit rezessivem Erbgang', svg: legende(stammbaumSvg([L(1, 60, 34, 1, 0, 'Aa'), L(2, 130, 34, 0, 1, 'aa'), L(3, 60, 128, 0, 0, 'Aa'), L(4, 130, 128, 1, 0, 'Aa'), L(5, 210, 128, 1, 0, 'Aa'), L(6, 40, 222, 1, 0, 'A?'), L(7, 110, 222, 0, 1, 'aa'), L(8, 180, 222, 1, 0, 'A?')].map((l) => ({ ...l, x: l.x + 60 })), [[1, 2, [3, 5]], [3, 4, [6, 7, 8]]].map((p) => p), 290), 266) };
export const stammbaum2 = { alt: 'Stammbaum über drei Generationen mit dominantem Erbgang', svg: legende(stammbaumSvg([L(1, 60, 34, 1, 1, 'Aa'), L(2, 130, 34, 0, 0, 'aa'), L(3, 60, 128, 0, 1, 'Aa'), L(4, 130, 128, 1, 0, 'aa'), L(5, 210, 128, 1, 0, 'aa'), L(6, 40, 222, 1, 1, 'Aa'), L(7, 110, 222, 0, 0, 'aa'), L(8, 180, 222, 1, 1, 'Aa')].map((l) => ({ ...l, x: l.x + 60 })), [[1, 2, [3, 5]], [3, 4, [6, 7, 8]]], 290), 266) };

// Vereinfachter Stammbusch des Menschen, Zeit nach rechts, Breite 360
const X = (mio) => 350 - Math.min(mio, 7) / 7 * 338, balken = (y, a, b, f, n, seite = 0) => `<rect x="${X(a)}" y="${y}" width="${Math.max(4, X(b) - X(a))}" height="13" rx="6" fill="var(--z-${f})"/><text x="${seite ? X(b) + 6 : X(a) - 6}" y="${y + 11}" text-anchor="${seite ? 'start' : 'end'}" font-size="13" font-weight="600" fill="var(--text)">${n}</text>`;
export const menschbaum = { alt: 'Zeitstrahl mit Australopithecus, Homo habilis, Homo erectus, Neandertaler, Homo sapiens und Schimpanse', svg: `<svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<path d="M${X(6.5)} 120L${X(5.6)} 215H${X(0)}M${X(6.5)} 120L${X(4.2)} 122M${X(2.9)} 116L${X(2.4)} 94M${X(2)} 90L${X(1.9)} 68M${X(0.75)} 62L${X(0.4)} 42M${X(0.75)} 62L${X(0.3)} 20" stroke="var(--linie-stark)" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
${balken(14, 0.3, 0, 'rot', 'Homo sapiens')}${balken(36, 0.4, 0.04, 'orange', 'Neandertaler')}${balken(60, 1.9, 0.11, 'gelb', 'Homo erectus')}${balken(86, 2.4, 1.5, 'gruen', 'Homo habilis')}${balken(114, 4.2, 2, 'blau', '')}<text x="${X(3.1)}" y="143" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text)">Australopithecus</text>${''}
<circle cx="${X(6.5)}" cy="120" r="6" fill="var(--text)"/><text x="${X(6.5) - 8}" y="86" font-size="13" fill="var(--text)">gemeinsamer</text><text x="${X(6.5) - 8}" y="102" font-size="13" fill="var(--text)">Vorfahr</text><text x="${X(0) - 4}" y="207" text-anchor="end" font-size="13" font-weight="600" fill="var(--text)">Schimpanse</text>
<path d="M12 226H350" stroke="var(--grau)" stroke-width="1.5"/>${[6, 4, 2, 0].map((m) => `<path d="M${X(m)} 226v5" stroke="var(--grau)"/><text x="${m ? X(m) : 352}" y="244" text-anchor="${m ? 'middle' : 'end'}" font-size="13" fill="var(--grau)">${m ? `${m} Mio.` : 'heute'}</text>`).join('')}</svg>` };

// ---------- Oberstufe: kleine Bausteine für Schemata, Breite 360 ----------
const Z = (f) => ({ text: 'var(--text)', grau: 'var(--grau)', hell: 'var(--hell)', karte: 'var(--flaeche)', linie: 'var(--linie-stark)', keine: 'none' })[f] ?? `var(--z-${f})`;
const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.g ?? 13}" font-weight="${o.f ? 700 : 500}" text-anchor="${{ l: 'start', r: 'end' }[o.a] ?? 'middle'}" fill="${Z(o.c ?? 'text')}">${t}</text>`;
const K = (x, y, b, h, f, o = {}) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${o.r ?? 8}" fill="${Z(o.voll ? f : 'karte')}" stroke="${Z(f)}" stroke-width="${o.d ?? 2}"${o.s ? ' stroke-dasharray="4 4"' : ''}/>`;
const O = (x, y, r, f, o = {}) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${o.ry ?? r}" fill="${Z(o.leer ? 'karte' : f)}" stroke="${Z(o.rand ?? f)}" stroke-width="2"/>`;
const W = (d, f = 'linie', o = {}) => `<path d="${d}" fill="none" stroke="${Z(f)}" stroke-width="${o.d ?? 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.s ? ' stroke-dasharray="5 5"' : ''}/>`;
const A = (x1, y1, x2, y2, f = 'grau', o = {}) => { const w = Math.atan2(y2 - y1, x2 - x1), s = 9, p = (a) => `${(x2 - s * Math.cos(w + a)).toFixed(1)} ${(y2 - s * Math.sin(w + a)).toFixed(1)}`; return W(`M${x1} ${y1}L${(x2 - 5 * Math.cos(w)).toFixed(1)} ${(y2 - 5 * Math.sin(w)).toFixed(1)}`, f, o) + `<path d="M${x2} ${y2}L${p(0.45)}L${p(-0.45)}Z" fill="${Z(f)}"/>`; };
const S = (alt, h, ...t) => ({ alt, svg: `<svg style="max-width:460px;display:block;margin:0 auto" viewBox="0 0 360 ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">${t.flat(9).join('')}</svg>` });
const reihe = (n, f) => Array.from({ length: n }, (_, i) => f(i));

const lipide = (x0, x1, y) => reihe(Math.floor((x1 - x0) / 11), (i) => { const x = x0 + 6 + i * 11; return W(`M${x - 2} ${y + 5}v15M${x + 2} ${y + 5}v15M${x - 2} ${y + 47}v-15M${x + 2} ${y + 47}v-15`, 'gelb', { d: 1.6 }) + O(x, y, 4.4, 'orange') + O(x, y + 52, 4.4, 'orange'); });
export const membran = S('Biomembran mit einfacher Diffusion, Kanal, Carrier und Pumpe', 250,
  T(8, 20, 'außen', { a: 'l', c: 'grau' }), T(8, 238, 'innen', { a: 'l', c: 'grau' }), lipide(0, 100, 100), lipide(134, 190, 100), lipide(230, 278, 100), lipide(330, 360, 100),
  K(102, 92, 11, 68, 'blau', { voll: 1, r: 5 }), K(121, 92, 11, 68, 'blau', { voll: 1, r: 5 }), `<path d="M192 92h36l-9 34 9 34h-36l9-34z" fill="${Z('gruen')}"/>`, K(280, 90, 48, 72, 'violett', { voll: 1, r: 14 }),
  A(50, 62, 50, 196, 'text'), O(50, 54, 6, 'rot'), A(117, 62, 117, 196, 'text'), O(117, 54, 6, 'blau'), A(210, 62, 210, 196, 'text'), O(210, 54, 7, 'gruen'), A(304, 196, 304, 62, 'text'), O(304, 54, 6, 'violett'),
  T(50, 40, 'O₂'), T(117, 40, 'Ionen'), T(210, 40, 'Glucose'), T(304, 40, 'Na⁺'), T(338, 184, 'ATP', { c: 'rot', f: 1 }), A(332, 172, 318, 158, 'rot'),
  T(50, 214, 'Diffusion'), T(125, 214, 'Kanal'), T(210, 214, 'Carrier'), T(304, 214, 'Pumpe'), W('M20 224H238', 'gruen'), T(130, 242, 'passiv', { c: 'gruen', f: 1 }), W('M270 224H346', 'rot'), T(308, 242, 'aktiv', { c: 'rot', f: 1 }));

export const zellatmung = S('Schema der Zellatmung mit vier Teilschritten', 372,
  T(10, 18, 'Zellplasma', { a: 'l', c: 'grau' }), K(110, 26, 140, 30, 'gruen'), T(180, 46, 'Glucose (C₆)', { f: 1 }), A(180, 58, 180, 100), T(170, 84, 'Glykolyse', { a: 'r', f: 1 }), T(192, 76, '2 ATP', { a: 'l', c: 'rot' }), T(192, 93, '2 NADH', { a: 'l', c: 'blau' }),
  K(110, 102, 140, 30, 'gruen'), T(180, 122, '2 Pyruvat (C₃)', { f: 1 }), K(6, 148, 348, 218, 'orange', { r: 26, d: 3 }), T(20, 170, 'Mitochondrium', { a: 'l', c: 'orange', f: 1 }),
  A(180, 134, 180, 184), T(192, 168, '2 CO₂, 2 NADH', { a: 'l' }), K(110, 186, 140, 30, 'gruen'), T(180, 206, '2 Acetyl-CoA (C₂)', { f: 1 }), A(150, 218, 120, 240), K(18, 242, 158, 60, 'violett', { r: 22 }), T(97, 268, 'Tricarbonsäure-', { f: 1 }), T(97, 286, 'zyklus', { f: 1 }),
  T(97, 322, '4 CO₂, 2 ATP', { c: 'text' }), A(178, 272, 212, 272, 'blau'), T(275, 236, '10 NADH, 2 FADH₂', { c: 'blau' }), K(214, 246, 130, 52, 'rot', { r: 10 }), T(279, 277, 'Atmungskette', { f: 1 }), T(279, 322, '6 O₂ zu Wasser'), T(279, 344, 'etwa 28 ATP', { c: 'rot', f: 1 }));

export const regelkreis = S('Regelkreis des Blutzuckers', 300,
  K(110, 10, 140, 42, 'blau'), T(180, 28, 'Regler', { f: 1 }), T(180, 45, 'Langerhans-Inseln'), K(226, 100, 128, 42, 'orange'), T(290, 118, 'Stellglied', { f: 1 }), T(290, 135, 'Leber, Muskel, Fett'), K(110, 190, 140, 42, 'rot'), T(180, 208, 'Regelgröße', { f: 1 }), T(180, 225, 'Blutzucker'), K(6, 100, 112, 42, 'gruen'), T(62, 118, 'Fühler', { f: 1 }), T(62, 135, 'A- und B-Zellen'),
  A(252, 34, 290, 98), T(284, 58, 'Stellgröße', { a: 'l' }), T(284, 74, 'Insulin', { a: 'l', c: 'violett', f: 1 }), A(290, 144, 252, 206), T(284, 186, 'Glucose', { a: 'l' }), T(284, 202, 'in die Zellen', { a: 'l' }), A(108, 206, 62, 144), T(74, 186, 'Istwert', { a: 'r' }), A(62, 98, 108, 34), A(180, 268, 180, 234, 'violett'), T(180, 284, 'Störgröße: Mahlzeit', { c: 'violett', f: 1 }), T(180, 78, 'Sollwert', { f: 1 }), T(180, 95, '90 mg je 100 ml'), A(180, 66, 180, 54));

export const hormonwege = S('Wirkung von Peptidhormonen und Steroidhormonen an der Zelle', 330,
  T(88, 18, 'Peptidhormon', { f: 1, c: 'blau' }), T(272, 18, 'Steroidhormon', { f: 1, c: 'orange' }), K(4, 74, 352, 250, 'gelb', { r: 24, d: 4 }), T(18, 316, 'Zelle', { a: 'l', c: 'grau' }), O(88, 40, 9, 'blau'), O(272, 40, 9, 'orange'),
  K(70, 62, 36, 28, 'violett', { voll: 1, r: 8 }), T(112, 60, 'Rezeptor', { a: 'l', c: 'violett' }), A(88, 50, 88, 62, 'blau'), A(88, 92, 88, 122), T(88, 138, 'cAMP', { f: 1 }), A(88, 146, 88, 172), T(88, 188, 'Enzyme werden'), T(88, 204, 'aktiviert'), A(88, 212, 88, 240), T(88, 258, 'schnelle', { f: 1, c: 'blau' }), T(88, 275, 'Wirkung', { f: 1, c: 'blau' }),
  A(272, 51, 272, 108, 'orange'), K(254, 110, 36, 26, 'violett', { voll: 1 }), O(272, 112, 7, 'orange'), T(248, 128, 'Rezeptor', { a: 'r', c: 'violett' }).replace('x="248"', 'x="246"'), A(272, 138, 272, 172), O(272, 206, 70, 'himmel', { ry: 36, leer: 1 }), T(272, 196, 'Zellkern', { c: 'grau' }), W('M222 208q8 -10 16 0t16 0t16 0t16 0t16 0t16 0', 'rot'), T(272, 230, 'Gen wird abgelesen'), A(272, 244, 272, 262), T(272, 278, 'neue Proteine,', { f: 1, c: 'orange' }), T(272, 295, 'langsame Wirkung', { f: 1, c: 'orange' }));

const sprossen = (x0, x1, y, f) => reihe(Math.floor((x1 - x0) / 10), (i) => W(`M${x0 + 5 + i * 10} ${y}v${f}`, 'linie', { d: 1.6 }));
export const replikation = S('Replikationsgabel mit Leitstrang und Folgestrang', 264,
  sprossen(6, 96, 116, 24), W('M4 116H104L200 56H352', 'blau', { d: 4 }), W('M4 140H104L200 204H352', 'blau', { d: 4 }), O(112, 128, 17, 'orange', { ry: 22 }), T(66, 176, 'Helicase', { c: 'orange', f: 1 }), A(60, 100, 22, 100, 'grau'), T(50, 92, 'Richtung der Gabel', { c: 'grau', a: 'l' }).replace('x="50"', 'x="4"'),
  T(204, 44, '3′', { a: 'r', c: 'blau' }).replace('x="204"', 'x="350"'), T(350, 226, '5′', { a: 'r', c: 'blau' }), sprossen(212, 350, 58, 16), A(352, 76, 200, 76, 'rot', { d: 4 }), T(276, 98, 'Leitstrang, durchgehend', { c: 'rot', f: 1 }), T(346, 116, '5′', { c: 'rot' }), T(192, 84, '3′', { a: 'r', c: 'rot' }),
  sprossen(202, 350, 186, 16), A(196, 184, 262, 184, 'rot', { d: 4 }), A(278, 184, 350, 184, 'rot', { d: 4 }), W('M196 184h14M278 184h14', 'gruen', { d: 6 }), T(276, 146, 'Folgestrang in', { c: 'rot', f: 1 }), T(276, 163, 'Okazaki-Fragmenten', { c: 'rot', f: 1 }), K(12, 238, 14, 10, 'gruen', { voll: 1, r: 2 }), T(32, 248, 'Primer', { a: 'l' }), K(92, 238, 14, 10, 'blau', { voll: 1, r: 2 }), T(112, 248, 'alter Strang', { a: 'l' }), K(206, 238, 14, 10, 'rot', { voll: 1, r: 2 }), T(226, 248, 'neuer Strang', { a: 'l' }));

export const genwirkkette = S('Genwirkkette mit drei Genen und drei Enzymen', 176,
  ['Gen 1', 'Gen 2', 'Gen 3'].map((g, i) => { const x = 74 + i * 100; return K(x - 28, 8, 56, 26, 'blau') + T(x, 26, g, { f: 1 }) + A(x, 36, x, 60) + O(x, 78, 34, 'orange', { ry: 15, leer: 1 }) + T(x, 83, `Enzym ${i + 1}`) + A(x, 95, x, 124, 'orange'); }),
  [['Vorstufe', 24], ['Ornithin', 124], ['Citrullin', 224], ['Arginin', 324]].map(([t, x]) => T(x > 300 ? 356 : x < 40 ? 4 : x, 150, t, { f: 1, a: x > 300 ? 'r' : x < 40 ? 'l' : 'm' })), [[58, 92], [156, 192], [256, 302]].map(([a, b]) => A(a + 2, 132, b, 132)));

const dnaband = (y, an) => [W(`M8 ${y}H352`, 'linie', { d: 3 }), [['Promotor', 20, 82, 'gelb'], ['Operator', 106, 80, 'orange'], ['Gene für Enzyme', 190, 154, 'blau']].map(([t, x, b, f]) => K(x, y - 14, b, 28, f) + T(x + b / 2, y + 5, t, { f: 1 }))];
export const operon = S('lac-Operon: ohne Lactose blockiert, mit Lactose abgelesen', 292,
  T(8, 18, 'Ohne Lactose: Gene abgeschaltet', { a: 'l', f: 1 }), dnaband(98), K(112, 48, 68, 34, 'rot', { voll: 1, r: 12 }), T(188, 62, 'Repressor sitzt', { a: 'l', c: 'rot', f: 1 }), T(188, 79, 'auf dem Operator', { a: 'l', c: 'rot' }), O(54, 62, 45, 'violett', { ry: 15, leer: 1 }), T(54, 67, 'Polymerase'),
  W('M8 134H352', 'linie', { d: 1, s: 1 }), T(8, 158, 'Mit Lactose: Gene werden abgelesen', { a: 'l', f: 1 }), dnaband(228), K(20, 172, 68, 28, 'rot', { voll: 1, r: 12 }), O(88, 176, 8, 'gruen'), T(102, 180, 'Lactose verformt den Repressor', { a: 'l', c: 'gruen' }), A(196, 206, 330, 206, 'violett'), T(188, 210, 'Polymerase', { a: 'r', c: 'violett' }), W('M200 262q8 -9 16 0t16 0t16 0t16 0t16 0t16 0', 'rot'), T(306, 268, 'mRNA', { a: 'l', c: 'rot', f: 1 }), T(190, 268, 'Enzyme entstehen', { a: 'r' }));

export const lichtreaktion = S('Lichtreaktion an der Thylakoidmembran', 280,
  T(8, 18, 'Stroma (wenig H⁺)', { a: 'l', c: 'grau' }), T(8, 270, 'Thylakoidinnenraum (viel H⁺)', { a: 'l', c: 'grau' }), K(0, 104, 360, 50, 'hell', { voll: 1, r: 0 }), W('M0 104H360M0 154H360', 'gelb', { d: 3 }),
  K(24, 92, 62, 74, 'gruen', { voll: 1, r: 16 }), K(116, 98, 56, 62, 'orange', { voll: 1, r: 14 }), K(202, 92, 62, 74, 'gruen', { voll: 1, r: 16 }), K(296, 98, 46, 62, 'violett', { voll: 1, r: 10 }), O(319, 86, 26, 'violett', { ry: 17 }),
  [['FS II', 55, 134], ['Kette', 144, 134], ['FS I', 233, 134]].map(([t, x, y]) => `<text x="${x}" y="${y}" font-size="14" font-weight="700" text-anchor="middle" fill="var(--flaeche)">${t}</text>`), T(354, 236, 'ATP-Synthase', { a: 'r', c: 'violett', f: 1 }),
  A(20, 52, 42, 88, 'orange', { d: 4 }), A(198, 52, 220, 88, 'orange', { d: 4 }), T(20, 44, 'Licht', { a: 'l', c: 'orange', f: 1 }), T(196, 44, 'Licht', { c: 'orange', f: 1 }), A(88, 118, 114, 118, 'blau'), A(174, 118, 200, 118, 'blau'), A(246, 90, 256, 64, 'blau'), T(250, 50, 'NADPH', { c: 'blau', f: 1 }).replace('x="250"', 'x="252"'), T(101, 86, 'e⁻', { c: 'blau', f: 1 }), T(187, 86, 'e⁻', { c: 'blau', f: 1 }),
  A(55, 192, 55, 170, 'blau'), T(55, 208, 'Wasser', { f: 1 }), T(55, 226, 'O₂ und H⁺', { c: 'rot' }), A(144, 74, 144, 96, 'rot'), A(144, 162, 144, 196, 'rot'), T(144, 66, 'H⁺', { c: 'rot', f: 1 }), T(144, 214, 'H⁺', { c: 'rot', f: 1 }), W('M160 210H296', 'rot', { s: 1 }), A(296, 210, 316, 164, 'rot'), T(346, 22, 'ATP', { a: 'r', c: 'rot', f: 1 }), A(338, 74, 350, 32, 'rot'));

const glocke = (x0, y0, b, h, m, s, von = 0, bis = 1) => reihe(41, (i) => { const u = von + (bis - von) * i / 40; return `${i ? 'L' : 'M'}${(x0 + u * b).toFixed(1)} ${(y0 - h * Math.exp(-(((u - m) / s) ** 2))).toFixed(1)}`; }).join('');
const achse = (x, y, b, h, xn, yn) => [W(`M${x} ${y - h}V${y}H${x + b}`, 'grau', { d: 1.5 }), T(x + b, y + 17, xn, { a: 'r', c: 'grau' }), T(x - 2, y - h - 6, yn, { a: 'l', c: 'grau' })];
const kiefer = (x0, y0, b, h) => reihe(61, (i) => { const u = i / 60, a = Math.exp(-(((u - 0.5) / 0.3) ** 2)) * (1 - 0.93 * Math.exp(-(((u - 0.5) / 0.24) ** 4))) * 1.25; return `${i ? 'L' : 'M'}${(x0 + u * b).toFixed(1)} ${(y0 - h * a).toFixed(1)}`; }).join('');
export const potenz = S('Wachstum von Rotbuche und Waldkiefer ohne und mit Konkurrenz', 330,
  T(8, 18, 'Allein gepflanzt: physiologische Potenz', { a: 'l', f: 1 }), achse(24, 140, 320, 88, 'trocken bis nass', 'Wachstum'), W(glocke(24, 140, 320, 84, 0.52, 0.22), 'gruen', { d: 3.5 }), W(glocke(24, 140, 320, 70, 0.5, 0.33), 'orange', { d: 3.5 }), T(24, 157, 'Bodenfeuchte', { a: 'l', c: 'grau' }),
  T(8, 184, 'Im Mischwald: ökologische Potenz', { a: 'l', f: 1 }), achse(24, 292, 320, 72, 'trocken bis nass', 'Wachstum'), W(glocke(24, 292, 320, 68, 0.52, 0.2), 'gruen', { d: 3.5 }), W(kiefer(24, 292, 320, 80), 'orange', { d: 3.5 }), K(24, 312, 14, 8, 'gruen', { voll: 1, r: 2 }), T(44, 321, 'Rotbuche', { a: 'l' }), K(120, 312, 14, 8, 'orange', { voll: 1, r: 2 }), T(140, 321, 'Waldkiefer', { a: 'l' }));

export const selektionstypen = S('Verteilung eines Merkmals bei stabilisierender, gerichteter und aufspaltender Selektion', 330,
  [['Stabilisierend', 'blau', (x, y) => W(glocke(x, y, 200, 66, 0.5, 0.11), 'blau', { d: 3.5 }), [[0.16, 1], [0.84, -1]]], ['Gerichtet', 'gruen', (x, y) => W(glocke(x, y, 200, 56, 0.68, 0.18), 'gruen', { d: 3.5 }), [[0.16, 1]]], ['Aufspaltend', 'violett', (x, y) => W(reihe(61, (i) => { const u = i / 60; return `${i ? 'L' : 'M'}${(x + u * 200).toFixed(1)} ${(y - 48 * (Math.exp(-(((u - 0.25) / 0.12) ** 2)) + Math.exp(-(((u - 0.75) / 0.12) ** 2)))).toFixed(1)}`; }).join(''), 'violett', { d: 3.5 }), [[0.5, 0]]]].map(([n, f, k, d], i) => { const x = 146, y = 84 + i * 104; return T(8, y - 34, n, { a: 'l', f: 1, c: f }) + W(`M${x} ${y}h204`, 'grau', { d: 1.5 }) + W(glocke(x, y, 200, 52, 0.5, 0.2), 'grau', { s: 1, d: 2 }) + k(x, y) + d.map(([u, r]) => { const X = x + u * 200; return r ? A(X - r * 26, y - 40, X + r * 2, y - 26, 'rot') : A(X, y - 76, X, y - 54, 'rot'); }).join(''); }),
  T(146, 322, 'Merkmal, zum Beispiel Größe', { a: 'l', c: 'grau' }), A(8, 318, 34, 318, 'rot'), T(40, 322, 'Druck', { a: 'l', c: 'rot' }));

export const kladogramm = S('Stammbaum von Hai, Frosch, Eidechse, Krokodil, Vogel und Maus', 300,
  W('M180 288V262M180 262H36V40M180 262H236V222M236 222H92V40M236 222H272V180M272 180H330V40M272 180H206V136M206 136H148V40M206 136H238V96M238 96H206V40M238 96H270V40', 'grau', { d: 3 }),
  [['Hai', 36], ['Frosch', 92], ['Eidechse', 148], ['Krokodil', 206], ['Vogel', 270], ['Maus', 330]].map(([t, x], i) => T(x, i % 2 ? 14 : 31, t, { f: 1 })),
  [[180, 275, 'Wirbelsäule', 'l'], [236, 242, 'vier Beine', 'l'], [272, 200, 'Embryo in Fruchthülle', 'x'], [330, 112, 'Fell', 'r'], [270, 66, 'Federn', 'l']].map(([x, y, t, a]) => W(`M${x - 7} ${y}h14`, 'rot', { d: 4 }) + (a === 'x' ? T(262, 205, t, { a: 'r', c: 'rot' }) : T(a === 'r' ? x - 11 : x + 11, y + 5, t, { a, c: 'rot' }))), T(8, 292, 'rot: neu erworben', { a: 'l', c: 'rot' }));
