// Säulendiagramm (Histogramm) einer Wahrscheinlichkeitsverteilung als SVG
// setze({ werte: [p0, p1, …], markiert: [k, …], erwartung: μ, farbe })

export class Balken {
  constructor(huelle) {
    this.huelle = huelle;
    this.daten = { werte: [] };
    this._ro = new ResizeObserver(() => this.zeichne());
    this._ro.observe(huelle);
  }

  zerstoeren() { this._ro.disconnect(); }

  setze(d) { this.daten = { ...this.daten, ...d }; this.zeichne(); }

  zeichne() {
    const { werte = [], markiert = [], erwartung = null, farbe = '#2563eb', labels = null, alleFarbig = false } = this.daten;
    const r = this.huelle.getBoundingClientRect();
    const w = Math.max(200, r.width), h = Math.max(120, r.height);
    const L = 44, Rr = 14, O = 24, U = 30;
    const n = werte.length;
    if (!n) { this.huelle.innerHTML = ''; return; }
    const max = Math.max(...werte) * 1.12 || 1;
    const bw = (w - L - Rr) / n;
    const y = (p) => O + (h - O - U) * (1 - p / max);
    const x = (k) => L + k * bw;
    const mk = new Set(markiert);
    const schritt = [0.01, 0.02, 0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 5, 10, 20, 25, 50, 100, 200, 500].find((s) => max / s <= 6) || 1000;
    const jede = Math.ceil(n / Math.floor((w - L) / 26));
    let svg = `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" class="balken-svg" role="img" aria-label="Säulendiagramm">`;
    for (let t = 0; t <= max + 1e-9; t += schritt) {
      svg += `<line x1="${L}" x2="${w - Rr}" y1="${y(t)}" y2="${y(t)}" stroke="#e2e8f0"/>`;
      svg += `<text x="${L - 6}" y="${y(t) + 4}" text-anchor="end" class="b-ach">${String(+t.toFixed(2)).replace('.', ',')}</text>`;
    }
    werte.forEach((p, k) => {
      const an = mk.has(k) || alleFarbig;
      svg += `<rect x="${x(k) + bw * 0.1}" y="${y(p)}" width="${bw * 0.8}" height="${Math.max(0, h - U - y(p))}" rx="${Math.min(4, bw * 0.15)}" fill="${an ? farbe : '#cbd5e1'}"><title>${labels ? labels[k] : `P(X = ${k})`}: ${String(+p.toFixed(4)).replace('.', ',')}</title></rect>`;
      if (k % jede === 0) svg += `<text x="${x(k) + bw / 2}" y="${h - U + 16}" text-anchor="middle" class="b-ach${an ? ' an' : ''}">${labels ? labels[k] : k}</text>`;
    });
    svg += `<line x1="${L}" x2="${w - Rr}" y1="${h - U}" y2="${h - U}" stroke="#475569"/>`;
    if (erwartung !== null) {
      const ex = x(erwartung) + bw / 2;
      svg += `<line x1="${ex}" x2="${ex}" y1="${O - 6}" y2="${h - U}" stroke="#e11d48" stroke-width="2" stroke-dasharray="5 4"/><text x="${ex + 5}" y="${O + 4}" class="b-mu">μ</text>`;
    }
    svg += `<text x="${w - Rr}" y="${h - 4}" text-anchor="end" class="b-ach">${labels ? "" : "k"}</text></svg>`;
    this.huelle.innerHTML = svg;
  }
}
