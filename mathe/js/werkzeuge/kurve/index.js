// Werkzeug: Kurvendiskussion ganzrationaler Funktionen – komplett mit Rechenweg und Skizze

import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';
import { Zahl } from '../../core/zahl.js';
import { dezTex, schritteHtml, grafikSvg, reelleNullstellen, ohneKopf, esc } from '../gemeinsam.js';
import { poly } from '../terme/index.js';
import { formel } from '../../ui/formel.js';
import { icon } from '../../ui/icons.js';

// p an einer exakten Stelle (Zahl oder numerisch) auswerten
function werteAus(p, x) {
  if (x instanceof Zahl) {
    let r = new Zahl(0);
    for (let i = p.k.length - 1; i >= 0; i--) r = r.mul(x).add(new Zahl(p.k[i]));
    return r;
  }
  return null;
}
const vorz = (z) => (z instanceof Zahl ? (z.r.null && z.s.null ? 0 : Math.sign(z.wert)) : Math.sign(z));
const zahlTex = (v) => (v instanceof Zahl ? v.tex() : v.tex());
const istExakt = (x) => x instanceof Zahl;
const wertTex = (x) => (istExakt(x) ? x.tex() : `\\approx ${dezTex(x.wert, 3)}`);
const nah = (x) => (istExakt(x) ? x.wert : x.wert);

// Nullstellen mit Vielfachheit bestimmen (über Ableitungen)
function vielfachheit(p, x) {
  let m = 0, q = p;
  const null0 = (r) => Math.abs(r.wert(x.wert)) <= 1e-9 * Math.max(1, r.k.reduce((s, c, i) => s + Math.abs(c.wert * x.wert ** i), 0));
  while (q.grad >= 0 && null0(q) && m < 10) { m++; q = q.ableitung(); if (q.k.length === 1 && q.k[0].null) break; }
  return m;
}

