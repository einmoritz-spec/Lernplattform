// Ungleichungen: linear mit Äquivalenzumformungen (Zeichen dreht sich bei negativen Faktoren),
// sonst über die zugehörige Gleichung und eine Vorzeichentabelle

import { Bruch, kgV } from '../../core/bruch.js';
import { MPoly, alsPoly, polyTex, tex, echteVariablen, kinder, mitVariable, wertZahl, enthaelt, REL_TEX, EingabeFehler } from '../../core/symbolik.js';
import { ausMPoly } from '../../core/faktor.js';
import { dezTex } from '../gemeinsam.js';
import { schritt as termSchritt } from './vereinfachen.js';
import { loeseGleichung } from './gleichung.js';
import { loesePoly } from './polygleichung.js';
import { nurImWinkel } from './trig.js';
import { nullstellenNumerisch } from '../../core/loesen.js';

const DREH = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
const erfuellt = (rel, d) => (rel === '<' ? d < -1e-12 : rel === '>' ? d > 1e-12 : rel === '≤' ? d <= 1e-12 : d >= -1e-12);
const ohneKl = (k) => (k.t === 'kl' ? ohneKl(k.a) : k);

// Intervalle als TeX
function ivTex(iv) {
  if (iv.punkt) return `\\{${iv.loT}\\}`;
  const l = iv.lo === -Infinity ? '\\left]-\\infty' : `\\left${iv.loIn ? '[' : ']'}${iv.loT}`;
  const r = iv.hi === Infinity ? '\\infty\\right[' : `${iv.hiT}\\right${iv.hiIn ? ']' : '['}`;
  return `${l};\\,${r}`;
}
const mengeTex = (ivs) => (!ivs.length ? '\\mathbb{L} = \\{\\,\\}' : ivs.length === 1 && ivs[0].lo === -Infinity && ivs[0].hi === Infinity ? '\\mathbb{L} = \\mathbb{R}' : `\\mathbb{L} = ${ivs.map(ivTex).join(' \\cup ')}`);

export function loeseUngleichung(baum, opt = {}) {
  const vars = echteVariablen(baum);
  if (vars.length !== 1) throw new EingabeFehler('Ungleichungen bitte mit genau einer Variablen.');
  const v = vars[0];
  const schritte = [{ titel: 'Ungleichung', tex: tex(baum) }];
  const PL = alsPoly(baum.l), PR = alsPoly(baum.r);
  if (PL && PR && PL.sub(PR).grad(v) === 1) return linear(baum, v, schritte);
  return mitTabelle(baum, v, schritte, opt);
}

