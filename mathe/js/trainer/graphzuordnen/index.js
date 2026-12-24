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
  quadS: () => { const dd = wahl([-2, -1, 1, 2]), e = wahl([-2, -1, 0, 1]), a = wahl([1, 1, -1]); return { f: (x) => a * (x - dd) ** 2 + e, tex: `y = ${a < 0 ? '-' : ''}(x ${vz(-dd)})^2${e ? ' ' + vz(e) : ''}`, art: 'quadS' }; },
  pot2: () => { const a = wahl([0.5, 1, 2, -1, -0.5]); return { f: (x) => a * x * x, tex: `y = ${koef(a)}x^2`, art: 'quad' }; },
  pot4: () => { const a = wahl([0.25, 0.5, -0.25]); return { f: (x) => a * x ** 4, tex: `y = ${d(a)}x^4`, art: 'pot4' }; },
  hyp2: () => { const k = wahl([1, 2, -1, -2]); return { f: (x) => k / (x * x), tex: `y = \\frac{${k}}{x^2}`, art: 'hyp2' }; },
  expneg: () => { const c = wahl([0, -1, 1, -2]); return { f: (x) => 0.5 ** x + c, tex: `y = \\left(\\tfrac{1}{2}\\right)^x${c ? ' ' + vz(c) : ''}`, art: 'exp' }; },
  log: () => { const [b, t] = wahl([[2, '\\log_2(x)'], [Math.E, '\\ln(x)'], [3, '\\log_3(x)']]), c = wahl([0, 1, -1]); return { f: (x) => Math.log(x) / Math.log(b) + c, tex: `y = ${t}${c ? ' ' + vz(c) : ''}`, art: 'log' }; },
  sinA: () => { const a = wahl([2, 3, 0.5]); return { f: (x) => a * Math.sin(x), tex: `y = ${d(a)}\\sin(x)`, art: 'sinv' }; },
  sinB: () => { const b = wahl([2, 0.5]); return { f: (x) => Math.sin(b * x), tex: `y = \\sin(${d(b)}x)`, art: 'sinv' }; },
  sinD: () => { const c = wahl([1, -1, 2]); return { f: (x) => Math.sin(x) + c, tex: `y = \\sin(x) ${vz(c)}`, art: 'sinv' }; },
  sinNeg: () => ({ f: (x) => -Math.sin(x), tex: 'y = -\\sin(x)', art: 'sinv' }),
  sinAD: () => { const a = wahl([2, 0.5]), c = wahl([1, -1]); return { f: (x) => a * Math.sin(x) + c, tex: `y = ${d(a)}\\sin(x) ${vz(c)}`, art: 'sinv' }; },
  sinBA: () => { const a = wahl([2, -2, -1]), b = wahl([2, 0.5]); return { f: (x) => a * Math.sin(b * x), tex: `y = ${koef(a)}\\sin(${d(b)}x)`, art: 'sinv' }; },
  sinC: () => { const s0 = wahl([1, -1]); return { f: (x) => Math.sin(x - s0 * Math.PI / 2), tex: `y = \\sin\\left(x ${s0 > 0 ? '-' : '+'} \\tfrac{\\pi}{2}\\right)`, art: 'sinv' }; },
};