export function diskutiere(rohF) {
  const { p: f } = poly(ohneKopf(rohF));
  if (f.grad < 1) throw new Error('Die Funktion ist konstant – es gibt nichts zu diskutieren.');
  if (f.grad > 6) throw new Error('Der Grad ist zu groß (höchstens 6).');
  const f1 = f.ableitung(), f2 = f1.ableitung(), f3 = f2.ableitung();
  const schritte = [];
  const kenn = {};
  // 1 Ableitungen
  schritte.push({ titel: 'Ableitungen', text: 'Mit der Potenzregel $(x^n)\' = n\\,x^{n-1}$.', tex: `f(x) = ${f.tex()} \\\\ f'(x) = ${f1.tex()} \\\\ f''(x) = ${f2.tex()}${f3.grad >= 0 && !(f3.k.length === 1 && f3.k[0].null) ? ` \\\\ f'''(x) = ${f3.tex()}` : ''}` });
  // 2 Verhalten im Unendlichen
  const n = f.grad, lead = f.leit;
  const plus = lead.vz > 0 ? '+\\infty' : '-\\infty';
  const minus = (n % 2 === 0 ? lead.vz > 0 : lead.vz < 0) ? '+\\infty' : '-\\infty';
  schritte.push({ titel: 'Verhalten im Unendlichen', text: `Das Glied mit der höchsten Potenz bestimmt es: $${new Polynom([...Array(n).fill(0), lead]).tex()}$ (${n % 2 === 0 ? 'gerader' : 'ungerader'} Grad, ${lead.vz > 0 ? 'positiver' : 'negativer'} Leitkoeffizient).`, tex: `x \\to +\\infty:\\ f(x) \\to ${plus} \\\\ x \\to -\\infty:\\ f(x) \\to ${minus}` });
  // 3 Symmetrie
  const gerade = f.k.every((c, i) => i % 2 === 0 || c.null), ungerade = f.k.every((c, i) => i % 2 === 1 || c.null);
  const sym = gerade ? 'Achsensymmetrie zur y-Achse' : ungerade ? 'Punktsymmetrie zum Ursprung' : 'keine einfache Symmetrie';
  schritte.push({ titel: 'Symmetrie', text: gerade ? 'Nur gerade Exponenten: $f(-x) = f(x)$.' : ungerade ? 'Nur ungerade Exponenten: $f(-x) = -f(x)$.' : 'Gerade und ungerade Exponenten kommen vor.', tex: `\\Rightarrow\\ \\text{${sym}}` });
  kenn.sym = sym;
  // 4 y-Achsenabschnitt
  const y0 = f.koef(0);
  schritte.push({ titel: 'Schnittpunkt mit der y-Achse', tex: `f(0) = ${y0.tex()} \\Rightarrow S_y(0\\mid ${y0.tex()})` });
  // 5 Nullstellen
  const nst = reelleNullstellen(f);
  const nstInfo = nst.map((x) => ({ x, m: vielfach(f, x) }));
  function vielfach(pp, x) { return vielfachheit(pp, x); }
  schritte.push({
    titel: 'Nullstellen',
    text: nst.length ? `Lösen von $f(x) = 0$. ${nstInfo.some((e) => e.m > 1) ? 'Nullstellen mit Vielfachheit ≥ 2 sind Berührpunkte (kein Vorzeichenwechsel bei gerader Vielfachheit).' : ''}` : 'Die Gleichung $f(x)=0$ hat keine reelle Lösung.',
    tex: nst.length ? nstInfo.map((e, i) => `x_{${i + 1}} ${istExakt(e.x) ? '=' : ''} ${wertTex(e.x)}${e.m > 1 ? `\\ (${e.m}\\text{-fach})` : ''}`).join(',\\; ') : '\\mathbb{L} = \\{\\,\\}',
  });
  kenn.nst = nstInfo;
  // 6 Extrema
  const ext = reelleNullstellen(f1);
  const extremen = [];
  const extTexte = [];
  ext.forEach((x, i) => {
    const xv = nah(x);
    let a2, y, art;
    if (istExakt(x)) { a2 = vorz(werteAus(f2, x)); y = werteAus(f, x); } else { a2 = Math.sign(f2.wert(xv)); y = { wert: f.wert(xv), tex: () => `\\approx ${dezTex(f.wert(xv), 3)}` }; }
    if (Math.abs(a2) < 1e-9) a2 = 0;
    if (a2 < 0) art = 'Hochpunkt'; else if (a2 > 0) art = 'Tiefpunkt';
    else {
      // f'' = 0: Vorzeichenwechsel von f' prüfen
      const e = 1e-3, l = f1.wert(xv - e), r = f1.wert(xv + e);
      art = l * r < 0 ? (l > 0 ? 'Hochpunkt' : 'Tiefpunkt') : 'Sattelpunkt';
    }
    extremen.push({ x, y, art, a2 });
  });
  const echt = extremen.filter((e) => e.art !== 'Sattelpunkt');
  schritte.push({
    titel: 'Extrempunkte',
    text: `Notwendig: $f'(x) = 0$. Hinreichend: $f''(x_E) \\neq 0$ – bei $f''<0$ Hochpunkt, bei $f''>0$ Tiefpunkt.`,
    tex: ext.length ? ext.map((x, i) => `f'(${wertTex(x)}) = 0`).join(',\\; ') : "f'(x) = 0\\ \\text{hat keine Lösung}",
  });
  extremen.forEach((e) => {
    const x = e.x;
    const a2tex = istExakt(x) ? werteAus(f2, x).tex() : dezTex(f2.wert(x.wert), 3);
    schritte.push({
      titel: `${e.art} bei x ${istExakt(x) ? '=' : '≈'} ${istExakt(x) ? x.text() : dezTex(x.wert, 3).replace('{,}', ',')}`,
      text: e.art === 'Sattelpunkt' ? `$f''(x_E) = 0$ und $f'$ wechselt das Vorzeichen nicht → Sattelpunkt (waagerechte Tangente).` : e.a2 === 0 ? `$f''(x_E) = 0$, darum hilft die zweite Ableitung nicht. $f'$ wechselt dort das Vorzeichen von ${e.art === 'Hochpunkt' ? 'Plus nach Minus' : 'Minus nach Plus'} → ${e.art}.` : `$f''(x_E) = ${a2tex}$ ${e.a2 < 0 ? '$< 0$' : '$> 0$'} → ${e.art}.`,
      tex: `${e.art === 'Hochpunkt' ? 'H' : e.art === 'Tiefpunkt' ? 'T' : 'S'}\\left(${wertTex(x)} \\mid ${wertTex(e.y)}\\right)`,
    });
  });
  kenn.extrema = extremen;
  // 7 Wendepunkte
  const wp = reelleNullstellen(f2);
  const wendepunkte = [];
  wp.forEach((x) => {
    const xv = nah(x);
    const d3 = istExakt(x) ? vorz(werteAus(f3, x)) : Math.sign(f3.wert(xv));
    let y = istExakt(x) ? werteAus(f, x) : { wert: f.wert(xv), tex: () => `\\approx ${dezTex(f.wert(xv), 3)}` };
    const steig = istExakt(x) ? werteAus(f1, x) : { wert: f1.wert(xv), tex: () => `\\approx ${dezTex(f1.wert(xv), 3)}` };
    if (d3 !== 0) wendepunkte.push({ x, y, steig });
    else if (f2.wert(xv - 1e-3) * f2.wert(xv + 1e-3) < 0) wendepunkte.push({ x, y, steig, vzw: true });
  });
  schritte.push({
    titel: 'Wendepunkte',
    text: `Notwendig: $f''(x) = 0$. Hinreichend: $f'''(x_W) \\neq 0$.`,
    tex: wp.length ? wp.map((x) => `f''(${wertTex(x)}) = 0`).join(',\\; ') : "f''(x) = 0\\ \\text{hat keine Lösung}",
  });
  wendepunkte.forEach((w) => {
    const d3 = istExakt(w.x) ? werteAus(f3, w.x).tex() : dezTex(f3.wert(w.x.wert), 3);
    schritte.push({ titel: `Wendepunkt bei x ${istExakt(w.x) ? '=' : '≈'} ${istExakt(w.x) ? w.x.text() : dezTex(w.x.wert, 3).replace('{,}', ',')}`, text: w.vzw ? `$f'''(x_W) = 0$, aber $f''$ wechselt dort das Vorzeichen → Wendepunkt. Steigung dort: $f'(x_W) = ${w.steig.tex()}$.` : `$f'''(x_W) = ${d3} \\neq 0$ → Wendepunkt. Steigung dort: $f'(x_W) = ${w.steig.tex()}$.`, tex: `W\\left(${wertTex(w.x)} \\mid ${wertTex(w.y)}\\right)` });
  });
  if (wp.length > wendepunkte.length) {
    schritte.push({ titel: wendepunkte.length ? 'Kein weiterer Wendepunkt' : 'Kein Wendepunkt', text: `${wendepunkte.length ? 'An den übrigen Stellen' : 'An den Stellen'} mit $f''(x) = 0$ wechselt $f''$ das Vorzeichen nicht. Dort liegt kein Wendepunkt.` });
  }
  kenn.wende = wendepunkte;
  // 8 Monotonie / Krümmung kurz
  const krit = [...extremen.map((e) => e.x.wert)].sort((a, b) => a - b);
  if (krit.length) {
    const grenzen = [-Infinity, ...krit, Infinity];
    const intervalle = [];
    for (let i = 0; i < grenzen.length - 1; i++) {
      const lo = grenzen[i], hi = grenzen[i + 1];
      const m = lo === -Infinity ? hi - 1 : hi === Infinity ? lo + 1 : (lo + hi) / 2;
      const s = Math.sign(f1.wert(m));
      const gr = (g) => (g === -Infinity ? '-\\infty' : g === Infinity ? '\\infty' : dezTex(g, 3));
      intervalle.push(`\\left]${gr(lo)};\\,${gr(hi)}\\right[:\\ f' ${s > 0 ? '> 0\\ \\text{(steigend)}' : s < 0 ? '< 0\\ \\text{(fallend)}' : '= 0'}`);
    }
    schritte.push({ titel: 'Monotonie', text: 'Vorzeichen von $f\'$ zwischen den kritischen Stellen (Testwert einsetzen).', tex: intervalle.join(' \\\\ ') });
  }
  return { f, f1, f2, f3, schritte, kenn, extremen, wendepunkte, nst, nstInfo, y0, echt };
}