// ---------- linear ----------
function linear(baum, v, schritte) {
  let rel = baum.rel;
  let L = baum.l, R = baum.r;
  for (let i = 0; i < 40; i++) {
    const sl = termSchritt(L), sr = termSchritt(R);
    if (!sl && !sr) break;
    if (sl) L = sl.knoten;
    if (sr) R = sr.knoten;
    schritte.push({ titel: sl && sr ? (sl.titel === sr.titel ? sl.titel : `${sl.titel} (links), ${sr.titel} (rechts)`) : `${(sl || sr).titel} (${sl ? 'links' : 'rechts'})`, zeilen: [...(sl ? sl.zeilen : []), ...(sr ? sr.zeilen : [])], tex: `${tex(L)} ${REL_TEX[rel]} ${tex(R)}` });
  }
  let PL = alsPoly(L), PR = alsPoly(R);
  const glP = () => `${polyTex(PL)} ${REL_TEX[rel]} ${polyTex(PR)}`;
  const mono = (c, x) => (c.eq(1) ? x : c.eq(-1) ? `-${x}` : `${c.tex()}${x}`);
  const hn = [...PL.terme, ...PR.terme].reduce((m, t) => kgV(m, t.c.n), 1);
  if (hn > 1) { PL = PL.skal(hn); PR = PR.skal(hn); schritte.push({ titel: 'Mit dem Hauptnenner multiplizieren', op: `\\cdot ${hn}`, zeilen: [`Mit der positiven Zahl ${hn} malnehmen – das Zeichen bleibt.`], tex: glP() }); }
  let a = PL.koef(v, 1), b = PL.koef(v, 0), c = PR.koef(v, 1), d = PR.koef(v, 0);
  const hoch = new MPoly(PR.terme.filter((t) => (t.e[v] || 0) >= 2));
  if (!hoch.null) { PL = PL.sub(hoch); PR = PR.sub(hoch); schritte.push({ titel: 'Gleiche Potenzen abziehen', op: `- ${polyTex(hoch)}`, tex: glP() }); }
  if (!c.null) {
    const vm = MPoly.variable(v).skal(c);
    PL = PL.sub(vm); PR = PR.sub(vm); a = a.sub(c);
    schritte.push({ titel: 'Variable auf eine Seite bringen', op: c.vz > 0 ? `- ${mono(c, v)}` : `+ ${mono(c.abs(), v)}`, zeilen: ['Addieren und Subtrahieren ändern das Ungleichheitszeichen nicht.'], tex: glP() });
  }
  if (!b.null) {
    PL = PL.sub(MPoly.zahl(b)); PR = PR.sub(MPoly.zahl(b)); d = d.sub(b);
    schritte.push({ titel: 'Zahl auf die andere Seite bringen', op: b.vz > 0 ? `- ${b.tex()}` : `+ ${b.abs().tex()}`, tex: glP() });
  }
  if (!a.eq(1)) {
    const neg = a.vz < 0;
    PL = PL.skal(new Bruch(1).div(a)); PR = PR.skal(new Bruch(1).div(a));
    if (neg) rel = DREH[rel];
    schritte.push({ titel: neg ? 'Durch eine negative Zahl teilen' : 'Durch den Faktor teilen', op: `: ${a.vz < 0 || !a.ganz ? `\\left(${a.tex()}\\right)` : a.tex()}`, zeilen: neg ? ['Achtung: Beim Multiplizieren oder Teilen mit einer negativen Zahl dreht sich das Ungleichheitszeichen um!'] : ['Teilen durch eine positive Zahl – das Zeichen bleibt.'], tex: glP() });
  }
  const g = d.div(a), gT = g.tex();
  const iv = rel === '<' ? { lo: -Infinity, hi: g.wert, hiT: gT } : rel === '≤' ? { lo: -Infinity, hi: g.wert, hiT: gT, hiIn: true } : rel === '>' ? { lo: g.wert, loT: gT, hi: Infinity } : { lo: g.wert, loT: gT, loIn: true, hi: Infinity };
  return { schritte, typ: 'ungleichung', merk: 'ungleichung', variable: v, loesungen: [], art: 'unendlich', text: 'Lösungsmenge', tex: `${v} ${REL_TEX[rel]} ${gT}\\qquad ${mengeTex([iv])}`, intervalle: [iv] };
}

// ---------- allgemein: Grenzstellen + Vorzeichentabelle ----------
function winkel(x, grad) {
  if (grad) return Math.abs(x - Math.round(x)) < 1e-6 ? `${Math.round(x)}^\\circ` : `${dezTex(x, 2)}^\\circ`;
  const q = x / Math.PI;
  for (let n = 1; n <= 12; n++) {
    const z = Math.round(q * n);
    if (Math.abs(q * n - z) < 1e-7) return z === 0 ? '0' : n === 1 ? `${z === 1 ? '' : z}\\pi` : `\\frac{${z === 1 ? '' : z}\\pi}{${n}}`;
  }
  return dezTex(x, 4);
}

function luecken(baum, v, grad) {
  // Stellen, an denen ein Nenner 0 wird oder ein Wurzel-/Logarithmus-Argument das Vorzeichen wechselt
  const stellen = [];
  const rek = (k) => {
    let p = null;
    if (k.t === 'div' && mitVariable(k.n)) p = alsPoly(k.n);
    if (k.t === 'fn' && ['sqrt', 'ln', 'lg', 'log', 'abs'].includes(k.n) && mitVariable(k.a)) p = alsPoly(k.a);
    if (k.t === 'pow' && mitVariable(k.a) && !mitVariable(k.b) && !(alsPoly(k.b)?.wert.ganz)) p = alsPoly(k.a);
    if (p && p.grad(v) >= 1) loesePoly(ausMPoly(p, v)).loesungen.forEach((l) => stellen.push({ ...l, luecke: true }));
    // Polstellen des Tangens: dort ist der Kosinus 0
    if (k.t === 'fn' && k.n === 'tan' && mitVariable(k.a)) {
      const ende = grad ? 360 : 2 * Math.PI;
      const c = (x) => { const u = wertZahl(k.a, { [v]: x }); return Math.cos(grad ? (u * Math.PI) / 180 : u); };
      nullstellenNumerisch(c, 0, ende, 7200).forEach((x) => stellen.push({ wert: x, tex: winkel(x, grad), luecke: true, pol: true }));
    }
    kinder(k).forEach(rek);
  };
  rek(baum);
  return stellen;
}

