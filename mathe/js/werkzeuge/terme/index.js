// Werkzeug: Term-Rechner – ausmultiplizieren, faktorisieren, Polynomdivision, Horner-Schema

import { Bruch, ggT, kgV } from '../../core/bruch.js';
import { Polynom, alsPolynom } from '../../core/polynom.js';
import { Zahl } from '../../core/zahl.js';
import { pq } from '../../core/loesen.js';
import { einlesen, tex as termTex } from '../../core/ausdruck.js';
import { lies, schritteHtml, ergebnisHtml } from '../gemeinsam.js';
import { formel } from '../../ui/formel.js';
import { icon } from '../../ui/icons.js';

const klp = (p) => `\\left(${p.tex()}\\right)`;
const mono = (c, e) => new Polynom(Array.from({ length: e + 1 }, (_, i) => (i === e ? c : 0)));
const summeTex = (liste) => liste.map((p, i) => { const t = p.tex(); return i === 0 ? t : t.startsWith('-') ? `- ${t.slice(1)}` : `+ ${t}`; }).join(' ');

export function poly(roh) {
  const t = String(roh).trim();
  if (!t) throw new Error('Bitte einen Term eingeben.');
  let baum;
  try { baum = einlesen(t); } catch (e) { throw new Error(e.message); }
  const p = alsPolynom(baum, 'x');
  if (!p) throw new Error('Nur ganzrationale Terme in x (Summen, Produkte, Potenzen mit ganzem Exponenten).');
  if (p.grad > 12) throw new Error('Der Grad ist zu groß (höchstens 12).');
  return { baum, p };
}

// ---------- Ausmultiplizieren ----------
function binomisch(k) {
  if (k.t === 'op' && k.op === '^') {
    const e = alsPolynom(k.b, 'x');
    if (e && e.grad <= 0 && e.koef(0).eq(2) && k.a.t === 'op' && (k.a.op === '+' || k.a.op === '-')) {
      const a = alsPolynom(k.a.a, 'x'), b = alsPolynom(k.a.b, 'x');
      if (a && b) return { art: k.a.op === '+' ? 1 : 2, a, b };
    }
  }
  if (k.t === 'op' && k.op === '*') {
    const l = k.a, r = k.b;
    if (l.t === 'op' && r.t === 'op' && ((l.op === '+' && r.op === '-') || (l.op === '-' && r.op === '+'))) {
      const a1 = alsPolynom(l.a, 'x'), b1 = alsPolynom(l.b, 'x'), a2 = alsPolynom(r.a, 'x'), b2 = alsPolynom(r.b, 'x');
      if (a1 && b1 && a2 && b2 && a1.gleich(a2) && b1.gleich(b2)) return { art: 3, a: a1, b: b1 };
    }
  }
  return null;
}

export function ausmultiplizieren(roh) {
  const { baum, p } = poly(roh);
  const schritte = [{ titel: 'Term', tex: termTex(baum) }];
  const bi = binomisch(baum);
  if (bi) {
    const { art, a, b } = bi;
    const kopf = art === 1 ? '(a+b)^2 = a^2 + 2ab + b^2' : art === 2 ? '(a-b)^2 = a^2 - 2ab + b^2' : '(a+b)(a-b) = a^2 - b^2';
    const aa = a.mal(a), bb = b.mal(b), ab = a.mal(b).mal(2);
    const t = art === 3 ? `${klp(a)}^2 - ${klp(b)}^2` : `${klp(aa.grad === 0 ? a : a)}^2 ${art === 1 ? '+' : '-'} 2 \\cdot ${klp(a)} \\cdot ${klp(b)} + ${klp(b)}^2`;
    schritte.push({ titel: art === 3 ? '3. binomische Formel' : art === 1 ? '1. binomische Formel' : '2. binomische Formel', text: 'Mit a = ' + `$${a.tex()}$ und b = $${b.tex()}$:`, tex: `${kopf} \\\\ ${t}` });
    const teile = art === 3 ? [aa, bb.mal(-1)] : [aa, art === 1 ? ab : ab.mal(-1), bb];
    schritte.push({ titel: 'Quadrate und Produkt bilden', tex: summeTex(teile) });
  } else if (baum.t === 'op' && baum.op === '*' ) {
    const A = alsPolynom(baum.a, 'x'), Bp = alsPolynom(baum.b, 'x');
    if (A && Bp && (A.k.length > 1 || Bp.k.length > 1)) {
      const teile = [];
      for (let i = A.k.length - 1; i >= 0; i--) for (let j = Bp.k.length - 1; j >= 0; j--) if (!A.k[i].null && !Bp.k[j].null) teile.push(mono(A.k[i].mul(Bp.k[j]), i + j));
      schritte.push({ titel: 'Jeden Summanden mit jedem multiplizieren', tex: `${klp(A)}\\cdot${klp(Bp)} = ${summeTex(teile)}` });
    }
  }
  schritte.push({ titel: 'Zusammenfassen und ordnen', tex: p.tex() });
  return { schritte, art: 'eindeutig', text: 'Ausmultipliziert', tex: p.tex(), p };
}

