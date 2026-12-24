// Werkzeug: Binomialverteilung – P(X = k), kumuliert, Intervalle, Histogramm, Kenngrößen, Tabelle

import { icon } from '../../ui/icons.js';
import { lies, dezTex, dezText, wahrTex, schritteHtml, ergebnisHtml, achsenSchritt } from '../gemeinsam.js';

const MAXN = 1000;
const ARTEN = [
  ['gleich', 'genau k', 'P(X = k)'],
  ['hoechstens', 'höchstens k', 'P(X ≤ k)'],
  ['weniger', 'weniger als k', 'P(X < k)'],
  ['mindestens', 'mindestens k', 'P(X ≥ k)'],
  ['mehr', 'mehr als k', 'P(X > k)'],
  ['zwischen', 'zwischen a und b', 'P(a ≤ X ≤ b)'],
];

// Wahrscheinlichkeitsfunktion für k = 0 … n (stabil über Logarithmen)
export function verteilung(n, p) {
  const lnF = [0];
  for (let i = 1; i <= n; i++) lnF[i] = lnF[i - 1] + Math.log(i);
  const f = Array(n + 1).fill(0);
  if (p <= 0) f[0] = 1;
  else if (p >= 1) f[n] = 1;
  else for (let k = 0; k <= n; k++) f[k] = Math.exp(lnF[n] - lnF[k] - lnF[n - k] + k * Math.log(p) + (n - k) * Math.log(1 - p));
  return f;
}
export const summe = (f, lo, hi) => { let s = 0; for (let k = Math.max(0, lo); k <= Math.min(f.length - 1, hi); k++) s += f[k]; return s; };

// Intervall [lo; hi] für die gesuchte Wahrscheinlichkeit
export function intervall(art, n, k, a, b) {
  if (art === 'gleich') return [k, k];
  if (art === 'hoechstens') return [0, k];
  if (art === 'weniger') return [0, k - 1];
  if (art === 'mindestens') return [k, n];
  if (art === 'mehr') return [k + 1, n];
  return [a, b];
}

const binom = (n, k) => { k = Math.min(k, n - k); let c = 1; for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i; return c; };
const grossTex = (x) => {
  if (x < 1e15) return String(Math.round(x));
  const [m, e] = x.toExponential(3).split('e');
  return `${String(Number(m)).replace('.', '{,}')} \\cdot 10^{${parseInt(e, 10)}}`;
};
const pTex = (p) => (p > 0 && p < 1e-6 ? wahrTex(p) : String(Number(p.toFixed(6))).replace('.', '{,}'));
const prozent = (x) => `${dezTex(x * 100, x * 100 < 0.1 ? 3 : 2)}\\,\\%`;

// Ereignis als TeX mit eingesetzten Werten
function ereignisTex(art, k, a, b) {
  return { gleich: `P(X = ${k})`, hoechstens: `P(X \\le ${k})`, weniger: `P(X < ${k})`, mindestens: `P(X \\ge ${k})`, mehr: `P(X > ${k})`, zwischen: `P(${a} \\le X \\le ${b})` }[art];
}