function mitTabelle(baum, v, schritte, opt) {
  const rel = baum.rel;
  const gl = { t: 'gl', l: baum.l, r: baum.r };
  let res;
  const grad = opt.winkel === 'grad';
  // Bei Winkelfunktionen wiederholt sich alles: nur eine Runde betrachten
  const rund = enthaelt(baum, (k) => k.t === 'fn' && ['sin', 'cos', 'tan'].includes(k.n) && mitVariable(k.a)) && nurImWinkel(baum);
  const umlauf = grad ? 360 : 2 * Math.PI;
  if (rund) schritte.push({ titel: 'Bereich festlegen', zeilen: [`Winkelfunktionen wiederholen sich. Untersucht wird eine Runde: \\(${grad ? '0^\\circ \\le ' + v + ' < 360^\\circ' : '0 \\le ' + v + ' < 2\\pi'}\\).`] });
  try { res = loeseGleichung(gl, { ...opt, grund: 'R', bereich: 'intervall' }); } catch (e) { throw new EingabeFehler(`Die zugehörige Gleichung kann der Löser nicht lösen: ${e.message}`); }
  if (res.typ === 'formel') throw new EingabeFehler('Ungleichungen bitte mit genau einer Variablen.');
  schritte.push({ titel: 'Zugehörige Gleichung', zeilen: ['Zuerst die Gleichung lösen. Nur an diesen Stellen (und wo ein Term nicht definiert ist) kann sich ändern, ob die Ungleichung stimmt.'], tex: `${tex(baum.l)} = ${tex(baum.r)}` });
  schritte.push(...res.schritte.slice(1).map((s) => ({ ...s, titel: s.titel })));
  schritte.push({ titel: 'Nullstellen der Gleichung', tex: res.tex });
  const f = (x) => { try { const l = wertZahl(baum.l, { [v]: x, __grad: grad }), r = wertZahl(baum.r, { [v]: x, __grad: grad }); return Number.isFinite(l) && Number.isFinite(r) ? l - r : NaN; } catch { return NaN; } };
  const raender = (res.bereiche || []).flatMap((b) => [b.lo, b.hi].filter(Boolean).map((g) => ({ wert: g.w, tex: g.t })));
  let krit = [...(res.loesungen || []), ...raender, ...luecken(baum, v, grad)].filter((k) => Number.isFinite(k.wert)).sort((a, b) => a.wert - b.wert).filter((k, i, l) => i === 0 || Math.abs(k.wert - l[i - 1].wert) > 1e-7);
  if (rund) krit = [{ wert: 0, tex: '0' + (grad ? '^\\circ' : '') }, ...krit.filter((k) => k.wert > 1e-7 && k.wert < umlauf - 1e-7), { wert: umlauf, tex: grad ? '360^\\circ' : '2\\pi' }];
  // Intervalle und Testwerte
  const grenzen = [-Infinity, ...krit.map((k) => k.wert), Infinity];
  const teile = [];
  for (let i = 0; i < grenzen.length - 1; i++) {
    const lo = grenzen[i], hi = grenzen[i + 1];
    const t = lo === -Infinity ? (hi === Infinity ? 0 : Math.floor(hi) - 1) : hi === Infinity ? Math.ceil(lo) + 1 : (Number.isInteger(Math.round((lo + hi) / 2)) && Math.round((lo + hi) / 2) > lo && Math.round((lo + hi) / 2) < hi ? Math.round((lo + hi) / 2) : (lo + hi) / 2);
    const d = f(t);
    teile.push({ lo, hi, loK: krit[i - 1] ?? krit[i - 1], t, d, ok: Number.isFinite(d) && erfuellt(rel, d), i });
  }
  const punkte = krit.map((k) => { let d = f(k.wert); if (Math.abs(d) < 1e-9) d = 0; return { k, d, ok: !k.pol && Number.isFinite(d) && erfuellt(rel, d) }; });
  if (rund) { teile[0].ok = false; teile[teile.length - 1].ok = false; punkte[punkte.length - 1].ok = false; }
  const spalten = rund ? teile.slice(1, -1) : teile;
  // Tabelle
  const kopfAlle = teile.map((t, i) => (t.lo === -Infinity && t.hi === Infinity ? '\\mathbb{R}' : `${t.lo === -Infinity ? '-\\infty' : krit[i - 1].tex.replace('\\approx ', '')} \\;\\text{bis}\\; ${t.hi === Infinity ? '\\infty' : krit[i].tex.replace('\\approx ', '')}`));
  const fmt = (x) => (Number.isInteger(x) ? String(x).replace('-', '-') : dezTex(x, 2));
  const kopf = rund ? kopfAlle.slice(1, -1) : kopfAlle;
  const tab = `\\begin{array}{l|${'c'.repeat(spalten.length)}} \\text{Bereich} & ${kopf.join(' & ')} \\\\ \\hline \\text{Testwert} & ${spalten.map((t) => `${v} = ${fmt(t.t)}`).join(' & ')} \\\\ \\text{erfüllt?} & ${spalten.map((t) => (Number.isFinite(t.d) ? (t.ok ? '\\checkmark' : '\\times') : '\\text{n. def.}')).join(' & ')} \\end{array}`;
  schritte.push({ titel: 'Testwerte einsetzen', zeilen: ['In jedem Bereich eine Zahl einsetzen: Stimmt die Ungleichung dort, gilt sie im ganzen Bereich.', ...(rel === '≤' || rel === '≥' ? ['Die Grenzstellen selbst gehören dazu, weil auch „gleich“ erlaubt ist (außer an Definitionslücken).'] : ['Die Grenzstellen selbst gehören nicht dazu, weil „gleich“ nicht erlaubt ist.'])], tex: tab });
  // Lösungsmenge: Folge aus Bereichen und Grenzpunkten, zusammenhängende erfüllte Stücke verschmelzen
  const stuecke = [];
  teile.forEach((t, i) => { stuecke.push({ art: 'b', i, ok: t.ok }); if (i < krit.length) stuecke.push({ art: 'p', i, ok: punkte[i].ok }); });
  const saubere = [];
  let lauf = [];
  const ende = () => {
    if (!lauf.length) return;
    const a0 = lauf[0], z = lauf[lauf.length - 1];
    const kT = (i) => krit[i].tex.replace('\\approx ', '');
    if (lauf.length === 1 && a0.art === 'p') saubere.push({ punkt: true, lo: krit[a0.i].wert, loT: kT(a0.i) });
    else {
      const iv = {};
      if (a0.art === 'p') Object.assign(iv, { lo: krit[a0.i].wert, loT: kT(a0.i), loIn: true });
      else Object.assign(iv, a0.i === 0 ? { lo: -Infinity } : { lo: krit[a0.i - 1].wert, loT: kT(a0.i - 1), loIn: false });
      if (z.art === 'p') Object.assign(iv, { hi: krit[z.i].wert, hiT: kT(z.i), hiIn: true });
      else Object.assign(iv, z.i >= krit.length ? { hi: Infinity } : { hi: krit[z.i].wert, hiT: kT(z.i), hiIn: false });
      saubere.push(iv);
    }
    lauf = [];
  };
  stuecke.forEach((st) => { if (st.ok) lauf.push(st); else ende(); });
  ende();
  const naeh = krit.some((k) => k.tex.includes('approx'));
  return { schritte, typ: 'ungleichung', merk: 'ungleichung', variable: v, loesungen: [], art: saubere.length ? 'unendlich' : 'keine', text: saubere.length ? `Lösungsmenge${naeh ? ' (gerundet)' : ''}` : 'Keine Lösung', tex: mengeTex(saubere), intervalle: saubere };
}