// ---------- Anzeige ----------
function punktBox(titel, liste) {
  return `<div><span>${titel}</span><b>${liste.length ? liste.map((t) => formel(t)).join('<br>') : '–'}</b></div>`;
}

function bildVon(r) {
  const xs = [...r.nstInfo.map((e) => e.x.wert), ...r.extremen.map((e) => e.x.wert), ...r.wendepunkte.map((w) => w.x.wert), 0];
  let x0 = Math.min(...xs), x1 = Math.max(...xs);
  const br = Math.max(x1 - x0, 3);
  x0 -= br * 0.35; x1 += br * 0.35;
  const f = (x) => r.f.wert(x);
  const punkte = [
    ...r.nstInfo.map((e) => ({ x: e.x.wert, y: 0, farbe: '#e11d48' })),
    { x: 0, y: r.y0.wert, farbe: '#7c3aed' },
    ...r.extremen.map((e) => ({ x: e.x.wert, y: e.y.wert, farbe: e.art === 'Hochpunkt' ? '#16a34a' : e.art === 'Tiefpunkt' ? '#0891b2' : '#ea580c', label: e.art === 'Hochpunkt' ? 'H' : e.art === 'Tiefpunkt' ? 'T' : 'S', dy: e.art === 'Tiefpunkt' ? 20 : -10 })),
    ...r.wendepunkte.map((w) => ({ x: w.x.wert, y: w.y.wert, farbe: '#ea580c', label: 'W', dy: -10 })),
  ];
  return grafikSvg(f, { x0, x1, punkte });
}

