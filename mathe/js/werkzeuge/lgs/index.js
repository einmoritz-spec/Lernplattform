// Werkzeug: LGS-Rechner – Gauß-Verfahren Schritt für Schritt mit exakten Brüchen

import { Bruch } from '../../core/bruch.js';
import { formel } from '../../ui/formel.js';
import { icon } from '../../ui/icons.js';
import { lies, esc } from '../gemeinsam.js';

const VAR = ['x', 'y', 'z'];
const ROEM = ['\\text{I}', '\\text{II}', '\\text{III}'];
const BEISPIEL = { 2: [['2', '3', '12'], ['1', '-1', '1']], 3: [['1', '1', '1', '6'], ['2', '-1', '3', '9'], ['1', '2', '-1', '2']] };

const kopie = (M) => M.map((r) => r.slice());
const mtex = (M, ops = []) => {
  const n = M.length, m = M[0].length - 1;
  const zeilen = M.map((r, i) => `${ROEM[i]} & ${r.slice(0, m).map((b) => b.tex()).join(' & ')} & ${r[m].tex()} & ${ops[i] ? `\\scriptstyle ${ops[i]}` : ''}`);
  return `\\begin{array}{r|${'r'.repeat(m)}|r|l}${zeilen.join('\\\\')}\\end{array}`;
};
const vielfach = (f, name) => (f.eq(1) ? name : f.eq(-1) ? `-${name}` : `${f.tex()} \\cdot ${name}`);
const gleichung = (r, m) => {
  const teile = r.slice(0, m).map((b, j) => (b.null ? '' : `${b.vz < 0 ? '-' : '+'} ${b.abs().eq(1) ? '' : b.abs().tex()}${VAR[j]}`)).filter(Boolean);
  const l = teile.join(' ').replace(/^\+ /, '').replace(/^- /, '-') || '0';
  return `${l} = ${r[m].tex()}`;
};