// ---------- Faktorisieren ----------
const teilerVon = (n) => { n = Math.abs(n); const t = []; for (let i = 1; i <= n; i++) if (n % i === 0) t.push(i); return t; };
const istQuadrat = (b) => { if (b.vz < 0) return null; const z = Math.round(Math.sqrt(b.z)), n = Math.round(Math.sqrt(b.n)); return z * z === b.z && n * n === b.n ? new Bruch(z, n) : null; };

// Zerlegt p in Konstante · x^k · Π(linear)^m · Rest. Faktoren als { tex, mult, wurzel (Zahl|Bruch) }
export function faktorisiere(p) {
  const faktoren = [];
  const schritte = [];
  if (p.grad < 1) return { fehler: 'Der Term ist konstant – es gibt nichts zu zerlegen.' };
  // 1. gemeinsamer Faktor
  let k = 0; while (p.koef(k).null) k++;
  let q = new Polynom(p.k.slice(k));
  const nenner = q.k.reduce((m, c) => kgV(m, c.n), 1);
  const ganz = q.k.map((c) => c.mul(nenner).z);
  const g = ganz.reduce((a, b) => ggT(a, b), 0) || 1;
  let c = new Bruch(g, nenner).mul(q.leit.vz < 0 ? -1 : 1);
  if (!c.eq(1) || k > 0) {
    q = q.mal(new Bruch(1).div(c));
    const teile = [];
    if (!c.eq(1)) teile.push(c.tex());
    if (k > 0) teile.push(k === 1 ? 'x' : `x^{${k}}`);
    schritte.push({ titel: 'Ausklammern', text: `Gemeinsamer Faktor: $${teile.join(' \\cdot ')}$`, tex: `${p.tex()} = ${teile.join('')}${klp(q)}` });
  } else {
    schritte.push({ titel: 'Ausklammern', text: 'Es gibt keinen gemeinsamen Faktor.' });
  }
  let konst = c;
  const linear = []; // {a, b} für (b·x − a)
  // 2. binomische Formeln
  if (q.grad === 2) {
    const A = istQuadrat(q.koef(2).abs()), Cq = istQuadrat(q.koef(0).abs());
    if (A && Cq && q.koef(2).vz > 0) {
      const mitte = q.koef(1);
      if (q.koef(0).vz > 0 && mitte.abs().eq(A.mul(Cq).mul(2))) {
        const s = mitte.vz;
        const f = new Polynom([Cq.mul(s), A]);
        schritte.push({ titel: s > 0 ? '1. binomische Formel' : '2. binomische Formel', text: 'Das ist ein vollständiges Quadrat.', tex: `${q.tex()} = ${klp(f)}^2` });
        faktoren.push({ p: f, mult: 2 });
        return fertig(p, konst, k, faktoren, null, schritte);
      }
      if (q.koef(0).vz < 0 && q.koef(1).null) {
        const f1 = new Polynom([Cq, A]), f2 = new Polynom([Cq.neg(), A]);
        schritte.push({ titel: '3. binomische Formel', text: 'Differenz zweier Quadrate.', tex: `${q.tex()} = ${klp(f1)}${klp(f2)}` });
        faktoren.push({ p: f1, mult: 1 }, { p: f2, mult: 1 });
        return fertig(p, konst, k, faktoren, null, schritte);
      }
    }
  }
  // 3. rationale Nullstellen
  const nenner2 = q.k.reduce((m, c2) => kgV(m, c2.n), 1);
  let qi = q.mal(nenner2); // ganzzahlig
  const gefunden = [];
  let weiter = true;
  while (weiter && qi.grad >= 1) {
    weiter = false;
    const c0 = qi.koef(0).z, cn = qi.leit.z;
    const kand = [];
    for (const a of teilerVon(c0)) for (const b of teilerVon(cn)) kand.push(new Bruch(a, b), new Bruch(-a, b));
    kand.sort((x, y) => Math.abs(x.wert) - Math.abs(y.wert));
    for (const r of kand) {
      if (qi.wertExakt(r).null) {
        const { q: rest } = qi.teileDurchLinear(r);
        gefunden.push(r);
        qi = rest.mal(new Bruch(1, r.n));
        weiter = true; break;
      }
    }
  }
  if (gefunden.length) {
    const einzig = [];
    gefunden.forEach((r) => { const e = einzig.find((x) => x.r.eq(r)); if (e) e.mult++; else einzig.push({ r, mult: 1 }); });
    const liste = einzig.map((e) => `$x = ${e.r.tex()}$${e.mult > 1 ? ` (${e.mult}-fach)` : ''}`).join(', ');
    schritte.push({ titel: 'Nullstellen raten', text: `Rationale Nullstellen: ${liste}` });
    einzig.forEach(({ r, mult }) => faktoren.push({ p: new Polynom([r.neg().mul(r.n), r.n]), mult, wurzel: r }));
  }
  // qi: Rest; konstant oder quadratisch/höher
  let rest = null;
  if (qi.grad === 0) konst = konst.mul(qi.koef(0)).div(nenner2);
  else {
    konst = konst.div(nenner2);
    if (qi.grad === 2) {
      const n = qi.normiert();
      const { D, loesungen } = pq(n.koef(1), n.koef(0));
      if (loesungen.length === 2) {
        const [x1, x2] = loesungen;
        konst = konst.mul(qi.leit);
        schritte.push({ titel: 'Quadratischen Rest zerlegen', text: 'Nullstellen mit der pq-Formel; sie sind nicht rational.', tex: `x_{1,2} = ${x1.tex()}\\;/\\;${x2.tex()}` });
        faktoren.push({ zahl: x1, mult: 1 }, { zahl: x2, mult: 1 });
        qi = new Polynom([1]);
      } else rest = qi;
    } else rest = qi;
    if (rest) konst = konst.mul(1);
  }
  return fertig(p, konst, k, faktoren, rest, schritte);
}

