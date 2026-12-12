// Werkzeug: Quadratische Gleichungen – pq-Formel, abc-Formel, quadratische Ergänzung mit Rechenweg und Skizze

import { Bruch } from '../../core/bruch.js';
import { icon } from '../../ui/icons.js';
import { lies, kl, dezTex, dezText, wurzelZerlegen, schritteHtml, ergebnisHtml, achsenSchritt } from '../gemeinsam.js';

const B = (z, n = 1) => new Bruch(z, n);
const METHODEN = [['pq', 'pq-Formel'], ['abc', 'abc-Formel'], ['qe', 'Quadr. Ergänzung']];

// a·x² + b·x + c als TeX
export function polyTex(a, b, c, x = 'x') {
  const teile = [];
  const add = (k, v) => { if (k.null) return; const abs = k.abs(); teile.push({ neg: k.vz < 0, s: (abs.eq(1) && v ? '' : abs.tex()) + v }); };
  add(a, `${x}^2`); add(b, x); add(c, '');
  if (!teile.length) return '0';
  return teile.map((t, i) => (i ? (t.neg ? ' - ' : ' + ') : (t.neg ? '-' : '')) + t.s).join('');
}
// x + h bzw. x − |h|
const xPlus = (h) => (h.null ? 'x' : h.vz < 0 ? `x - ${h.abs().tex()}` : `x + ${h.tex()}`);

// √D exakt: entweder rational oder k·√m
export function wurzelBruch(D) {
  const { k, m } = wurzelZerlegen(D.z * D.n);
  return m === 1 ? { rational: B(k, D.n), m: 1 } : { k: B(k, D.n), m };
}
const wurzelTex = (w) => (w.rational ? w.rational.tex() : `${w.k.eq(1) ? '' : w.k.tex()}\\sqrt{${w.m}}`);
const num = (w) => (w.rational ? w.rational.wert : w.k.wert * Math.sqrt(w.m));

