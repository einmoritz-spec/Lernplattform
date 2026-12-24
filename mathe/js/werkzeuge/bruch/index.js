// Werkzeug: Bruchrechner – addieren, subtrahieren, multiplizieren, dividieren, kürzen mit Rechenweg

import { ggT, kgV } from '../../core/bruch.js';
import { icon } from '../../ui/icons.js';
import { schritteHtml, ergebnisHtml } from '../gemeinsam.js';

const OPS = [['+', '+'], ['-', '−'], ['*', '·'], [':', ':'], ['kuerzen', 'kürzen']];
const OPTEX = { '+': '+', '-': '-', '*': '\\cdot', ':': ':' };

// Bruch (nicht gekürzt) als TeX
const roh = (z, n) => (n === 1 ? String(z) : `${z < 0 ? '-' : ''}\\frac{${Math.abs(z)}}{${n}}`);
const klam = (z, n) => (z < 0 ? `\\left(${roh(z, n)}\\right)` : roh(z, n));
const norm = (z, n) => (n < 0 ? [-z, -n] : [z, n]);

// Dezimaldarstellung mit Periode
export function dezimal(z, n) {
  const vz = z < 0 ? '-' : '';
  let rest = Math.abs(z), ganz = Math.floor(rest / n);
  rest %= n;
  const ziffern = [], seen = new Map();
  while (rest && !seen.has(rest) && ziffern.length < 100) { seen.set(rest, ziffern.length); rest *= 10; ziffern.push(Math.floor(rest / n)); rest %= n; }
  if (!rest) return `${vz}${ganz}${ziffern.length ? `{,}${ziffern.join('')}` : ''}`;
  const i = seen.get(rest);
  if (i === undefined) return `${vz}${ganz}{,}${ziffern.slice(0, 30).join('')}\\dots`;
  return `${vz}${ganz}{,}${ziffern.slice(0, i).join('')}\\overline{${ziffern.slice(i).join('')}}`;
}

// Ergebnis in Standarddarstellung: gekürzt, gemischte Zahl, Dezimalzahl
function endergebnis(z, n) {
  const g = ggT(z, n) || 1;
  [z, n] = [z / g, n / g];
  const gem = n > 1 && Math.abs(z) > n ? `${z < 0 ? '-' : ''}${Math.floor(Math.abs(z) / n)}\\frac{${Math.abs(z) % n}}{${n}}` : null;
  return { z, n, tex: roh(z, n), gem, dez: dezimal(z, n) };
}