function fertig(p, konst, k, faktoren, rest, schritte) {
  const fz = (f) => {
    const s = f.zahl ? `\\left(x ${linearZahl(f.zahl)}\\right)` : `\\left(${f.p.tex()}\\right)`;
    return f.mult > 1 ? `${s}^{${f.mult}}` : s;
  };
  const teile = [];
  if (!konst.eq(1)) teile.push(konst.eq(-1) ? '-' : konst.tex());
  if (k > 0) teile.push(k === 1 ? 'x' : `x^{${k}}`);
  faktoren.sort((a, b) => (a.wurzel?.wert ?? a.zahl?.wert ?? 0) - (b.wurzel?.wert ?? b.zahl?.wert ?? 0));
  teile.push(...faktoren.map(fz));
  if (rest) teile.push(`\\left(${rest.tex()}\\right)`);
  const t = teile.join('') || '1';
  const unveraendert = !faktoren.length && !rest && k === 0 && konst.eq(1);
  schritte.push({ titel: 'Faktorisierte Form', tex: `${p.tex()} = ${t}` });
  return { schritte, tex: t, art: 'eindeutig', text: rest && !faktoren.length && k === 0 && konst.eq(1) ? 'Nicht weiter zerlegbar' : 'Faktorisiert', konst, k, faktoren, rest, unveraendert };
}

function linearZahl(z) {
  const n = z.neg();
  const t = n.tex();
  return t.startsWith('-') ? `- ${t.slice(1)}` : `+ ${t}`;
}