export function rechne(n, p, art, k, a, b) {
  const f = verteilung(n, p), q = 1 - p;
  const [lo0, hi0] = intervall(art, n, k, a, b);
  const lo = Math.max(0, lo0), hi = Math.min(n, hi0);
  const leer = lo > hi;
  const erg = leer ? 0 : summe(f, lo, hi);
  const mu = n * p, sigma = Math.sqrt(n * p * q);
  const E = ereignisTex(art, k, a, b);
  const sc = [];
  sc.push({ titel: 'Modell', text: `Es gibt \\(n\\) Versuche mit gleicher Trefferwahrscheinlichkeit \\(p\\): Die Trefferzahl \\(X\\) ist binomialverteilt.`, tex: `X \\sim B(${n};\\,${pTex(p)}),\\qquad q = 1 - p = ${pTex(q)}` });
  const umgeformt = art === 'weniger' ? `P(X < ${k}) = P(X \\le ${k - 1})` : art === 'mehr' ? `P(X > ${k}) = P(X \\ge ${k + 1})` : null;
  sc.push({ titel: 'Gesucht', text: leer ? 'Das Intervall enthält keine mögliche Trefferzahl (0 bis n) – die Wahrscheinlichkeit ist 0.' : undefined, tex: umgeformt || E });
  if (!leer) {
    const F = (x) => wahrTex(summe(f, 0, x));
    const formelK = `P(X = k) = \\binom{n}{k} \\cdot p^{k} \\cdot (1-p)^{n-k}`;
    const term = (j) => `${grossTex(binom(n, j))} \\cdot ${pTex(p)}^{${j}} \\cdot ${pTex(q)}^{${n - j}}`;
    const anzahl = hi - lo + 1;
    if (anzahl === 1) {
      sc.push({ titel: 'Bernoulli-Formel', tex: `\\begin{aligned}${formelK}\\\\ P(X = ${lo}) &= \\binom{${n}}{${lo}} \\cdot ${pTex(p)}^{${lo}} \\cdot ${pTex(q)}^{${n - lo}}\\\\ &= ${term(lo)}\\\\ &\\approx ${wahrTex(erg)}\\end{aligned}` });
    } else if (anzahl <= 5) {
      sc.push({ titel: 'Einzelwahrscheinlichkeiten addieren', text: 'Jede Trefferzahl mit der Bernoulli-Formel berechnen: \\(P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}\\).', tex: `\\begin{aligned}${Array.from({ length: anzahl }, (_, i) => `P(X = ${lo + i}) &\\approx ${wahrTex(f[lo + i])}`).join('\\\\')}\\\\ \\text{Summe} &\\approx ${wahrTex(erg)}\\end{aligned}` });
    } else if (lo === 0) {
      sc.push({ titel: 'Kumulierte Wahrscheinlichkeit', text: 'Alle Einzelwahrscheinlichkeiten von 0 bis zur Grenze addieren (Tafelwerk oder Tabelle).', tex: `\\begin{aligned}P(X \\le ${hi}) &= \\sum_{i=0}^{${hi}} \\binom{${n}}{i} \\cdot ${pTex(p)}^{i} \\cdot ${pTex(q)}^{${n}-i}\\\\ &\\approx ${wahrTex(erg)}\\end{aligned}` });
    } else if (hi === n) {
      sc.push({ titel: 'Gegenereignis nutzen', text: '„Mindestens“ ist über das Gegenereignis kürzer: alles, was nicht gesucht ist, von 1 abziehen.', tex: `\\begin{aligned}P(X \\ge ${lo}) &= 1 - P(X \\le ${lo - 1})\\\\ &= 1 - ${F(lo - 1)}\\\\ &\\approx ${wahrTex(erg)}\\end{aligned}` });
    } else {
      sc.push({ titel: 'Differenz kumulierter Werte', tex: `\\begin{aligned}P(${lo} \\le X \\le ${hi}) &= P(X \\le ${hi}) - P(X \\le ${lo - 1})\\\\ &= ${F(hi)} - ${F(lo - 1)}\\\\ &\\approx ${wahrTex(erg)}\\end{aligned}` });
    }
  }
  sc.push({ titel: 'Erwartungswert und Standardabweichung', text: sigma > 3 ? 'Die Laplace-Bedingung \\(\\sigma > 3\\) ist erfüllt – die Verteilung ist glockenförmig.' : '\\(\\sigma \\le 3\\): Die Verteilung ist eher schief, die Glockenform ist nur grob.', tex: `\\begin{aligned}\\mu &= n \\cdot p = ${n} \\cdot ${pTex(p)} = ${dezTex(mu, 3)}\\\\ \\sigma &= \\sqrt{n \\cdot p \\cdot (1-p)}\\\\ &= \\sqrt{${n} \\cdot ${pTex(p)} \\cdot ${pTex(q)}} \\approx ${dezTex(sigma, 3)}\\end{aligned}` });
  return { f, lo, hi, leer, erg, mu, sigma, schritte: sc, ergebnis: `${E} ${leer ? '= 0' : `\\approx ${wahrTex(erg)} \\approx ${prozent(erg)}`}` };
}

