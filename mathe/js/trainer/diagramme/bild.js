// SVG-Skizzen: Säulen, Linien, Histogramm, Kreisdiagramm, Glücksrad, Boxplots, Baumdiagramm

export const FARBEN = ['#2563eb', '#e11d48', '#0d9488', '#d97706', '#7c3aed', '#64748b'];
const HELL = ['#bfdbfe', '#fecdd3', '#99f6e4', '#fde68a', '#ddd6fe', '#e2e8f0'];
const kom = (v) => String(+(+v).toFixed(4)).replace('.', ',');
const r1 = (v) => +v.toFixed(1);
const txt = (x, y, t, { a = 'middle', s = 12, f = '#334155', w = 400, halo = false } = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}" font-size="${s}" fill="${f}" font-weight="${w}"${halo ? ' stroke="#fff" stroke-width="4" paint-order="stroke"' : ''}>${t}</text>`;
const linie = (x1, y1, x2, y2, f = '#475569', w = 1.2, extra = '') => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${f}" stroke-width="${w}"${extra}/>`;
const rahmen = (B, H, label, inhalt, max = 1.3) =>
  `<svg viewBox="0 0 ${B} ${H}" width="100%" role="img" aria-label="${label}" style="display:block;max-width:${Math.round(B * max)}px;margin:10px auto 0;background:#fff;border-radius:8px;font-family:Inter,system-ui,sans-serif">${inhalt}</svg>`;

// y-Achse mit Hilfslinien; liefert { y, s }
function achseY(B, H, { min, max, schritt, titel, L = 40, O = 24, U = 34, jede = 1 }) {
  const y = (v) => O + (H - O - U) * (1 - (v - min) / (max - min));
  let s = titel ? txt(4, 12, titel, { a: 'start', s: 11, f: '#64748b' }) : '';
  const n = Math.round((max - min) / schritt);
  // ab 13 Teilstrichen nur jeden zweiten beschriften, ab 25 jeden fünften
  if (jede === 1) jede = n > 24 ? 5 : n > 12 ? 2 : 1;
  for (let i = 0; i <= n; i++) {
    const v = min + i * schritt;
    s += linie(L, y(v), B - 8, y(v), '#e2e8f0', 1);
    if (i % jede === 0) s += txt(L - 5, y(v) + 4, kom(v), { a: 'end', s: 11, f: '#64748b' });
  }
  s += linie(L, O - 4, L, H - U) + linie(L, H - U, B - 8, H - U);
  return { y, s };
}

export function saeulen({ werte, labels, max, schritt = 1, min = 0, titel = 'Anzahl', jede = 1, label = 'Säulendiagramm', fehlt = -1 }) {
  const B = 360, H = 230, L = 40, U = 34;
  const top = max ?? Math.ceil((Math.max(...werte) + 1) / schritt) * schritt;
  const a = achseY(B, H, { min, max: top, schritt, titel, jede });
  const bw = (B - L - 8) / werte.length;
  let s = a.s;
  werte.forEach((v, i) => {
    const x = L + i * bw, m = x + bw / 2;
    if (i === fehlt) s += txt(m, H - U - 8, '?', { s: 20, f: '#e11d48', w: 700 });
    else s += `<rect x="${r1(x + bw * 0.18)}" y="${r1(a.y(v))}" width="${r1(bw * 0.64)}" height="${r1(Math.max(0, H - U - a.y(v)))}" fill="${FARBEN[0]}"/>`;
    s += txt(m, H - U + 15, labels[i], { s: labels.length > 5 ? 10 : 11 });
  });
  return rahmen(B, H, label, s);
}

export function linien({ x, reihen, min, max, schritt, titel, xTitel = '', jede = 1, label = 'Liniendiagramm' }) {
  const B = 360, H = 240, L = 40, U = 34;
  const a = achseY(B, H, { min, max, schritt, titel, jede });
  const dx = (B - L - 24) / (x.length - 1), X = (i) => L + 8 + i * dx;
  let s = a.s;
  x.forEach((t, i) => { s += linie(X(i), 20, X(i), H - U, '#f1f5f9', 1) + txt(X(i), H - U + 15, t, { s: 11 }); });
  reihen.forEach((r, k) => {
    const f = FARBEN[k];
    s += `<polyline fill="none" stroke="${f}" stroke-width="2.2"${k ? ' stroke-dasharray="6 3"' : ''} points="${r.werte.map((v, i) => `${r1(X(i))},${r1(a.y(v))}`).join(' ')}"/>`;
    r.werte.forEach((v, i) => { s += `<circle cx="${r1(X(i))}" cy="${r1(a.y(v))}" r="3.4" fill="${f}"/>`; });
    if (r.name) s += linie(B - 8 - (reihen.length - k) * 92, 12, B - 8 - (reihen.length - k) * 92 + 18, 12, f, 2.5, k ? ' stroke-dasharray="6 3"' : '') + txt(B - 8 - (reihen.length - k) * 92 + 22, 16, r.name, { a: 'start', s: 11 });
  });
  if (xTitel) s += txt(B - 8, H - 4, xTitel, { a: 'end', s: 11, f: '#64748b' });
  return rahmen(B, H, label, s);
}

