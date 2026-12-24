// Werkzeug: Statistik-Rechner – Mittelwert, Median, Quartile, Streuung, Boxplot und Häufigkeiten

import { icon } from '../../ui/icons.js';
import { dezTex, dezText, schritteHtml, achsenSchritt } from '../gemeinsam.js';

const D = (x, st = 3) => dezTex(x, st);

export function lesen(text) {
  const teile = text.trim().split(/[;\s]+/).filter(Boolean);
  const werte = teile.map((t) => {
    const s = t.replace(/−/g, '-').replace(/,$/, '').replace(',', '.'); // „1, 2, 3“ ist erlaubt
    return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(s) ? Number(s) : NaN;
  });
  return werte.some((x) => !(Math.abs(x) < 1e12)) ? null : werte;
}
const median = (a) => { const n = a.length, m = n >> 1; return n % 2 ? a[m] : (a[m - 1] + a[m]) / 2; };

export function kenn(werte, stichprobe = false) {
  const s = werte.slice().sort((a, b) => a - b), n = s.length;
  const summe = s.reduce((x, y) => x + y, 0), mw = summe / n;
  const med = median(s);
  const unten = s.slice(0, n >> 1), oben = s.slice(n - (n >> 1));
  const q1 = unten.length ? median(unten) : s[0], q3 = oben.length ? median(oben) : s[n - 1];
  const quad = s.reduce((x, y) => x + (y - mw) ** 2, 0);
  const nenner = stichprobe && n > 1 ? n - 1 : n;
  const var_ = quad / nenner;
  const h = new Map(); s.forEach((x) => h.set(x, (h.get(x) || 0) + 1));
  const maxH = Math.max(...h.values());
  const modal = maxH > 1 || h.size === 1 ? [...h].filter(([, c]) => c === maxH).map(([x]) => x) : [];
  return { s, n, summe, mw, med, q1, q3, qa: q3 - q1, min: s[0], max: s[n - 1], spann: s[n - 1] - s[0], quad, nenner, var: var_, sd: Math.sqrt(var_), h, modal, unten, oben };
}

export function schritte(k, stichprobe) {
  const sc = [];
  // lange Listen auf mehrere Zeilen verteilen
  const bloecke = (a, je) => Array.from({ length: Math.ceil(a.length / je) }, (_, i) => a.slice(i * je, (i + 1) * je));
  const liste = (a) => `\\begin{aligned}&${bloecke(a.map((x) => D(x)), 8).map((z) => z.join(';\\ ')).join(';\\\\ &')}\\end{aligned}`;
  const K = (x) => (x < 0 ? `(${D(x)})` : D(x)); // negative Zahlen in Klammern
  sc.push({ titel: 'Daten ordnen', text: `${k.n} Werte, der Größe nach sortiert.`, tex: liste(k.s) });
  sc.push({ titel: 'Mittelwert', tex: `\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n} = \\frac{${D(k.summe)}}{${k.n}} = ${D(k.mw)}` });
  sc.push({ titel: 'Median', text: k.n % 2 ? 'Ungerade Anzahl: der mittlere Wert.' : 'Gerade Anzahl: Mittel der beiden mittleren Werte.', tex: k.n % 2 ? `x_{${(k.n + 1) / 2}} = ${D(k.med)}` : `\\frac{x_{${k.n / 2}} + x_{${k.n / 2 + 1}}}{2} = \\frac{${D(k.s[k.n / 2 - 1])} + ${K(k.s[k.n / 2])}}{2} = ${D(k.med)}` });
  sc.push({ titel: 'Quartile', text: 'Q₁ ist der Median der unteren Hälfte, Q₃ der Median der oberen Hälfte (bei ungerader Anzahl ohne den mittleren Wert).', tex: `Q_1 = ${D(k.q1)},\\quad Q_3 = ${D(k.q3)},\\quad Q_3 - Q_1 = ${D(k.qa)}` });
  sc.push({ titel: 'Spannweite', tex: `x_{\\max} - x_{\\min} = ${D(k.max)} - ${K(k.min)} = ${D(k.spann)}` });
  if (stichprobe && k.n < 2) {
    sc.push({ titel: 'Varianz', text: 'Für eine Stichprobe braucht man mindestens zwei Werte.' });
    return sc;
  }
  // die Quadrate einzeln, drei je Zeile; danach der Bruch mit der Summe
  const terme = k.s.length <= 12 ? k.s.map((x) => `(${D(x)} - ${K(k.mw)})^2`) : null;
  if (terme) sc.push({ titel: 'Quadratische Abweichungen', text: 'Von jedem Wert den Mittelwert abziehen und quadrieren, dann alles addieren.', tex: `\\begin{aligned}&${bloecke(terme, 3).map((z) => z.join(' + ')).join('\\\\ &+ ')}\\\\ &= ${D(k.quad)}\\end{aligned}` });
  sc.push({ titel: 'Varianz', text: stichprobe ? 'Stichprobe: durch \\(n-1\\) teilen.' : 'Mittlere quadratische Abweichung vom Mittelwert (durch \\(n\\) geteilt).', tex: `s^2 = ${terme ? '' : '\\frac{\\sum (x_i - \\bar{x})^2}{n' + (stichprobe ? ' - 1' : '') + '} = '}\\frac{${D(k.quad)}}{${k.nenner}} = ${D(k.var)}` });
  sc.push({ titel: 'Standardabweichung', tex: `s = \\sqrt{s^2} = \\sqrt{${D(k.var)}} \\approx ${D(k.sd)}` });
  return sc;
}