export function rechne(z1, n1, z2, n2, op) {
  [z1, n1] = norm(z1, n1); [z2, n2] = norm(z2, n2);
  const sc = [];
  if (op === 'kuerzen') {
    const g = ggT(z1, n1);
    sc.push({ titel: 'Aufgabe', tex: `${roh(z1, n1)} \\text{ kürzen}` });
    sc.push({ titel: 'Größten gemeinsamen Teiler suchen', text: 'Der ggT von Zähler und Nenner ist die größte Zahl, durch die beide teilbar sind.', tex: `\\text{ggT}(${Math.abs(z1)};\\,${n1}) = ${g}` });
    sc.push({ titel: g > 1 ? 'Durch den ggT teilen' : 'Nicht weiter kürzbar', text: g > 1 ? undefined : 'Der ggT ist 1 – der Bruch ist schon vollständig gekürzt.', tex: g > 1 ? `\\frac{${z1}}{${n1}} = \\frac{${z1} : ${g}}{${n1} : ${g}} = ${roh(z1 / g, n1 / g)}` : roh(z1, n1) });
    return { schritte: sc, ...endergebnis(z1, n1) };
  }
  const aufgabe = `${roh(z1, n1)} ${OPTEX[op]} ${klam(z2, n2)}`;
  sc.push({ titel: 'Aufgabe', tex: aufgabe });
  let z, n;
  if (op === '+' || op === '-') {
    const H = kgV(n1, n2), f1 = H / n1, f2 = H / n2;
    if (n1 === n2) sc.push({ titel: 'Gleichnamig', text: 'Die Nenner sind schon gleich.' });
    else {
      sc.push({ titel: 'Hauptnenner bilden', text: `Der Hauptnenner ist das kgV der Nenner: kgV(${n1}; ${n2}) = ${H}. Beide Brüche werden darauf erweitert.`, tex: `${roh(z1, n1)} = \\frac{${z1} \\cdot ${f1}}{${n1} \\cdot ${f1}} = ${roh(z1 * f1, H)}\\qquad ${roh(z2, n2)} = \\frac{${z2} \\cdot ${f2}}{${n2} \\cdot ${f2}} = ${roh(z2 * f2, H)}` });
    }
    const A = z1 * f1, Bz = z2 * f2;
    z = op === '+' ? A + Bz : A - Bz; n = H;
    sc.push({ titel: 'Zähler verrechnen', text: 'Bei gleichem Nenner werden nur die Zähler addiert bzw. subtrahiert; der Nenner bleibt.', tex: `\\frac{${A}}{${H}} ${OPTEX[op]} \\frac{${Bz < 0 ? `(${Bz})` : Bz}}{${H}} = \\frac{${A} ${op === '+' ? '+' : '-'} ${Bz < 0 ? `(${Bz})` : Bz}}{${H}} = ${roh(z, n)}` });
  } else if (op === '*') {
    z = z1 * z2; n = n1 * n2;
    sc.push({ titel: 'Zähler mal Zähler, Nenner mal Nenner', tex: `\\frac{${z1} \\cdot ${z2 < 0 ? `(${z2})` : z2}}{${n1} \\cdot ${n2}} = ${roh(z, n)}` });
  } else {
    if (z2 === 0) return { fehler: 'Durch 0 darf nicht geteilt werden.' };
    sc.push({ titel: 'Mit dem Kehrwert multiplizieren', text: 'Geteilt durch einen Bruch heißt: mal den Kehrwert (Zähler und Nenner tauschen).', tex: `${roh(z1, n1)} : ${klam(z2, n2)} = ${roh(z1, n1)} \\cdot ${klam(n2 * Math.sign(z2), Math.abs(z2))}` });
    const [kz, kn] = norm(n2, z2);
    z = z1 * kz; n = n1 * kn;
    sc.push({ titel: 'Zähler mal Zähler, Nenner mal Nenner', tex: `\\frac{${z1} \\cdot ${kz < 0 ? `(${kz})` : kz}}{${n1} \\cdot ${kn}} = ${roh(z, n)}` });
  }
  const g = ggT(z, n) || 1;
  if (g > 1 && n > 1) sc.push({ titel: 'Kürzen', text: `Zähler und Nenner durch den ggT ${g} teilen.`, tex: `${roh(z, n)} = \\frac{${z} : ${g}}{${n} : ${g}} = ${roh(z / g, n / g)}` });
  const e = endergebnis(z, n);
  if (e.gem) sc.push({ titel: 'Als gemischte Zahl', text: 'Der Zähler ist größer als der Nenner – ganze Zahlen herausziehen.', tex: `${e.tex} = ${e.gem}` });
  return { schritte: sc, ...e };
}