// ---------- Polynomdivision ----------
export function polynomdivision(rohA, rohB) {
  const { p: a } = poly(rohA);
  const { p: d } = poly(rohB);
  if (d.grad < 1 && d.koef(0).null) throw new Error('Durch 0 kann man nicht teilen.');
  if (d.grad < 0) throw new Error('Durch 0 kann man nicht teilen.');
  const schritte = [{ titel: 'Aufgabe', tex: `\\left(${a.tex()}\\right) : \\left(${d.tex()}\\right)` }];
  let r = a;
  let quotient = new Polynom([0]);
  let zeilen = 0;
  while (r.grad >= d.grad && !(r.k.length === 1 && r.k[0].null) && zeilen < 14) {
    const e = r.grad - d.grad;
    const c = r.leit.div(d.leit);
    const t = mono(c, e);
    const prod = d.mal(t);
    const neu = r.sub(prod);
    const lt = mono(r.leit, r.grad);
    const ld = mono(d.leit, d.grad);
    schritte.push({
      titel: `Schritt ${zeilen + 1}`,
      text: `Führungsterme teilen: $${lt.tex()} : ${ld.tex() === '1' ? '1' : `\\left(${ld.tex()}\\right)`} = ${t.tex()}$`,
      tex: `${t.tex()} \\cdot \\left(${d.tex()}\\right) = ${prod.tex()} \\\\ \\left(${r.tex()}\\right) - \\left(${prod.tex()}\\right) = ${neu.tex()}`,
    });
    quotient = quotient.add(t);
    r = neu;
    zeilen++;
  }
  const rNull = r.k.length === 1 && r.k[0].null;
  let tex = `\\left(${a.tex()}\\right) : \\left(${d.tex()}\\right) = ${quotient.tex()}`;
  if (!rNull) tex += ` + \\dfrac{${r.tex()}}{${d.tex()}}`;
  schritte.push({ titel: 'Probe', tex: `\\left(${quotient.tex()}\\right)\\left(${d.tex()}\\right) ${rNull ? '' : `+ \\left(${r.tex()}\\right) `}= ${a.tex()}` });
  return { schritte, art: 'eindeutig', text: rNull ? 'Die Division geht auf' : 'Rest bleibt', tex, q: quotient, rest: r, a, d };
}

// ---------- Horner ----------
export function horner(rohA, rohX) {
  const { p } = poly(rohA);
  const x0 = lies(rohX);
  if (!x0) throw new Error('Bitte eine Zahl für x eingeben.');
  const n = p.grad;
  const werte = [];
  let b = p.k[n];
  werte.push(b);
  for (let i = n - 1; i >= 0; i--) { b = b.mul(x0).add(p.k[i]); werte.push(b); }
  const koefs = [];
  for (let i = n; i >= 0; i--) koefs.push(p.k[i]);
  const zeile2 = ['\\;'];
  for (let i = 1; i <= n; i++) zeile2.push(werte[i - 1].mul(x0).tex());
  const tafel = `\\begin{array}{r|${'r'.repeat(n + 1)}}  & ${koefs.map((c) => c.tex()).join(' & ')} \\\\ ${x0.tex()} & & ${zeile2.slice(1).join(' & ')} \\\\ \\hline & ${werte.map((w, i) => (i === n ? `\\boxed{${w.tex()}}` : w.tex())).join(' & ')} \\end{array}`;
  const rest = werte[n];
  const q = new Polynom(werte.slice(0, n).reverse());
  const schritte = [
    { titel: 'Schema aufstellen', text: 'Oben die Koeffizienten von $f$, links die Stelle $x_0$.', tex: tafel },
    { titel: 'Ablesen', text: `Der letzte Wert ist $f(${x0.tex()}) = ${rest.tex()}$.${rest.null ? ' Also ist $x_0$ eine Nullstelle.' : ''}`, tex: `f\\left(${x0.tex()}\\right) = ${rest.tex()}` },
    { titel: 'Quotient', text: 'Die übrigen Werte sind die Koeffizienten von $f(x) : (x - x_0)$.', tex: `f(x) = \\left(x ${linearZahl(new Zahl(x0))}\\right)\\left(${q.tex()}\\right) ${rest.null ? '' : `+ ${rest.vz < 0 ? '\\left(' + rest.tex() + '\\right)' : rest.tex()}`}` },
  ];
  return { schritte, art: 'eindeutig', text: 'Funktionswert', tex: `f\\left(${x0.tex()}\\right) = ${rest.tex()}`, wert: rest, q };
}

// ---------- Oberfläche ----------
const MODI = [['aus', 'Ausmultiplizieren'], ['fakt', 'Faktorisieren'], ['div', 'Division'], ['horner', 'Horner']];
const BEISPIELE = {
  aus: ['(x+3)^2 - (x-1)(x+2)', '(2x-5)(2x+5)', '(x-4)^2', '(x+1)(x^2-x+1)', '3(x-2)^2 + 4x'],
  fakt: ['x^3 - 4x', 'x^2 - 6x + 9', 'x^3 - 6x^2 + 11x - 6', '2x^2 - 8', 'x^2 - 2x - 1', 'x^4 - 16'],
  div: [['x^3 - 6x^2 + 11x - 6', 'x - 1'], ['2x^3 + x^2 - 13x + 6', 'x^2 + 3x - 2'], ['x^4 - 1', 'x + 1']],
  horner: [['x^3 - 6x^2 + 11x - 6', '2'], ['2x^4 - 3x^2 + x - 5', '-1'], ['x^3 + 2x - 7', '1/2']],
};

