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
  return `<svg viewBox="0 0 360 ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">${s}</svg>`;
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