// ---------- Histogramm ----------
function histogramm(r, n) {
  const W = 620, H = 280, L = 46, Rr = 14, T = 14, Bt = 34;
  const von = n <= 40 ? 0 : Math.max(0, Math.floor(r.mu - 4 * r.sigma - 1)), bis = n <= 40 ? n : Math.min(n, Math.ceil(r.mu + 4 * r.sigma + 1));
  const anz = bis - von + 1;
  const maxF = Math.max(...r.f.slice(von, bis + 1)), ymax = maxF * 1.12 || 1;
  const bw = (W - L - Rr) / anz;
  const Y = (v) => H - Bt - (v / ymax) * (H - Bt - T);
  const sY = achsenSchritt(ymax, 4);
  let gitter = '', beschr = '';
  for (let y = 0; y <= ymax; y += sY) { gitter += `<path d="M${L} ${Y(y)}H${W - Rr}"/>`; beschr += `<text x="${L - 6}" y="${Y(y) + 4}" text-anchor="end">${dezText(y, 3)}</text>`; }
  const sX = anz <= 21 ? 1 : anz <= 42 ? 2 : anz <= 105 ? 5 : 10;
  let balken = '';
  for (let k = von; k <= bis; k++) {
    const x = L + (k - von) * bw, drin = !r.leer && k >= r.lo && k <= r.hi;
    balken += `<rect x="${x + bw * 0.08}" y="${Y(r.f[k])}" width="${bw * 0.84}" height="${Math.max(0, H - Bt - Y(r.f[k]))}" rx="${bw > 8 ? 2 : 0}" fill="${drin ? '#2563eb' : '#cbd5e1'}"><title>P(X = ${k}) ≈ ${dezText(r.f[k], 4)}</title></rect>`;
    if (k % sX === 0) beschr += `<text x="${x + bw / 2}" y="${H - Bt + 16}" text-anchor="middle">${k}</text>`;
  }
  const mx = L + (r.mu - von + 0.5) * bw;
  const mu = r.mu >= von && r.mu <= bis ? `<path d="M${mx} ${T}V${H - Bt}" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="4 4"/><text x="${mx + 5}" y="${T + 10}" fill="#e11d48" class="pl">μ</text>` : '';
  return `<svg viewBox="0 0 ${W} ${H}" class="rw-skizze rw-histo" role="img" aria-label="Histogramm der Binomialverteilung"><g stroke="#e8edf3">${gitter}</g><path d="M${L} ${H - Bt}H${W - Rr}" stroke="#94a3b8" stroke-width="1.6"/>${balken}${mu}<g class="beschr">${beschr}</g></svg>`;
}

function tabelle(r, n) {
  const ps = (x) => x.toFixed(5).replace('.', ',');
  let kum = 0;
  const zeilen = r.f.map((v, k) => { kum += v; return `<tr class="${!r.leer && k >= r.lo && k <= r.hi ? 'in' : ''}"><th>${k}</th><td>${ps(v)}</td><td>${ps(Math.min(1, kum))}</td><td>${ps(summe(r.f, k, n))}</td></tr>`; }).join('');
  return `<div class="rw-tabelle"><table><thead><tr><th>k</th><td>P(X = k)</td><td>P(X ≤ k)</td><td>P(X ≥ k)</td></tr></thead><tbody>${zeilen}</tbody></table></div>`;
}

