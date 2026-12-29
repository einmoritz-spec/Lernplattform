// Reaktionsmechanismen Schritt für Schritt. Pfeile zeigen den Weg der Elektronen (ganzer Pfeil: Paar, halber Pfeil: einzelnes Elektron)
import { $, segment, binde } from './hilfen.js';
// s: Schritte { t, x, a: [Zeichen, x, y, Zusatz], b: [i, j, Bindungen, gestrichelt], pf: [x1, y1, cx, cy, x2, y2, halb], plus/pfeil: [x, y] }
const ch3 = (x, y, r) => ({ a: [['C', x, y, r || ''], ['H', x, y - 40], ['H', x - 40, y], ['H', x, y + 40]], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] });
const zus = (...t) => { const o = { a: [], b: [] }; for (const m of t) { const n = o.a.length; o.a.push(...m.a); o.b.push(...m.b.map(([i, j, ...r]) => [i + n, j + n, ...r])); } return o; };
const M = {
  sr: ['Radikalische Substitution', 'Methan und Chlor', [
    { t: 'Startreaktion', x: 'Licht spaltet ein Chlormolekül. Jedes Atom behält ein Elektron. Es entstehen zwei Chlorradikale.', a: [['Cl', 60, 90], ['Cl', 110, 90], ['Cl', 260, 90, '•'], ['Cl', 330, 90, '•']], b: [[0, 1, 1]], pf: [[84, 80, 72, 56, 58, 74, 1], [88, 80, 100, 56, 112, 74, 1]], pfeil: [[150, 90, 'Licht']], plus: [[298, 90]] },
    { t: 'Kettenreaktion, erster Schritt', x: 'Das Chlorradikal entreißt dem Methan ein Wasserstoffatom. Zurück bleibt ein Methylradikal.', ...zus(ch3(70, 90), { a: [['H', 110, 90], ['Cl', 160, 90, '•']], b: [] }, ch3(290, 90, '•'), { a: [['H', 356, 90], ['Cl', 400, 90]], b: [[0, 1, 1]] }), extra: [[0, 4, 1]], pfeil: [[192, 90]], plus: [[134, 90], [330, 90]], breit: 430 },
    { t: 'Kettenreaktion, zweiter Schritt', x: 'Das Methylradikal greift ein neues Chlormolekül an. Es entsteht Chlormethan und wieder ein Chlorradikal, das weiterreagiert.', ...zus(ch3(54, 90, '•'), { a: [['Cl', 112, 90], ['Cl', 156, 90]], b: [[0, 1, 1]] }, ch3(276, 90), { a: [['Cl', 322, 90], ['Cl', 380, 90, '•']], b: [] }), extra: [[6, 10, 1]], pfeil: [[178, 90]], plus: [[90, 90], [350, 90]] },
    { t: 'Abbruchreaktion', x: 'Treffen zwei Radikale aufeinander, verbinden sie sich. Die Kette bricht ab. Aus zwei Methylradikalen entsteht zum Beispiel Ethan.', ...zus(ch3(54, 90, '•'), { a: [['C', 122, 90, '<•'], ['H', 122, 50], ['H', 162, 90], ['H', 122, 130]], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] }, ch3(290, 90), { a: [['C', 338, 90], ['H', 338, 50], ['H', 378, 90], ['H', 338, 130]], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] }), extra: [[8, 12, 1]], pfeil: [[192, 90]], plus: [[88, 90]] },
  ]],
  ae: ['Elektrophile Addition', 'Ethen und Brom', [
    { t: 'Annäherung', x: 'Die Elektronen der Doppelbindung stoßen die Elektronen im Brommolekül ab. Das vordere Bromatom wird positiv polarisiert.', a: [['C', 90, 120], ['C', 90, 70], ['H', 50, 145], ['H', 130, 145], ['H', 50, 45], ['H', 130, 45], ['Br', 200, 95, 'δ+'], ['Br', 262, 95, 'δ−']], b: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1], [6, 7, 1]], pf: [] },
    { t: 'Bildung des Bromonium-Ions', x: 'Die Elektronen der Doppelbindung binden das vordere Bromatom. Die Bindung im Brommolekül wird gespalten, ein Bromid-Ion geht ab.', a: [['C', 60, 120], ['C', 60, 70], ['H', 20, 145], ['H', 100, 145], ['H', 20, 45], ['H', 100, 45], ['Br', 134, 95], ['Br', 184, 95], ['C', 270, 120], ['C', 270, 70], ['H', 232, 145], ['H', 306, 145], ['H', 232, 45], ['H', 306, 45], ['Br', 316, 95, '+'], ['Br', 376, 95, '−']], b: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1], [6, 7, 1], [8, 9, 1], [8, 10, 1], [8, 11, 1], [9, 12, 1], [9, 13, 1], [8, 14, 1], [9, 14, 1]], pf: [[68, 95, 92, 74, 118, 88], [160, 86, 172, 62, 186, 78]], pfeil: [[206, 95]], plus: [[348, 95]] },
    { t: 'Angriff von der Rückseite', x: 'Das Bromid-Ion greift von der anderen Seite an. Der Dreiring öffnet sich, es entsteht 1,2-Dibromethan.', a: [['Br', 26, 120, '−'], ['C', 90, 120], ['C', 90, 70], ['Br', 140, 95, '+'], ['C', 270, 120], ['C', 270, 70], ['H', 270, 158], ['H', 310, 120], ['Br', 224, 120], ['H', 270, 32], ['H', 230, 70], ['Br', 316, 70]], b: [[1, 2, 1], [1, 3, 1], [2, 3, 1], [4, 5, 1], [4, 6, 1], [4, 7, 1], [4, 8, 1], [5, 9, 1], [5, 10, 1], [5, 11, 1]], pf: [[36, 110, 58, 92, 80, 112], [118, 112, 134, 130, 146, 110]], pfeil: [[176, 95]], hinweis: 'Links sind die Wasserstoffatome weggelassen.' },
  ]],
  ar: ['Radikalische Polymerisation', 'Aus Ethen wird Polyethen', [
    { t: 'Kettenstart', x: 'Ein Startradikal R• greift die Doppelbindung eines Ethenmoleküls an. Das neue Radikal ist um ein Ethenmolekül länger.', a: [['R', 26, 90, '•'], ['CH₂', 96, 90], ['CH₂', 154, 90], ['R', 256, 90], ['CH₂', 306, 90], ['CH₂', 364, 90, '•']], b: [[1, 2, 2], [3, 4, 1], [4, 5, 1]], pf: [[40, 80, 54, 58, 68, 76, 1], [122, 80, 100, 50, 74, 74, 1], [132, 80, 146, 54, 160, 74, 1]], pfeil: [[194, 90]], plus: [[62, 92]] },
    { t: 'Kettenwachstum', x: 'Das Radikal lagert immer weitere Ethenmoleküle an. Die Kette wächst auf tausende Bausteine.', a: [['R', 26, 90], ['CH₂', 70, 90], ['CH₂', 122, 90, '•'], ['n CH₂', 200, 90], ['CH₂', 262, 90], ['R–[CH₂–CH₂]ₙ₊₁', 422, 90, ' •']], b: [[0, 1, 1], [1, 2, 1], [3, 4, 2]], pf: [], pfeil: [[298, 90]], plus: [[160, 90]], breit: 510 },
    { t: 'Kettenabbruch', x: 'Zwei Radikale verbinden sich. Danach wächst die Kette nicht weiter. Je mehr Startradikale es gibt, desto kürzer werden die Ketten.', a: [['R–[CH₂]ₘ', 60, 90, ' •'], ['[CH₂]ₙ–R', 190, 90, '<•'], ['R–[CH₂]ₘ₊ₙ–R', 370, 90]], b: [], pf: [], pfeil: [[246, 90]], plus: [[124, 90]], breit: 450 },
  ]],
};
const G = (z) => (z.length > 3 ? 4 + z.length * 4.2 : z.length > 2 ? 19 : 11);
function bild(s) {
  let h = '';
  const B = (x1, y1, x2, y2, n, ra, rb) => { const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l; for (let k = 0; k < n; k++) { const v = (k - (n - 1) / 2) * 6; h += `<line class="mol-b" x1="${x1 + ux * ra - uy * v}" y1="${y1 + uy * ra + ux * v}" x2="${x2 - ux * rb - uy * v}" y2="${y2 - uy * rb + ux * v}"/>`; } };
  for (const [i, j, n] of [...s.b, ...(s.extra || [])]) { const a = s.a[i], b = s.a[j], q = Math.abs(a[2] - b[2]) > 20; B(a[1], a[2], b[1], b[2], n, q ? 11 : G(a[0]), q ? 11 : G(b[0])); }
  for (const [z, x, y, e] of s.a) h += `<text class="mol-t" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central">${z}</text>${e ? `<text class="mol-z" x="${e[0] === '<' ? x - G(z) - 10 : x + G(z) + (e.includes('•') ? 3 : 1)}" y="${e.includes('•') ? y : y - 10}" dominant-baseline="central">${e.replace('<', '').trim()}</text>` : ''}`;
  for (const [x, y, t] of s.pfeil || []) h += `<path class="rpf" d="M${x} ${y}h32m-8-5 8 5-8 5"/>${t ? `<text x="${x + 15}" y="${y - 12}" text-anchor="middle">${t}</text>` : ''}`;
  for (const [x, y] of s.plus || []) h += `<text class="mol-t" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central">+</text>`;
  for (const [x1, y1, cx, cy, x2, y2, halb] of s.pf || []) { const w = Math.atan2(y2 - cy, x2 - cx), p = (d) => `${(x2 - 8 * Math.cos(w + d)).toFixed(1)} ${(y2 - 8 * Math.sin(w + d)).toFixed(1)}`; h += `<path class="epf" d="M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}M${p(.5)}L${x2} ${y2}${halb ? '' : `L${p(-.5)}`}"/>`; }
  return `<svg class="mech" viewBox="0 14 ${s.breit || 410} 160" role="img" aria-label="${s.t}">${h}</svg>`;
}
export function zeige(el, { start = 'sr', arten = ['sr', 'ae'] } = {}) {
  let m = start, i = 0;
  el.innerHTML = `<div class="cm cm-mech">${arten.length > 1 ? `<div class="cm-steuer">${segment('m', arten.map((k) => [k, M[k][0]]), m, 'Mechanismus')}</div>` : ''}<h3></h3><div class="cm-bild"></div><p class="cm-satz" aria-live="polite"></p><div class="cm-steuer"><button type="button" class="cm-knopf leise" data-d="-1">Zurück</button><span class="mech-nr"></span><button type="button" class="cm-knopf" data-d="1">Weiter</button></div></div>`;
  const malen = () => { const [, was, s] = M[m]; $('h3', el).textContent = `${was}: ${s[i].t}`; $('.cm-bild', el).innerHTML = bild(s[i]); $('.cm-satz', el).textContent = `${s[i].x}${s[i].hinweis ? ` ${s[i].hinweis}` : ''}`; $('.mech-nr', el).textContent = `${i + 1} von ${s.length}`; $('[data-d="-1"]', el).disabled = !i; $('[data-d="1"]', el).disabled = i === s.length - 1; };
  const klick = (e) => { const b = e.target.closest('[data-d]'); if (b) { i += Number(b.dataset.d); malen(); } };
  el.addEventListener('click', klick); malen();
  const weg = binde(el, { seg: { m: (v) => { m = v; i = 0; malen(); } } });
  return () => { weg(); el.removeEventListener('click', klick); };
}