export function histogramm({ grenzen, werte, schritt = 1, titel = 'Anzahl', xTitel = '', jede = 1, label = 'Histogramm' }) {
  const B = 360, H = 240, L = 40, U = 40;
  const max = Math.ceil((Math.max(...werte) + schritt * 0.5) / schritt) * schritt;
  const a = achseY(B, H, { min: 0, max, schritt, titel, U, jede });
  const bw = (B - L - 24) / werte.length;
  let s = a.s;
  werte.forEach((v, i) => { s += `<rect x="${r1(L + 6 + i * bw)}" y="${r1(a.y(v))}" width="${r1(bw)}" height="${r1(H - U - a.y(v))}" fill="#93c5fd" stroke="${FARBEN[0]}" stroke-width="1.5"/>`; });
  grenzen.forEach((g, i) => { s += linie(L + 6 + i * bw, H - U, L + 6 + i * bw, H - U + 4) + txt(L + 6 + i * bw, H - U + 16, kom(g), { s: 11 }); });
  if (xTitel) s += txt(B - 8, H - 5, xTitel, { a: 'end', s: 11, f: '#64748b' });
  return rahmen(B, H, label, s);
}

const pkt = (cx, cy, r, g) => [cx + r * Math.sin((g * Math.PI) / 180), cy - r * Math.cos((g * Math.PI) / 180)];
function sektor(cx, cy, r, von, bis, farbe) {
  if (bis - von >= 359.99) return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${farbe}" stroke="#475569"/>`;
  const [x1, y1] = pkt(cx, cy, r, von), [x2, y2] = pkt(cx, cy, r, bis);
  return `<path d="M${cx} ${cy}L${r1(x1)} ${r1(y1)}A${r} ${r} 0 ${bis - von > 180 ? 1 : 0} 1 ${r1(x2)} ${r1(y2)}Z" fill="${farbe}" stroke="#475569" stroke-width="1.2"/>`;
}

// teile: [{ winkel, name, text }] – text steht im oder neben dem Ausschnitt, name in der Legende
export function kreis({ teile, label = 'Kreisdiagramm' }) {
  const B = 360, H = 220, cx = 110, cy = 110, r = 90;
  let s = '', g = 0;
  teile.forEach((t, i) => {
    s += sektor(cx, cy, r, g, g + t.winkel, HELL[i % HELL.length]);
    g += t.winkel;
  });
  g = 0;
  teile.forEach((t) => {
    if (t.text) {
      const [x, y] = pkt(cx, cy, r * (t.winkel < 40 ? 0.78 : 0.6), g + t.winkel / 2);
      s += txt(x, y + 4, t.text, { s: t.winkel < 25 ? 11 : 13, w: 600, halo: true });
    }
    g += t.winkel;
  });
  teile.forEach((t, i) => {
    const y = 110 - teile.length * 11 + i * 22;
    s += `<rect x="222" y="${y}" width="14" height="14" fill="${HELL[i % HELL.length]}" stroke="#475569"/>` + txt(242, y + 12, t.name, { a: 'start', s: 12 });
  });
  return rahmen(B, H, label, s);
}

const RAD = { rot: '#f87171', blau: '#60a5fa', gelb: '#fde047', grün: '#4ade80', weiß: '#ffffff' };
export function rad(felder, label = 'Glücksrad mit gleich großen Feldern') {
  const n = felder.length;
  let s = felder.map((f, i) => sektor(80, 88, 70, (360 / n) * i, (360 / n) * (i + 1), RAD[f] || '#e2e8f0')).join('');
  felder.forEach((f, i) => { const [x, y] = pkt(80, 88, 50, (360 / n) * (i + 0.5)); s += txt(x, y + 4, f[0].toUpperCase(), { s: 11, w: 600 }); });
  s += '<path d="M73 8L87 8L80 24Z" fill="#0f172a"/>';
  return rahmen(160, 164, label, s, 1.4);
}