export function loese(a, b, c, methode = 'pq') {
  const schritte = [], extra = [];
  schritte.push({ titel: 'Gleichung', tex: `${polyTex(a, b, c)} = 0` });

  // keine quadratische Gleichung
  if (a.null) {
    if (b.null) {
      return { schritte, art: c.null ? 'unendlich' : 'keine', tex: c.null ? '\\mathbb{L} = \\mathbb{R}' : '\\mathbb{L} = \\{\\,\\}', text: c.null ? '0 = 0 ist immer wahr' : 'Eine falsche Aussage – keine Lösung' };
    }
    const x = c.neg().div(b);
    schritte.push({ titel: 'Lineare Gleichung', text: 'Der Faktor vor \\(x^2\\) ist 0 – die Gleichung ist nur noch linear.', tex: `${polyTex(B(0), b, c)} = 0 \\;\\Rightarrow\\; x = ${x.tex()}` });
    return { schritte, art: 'eindeutig', tex: `\\mathbb{L} = \\{${x.tex()}\\}`, text: 'Genau eine Lösung (linear)', punkte: [x.wert] };
  }

  const p = b.div(a), q = c.div(a), h = p.div(B(2)); // h = p/2
  const u = h.neg();
  const Dpq = h.mul(h).sub(q);
  const Dabc = b.mul(b).sub(B(4).mul(a).mul(c));
  const D = methode === 'abc' ? Dabc : Dpq;
  const art = D.vz > 0 ? 'zwei' : D.null ? 'eine' : 'keine';
  const w = D.vz > 0 ? wurzelBruch(D) : null;
  const wtex = w ? wurzelTex(w) : '';

  const meldeD = (name, term) => ({
    titel: 'Diskriminante prüfen',
    text: D.vz > 0 ? `\\(${name} > 0\\): zwei Lösungen.` : D.null ? `\\(${name} = 0\\): genau eine (doppelte) Lösung.` : `\\(${name} < 0\\): keine reelle Lösung, denn unter der Wurzel darf nichts Negatives stehen.`,
    tex: `${name} = ${term} = ${D.tex()}`,
  });

  // Lösungen als Werte
  let x1, x2, loesTex, loesWerte, menge = null;
  const sicher = (x) => (Math.abs(x) < 1e-12 ? 0 : x);
  if (art === 'zwei') {
    const r = methode === 'abc' ? (w.rational ? { rational: w.rational.div(B(2).mul(a)).abs() } : { k: w.k.div(B(2).mul(a)).abs(), m: w.m }) : w;
    if (r.rational) {
      x1 = u.add(r.rational); x2 = u.sub(r.rational);
      loesTex = `x_1 = ${x1.tex()},\\quad x_2 = ${x2.tex()}`;
      loesWerte = [x1.wert, x2.wert];
      menge = [x2, x1].sort((s, t) => s.wert - t.wert).map((b) => b.tex()).join('\\,;\\,');
    } else {
      const rt = `${r.k.eq(1) ? '' : r.k.tex()}\\sqrt{${r.m}}`;
      const v = r.k.wert * Math.sqrt(r.m);
      loesWerte = [sicher(u.wert + v), sicher(u.wert - v)];
      loesTex = u.null ? `x_{1,2} = \\pm ${rt}` : `x_{1,2} = ${u.tex()} \\pm ${rt}`;
      loesTex += `\\\\ x_1 \\approx ${dezTex(loesWerte[0], 3)},\\quad x_2 \\approx ${dezTex(loesWerte[1], 3)}`;
    }
    x1 = loesWerte[0]; x2 = loesWerte[1];
  } else if (art === 'eine') {
    loesWerte = [u.wert]; x1 = x2 = u.wert;
    loesTex = `x = ${u.tex()}`;
  }

  // ---------- Rechenweg je Verfahren ----------
  if (methode === 'pq') {
    if (!a.eq(1)) schritte.push({ titel: 'Normalform herstellen', text: `Durch \\(a = ${a.tex()}\\) teilen, damit vor \\(x^2\\) eine 1 steht.`, tex: `x^2 ${p.null ? '' : `${p.vz < 0 ? '-' : '+'} ${p.abs().eq(1) ? '' : p.abs().tex()}x`} ${q.null ? '' : `${q.vz < 0 ? '-' : '+'} ${q.abs().tex()}`} = 0` });
    schritte.push({ titel: 'p und q ablesen', tex: `p = ${p.tex()},\\quad q = ${q.tex()}` });
    schritte.push({ titel: 'In die pq-Formel einsetzen', tex: `\\begin{aligned}x_{1,2} &= -\\frac{p}{2} \\pm \\sqrt{\\left(\\frac{p}{2}\\right)^2 - q}\\\\ &= -\\frac{${kl(p)}}{2} \\pm \\sqrt{\\left(\\frac{${kl(p)}}{2}\\right)^2 - ${kl(q)}}\\end{aligned}` });
    schritte.push(meldeD('D', `\\left(\\frac{${kl(p)}}{2}\\right)^2 - ${kl(q)}`));
    if (art === 'zwei') schritte.push({ titel: 'Wurzel ziehen', tex: `x_{1,2} = ${u.tex()} \\pm \\sqrt{${D.tex()}} = ${u.tex()} \\pm ${wtex}` });
    if (art === 'eine') schritte.push({ titel: 'Lösung', text: 'Unter der Wurzel steht 0 – es bleibt nur der vordere Teil.', tex: `x = ${u.tex()}` });
  } else if (methode === 'abc') {
    schritte.push({ titel: 'a, b und c ablesen', tex: `a = ${a.tex()},\\quad b = ${b.tex()},\\quad c = ${c.tex()}` });
    schritte.push({ titel: 'In die abc-Formel einsetzen', tex: `\\begin{aligned}x_{1,2} &= \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\\\ &= \\frac{-${kl(b)} \\pm \\sqrt{${kl(b)}^2 - 4 \\cdot ${kl(a)} \\cdot ${kl(c)}}}{2 \\cdot ${kl(a)}}\\end{aligned}` });
    schritte.push(meldeD('D', `${kl(b)}^2 - 4 \\cdot ${kl(a)} \\cdot ${kl(c)}`));
    if (art === 'zwei') schritte.push({ titel: 'Wurzel ziehen', tex: `x_{1,2} = \\frac{${b.neg().tex()} \\pm \\sqrt{${D.tex()}}}{${B(2).mul(a).tex()}} = \\frac{${b.neg().tex()} \\pm ${wtex}}{${B(2).mul(a).tex()}}` });
    if (art === 'eine') schritte.push({ titel: 'Lösung', text: 'Unter der Wurzel steht 0.', tex: `x = \\frac{${b.neg().tex()}}{${B(2).mul(a).tex()}} = ${u.tex()}` });
  } else {
    if (!a.eq(1)) schritte.push({ titel: 'Normalform herstellen', text: `Durch \\(a = ${a.tex()}\\) teilen.`, tex: `${polyTex(B(1), p, q)} = 0` });
    schritte.push({ titel: 'Konstante nach rechts', tex: `${polyTex(B(1), p, B(0))} = ${q.neg().tex()}` });
    schritte.push({ titel: 'Quadratisch ergänzen', text: 'Auf beiden Seiten \\(\\left(\\frac{p}{2}\\right)^2\\) addieren – das ist das Quadrat der Hälfte vor dem \\(x\\).', tex: `${polyTex(B(1), p, B(0))} + ${kl(h)}^2 = ${q.neg().tex()} + ${kl(h)}^2` });
    schritte.push({ titel: 'Binomische Formel', text: 'Links steht jetzt ein vollständiges Quadrat.', tex: `\\left(${xPlus(h)}\\right)^2 = ${D.tex()}` });
    if (art === 'keine') schritte.push({ titel: 'Prüfen', text: 'Ein Quadrat ist nie negativ – die rechte Seite ist negativ.', tex: `\\left(${xPlus(h)}\\right)^2 = ${D.tex()} < 0` });
    else {
      schritte.push({ titel: 'Wurzel ziehen', tex: art === 'eine' ? `${xPlus(h)} = 0` : `${xPlus(h)} = \\pm ${wtex}` });
      schritte.push({ titel: 'Nach x auflösen', tex: art === 'eine' ? `x = ${u.tex()}` : `x = ${u.null ? '' : `${u.tex()} `}\\pm ${wtex}` });
    }
  }

  // ---------- weitere Darstellungen ----------
  const d = b.neg().div(B(2).mul(a)), e = c.sub(b.mul(b).div(B(4).mul(a)));
  const scheitel = { x: d.wert, y: e.wert };
  const hd = d.neg();
  const aTeil = a.eq(1) ? '' : a.eq(-1) ? '-' : a.tex();
  extra.push({ titel: 'Scheitelpunktform', tex: `f(x) = ${aTeil}\\left(${xPlus(hd)}\\right)^2 ${e.null ? '' : `${e.vz < 0 ? '-' : '+'} ${e.abs().tex()}`}\\qquad S\\left(${d.tex()}\\,\\middle|\\,${e.tex()}\\right)`, text: a.vz > 0 ? 'Nach oben geöffnet – der Scheitelpunkt ist der tiefste Punkt.' : 'Nach unten geöffnet – der Scheitelpunkt ist der höchste Punkt.' });
  if (art === 'zwei' && x1 !== undefined) {
    const rationalLoes = (methode === 'abc' ? wurzelBruch(Dabc) : wurzelBruch(Dpq)).rational;
    if (rationalLoes) {
      const r1 = B(Math.round(x1 * 1e6), 1e6), r2 = B(Math.round(x2 * 1e6), 1e6);
      extra.push({ titel: 'Faktorform', tex: `f(x) = ${aTeil}\\left(${xPlus(r1.neg())}\\right)\\left(${xPlus(r2.neg())}\\right)` });
    }
    extra.push({ titel: 'Probe mit Vieta', text: 'Für die Normalform \\(x^2 + px + q = 0\\) gilt: \\(x_1 + x_2 = -p\\) und \\(x_1 \\cdot x_2 = q\\).', tex: `\\begin{gathered}x_1 + x_2 = ${dezTex(sicher(x1 + x2), 3)}\\;\\;(-p = ${p.neg().tex()})\\\\ x_1 \\cdot x_2 = ${dezTex(sicher(x1 * x2), 3)}\\;\\;(q = ${q.tex()})\\end{gathered}` });
  }

  const text = art === 'zwei' ? 'Zwei Lösungen' : art === 'eine' ? 'Eine Lösung (doppelt)' : 'Keine Lösung';
  let ergebnis;
  if (art === 'keine') ergebnis = '\\mathbb{L} = \\{\\,\\}';
  else if (art === 'eine') ergebnis = `\\mathbb{L} = \\{${u.tex()}\\}`;
  else {
    ergebnis = `\\begin{gathered}${loesTex}${menge ? `\\\\ \\mathbb{L} = \\{${menge}\\}` : ''}\\end{gathered}`;
  }
  return { schritte, extra, art: art === 'keine' ? 'keine' : 'eindeutig', text, tex: ergebnis, punkte: loesWerte || [], scheitel, a: a.wert, b: b.wert, c: c.wert };
}