export function termeWerkzeug(huelle, { speicher, sichern }) {
  const z = speicher.termeZustand || (speicher.termeZustand = { modus: 'aus', a: '(x+3)^2 - (x-1)(x+2)', b: 'x - 1', x: '2' });
  huelle.innerHTML = `<section class="rw">
    <div class="rw-eingabe">
      <div class="rw-kopf"><h1>Term-Rechner</h1>
        <div class="segment" id="tM">${MODI.map(([k, t]) => `<button data-m="${k}">${t}</button>`).join('')}</div>
        <button class="ul-knopf" id="tBsp">${icon('zufall')}<span>Beispiel</span></button>
        <button class="ul-knopf" id="tLeer">${icon('reset')}<span>Leeren</span></button>
      </div>
      <div class="rw-felderliste">
        <label class="rw-feld"><span id="tLa">Term</span><div><input id="ta" autocomplete="off" spellcheck="false"></div></label>
        <label class="rw-feld" id="tBw"><span id="tLb">Teiler</span><div><input id="tb" autocomplete="off" spellcheck="false"></div></label>
      </div>
      <p class="rw-hinweis">Schreibweise: x^2, 3x, (x+1)(x−2), Brüche als 1/2.</p>
    </div>
    <div class="rw-weg" id="tWeg"></div>
  </section>`;
  const ea = huelle.querySelector('#ta'), eb = huelle.querySelector('#tb'), weg = huelle.querySelector('#tWeg');
  const rechne = () => {
    huelle.querySelectorAll('#tM button').forEach((b) => b.classList.toggle('aktiv', b.dataset.m === z.modus));
    const zwei = z.modus === 'div' || z.modus === 'horner';
    huelle.querySelector('#tBw').style.display = zwei ? '' : 'none';
    huelle.querySelector('#tLa').textContent = z.modus === 'div' ? 'Dividend' : z.modus === 'horner' ? 'f(x)' : 'Term';
    huelle.querySelector('#tLb').textContent = z.modus === 'div' ? 'Divisor' : 'Stelle x₀';
    eb.value !== (z.modus === 'horner' ? z.x : z.b) && (eb.value = z.modus === 'horner' ? z.x : z.b);
    ea.classList.remove('fehler'); eb.classList.remove('fehler');
    try {
      let r;
      if (z.modus === 'aus') r = ausmultiplizieren(z.a);
      else if (z.modus === 'fakt') { r = faktorisiere(poly(z.a).p); if (r.fehler) throw new Error(r.fehler); }
      else if (z.modus === 'div') r = polynomdivision(z.a, z.b);
      else r = horner(z.a, z.x);
      weg.innerHTML = `${schritteHtml(r.schritte)}${ergebnisHtml(r.art, r.text, r.tex)}`;
    } catch (e) {
      ea.classList.add('fehler');
      weg.innerHTML = `<p class="rw-leer">${e.message}</p>`;
    }
    sichern();
  };
  const fuelle = () => { ea.value = z.a; eb.value = z.modus === 'horner' ? z.x : z.b; rechne(); };
  ea.addEventListener('input', () => { z.a = ea.value; rechne(); });
  eb.addEventListener('input', () => { if (z.modus === 'horner') z.x = eb.value; else z.b = eb.value; rechne(); });
  huelle.querySelector('#tM').addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (!b) return; z.modus = b.dataset.m; const bsp = BEISPIELE[z.modus][0]; if (Array.isArray(bsp)) { z.a = bsp[0]; if (z.modus === 'div') z.b = bsp[1]; else z.x = bsp[1]; } else z.a = bsp; fuelle(); });
  huelle.querySelector('#tLeer').onclick = () => { z.a = ''; if (z.modus === 'div') z.b = ''; else if (z.modus === 'horner') z.x = ''; fuelle(); ea.focus(); };
  huelle.querySelector('#tBsp').onclick = () => {
    const l = BEISPIELE[z.modus]; const b = l[Math.floor(Math.random() * l.length)];
    if (Array.isArray(b)) { z.a = b[0]; if (z.modus === 'div') z.b = b[1]; else z.x = b[1]; } else z.a = b;
    fuelle();
  };
  fuelle();
  return () => {};
}