// reihen: [{ name, mn, q1, q2, q3, mx }]
export function boxplots({ reihen, min, max, schritt, einheit = '', jede = 1, label = 'Boxplot über einer Zahlengeraden' }) {
  const B = 360, hz = 52, H = reihen.length * hz + 40, L = reihen[0].name ? 56 : 16;
  const X = (v) => L + ((B - 16 - L) * (v - min)) / (max - min), yA = H - 28;
  let s = '';
  const n = Math.round((max - min) / schritt);
  for (let i = 0; i <= n; i++) {
    const v = min + i * schritt, gross = i % jede === 0;
    s += linie(X(v), 6, X(v), yA, '#e2e8f0', 1) + linie(X(v), yA - (gross ? 5 : 3), X(v), yA + (gross ? 5 : 3));
    if (gross) s += txt(X(v), yA + 17, kom(v), { s: 11, f: '#64748b' });
  }
  s += linie(L - 4, yA, B - 12, yA);
  if (einheit) s += txt(B - 8, H - 1, einheit, { a: 'end', s: 10, f: '#64748b' });
  reihen.forEach((r, k) => {
    const y = 14 + k * hz, m = y + 16, f = FARBEN[k];
    s += linie(X(r.mn), m, X(r.q1), m, f, 2) + linie(X(r.q3), m, X(r.mx), m, f, 2) + linie(X(r.mn), y + 7, X(r.mn), y + 25, f, 2) + linie(X(r.mx), y + 7, X(r.mx), y + 25, f, 2);
    s += `<rect x="${r1(X(r.q1))}" y="${y}" width="${r1(X(r.q3) - X(r.q1))}" height="32" fill="${HELL[k]}" stroke="${f}" stroke-width="2"/>` + linie(X(r.q2), y, X(r.q2), y + 32, f, 3.2);
    if (r.name) s += txt(4, m + 4, r.name, { a: 'start', s: 12, w: 600 });
  });
  return rahmen(B, H, label, s);
}

// kinder: [{ name, p, kinder }] – p ist die Beschriftung des Astes ('?' wird hervorgehoben)
export function baum(kinder, label = 'Baumdiagramm') {
  const tiefe = (k) => (k?.length ? 1 + tiefe(k[0].kinder) : 0);
  const blaetter = (k) => k.reduce((a, x) => a + (x.kinder?.length ? blaetter(x.kinder) : 1), 0);
  const d = tiefe(kinder), n = blaetter(kinder), zh = n > 4 ? 40 : 54;
  const B = 360, H = n * zh + 8, dx = (B - 50) / d;
  let zeile = 0, kanten = '', namen = '';
  const lege = (k, t) => k.map((x) => {
    const px = 14 + dx * (t + 1);
    const unten = x.kinder?.length ? lege(x.kinder, t + 1) : null;
    const py = unten ? (unten[0].y + unten[unten.length - 1].y) / 2 : 4 + zh * (zeile++ + 0.5);
    unten?.forEach((c) => {
      kanten += linie(px + 16, py, c.x - 16, c.y, '#94a3b8', 1.6);
      namen += txt(px + 16 + (c.x - px - 32) * 0.6, py + (c.y - py) * 0.6 + 4, c.p, { s: 11, f: c.p === '?' ? '#e11d48' : '#334155', halo: true });
    });
    namen += txt(px, py + 4, x.name, { s: 12, w: 600, f: '#0f172a', halo: true });
    return { x: px, y: py, p: x.p };
  });
  const erste = lege(kinder, 0), wy = (erste[0].y + erste[erste.length - 1].y) / 2;
  erste.forEach((c) => {
    kanten += linie(14, wy, c.x - 16, c.y, '#94a3b8', 1.6);
    namen += txt(14 + (c.x - 30) * 0.6, wy + (c.y - wy) * 0.6 + 4, c.p, { s: 11, f: c.p === '?' ? '#e11d48' : '#334155', halo: true });
  });
  return rahmen(B, H, label, kanten + `<circle cx="14" cy="${r1(wy)}" r="3.5" fill="#0f172a"/>` + namen);
}

// Baum aus unabhängigen Stufen: [[[name, beschriftung], [name, beschriftung]], …]
export function stufenBaum(stufen, label = 'Baumdiagramm') {
  const lege = (i) => stufen[i]?.map(([name, p]) => ({ name, p, kinder: lege(i + 1) }));
  return baum(lege(0), label);
}