// ---------- Skizze ----------
function skizze(r) {
  const W = 520, H = 300, rand = 34;
  const { x: sx, y: sy } = r.scheitel;
  const nst = r.punkte || [];
  const breite = Math.max(3, ...nst.map((x) => Math.abs(x - sx)), 1) * 1.6;
  const x0 = sx - breite, x1 = sx + breite;
  const f = (x) => r.a * x * x + r.b * x + r.c;
  const ys = [f(x0), f(x1), sy, 0];
  let y0 = Math.min(...ys), y1 = Math.max(...ys);
  const pad = (y1 - y0 || 2) * 0.15; y0 -= pad; y1 += pad;
  const X = (x) => rand + ((x - x0) / (x1 - x0)) * (W - 2 * rand);
  const Y = (y) => H - rand - ((y - y0) / (y1 - y0)) * (H - 2 * rand);
  const sX = achsenSchritt(x1 - x0), sY = achsenSchritt(y1 - y0);
  let gitter = '', beschr = '';
  for (let x = Math.ceil(x0 / sX) * sX; x <= x1; x += sX) { gitter += `<path d="M${X(x)} ${rand / 2}V${H - rand / 2}"/>`; if (Math.abs(x) > 1e-9) beschr += `<text x="${X(x)}" y="${Math.min(H - 8, Math.max(14, Y(0) + 15))}" text-anchor="middle">${dezText(x, 2)}</text>`; }
  for (let y = Math.ceil(y0 / sY) * sY; y <= y1; y += sY) { gitter += `<path d="M${rand / 2} ${Y(y)}H${W - rand / 2}"/>`; if (Math.abs(y) > 1e-9) beschr += `<text x="${Math.min(W - 6, Math.max(26, X(0) - 6))}" y="${Y(y) + 4}" text-anchor="end">${dezText(y, 2)}</text>`; }
  const pfad = Array.from({ length: 121 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / 120; return `${i ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(f(x)).toFixed(1)}`; }).join('');
  const achsen = `${y0 < 0 && y1 > 0 ? `<path d="M${rand / 2} ${Y(0)}H${W - rand / 2}"/>` : ''}${x0 < 0 && x1 > 0 ? `<path d="M${X(0)} ${rand / 2}V${H - rand / 2}"/>` : ''}`;
  const punkt = (x, y, farbe, label, dy = -9) => `<circle cx="${X(x)}" cy="${Y(y)}" r="4.5" fill="${farbe}" stroke="#fff" stroke-width="2"/><text class="pl" x="${X(x)}" y="${Y(y) + dy}" text-anchor="middle" fill="${farbe}">${label}</text>`;
  const nullst = nst.filter((x, i) => nst.indexOf(x) === i).map((x) => punkt(x, 0, '#e11d48', dezText(x, 2), 18)).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="rw-skizze" role="img" aria-label="Graph der Parabel"><g stroke="#e8edf3" stroke-width="1">${gitter}</g><g stroke="#94a3b8" stroke-width="1.6">${achsen}</g><g class="beschr">${beschr}</g><path d="${pfad}" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linejoin="round"/>${punkt(sx, sy, '#7c3aed', `S(${dezText(sx, 2)}|${dezText(sy, 2)})`, r.a > 0 ? 22 : -10)}${nullst}</svg>`;
}

export function quadratischWerkzeug(huelle, { speicher, sichern }) {
  const z = speicher.quadZustand || (speicher.quadZustand = { a: '1', b: '-2', c: '-3', methode: 'pq' });
  huelle.innerHTML = `<section class="rw">
    <div class="rw-eingabe">
      <div class="rw-kopf"><h1>Quadratische Gleichungen</h1>
        <div class="segment" id="qM">${METHODEN.map(([k, t]) => `<button data-m="${k}">${t}</button>`).join('')}</div>
        <button class="ul-knopf" id="qBsp">${icon('zufall')}<span>Beispiel</span></button>
        <button class="ul-knopf" id="qLeer">${icon('reset')}<span>Leeren</span></button>
      </div>
      <div class="rw-zeile rw-gross">
        <input id="qa" inputmode="decimal" autocomplete="off" aria-label="a"><span class="rw-var">x²</span><span class="rw-op">+</span>
        <input id="qb" inputmode="decimal" autocomplete="off" aria-label="b"><span class="rw-var">x</span><span class="rw-op">+</span>
        <input id="qc" inputmode="decimal" autocomplete="off" aria-label="c"><span class="rw-op">= 0</span>
      </div>
      <p class="rw-hinweis">Form a·x² + b·x + c = 0. Brüche als 2/3, Dezimalzahlen mit Komma.</p>
    </div>
    <div class="rw-weg" id="qWeg"></div>
  </section>`;
  const el = { a: huelle.querySelector('#qa'), b: huelle.querySelector('#qb'), c: huelle.querySelector('#qc') };
  const weg = huelle.querySelector('#qWeg');
  const rechne = () => {
    huelle.querySelectorAll('#qM button').forEach((b) => b.classList.toggle('aktiv', b.dataset.m === z.methode));
    const w = ['a', 'b', 'c'].map((k) => lies(z[k]));
    ['a', 'b', 'c'].forEach((k, i) => el[k].classList.toggle('fehler', !w[i]));
    if (w.some((x) => !x)) { weg.innerHTML = '<p class="rw-leer">Bitte nur Zahlen eingeben.</p>'; return; }
    if (w.some((x) => Math.abs(x.z) > 1e6 || x.n > 1e6)) { weg.innerHTML = '<p class="rw-leer">Die Zahlen sind zu groß.</p>'; return; }
    const r = loese(...w, z.methode);
    weg.innerHTML = `${r.scheitel ? `<div class="rw-bild">${skizze(r)}</div>` : ''}${schritteHtml(r.schritte)}${ergebnisHtml(r.art, r.text, r.tex)}${r.extra?.length ? `<h2 class="rw-h2">Weitere Darstellungen</h2>${schritteHtml(r.extra)}` : ''}`;
    sichern();
  };
  const fuelle = () => { ['a', 'b', 'c'].forEach((k) => { el[k].value = z[k]; }); rechne(); };
  ['a', 'b', 'c'].forEach((k) => el[k].addEventListener('input', () => { z[k] = el[k].value; rechne(); }));
  huelle.querySelector('#qM').addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (b) { z.methode = b.dataset.m; rechne(); } });
  huelle.querySelector('#qLeer').onclick = () => { z.a = z.b = z.c = ''; fuelle(); el.a.focus(); };
  huelle.querySelector('#qBsp').onclick = () => {
    const r = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
    const a = [1, 1, 1, 2, -1, 3, -2][r(0, 6)];
    if (Math.random() < 0.7) { const r1 = r(-6, 6), r2 = r(-6, 6); z.a = String(a); z.b = String(-a * (r1 + r2)); z.c = String(a * r1 * r2); }
    else { z.a = String(a); z.b = String(r(-7, 7)); z.c = String(r(-7, 7)); }
    fuelle();
  };
  fuelle();
  return () => {};
}
