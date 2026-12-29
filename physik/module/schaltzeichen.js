// Schaltzeichen nach DIN EN 60617, einmal beschrieben, als SVG und auf Canvas gezeichnet.
// Arten: quelle (Plus ist der lange Strich, bei dreh 0 links), lampe, widerstand, schalter, offen, amperemeter, voltmeter, motor
// dreh: 0, 90, 180, 270 Grad im Uhrzeigersinn. Jedes Zeichen reicht von -HALB bis +HALB, dort schließen die Leitungen an.
export const HALB = 22;
const mess = (b) => [['l', -HALB, 0, -13, 0], ['l', 13, 0, HALB, 0], ['c', 0, 0, 13], ['t', 0, 0, b]];
const FORM = {
  quelle: [['l', -HALB, 0, -4, 0], ['l', 4, 0, HALB, 0], ['l', -4, -13, -4, 13, 2], ['l', 4, -7, 4, 7, 4.5]],
  lampe: [['l', -HALB, 0, -13, 0], ['l', 13, 0, HALB, 0], ['c', 0, 0, 13], ['l', -9.2, -9.2, 9.2, 9.2], ['l', -9.2, 9.2, 9.2, -9.2]],
  widerstand: [['l', -HALB, 0, -18, 0], ['l', 18, 0, HALB, 0], ['r', -18, -7.5, 36, 15]],
  schalter: [['l', -HALB, 0, -12, 0], ['l', 12, 0, HALB, 0], ['l', -12, 0, 12, 0], ['d', -12, 0], ['d', 12, 0]],
  offen: [['l', -HALB, 0, -12, 0], ['l', 12, 0, HALB, 0], ['l', -12, 0, 9, -13], ['d', -12, 0], ['d', 12, 0]],
  amperemeter: mess('A'), voltmeter: mess('V'), motor: mess('M'),
};
const dreher = (dreh) => { const a = (dreh * Math.PI) / 180, co = Math.round(Math.cos(a)), si = Math.round(Math.sin(a)); return (x, y) => [co * x - si * y, si * x + co * y]; };
function teile(art, x, y, dreh) {
  const d = dreher(dreh), p = (a, b) => { const [u, v] = d(a, b); return [x + u, y + v]; };
  return FORM[art].map(([t, ...w]) => {
    if (t === 'l') return ['l', ...p(w[0], w[1]), ...p(w[2], w[3]), w[4] || 2];
    if (t === 'r') { const [a, b] = p(w[0], w[1]), [c, e] = p(w[0] + w[2], w[1] + w[3]); return ['r', Math.min(a, c), Math.min(b, e), Math.abs(c - a), Math.abs(e - b)]; }
    return [t, ...p(w[0], w[1]), w[2]];
  });
}

/* ---------- SVG ---------- */
const st = 'stroke="var(--text)" stroke-linecap="round"';
export function zeichen(art, x, y, dreh = 0) {
  return teile(art, x, y, dreh).map((t) => {
    if (t[0] === 'l') return `<line x1="${t[1]}" y1="${t[2]}" x2="${t[3]}" y2="${t[4]}" ${st} stroke-width="${t[5]}"/>`;
    if (t[0] === 'r') return `<rect x="${t[1]}" y="${t[2]}" width="${t[3]}" height="${t[4]}" fill="var(--flaeche)" ${st} stroke-width="2"/>`;
    if (t[0] === 'c') return `<circle cx="${t[1]}" cy="${t[2]}" r="${t[3]}" fill="var(--flaeche)" ${st} stroke-width="2"/>`;
    if (t[0] === 'd') return `<circle cx="${t[1]}" cy="${t[2]}" r="3" fill="var(--text)"/>`;
    return schrift(t[1], t[2] + 5, t[3], { fett: true, gr: 15 });
  }).join('');
}
export const leitung = (...p) => `<polyline points="${p.map((q) => q.join(',')).join(' ')}" fill="none" ${st} stroke-width="2" stroke-linejoin="round"/>`;
export const knoten = (x, y) => `<circle cx="${x}" cy="${y}" r="3.5" fill="var(--text)"/>`;
export const schrift = (x, y, t, { gr = 14, fett = false, aus = 'middle', farbe = 'var(--text)' } = {}) => `<text x="${x}" y="${y}" font-size="${gr}" font-family="Inter, system-ui, sans-serif" font-weight="${fett ? 700 : 500}" text-anchor="${aus}" fill="${farbe}">${t}</text>`;
export const schaltplan = (b, h, inhalt) => `<svg viewBox="0 0 ${b} ${h}" xmlns="http://www.w3.org/2000/svg">${inhalt}</svg>`;

/* ---------- Canvas (c sind die Zeichenhilfen aus sim.js) ---------- */
export function male(c, art, x, y, { dreh = 0, farbe = c.F.text, hell = 0 } = {}) {
  if (hell > 0) { c.ctx.save(); c.ctx.globalAlpha = 0.25 + 0.3 * hell; c.kreis(x, y, 15 + 15 * hell, c.F.licht); c.ctx.restore(); }
  for (const t of teile(art, x, y, dreh)) {
    if (t[0] === 'l') c.linie(t[1], t[2], t[3], t[4], farbe, t[5]);
    else if (t[0] === 'r') c.kasten(t[1], t[2], t[3], t[4], c.F.karte, { rand: farbe });
    else if (t[0] === 'c') {
      c.kreis(t[1], t[2], t[3], c.F.karte, farbe);
      if (hell > 0.02) { c.ctx.save(); c.ctx.globalAlpha = 0.55 * hell; c.kreis(t[1], t[2], t[3] - 1, c.F.licht); c.ctx.restore(); }
    }
    else if (t[0] === 'd') c.kreis(t[1], t[2], 3, farbe);
    else c.text(t[3], t[1], t[2] + 1, { gr: 14, fett: true, farbe });
  }
}
export const draht = (c, p) => c.zug(p, c.F.text, 2);
export const punkt = (c, x, y) => c.kreis(x, y, 3.5, c.F.text);
// Punkte, die in technischer Stromrichtung entlang des Weges p wandern; weg = zurückgelegte Strecke in px
export function strom(c, p, weg, abstand = 26) {
  const l = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), ges = l.reduce((a, b) => a + b, 0);
  const n = Math.max(1, Math.round(ges / abstand));
  for (let k = 0; k < n; k++) {
    let s = (((weg + (k * ges) / n) % ges) + ges) % ges, i = 0;
    while (s > l[i] && i < l.length - 1) s -= l[i++];
    const f = l[i] ? s / l[i] : 0;
    c.kreis(p[i][0] + f * (p[i + 1][0] - p[i][0]), p[i][1] + f * (p[i + 1][1] - p[i][1]), 3.5, c.F.orange);
  }
}