// Erkennungsmerkmal je Funktionsart für die Rückmeldung
const FORM = {
  lin: 'eine Gerade; die Zahl vor \\(x\\) ist die Steigung (positiv: steigt, negativ: fällt), die Zahl am Ende der Schnittpunkt mit der y-Achse.',
  konst: 'eine waagerechte Gerade, denn in der Gleichung kommt kein \\(x\\) vor.',
  quad: 'eine Parabel; ein positiver Faktor vor \\(x^2\\) öffnet sie nach oben, ein negativer nach unten, die Zahl am Ende verschiebt sie nach oben oder unten.',
  hyp: 'eine Hyperbel mit zwei getrennten Ästen, weil \\(x\\) im Nenner steht; bei positiver Zahl im Zähler liegen die Äste im 1. und 3. Quadranten, bei negativer im 2. und 4.',
  cub: 'eine S-förmige Kurve durch den Ursprung; bei positivem Faktor steigt sie, bei negativem fällt sie.',
  exp: 'eine Kurve ohne Nullstelle am Rand, die sich links bzw. rechts einer waagerechten Linie nähert; die y-Achse schneidet sie bei \\(1 + \\)(Zahl am Ende).',
  sin: 'eine Welle durch den Ursprung; die Zahl vor \\(\\sin\\) ist ihre Höhe.',
  wurzel: 'eine Kurve, die an einem Punkt auf der x-Achse beginnt und nach rechts immer flacher ansteigt.',
  quadS: 'eine Parabel mit dem Scheitel \\((d \\mid e)\\), wenn die Gleichung \\(y = (x - d)^2 + e\\) lautet – Minus in der Klammer verschiebt nach rechts.',
  pot4: 'eine U-förmige Kurve wie die Normalparabel, aber um den Ursprung flacher und außen steiler.',
  hyp2: 'eine Kurve mit zwei Ästen, die beide auf derselben Seite der x-Achse liegen (symmetrisch zur y-Achse), weil \\(x^2\\) im Nenner immer positiv ist.',
  log: 'eine Kurve, die nur für \\(x > 0\\) existiert, an der y-Achse steil nach unten geht und bei \\(x = 1\\) den Wert der Zahl am Ende hat.',
  sinv: 'eine Welle; die Zahl vor \\(\\sin\\) ist die Höhe (Amplitude), eine Zahl vor dem \\(x\\) macht die Wellen schmaler oder breiter, eine Zahl am Ende verschiebt die Welle nach oben oder unten.',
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

export const arten = [
  { id: 'geraden', titel: 'Geraden' },
  { id: 'parabeln', titel: 'Parabeln' },
  { id: 'potenz', titel: 'Potenzfunktionen und Hyperbeln' },
  { id: 'explog', titel: 'Exponential-, Logarithmus- und Wurzelfunktionen' },
  { id: 'sinus', titel: 'Sinusfunktionen' },
  { id: 'gemischt', titel: 'Verschiedene Funktionsarten' },
];
const LISTEN = {
  geraden: { leicht: ['steigend', 'fallend', 'konst'], mittel: ['lin', 'lin', 'lin', 'konst'], schwer: ['lin', 'lin', 'lin', 'lin'] },
  parabeln: { leicht: ['pot2', 'quadneg', 'quadS'], mittel: ['quad', 'quadneg', 'quadS', 'quadS'], schwer: ['quadS', 'quadS', 'quadS', 'quad'] },
  potenz: { leicht: ['pot2', 'cub', 'hyp'], mittel: ['pot2', 'cub', 'hyp', 'hyp2'], schwer: ['pot4', 'pot2', 'hyp', 'hyp2'] },
  explog: { leicht: ['exp', 'log', 'wurzel'], mittel: ['exp', 'expneg', 'log', 'wurzel'], schwer: ['exp', 'expneg', 'log', 'log'] },
  sinus: { leicht: ['sinA', 'sinD', 'sinNeg'], mittel: ['sinA', 'sinB', 'sinD', 'sinNeg'], schwer: ['sinAD', 'sinBA', 'sinBA', 'sinC'] },
};
const gleichesBild = (f, g) => [-2.7, -1.3, 0.4, 1.6, 2.9, 3.6].every((x) => {
  const a = f(x), b = g(x);
  return (!Number.isFinite(a) && !Number.isFinite(b)) || Math.abs(a - b) < 0.15;
});
// Funktionen ziehen, keine zwei gleichen Gleichungen
function ziehe(fam) {
  const fs = [];
  for (const k of fam) { let o, v = 0; do { o = FAM[k](); v++; } while (fs.some((x) => x.tex === o.tex || gleichesBild(x.f, o.f)) && v < 60); fs.push(o); }
  return fs;
}

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  const fam = LISTEN[art] ? LISTEN[art][stufe] : stufe === 'leicht' && !art ? ['steigend', 'fallend', 'konst']
    : stufe === 'mittel' || (art === 'gemischt' && stufe === 'leicht') ? mischen(['lin', 'quad', 'hyp', 'cub', 'exp']).slice(0, art === 'gemischt' && stufe === 'leicht' ? 3 : 4)
      : mischen(['quadneg', 'exp', 'sin', 'wurzel', 'hyp', 'cub']).slice(0, 4);
  const fs = mischen(ziehe(fam));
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
      const k = falsche[0], i = Number(k.slice(1)), j = typeof w[k] === 'string' ? Number(w[k].slice(1)) : NaN;
      const zahlTeil = `${falsche.length === 1 ? 'Eine Gleichung gehört' : `${falsche.length} Gleichungen gehören`} zu einem anderen Graphen (rot markiert).`;
      let detail = '';
      if (Number.isFinite(j) && fs[j] && fs[i]) {
        detail = fs[j].art === fs[i].art
          ? ` Zwei Graphen haben dieselbe Form – unterscheide sie am Punkt bei \\(x = 0\\)${fs[i].art === 'lin' ? ' und an der Steigung' : ''}.`
          : ` Zu \\(${fs[i].tex}\\) passt: ${FORM[fs[i].art]}`;
      }
      return { ok: false, falsche, hinweis: zahlTeil + detail };
    },
    tipps: stufe === 'leicht' ? ['Steigt der Graph, ist die Zahl vor \\(x\\) positiv; fällt er, negativ. Eine waagerechte Gerade hat kein \\(x\\).', 'Die Zahl am Ende ist der Schnittpunkt mit der y-Achse.', `Fang mit \\(${fs[0].tex}\\) an: Steigt oder fällt die Gerade, und wo schneidet sie die y-Achse?`]
      : ['Erkenne zuerst die Form: Gerade, Parabel (U oder umgekehrt), Hyperbel (zwei Äste), Welle, Wachstumskurve, Wurzelkurve.', 'Prüfe dann mit einem Punkt, z. B. dem y-Achsenabschnitt (\\(x = 0\\)).', `Fang mit der auffälligsten Gleichung an: \\(${fs[0].tex}\\) – welche Form hat der zugehörige Graph?`],
    loesung: fs.map((o, i) => `Graph ${L[i]}: ${tex(o.tex)}`).join('; '),
    loesungWert: soll, zusammenfassung: () => 'Alle Graphen richtig zugeordnet.',
  };
  // zweiter Schritt: Funktionswert an einer Stelle
  const idx = fs.map((o, i) => i).filter((i) => ['lin', 'quad', 'cub', 'exp', 'konst', 'quadS', 'pot4', 'hyp', 'hyp2'].includes(fs[i].art));
  const i = wahl(idx.length ? idx : [0]);
  const fa = fs[i].art;
  const x0v = fa === 'konst' ? wahl([2, 3]) : ['log', 'wurzel'].includes(fa) ? wahl([1, 4]) : fa === 'sinv' || fa === 'sin' ? wahl([1, 2]) : wahl([2, -2, 3, -1]);
  const roh = fs[i].f(x0v);
  const rund = Math.abs(roh * 1000 - Math.round(roh * 1000)) > 1e-6; // nicht auf drei Stellen glatt
  const y0 = fs[i].f(x0v);
  const wert = +y0.toFixed(4);
  // typische Fehlrechnungen; Parameter aus der Funktion zurückgerechnet (keine neuen Zufallsaufrufe)
  const fi = fs[i].f, p0 = fi(0), p1 = fi(1) - fi(0), ec = p0 - 1, eb = fi(1) - ec;
  const kandidaten = {
    lin: [[p1 * x0v, 'Die Zahl am Ende gehört dazu: Sie wird nach dem Malnehmen addiert.'], [p0, 'Das ist der Wert bei \\(x = 0\\). Setze die gegebene Stelle für \\(x\\) ein.'], [p1 * x0v - p0, 'Das Vorzeichen der Zahl am Ende beachten: Sie wird so addiert, wie sie in der Gleichung steht.']],
    quad: [[p1 * x0v + p0, 'Das Quadrat gehört zu \\(x\\): Es heißt \\(x \\cdot x\\), nicht \\(x\\).'], [(p1 * x0v) ** 2 + p0, 'Quadriere nur \\(x\\), nicht den Faktor davor: erst \\(x^2\\), dann mal den Faktor.'], [p1 * -(x0v * x0v) + p0, x0v < 0 ? '\\((-x)^2\\) ist positiv: Das Quadrat einer negativen Zahl hat kein Minus.' : ''], [p1 * x0v * x0v, 'Die Zahl am Ende gehört zum Funktionswert dazu.']],
    cub: [[(p1 * x0v) ** 3, 'Hoch 3 gehört nur zu \\(x\\), nicht zum Faktor davor.'], [p1 * 3 * x0v, '\\(x^3\\) heißt \\(x \\cdot x \\cdot x\\), nicht \\(3 \\cdot x\\).'], [p1 * Math.abs(x0v) ** 3, x0v < 0 ? 'Eine negative Zahl hoch 3 bleibt negativ: \\((-x)^3 = -x^3\\).' : '']],
    exp: [[eb * x0v + ec, 'Hier steht \\(x\\) im Exponenten: Rechne \\(b^x\\), nicht \\(b \\cdot x\\).'], [fi(x0v) - ec, 'Die Zahl am Ende gehört zum Funktionswert dazu.'], [-(eb ** Math.abs(x0v)) + ec, x0v < 0 ? 'Ein negativer Exponent macht die Zahl nicht negativ, er bedeutet den Kehrwert: \\(b^{-n} = \\frac{1}{b^n}\\).' : ''], [eb ** Math.abs(x0v) + ec, x0v < 0 ? 'Ein negativer Exponent bedeutet den Kehrwert: \\(b^{-n} = \\frac{1}{b^n}\\).' : '']],
  }[fs[i].art] || [];
  const falsch = kandidaten.filter(([v, h]) => h && Number.isFinite(v) && Math.abs(v - wert) > 0.02).map(([v, h]) => ({ werte: [+v.toFixed(4)], hinweis: h }));
  const schritt = zahlSchritt({ id: 'wert', titel: 'Funktionswert', frage: `Bestimme für die Funktion von Graph ${L[i]} den Funktionswert an der Stelle \\(x = ${x0v}\\)${rund ? (fa === 'sinv' || fa === 'sin' ? ' (Bogenmaß, auf zwei Nachkommastellen)' : ' (auf zwei Nachkommastellen oder als Bruch)') : (fa === 'sinv' || fa === 'sin' ? ' (Bogenmaß)' : '')}.`, felder: [{ label: `y(${x0v}) ${rund ? '\\approx' : '='}`, soll: wert }], falsch, tipps: [`Setze \\(x = ${x0v}\\) in die Gleichung \\(${fs[i].tex}\\) ein.`, ['quad', 'cub', 'exp'].includes(fs[i].art) ? `Ersetze \\(x\\) durch \\(${x0v}\\)${x0v < 0 ? ' (in Klammern)' : ''}. Rechne zuerst die Potenz, dann den Faktor davor, zuletzt die Zahl am Ende.` : `Ersetze \\(x\\) durch \\(${x0v}\\)${x0v < 0 ? ' (in Klammern)' : ''}. Rechne zuerst das Produkt mit der Zahl vor \\(x\\), dann die Zahl am Ende.`], loesung: `\\(${fs[i].tex}\\) mit \\(x = ${x0v}\\): \\(y ${rund ? '\\approx' : '='} ${d(rund ? +wert.toFixed(2) : wert)}\\)` });
  return folge({ text: (n === 3 && fs.every((o) => ['lin', 'konst'].includes(o.art)) ? 'Drei Graphen und drei Geradengleichungen.' : `${n} Graphen und ${n} Funktionsgleichungen.`) + ' Auf beiden Achsen liegt zwischen zwei Teilstrichen der Abstand 1.', schritte: [zuordnung, schritt] });
}
