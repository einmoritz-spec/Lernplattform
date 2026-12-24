// Skizzen zu den Optimierungsaufgaben (ohne Zahlen zur Lösung, nur gegebene Größen und x)

const svg = (w, h, label, inhalt) => `<svg class="ew-skizze" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="display:block;width:100%;max-width:${w}px;height:auto;margin:10px 0">${inhalt}</svg>`;
const txt = (x, y, t, extra = '') => `<text x="${x}" y="${y}" font-size="15" font-family="Inter,sans-serif" fill="#0f172a" text-anchor="middle" ${extra}>${t}</text>`;
const strich = (x1, y1, x2, y2, farbe = '#2563eb', extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${farbe}" stroke-width="2.5" stroke-linecap="round" ${extra}/>`;

// Gehege an einer Mauer, „teile“ Abteile nebeneinander
export function gehege(teile, wand, zaun) {
  const x0 = 40, x1 = 290, y0 = 30, y1 = 130;
  let s = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="#eff6ff"/>`;
  s += `<rect x="20" y="16" width="290" height="14" fill="#cbd5e1"/>${txt(165, 12, wand)}`;
  for (let i = 0; i <= teile; i++) {
    const x = x0 + ((x1 - x0) * i) / teile;
    s += strich(x, y0, x, y1);
  }
  s += strich(x0, y1, x1, y1) + txt(x0 - 14, 85, 'x') + txt(x1 + 14, 85, 'x') + txt(165, 150, 'y') + txt(165, 85, zaun, 'fill-opacity=".55"');
  return svg(330, 160, `Skizze: ${teile === 1 ? 'rechteckige Fläche' : `${teile} rechteckige Abteile`} an einer ${wand}, Seiten x senkrecht zur ${wand}, Seite y parallel dazu`, s);
}

// rechteckiger Zuschnitt mit vier quadratischen Ecken
export function karton(a, b) {
  const W = 240, H = Math.max(120, Math.round((W * b) / a)), x = 50, y = 24, q = 34;
  let s = `<rect x="${x}" y="${y}" width="${W}" height="${H}" fill="#fff7ed" stroke="#b45309" stroke-width="2"/>`;
  for (const [ex, ey] of [[x, y], [x + W - q, y], [x, y + H - q], [x + W - q, y + H - q]]) s += `<rect x="${ex}" y="${ey}" width="${q}" height="${q}" fill="#fff" stroke="#b45309" stroke-width="2" stroke-dasharray="5 4"/>`;
  s += `<rect x="${x + q}" y="${y + q}" width="${W - 2 * q}" height="${H - 2 * q}" fill="none" stroke="#b45309" stroke-width="1.5" stroke-dasharray="2 4"/>`;
  s += txt(x + q / 2, y - 6, 'x') + txt(x - 12, y + q / 2 + 5, 'x') + txt(x + W / 2, y + H + 20, `${a} cm`) + txt(x + W + 30, y + H / 2 + 5, `${b} cm`);
  return svg(350, H + 54, `Zuschnitt ${a} cm mal ${b} cm, an jeder Ecke wird ein Quadrat mit Seitenlänge x ausgeschnitten`, s);
}

// Quader mit quadratischem oder rechteckigem Boden
export function quader(breite, tiefe, hoehe, offen = false) {
  const x = 40, y = 60, w = 130, h = 90, dx = 55, dy = -35;
  let s = `<path d="M${x} ${y}h${w}v${h}h${-w}Z" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>`;
  s += `<path d="M${x + w} ${y}l${dx} ${dy}v${h}l${-dx} ${-dy}Z" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>`;
  s += `<path d="M${x} ${y}l${dx} ${dy}h${w}l${-dx} ${-dy}Z" fill="${offen ? '#94a3b8' : '#f8fafc'}" stroke="#2563eb" stroke-width="2.5"/>`;
  s += txt(x + w / 2, y + h + 20, breite) + txt(x + w + dx / 2 + 14, y + h + dy / 2 + 16, tiefe) + txt(x - 16, y + h / 2 + 5, hoehe);
  return svg(270, 180, `Skizze eines ${offen ? 'oben offenen ' : ''}Quaders mit den Kanten ${breite}, ${tiefe} und ${hoehe}`, s);
}