export function binomialWerkzeug(huelle, { speicher, sichern }) {
  const z = speicher.binomZustand || (speicher.binomZustand = { n: '20', p: '0,3', art: 'hoechstens', k: '5', a: '3', b: '7' });
  let ansicht = 'weg';
  huelle.innerHTML = `<section class="rw">
    <div class="rw-eingabe">
      <div class="rw-kopf"><h1>Binomialverteilung</h1>
        <button class="ul-knopf" id="bBsp">${icon('zufall')}<span>Beispiel</span></button>
        <button class="ul-knopf" id="bLeer">${icon('reset')}<span>Leeren</span></button>
      </div>
      <div class="rw-zeile rw-gross"><span class="rw-var">n</span><span class="rw-op">=</span><input id="bn" inputmode="numeric" autocomplete="off" aria-label="n"><span class="rw-var rw-abst">p</span><span class="rw-op">=</span><input id="bp" inputmode="decimal" autocomplete="off" aria-label="p"></div>
      <label class="rw-auswahl"><span>Gesucht</span><select id="bArt">${ARTEN.map(([k, t, f]) => `<option value="${k}">${f} – ${t}</option>`).join('')}</select></label>
      <div class="rw-zeile rw-gross" id="bZeile"></div>
      <p class="rw-hinweis">p als 0,3 oder 3/10 oder 30 %. Bis n = ${MAXN}.</p>
    </div>
    <div class="rw-weg">
      <div class="segment rw-wahl" id="bAns"><button data-a="weg">Rechenweg</button><button data-a="tab">Tabelle</button></div>
      <div id="bWeg"></div>
    </div>
  </section>`;
  const q = (s) => huelle.querySelector(s), weg = q('#bWeg'), zeile = q('#bZeile');
  const baueZeile = () => {
    zeile.innerHTML = z.art === 'zwischen'
      ? `<span class="rw-op">P(</span><input data-f="a" inputmode="numeric" autocomplete="off" aria-label="a"><span class="rw-op">≤ X ≤</span><input data-f="b" inputmode="numeric" autocomplete="off" aria-label="b"><span class="rw-op">)</span>`
      : `<span class="rw-op">k =</span><input data-f="k" inputmode="numeric" autocomplete="off" aria-label="k">`;
    zeile.querySelectorAll('input').forEach((i) => { i.value = z[i.dataset.f]; i.addEventListener('input', () => { z[i.dataset.f] = i.value; zeichne(); }); });
  };
  const zeichne = () => {
    sichern();
    q('#bAns').querySelectorAll('button').forEach((b) => b.classList.toggle('aktiv', b.dataset.a === ansicht));
    const num = (t) => (/^\s*\d+\s*$/.test(t) ? parseInt(t, 10) : null);
    const n = num(z.n), pb = z.p.trim() ? lies(z.p) : null, p = pb ? pb.wert : null;
    const ks = z.art === 'zwischen' ? { a: num(z.a), b: num(z.b) } : { k: num(z.k) };
    q('#bn').classList.toggle('fehler', n == null || n < 1 || n > MAXN);
    q('#bp').classList.toggle('fehler', p == null || p < 0 || p > 1);
    zeile.querySelectorAll('input').forEach((i) => i.classList.toggle('fehler', num(z[i.dataset.f]) == null));
    let meldung = null;
    if (n == null || n < 1 || n > MAXN) meldung = `n muss eine ganze Zahl von 1 bis ${MAXN} sein.`;
    else if (p == null || p < 0 || p > 1) meldung = 'p muss zwischen 0 und 1 liegen (z. B. 0,3 oder 30 %).';
    else if (Object.values(ks).some((v) => v == null)) meldung = z.art === 'zwischen' ? 'Bitte a und b als ganze Zahlen eingeben.' : 'Bitte k als ganze Zahl eingeben.';
    else if (z.art === 'zwischen' && ks.a > ks.b) meldung = 'a darf nicht größer als b sein.';
    if (meldung) { weg.innerHTML = `<p class="rw-leer">${meldung}</p>`; return; }
    const r = rechne(n, p, z.art, ks.k ?? 0, ks.a ?? 0, ks.b ?? 0);
    weg.innerHTML = ansicht === 'tab'
      ? tabelle(r, n)
      : `<div class="rw-bild">${histogramm(r, n)}<p class="rw-legende"><span><i class="blau"></i>gesucht</span><span><i class="grau"></i>übrige</span><span><i class="rot"></i>Erwartungswert μ</span></p></div>${schritteHtml(r.schritte.slice(0, -1))}${ergebnisHtml(r.leer ? 'keine' : 'eindeutig', 'Wahrscheinlichkeit', r.ergebnis)}${schritteHtml(r.schritte.slice(-1), r.schritte.length)}`;
  };
  const fuelle = () => { q('#bn').value = z.n; q('#bp').value = z.p; q('#bArt').value = z.art; baueZeile(); zeichne(); };
  q('#bn').addEventListener('input', (e) => { z.n = e.target.value; zeichne(); });
  q('#bp').addEventListener('input', (e) => { z.p = e.target.value; zeichne(); });
  q('#bArt').addEventListener('change', (e) => { z.art = e.target.value; baueZeile(); zeichne(); });
  q('#bAns').addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (b) { ansicht = b.dataset.a; zeichne(); } });
  q('#bLeer').onclick = () => { z.n = z.p = z.k = z.a = z.b = ''; fuelle(); q('#bn').focus(); };
  q('#bBsp').onclick = () => {
    const wahl = (l) => l[Math.floor(Math.random() * l.length)];
    const n = wahl([10, 12, 15, 20, 25, 30, 40, 50, 100]), p = wahl([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75]);
    const mu = Math.round(n * p), k = Math.max(1, mu + wahl([-2, -1, 0, 1, 2]));
    z.n = String(n); z.p = String(p).replace('.', ','); z.art = wahl(ARTEN)[0];
    z.k = String(k); z.a = String(Math.max(0, mu - 2)); z.b = String(mu + 2);
    fuelle();
  };
  fuelle();
  return () => {};
}
