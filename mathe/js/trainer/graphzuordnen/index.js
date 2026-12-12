// Trainer: Graphen und Funktionsgleichungen einander per Drag & Drop zuordnen
import { wahl, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Graphen zuordnen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const d = (v) => String(v).replace('.', '{,}');
const vz = (v) => (v < 0 ? `- ${d(-v)}` : `+ ${d(v)}`);
const tex = (t) => `\\(${t}\\)`;
const koef = (a) => (a === 1 ? '' : a === -1 ? '-' : d(a));

// Funktionsfamilien: jede liefert { f, tex } mit zufälligen Parametern
const FAM = {
  lin: () => { const m = wahl([-2, -1, 0.5, 1, 2]), n = wahl([-3, -2, -1, 1, 2, 3]); return { f: (x) => m * x + n, tex: `y = ${koef(m)}x ${vz(n)}`, art: 'lin' }; },
  konst: () => { const c = wahl([-3, -2, 2, 3]); return { f: () => c, tex: `y = ${d(c)}`, art: 'konst' }; },
  steigend: () => { const m = wahl([0.5, 1, 2]), n = wahl([-3, -2, -1, 1, 2, 3]); return { f: (x) => m * x + n, tex: `y = ${koef(m)}x ${vz(n)}`, art: 'lin' }; },
  fallend: () => { const m = wahl([-2, -1, -0.5]), n = wahl([-3, -2, -1, 1, 2, 3]); return { f: (x) => m * x + n, tex: `y = ${koef(m)}x ${vz(n)}`, art: 'lin' }; },
  quad: () => { const a = wahl([1, -1, 0.5, -0.5]), c = wahl([-3, -2, -1, 0, 1, 2, 3]); return { f: (x) => a * x * x + c, tex: `y = ${koef(a)}x^2${c ? ' ' + vz(c) : ''}`, art: 'quad' }; },
  hyp: () => { const k = wahl([-3, -2, -1, 1, 2, 3]); return { f: (x) => k / x, tex: `y = \\frac{${k}}{x}`, art: 'hyp' }; },
  cub: () => { const a = wahl([0.25, -0.25, 0.5, -0.5]); return { f: (x) => a * x ** 3, tex: `y = ${d(a)}x^3`, art: 'cub' }; },
  exp: () => { const b = wahl([2, 3, 0.5]), c = wahl([0, 0, -1, -2, 1]); return { f: (x) => b ** x + c, tex: `y = ${d(b)}^x${c ? ' ' + vz(c) : ''}`, art: 'exp' }; },
  sin: () => { const a = wahl([1, 2, 3]); return { f: (x) => a * Math.sin(x), tex: `y = ${a === 1 ? '' : a}\\sin(x)`, art: 'sin' }; },
  wurzel: () => { const c = wahl([0, 1, 2, 3]); return { f: (x) => Math.sqrt(x + c), tex: `y = \\sqrt{x${c ? ' + ' + c : ''}}`, art: 'wurzel' }; },
  quadneg: () => { const c = wahl([1, 2, 3]); return { f: (x) => -(x * x) + c, tex: `y = -x^2 + ${c}`, art: 'quad' }; },
};

// Ein Koordinatensystem von -4 bis 4 mit dem Graphen
function graph(f, ox, oy, GW) {
  const U = GW / 8;
  const px = (x) => ox + GW / 2 + x * U, py = (y) => oy + GW / 2 - y * U;
  let s = `<rect x="${ox}" y="${oy}" width="${GW}" height="${GW}" rx="10" fill="#fff" stroke="#e2e8f0" stroke-width="1.5"/>`;
  for (let i = -4; i <= 4; i++) if (i) s += `<line x1="${px(i)}" y1="${py(0) - 3}" x2="${px(i)}" y2="${py(0) + 3}" stroke="#94a3b8" stroke-width="1"/><line x1="${px(0) - 3}" y1="${py(i)}" x2="${px(0) + 3}" y2="${py(i)}" stroke="#94a3b8" stroke-width="1"/>`;
  s += `<line x1="${ox + 6}" y1="${py(0)}" x2="${ox + GW - 6}" y2="${py(0)}" stroke="#475569" stroke-width="1.6"/><line x1="${px(0)}" y1="${oy + GW - 6}" x2="${px(0)}" y2="${oy + 6}" stroke="#475569" stroke-width="1.6"/>`;
  s += `<path d="M${ox + GW - 6} ${py(0)} l-7 -3.5 v7 z M${px(0)} ${oy + 6} l-3.5 7 h7 z" fill="#475569"/>`;
  const segs = []; let cur = [];
  for (let i = 0; i <= 400; i++) {
    const x = -4 + (i / 400) * 8, y = f(x);
    if (Number.isFinite(y) && Math.abs(y) <= 4) cur.push([px(x), py(y)]);
    else if (cur.length) { segs.push(cur); cur = []; }
  }
  if (cur.length) segs.push(cur);
  const wo = (p) => segs.filter((q) => q.length > 1).map((q) => `M${q.map((p2) => `${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`).join(' L')}`).join(' ');
  return s + `<path d="${wo()}" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
}

export function neueAufgabe(stufe) {
  const fam = stufe === 'leicht' ? ['steigend', 'fallend', 'konst']
    : stufe === 'mittel' ? mischen(['lin', 'quad', 'hyp', 'cub', 'exp']).slice(0, 4)
      : mischen(['quadneg', 'exp', 'sin', 'wurzel', 'hyp', 'cub']).slice(0, 4);
  const fs = mischen(fam).map((k) => FAM[k]());
  const n = fs.length, L = ['A', 'B', 'C', 'D'];
  const GW = n === 4 ? 164 : 176;
  const gap = 18, breite = n * GW + (n - 1) * gap, x0 = (740 - breite) / 2, gy = 34, sy = gy + GW + 14, sh = 50;
  let svg = `<svg viewBox="0 0 740 ${sy + sh + 8}" width="100%" role="img" aria-label="Graphen" style="font-family:Inter,system-ui,sans-serif;display:block">`;
  const bereiche = [];
  fs.forEach((o, i) => {
    const ox = x0 + i * (GW + gap);
    svg += `<text x="${ox + GW / 2}" y="${gy - 10}" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">${L[i]}</text>` + graph(o.f, ox, gy, GW);
    const id = `g${i}`, cx = ox + GW / 2, cy = sy + sh / 2;
    svg += `<g data-bereich="${id}" class="zs-platz"><rect x="${ox + 2}" y="${sy}" width="${GW - 4}" height="${sh}" rx="11"/></g>`;
    bereiche.push({ id, cx, cy, rx: GW / 2, ry: sh / 2 + 4, platzY: cy });
  });
  svg += '</svg>';
  const reihe = mischen(fs.map((o, i) => i));
  const karten = reihe.map((i) => ({ id: `k${i}`, text: tex(fs[i].tex) }));
  const soll = Object.fromEntries(fs.map((o, i) => [`k${i}`, `g${i}`]));
  const namen = Object.fromEntries(fs.map((o, i) => [`g${i}`, `Graph ${L[i]}`]));
  const zuordnung = {
    id: 'z', titel: 'Gleichungen zuordnen', frage: 'Ziehe jede Gleichung unter den passenden Graphen.', _soll: soll,
    eingabe: { art: 'ziehen', einrasten: true, bild: svg, bereiche, karten, namen },
    pruefe: (w) => {
      const falsche = Object.keys(soll).filter((k) => w[k] !== soll[k]);
      if (!falsche.length) return { ok: true, wert: w };
      return { ok: false, falsche, hinweis: `${falsche.length === 1 ? 'Eine Gleichung gehört' : `${falsche.length} Gleichungen gehören`} zu einem anderen Graphen (rot markiert).` };
    },
    tipps: stufe === 'leicht' ? ['Steigt der Graph, ist die Zahl vor \\(x\\) positiv; fällt er, negativ. Eine waagerechte Gerade hat kein \\(x\\).', 'Die Zahl am Ende ist der Schnittpunkt mit der y-Achse.']
      : ['Erkenne zuerst die Form: Gerade, Parabel (U oder umgekehrt), Hyperbel (zwei Äste), Welle, Wachstumskurve, Wurzelkurve.', 'Prüfe dann mit einem Punkt, z. B. dem y-Achsenabschnitt (\\(x = 0\\)).'],
    loesung: fs.map((o, i) => `Graph ${L[i]}: ${tex(o.tex)}`).join('; '),
    loesungWert: soll, zusammenfassung: () => 'Alle Graphen richtig zugeordnet.',
  };
  // zweiter Schritt: Funktionswert an einer Stelle
  const idx = fs.map((o, i) => i).filter((i) => ['lin', 'quad', 'cub', 'exp', 'konst'].includes(fs[i].art));
  const i = wahl(idx.length ? idx : [0]);
  const x0v = fs[i].art === 'konst' ? wahl([2, 3]) : wahl([2, -2, 3, -1]);
  const y0 = fs[i].f(x0v);
  const wert = +y0.toFixed(4);
  const schritt = zahlSchritt({ id: 'wert', titel: 'Funktionswert', frage: `Bestimme für die Funktion von Graph ${L[i]} den Funktionswert an der Stelle \\(x = ${x0v}\\).`, felder: [{ label: `y(${x0v}) =`, soll: wert }], tipps: [`Setze \\(x = ${x0v}\\) in die Gleichung \\(${fs[i].tex}\\) ein.`], loesung: `\\(${fs[i].tex}\\) mit \\(x = ${x0v}\\): \\(y = ${d(wert)}\\)` });
  return folge({ text: stufe === 'leicht' ? 'Drei Graphen und drei Geradengleichungen.' : `${n} Graphen und ${n} Funktionsgleichungen.`, schritte: [zuordnung, schritt] });
}