export function gauss(M0) {
  const M = kopie(M0), n = M.length, m = n;
  const schritte = [{ titel: 'Erweiterte Koeffizientenmatrix', tex: mtex(M) }];
  let zeile = 0;
  const pivotSpalten = [];
  for (let s = 0; s < m && zeile < n; s++) {
    let p = zeile;
    while (p < n && M[p][s].null) p++;
    if (p === n) continue;
    if (p !== zeile) {
      [M[p], M[zeile]] = [M[zeile], M[p]];
      schritte.push({ titel: `Zeilen tauschen`, tex: mtex(M, M.map((_, i) => (i === zeile ? `${ROEM[zeile]} \\leftrightarrow ${ROEM[p]}` : ''))), text: `In Spalte ${VAR[s]} steht oben eine 0 – darum ${['I', 'II', 'III'][zeile]} und ${['I', 'II', 'III'][p]} tauschen.` });
    }
    const ops = M.map(() => '');
    let geaendert = false;
    for (let i = zeile + 1; i < n; i++) {
      if (M[i][s].null) continue;
      const f = M[i][s].div(M[zeile][s]);
      M[i] = M[i].map((b, j) => b.sub(f.mul(M[zeile][j])));
      ops[i] = `${ROEM[i]} ${f.vz < 0 ? '+' : '-'} ${vielfach(f.abs(), ROEM[zeile])}`;
      geaendert = true;
    }
    if (geaendert) schritte.push({ titel: `${VAR[s]} eliminieren`, tex: mtex(M, ops), text: `Unter dem Pivot in Spalte ${VAR[s]} Nullen erzeugen.` });
    pivotSpalten.push(s); zeile++;
  }
  // Widerspruch?
  for (let i = 0; i < n; i++) {
    if (M[i].slice(0, m).every((b) => b.null) && !M[i][m].null) {
      schritte.push({ titel: 'Widerspruch', tex: `${ROEM[i]}:\\ 0 = ${M[i][m].tex()}`, text: 'Eine Zeile lautet 0 = Zahl ≠ 0 – das ist nie erfüllt.' });
      return { schritte, art: 'keine', tex: '\\mathbb{L} = \\{\\,\\}' };
    }
  }
  schritte.push({ titel: 'Stufenform', tex: `\\begin{aligned}${M.map((r) => gleichung(r, m)).join('\\\\')}\\end{aligned}` });
  const frei = VAR.slice(0, m).map((_, j) => j).filter((j) => !pivotSpalten.includes(j));
  if (frei.length) {
    // jede freie Variable bekommt einen Parameter (s, t …), die anderen hängen davon ab
    const param = frei.length === 1 ? ['t'] : ['s', 't', 'u'].slice(0, frei.length);
    const loes = Array(m); // [Zahl, Faktor vor Parameter 1, …]
    frei.forEach((f, k) => { loes[f] = [new Bruch(0), ...param.map((_, j) => new Bruch(j === k ? 1 : 0))]; });
    for (let i = pivotSpalten.length - 1; i >= 0; i--) {
      const s = pivotSpalten[i];
      let w = [M[i][m], ...param.map(() => new Bruch(0))];
      for (let j = s + 1; j < m; j++) w = w.map((x, l) => x.sub(M[i][j].mul(loes[j][l])));
      loes[s] = w.map((x) => x.div(M[i][s]));
    }
    const term = ([k, ...ts]) => {
      let out = k.null ? '' : k.tex();
      ts.forEach((t, j) => { if (!t.null) out += `${out ? (t.vz < 0 ? ' - ' : ' + ') : t.vz < 0 ? '-' : ''}${t.abs().eq(1) ? '' : t.abs().tex()}${param[j]}`; });
      return out || '0';
    };
    const namen = `${param.join(', ')} \\in \\mathbb{R}`;
    schritte.push({ titel: frei.length > 1 ? 'Freie Variablen' : 'Freie Variable', tex: `${frei.map((f, k) => `${VAR[f]} = ${param[k]}`).join(',\\ ')},\\quad ${namen}`, text: `Es bleiben weniger Gleichungen als Unbekannte: ${frei.map((f) => VAR[f]).join(' und ')} ${frei.length > 1 ? 'werden' : 'wird'} frei gewählt.` });
    return { schritte, art: 'unendlich', tex: `\\mathbb{L} = \\left\\{\\left(${loes.map(term).join(' \\mid ')}\\right) \\mid ${namen}\\right\\}` };
  }
  // Rückwärts einsetzen
  const x = Array(m);
  const zeilen = [];
  for (let i = m - 1; i >= 0; i--) {
    let rest = M[i][m];
    for (let j = i + 1; j < m; j++) rest = rest.sub(M[i][j].mul(x[j]));
    x[i] = rest.div(M[i][i]);
    zeilen.push(`${VAR[i]} = ${x[i].tex()}`);
  }
  schritte.push({ titel: 'Rückwärts einsetzen', tex: `\\begin{aligned}${zeilen.join('\\\\')}\\end{aligned}`, text: 'Von unten nach oben auflösen und die bekannten Werte einsetzen.' });
  return { schritte, art: 'eindeutig', tex: `\\mathbb{L} = \\left\\{\\left(${x.map((b) => b.tex()).join(' \\mid ')}\\right)\\right\\}` };
}