const BSP = ['x^3 - 3x', '0.5x^3 - 1.5x^2 - 2x + 3', 'x^4 - 4x^2', '-x^3 + 3x^2', 'x^3 - 6x^2 + 9x', '0.25x^4 - 2x^2 + 1', 'x^3 - 3x^2 + 3x - 1', 'x^2 - 4x + 3'];

export function kurveWerkzeug(huelle, { speicher, sichern }) {
  const z = speicher.kurveZustand || (speicher.kurveZustand = { f: 'x^3 - 3x' });
  huelle.innerHTML = `<section class="rw">
    <div class="rw-eingabe">
      <div class="rw-kopf"><h1>Kurvendiskussion</h1>
        <button class="ul-knopf" id="kBsp">${icon('zufall')}<span>Beispiel</span></button>
        <button class="ul-knopf" id="kLeer">${icon('reset')}<span>Leeren</span></button>
      </div>
      <label class="rw-feld"><span>f(x)</span><div><input id="kf" autocomplete="off" spellcheck="false"></div></label>
      <div class="rw-leg" id="kLeg"></div>
      <p class="rw-hinweis">Ganzrationale Funktion bis Grad 6, z. B. 0,5x^3 − 2x + 1.</p>
    </div>
    <div class="rw-weg" id="kWeg"></div>
  </section>`;
  const ein = huelle.querySelector('#kf'), weg = huelle.querySelector('#kWeg');
  const rechneNeu = () => {
    sichern();
    ein.classList.remove('fehler');
    try {
      const r = diskutiere(z.f);
      const k = r.kenn;
      const zusammen = `<div class="rw-kenn">${[
        `<div><span>Symmetrie</span><b>${k.sym}</b></div>`,
        punktBox('y-Achsenabschnitt', [`S_y(0\\mid ${r.y0.tex()})`]),
        punktBox('Nullstellen', k.nst.map((e) => `N\\left(${e.x instanceof Zahl ? e.x.tex() : `\\approx ${dezTex(e.x.wert, 3)}`}\\mid 0\\right)`)),
        punktBox('Hochpunkte', k.extrema.filter((e) => e.art === 'Hochpunkt').map((e) => `H\\left(${e.x instanceof Zahl ? e.x.tex() : `\\approx ${dezTex(e.x.wert, 3)}`}\\mid ${e.y instanceof Zahl ? e.y.tex() : `\\approx ${dezTex(e.y.wert, 3)}`}\\right)`)),
        punktBox('Tiefpunkte', k.extrema.filter((e) => e.art === 'Tiefpunkt').map((e) => `T\\left(${e.x instanceof Zahl ? e.x.tex() : `\\approx ${dezTex(e.x.wert, 3)}`}\\mid ${e.y instanceof Zahl ? e.y.tex() : `\\approx ${dezTex(e.y.wert, 3)}`}\\right)`)),
        punktBox('Wendepunkte', k.wende.map((w) => `W\\left(${w.x instanceof Zahl ? w.x.tex() : `\\approx ${dezTex(w.x.wert, 3)}`}\\mid ${w.y instanceof Zahl ? w.y.tex() : `\\approx ${dezTex(w.y.wert, 3)}`}\\right)`)),
      ].join('')}</div>`;
      weg.innerHTML = `<div class="rw-bild">${bildVon(r)}</div>${zusammen}${schritteHtml(r.schritte)}`;
    } catch (e) {
      ein.classList.add('fehler');
      weg.innerHTML = `<p class="rw-leer">${esc(e.message)}</p>`;
    }
  };
  const fuelle = () => { ein.value = z.f; rechneNeu(); };
  ein.addEventListener('input', () => { z.f = ein.value; rechneNeu(); });
  huelle.querySelector('#kLeer').onclick = () => { z.f = ''; fuelle(); ein.focus(); };
  huelle.querySelector('#kBsp').onclick = () => { z.f = BSP[Math.floor(Math.random() * BSP.length)]; fuelle(); };
  fuelle();
  return () => {};
}