export function bruchWerkzeug(huelle, { speicher, sichern }) {
  const zu = speicher.bruchZustand || (speicher.bruchZustand = { z1: '3', n1: '4', z2: '5', n2: '6', op: '+' });
  huelle.innerHTML = `<section class="rw">
    <div class="rw-eingabe">
      <div class="rw-kopf"><h1>Bruchrechner</h1>
        <div class="segment" id="bOp">${OPS.map(([k, t]) => `<button data-o="${k}">${t}</button>`).join('')}</div>
        <button class="ul-knopf" id="bBsp">${icon('zufall')}<span>Beispiel</span></button>
        <button class="ul-knopf" id="bLeer">${icon('reset')}<span>Leeren</span></button>
      </div>
      <div class="rw-zeile rw-bruecke">
        <div class="rw-bruch"><input id="bz1" inputmode="numeric" autocomplete="off" aria-label="Zähler 1"><hr><input id="bn1" inputmode="numeric" autocomplete="off" aria-label="Nenner 1"></div>
        <span class="rw-op rw-gross-op" id="bOpZ">+</span>
        <div class="rw-bruch" id="bZweit"><input id="bz2" inputmode="numeric" autocomplete="off" aria-label="Zähler 2"><hr><input id="bn2" inputmode="numeric" autocomplete="off" aria-label="Nenner 2"></div>
      </div>
      <p class="rw-hinweis">Ganze Zahlen eingeben (Zähler auch negativ). Ein leerer Nenner zählt als 1.</p>
    </div>
    <div class="rw-weg" id="bWeg"></div>
  </section>`;
  const q = (s) => huelle.querySelector(s), weg = q('#bWeg');
  const ids = ['z1', 'n1', 'z2', 'n2'];
  const ganz = (t) => (/^\s*[-−]?\d{1,7}\s*$/.test(t) ? parseInt(t.replace('−', '-'), 10) : null);
  const aus = () => {
    sichern();
    q('#bOp').querySelectorAll('button').forEach((b) => b.classList.toggle('aktiv', b.dataset.o === zu.op));
    q('#bZweit').style.display = q('#bOpZ').style.display = zu.op === 'kuerzen' ? 'none' : '';
    q('#bOpZ').textContent = OPS.find(([k]) => k === zu.op)[1];
    const w = {};
    for (const k of ids) {
      const leerNenner = k[0] === 'n' && !zu[k].trim();
      w[k] = leerNenner ? 1 : ganz(zu[k]);
      const unnoetig = zu.op === 'kuerzen' && k.endsWith('2');
      q(`#b${k}`).classList.toggle('fehler', !unnoetig && (w[k] == null || (k[0] === 'n' && w[k] === 0)));
    }
    const zweit = zu.op !== 'kuerzen';
    const gebraucht = zweit ? ids : ['z1', 'n1'];
    if (gebraucht.some((k) => w[k] == null)) { weg.innerHTML = '<p class="rw-leer">Bitte ganze Zahlen mit höchstens 7 Ziffern eingeben.</p>'; return; }
    if (w.n1 === 0 || (zweit && w.n2 === 0)) { weg.innerHTML = '<p class="rw-leer">Ein Nenner darf nicht 0 sein.</p>'; return; }
    const r = rechne(w.z1, w.n1, w.z2 ?? 0, w.n2 ?? 1, zu.op);
    if (r.fehler) { weg.innerHTML = `<p class="rw-leer">${r.fehler}</p>`; return; }
    const zeilen = [`= ${r.tex}`];
    if (r.gem) zeilen.push(`= ${r.gem}`);
    zeilen.push(`= ${r.dez}`);
    weg.innerHTML = `${ergebnisHtml('eindeutig', 'Ergebnis', `\\begin{gathered}${zeilen.join('\\\\')}\\end{gathered}`)}${schritteHtml(r.schritte)}`;
  };
  const fuelle = () => { ids.forEach((k) => { q(`#b${k}`).value = zu[k]; }); aus(); };
  ids.forEach((k) => q(`#b${k}`).addEventListener('input', (e) => { zu[k] = e.target.value; aus(); }));
  q('#bOp').addEventListener('click', (e) => { const b = e.target.closest('[data-o]'); if (b) { zu.op = b.dataset.o; aus(); } });
  q('#bLeer').onclick = () => { ids.forEach((k) => { zu[k] = ''; }); fuelle(); q('#bz1').focus(); };
  q('#bBsp').onclick = () => {
    const r = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
    zu.n1 = String(r(2, 12)); zu.n2 = String(r(2, 12)); zu.z1 = String(r(1, zu.n1 * 1.5 | 0)); zu.z2 = String(r(1, zu.n2 * 1.5 | 0));
    fuelle();
  };
  fuelle();
  return () => {};
}