export function lgsWerkzeug(huelle, { speicher, sichern }) {
  // Kopie, damit die Beispiele selbst nie verändert werden
  let z = speicher.lgsZustand || (speicher.lgsZustand = { n: 3, werte: BEISPIEL[3].map((r) => r.slice()) });
  huelle.innerHTML = `<section class="rw">
    <div class="rw-eingabe">
      <div class="rw-kopf"><h1>LGS-Rechner</h1>
        <div class="segment" id="lgsN"><button data-n="2">2 × 2</button><button data-n="3">3 × 3</button></div>
        <button class="ul-knopf" id="lgsBsp">${icon('zufall')}<span>Beispiel</span></button>
        <button class="ul-knopf" id="lgsLeer">${icon('reset')}<span>Leeren</span></button>
      </div>
      <div class="rw-gleichungen" id="lgsFelder"></div>
      <p class="rw-hinweis">Brüche als 2/3, Dezimalzahlen mit Komma. Leere Felder zählen als 0.</p>
    </div>
    <div class="rw-weg" id="lgsWeg"></div>
  </section>`;
  const felder = huelle.querySelector('#lgsFelder'), weg = huelle.querySelector('#lgsWeg');
  const baue = () => {
    huelle.querySelectorAll('#lgsN button').forEach((b) => b.classList.toggle('aktiv', +b.dataset.n === z.n));
    felder.innerHTML = z.werte.map((r, i) => `<div class="rw-zeile"><span class="rw-nr">${['I', 'II', 'III'][i]}</span>${r.slice(0, z.n).map((v, j) => `${j ? '<span class="rw-op">+</span>' : ''}<input data-i="${i}" data-j="${j}" value="${esc(v)}" inputmode="decimal" autocomplete="off"><span class="rw-var">${VAR[j]}</span>`).join('')}<span class="rw-op">=</span><input data-i="${i}" data-j="${z.n}" value="${esc(r[z.n])}" inputmode="decimal" autocomplete="off"></div>`).join('');
    rechne();
  };
  const rechne = () => {
    speicher.lgsZustand = z; sichern();
    const M = z.werte.map((r) => r.map((t) => lies(t)));
    felder.querySelectorAll('input').forEach((el) => el.classList.toggle('fehler', !lies(el.value)));
    if (M.some((r) => r.some((b) => !b))) { weg.innerHTML = '<p class="rw-leer">Bitte nur Zahlen eingeben.</p>'; return; }
    if (M.every((r) => r.every((b) => b.null))) { weg.innerHTML = '<p class="rw-leer">Gib die Koeffizienten ein.</p>'; return; }
    const r = gauss(M);
    weg.innerHTML = `<ol class="rw-schritte">${r.schritte.map((s, i) => `<li><div class="rw-s-kopf"><span class="schritt-nr">${i + 1}</span><b>${s.titel}</b></div>${s.text ? `<p>${s.text}</p>` : ''}<div class="rw-tex">${formel(s.tex, { block: true })}</div></li>`).join('')}</ol>
      <div class="rw-ergebnis ${r.art}"><span>${r.art === 'eindeutig' ? 'Genau eine Lösung' : r.art === 'keine' ? 'Keine Lösung' : 'Unendlich viele Lösungen'}</span>${formel(r.tex, { block: true })}</div>`;
  };
  felder.addEventListener('input', (e) => { const el = e.target; if (!el.dataset.i) return; z.werte[+el.dataset.i][+el.dataset.j] = el.value; rechne(); });
  huelle.querySelector('#lgsN').addEventListener('click', (e) => { const b = e.target.closest('[data-n]'); if (!b) return; const n = +b.dataset.n; if (n !== z.n) {
    // Eingaben der anderen Größe merken, damit beim Umschalten nichts verloren geht
    const andere = { ...z.andere, [z.n]: z.werte };
    z = { n, werte: andere[n] || BEISPIEL[n].map((r) => r.slice()), andere };
    baue();
  } });
  huelle.querySelector('#lgsBsp').onclick = () => {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const loes = Array.from({ length: z.n }, () => r(-5, 5));
    z.werte = Array.from({ length: z.n }, () => { const k = Array.from({ length: z.n }, () => r(-4, 4) || 1); return [...k, k.reduce((a, c, j) => a + c * loes[j], 0)].map(String); });
    baue();
  };
  huelle.querySelector('#lgsLeer').onclick = () => { z.werte = z.werte.map((r) => r.map(() => '')); baue(); };
  baue();
  return () => {};
}