// Liegen Stellen dicht beisammen, teilen sie sich eine Beschriftung (z. B. „min = Q₁“)
function beschriftung(k, X) {
  const gruppen = [];
  for (const [name, wert] of [['min', k.min], ['Q₁', k.q1], ['Q₃', k.q3], ['max', k.max]]) {
    const g = gruppen.at(-1), x = X(wert);
    if (g && x - g.x < 30) { g.namen.push(name); g.x = (g.x + x) / 2; } else gruppen.push({ namen: [name], x });
  }
  return gruppen.map((g) => `<text x="${Math.max(24, Math.min(596, g.x))}" y="26" text-anchor="middle">${g.namen.join(' = ')}</text>`).join('');
}

function boxplot(k) {
  const W = 620, H = 120, L = 24, Rr = 24;
  const lo = k.min, hi = k.max, sp = hi - lo || 1;
  const X = (v) => L + ((v - lo) / sp) * (W - L - Rr);
  const st = achsenSchritt(sp, 8);
  let achse = '';
  for (let v = Math.ceil(lo / st) * st; v <= hi + 1e-9; v += st) achse += `<path d="M${X(v)} 84v6" stroke="#94a3b8"/><text x="${X(v)}" y="106" text-anchor="middle">${dezText(v, 2)}</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" class="rw-skizze" role="img" aria-label="Boxplot"><path d="M${L} 90H${W - Rr}" stroke="#94a3b8" stroke-width="1.5"/><g class="beschr">${achse}</g>
    <path d="M${X(k.min)} 46V74M${X(k.max)} 46V74M${X(k.min)} 60H${X(k.q1)}M${X(k.q3)} 60H${X(k.max)}" stroke="#334155" stroke-width="2" fill="none"/>
    <rect x="${X(k.q1)}" y="34" width="${Math.max(2, X(k.q3) - X(k.q1))}" height="52" rx="3" fill="#dbe6fd" stroke="#2563eb" stroke-width="2"/>
    <path d="M${X(k.med)} 34V86" stroke="#e11d48" stroke-width="3"/>
    <circle cx="${X(k.mw)}" cy="60" r="4.5" fill="#7c3aed" stroke="#fff" stroke-width="1.5"/>
    <g class="pl" fill="#334155">${beschriftung(k, X)}<text x="${X(k.med)}" y="11" text-anchor="middle" fill="#e11d48">Median</text></g></svg>`;
}

function saeulen(k) {
  const W = 620, H = 240, L = 40, Rr = 12, T = 12, Bt = 38;
  let klassen;
  if (k.h.size <= 24) klassen = [...k.h].map(([x, c]) => ({ name: dezText(x, 2), c }));
  else {
    const m = 8, breite = (k.max - k.min) / m || 1;
    klassen = Array.from({ length: m }, (_, i) => ({ name: `${dezText(k.min + i * breite, 1)}–`, c: 0 }));
    k.s.forEach((x) => { klassen[Math.min(m - 1, Math.floor((x - k.min) / breite))].c++; });
  }
  const maxC = Math.max(...klassen.map((c) => c.c)), step = achsenSchritt(maxC, 5) < 1 ? 1 : Math.ceil(achsenSchritt(maxC, 5));
  const ymax = Math.ceil(maxC / step) * step || 1, bw = (W - L - Rr) / klassen.length;
  const Y = (v) => H - Bt - (v / ymax) * (H - Bt - T);
  let gitter = '', beschr = '';
  for (let y = 0; y <= ymax; y += step) { gitter += `<path d="M${L} ${Y(y)}H${W - Rr}"/>`; beschr += `<text x="${L - 6}" y="${Y(y) + 4}" text-anchor="end">${y}</text>`; }
  const balken = klassen.map((c, i) => `<rect x="${L + i * bw + bw * 0.1}" y="${Y(c.c)}" width="${bw * 0.8}" height="${H - Bt - Y(c.c)}" rx="3" fill="#2563eb"><title>${c.name}: ${c.c}</title></rect><text x="${L + i * bw + bw / 2}" y="${H - Bt + 16}" text-anchor="middle" class="x">${klassen.length > 14 && i % 2 ? '' : c.name}</text>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="rw-skizze" role="img" aria-label="Häufigkeiten"><g stroke="#e8edf3">${gitter}</g><path d="M${L} ${H - Bt}H${W - Rr}" stroke="#94a3b8" stroke-width="1.5"/>${balken}<g class="beschr">${beschr}</g></svg>`;
}

export function statistikWerkzeug(huelle, { speicher, sichern }) {
  const zu = speicher.statistikZustand || (speicher.statistikZustand = { text: '4 7 7 8 9 10 10 10 12 15', stichprobe: false });
  huelle.innerHTML = `<section class="rw">
    <div class="rw-eingabe">
      <div class="rw-kopf"><h1>Statistik-Rechner</h1>
        <div class="segment" id="sV"><button data-s="0">Grundgesamtheit (÷ n)</button><button data-s="1">Stichprobe (÷ n−1)</button></div>
        <button class="ul-knopf" id="sBsp">${icon('zufall')}<span>Beispiel</span></button>
        <button class="ul-knopf" id="sLeer">${icon('reset')}<span>Leeren</span></button>
      </div>
      <textarea id="sText" data-tastatur-extra="; ␣" class="rw-text" rows="6" spellcheck="false" placeholder="Werte, getrennt durch Leerzeichen, Semikolon oder Zeilenumbruch"></textarea>
      <p class="rw-hinweis">Dezimalzahlen mit Komma. Beispiel: 3,5 4 4 6,25</p>
    </div>
    <div class="rw-weg" id="sWeg"></div>
  </section>`;
  const q = (s) => huelle.querySelector(s), weg = q('#sWeg');
  const aus = () => {
    sichern();
    q('#sV').querySelectorAll('button').forEach((b) => b.classList.toggle('aktiv', (b.dataset.s === '1') === zu.stichprobe));
    const w = zu.text.trim() ? lesen(zu.text) : [];
    q('#sText').classList.toggle('fehler', w === null);
    if (w === null) { weg.innerHTML = '<p class="rw-leer">Bitte nur Zahlen eingeben.</p>'; return; }
    if (w.length < 1) { weg.innerHTML = '<p class="rw-leer">Gib Messwerte ein.</p>'; return; }
    if (w.length > 500) { weg.innerHTML = '<p class="rw-leer">Bis 500 Werte.</p>'; return; }
    const k = kenn(w, zu.stichprobe);
    const zelle = (n, v) => `<div><span>${n}</span><b>${v}</b></div>`;
    const streu = (x) => (zu.stichprobe && k.n < 2 ? '–' : dezText(x, 3));
    const modal = k.modal.length ? k.modal.map((x) => dezText(x, 3)).join('; ') : 'keiner';
    weg.innerHTML = `<div class="rw-kenn rw-kenn4">${zelle('Anzahl n', k.n)}${zelle('Mittelwert', dezText(k.mw, 3))}${zelle('Median', dezText(k.med, 3))}${zelle('Modalwert', modal)}${zelle('Minimum', dezText(k.min, 3))}${zelle('Maximum', dezText(k.max, 3))}${zelle('Spannweite', dezText(k.spann, 3))}${zelle('Quartilsabstand', dezText(k.qa, 3))}${zelle('Varianz s²', streu(k.var))}${zelle('Std.-abw. s', streu(k.sd))}${zelle('Q₁', dezText(k.q1, 3))}${zelle('Q₃', dezText(k.q3, 3))}</div>
      <div class="rw-bild"><b class="rw-bt">Boxplot</b>${boxplot(k)}</div>
      <div class="rw-bild"><b class="rw-bt">Häufigkeiten</b>${saeulen(k)}</div>
      <h2 class="rw-h2">Rechenweg</h2>${schritteHtml(schritte(k, zu.stichprobe))}`;
  };
  q('#sText').value = zu.text;
  q('#sText').addEventListener('input', (e) => { zu.text = e.target.value; aus(); });
  q('#sV').addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (b) { zu.stichprobe = b.dataset.s === '1'; aus(); } });
  q('#sLeer').onclick = () => { zu.text = ''; q('#sText').value = ''; aus(); q('#sText').focus(); };
  q('#sBsp').onclick = () => {
    const r = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1)), n = r(8, 16), m = r(8, 20);
    zu.text = Array.from({ length: n }, () => String(m + r(-6, 8))).join(' ');
    q('#sText').value = zu.text; aus();
  };
  aus();
  return () => {};
}
