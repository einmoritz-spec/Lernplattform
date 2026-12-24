// „Selbst versuchen“: Der Schüler schreibt den nächsten Schritt, die App prüft, ob er gleichwertig ist.

import { einlesen, alsPoly, ausPoly, polyTex, tex, echteVariablen, nennerMitVariable, wertZahl, setzeDezimal, EingabeFehler } from '../../core/symbolik.js';
import { mitWarum, warumVon } from './warum.js';
import { Bruch } from '../../core/bruch.js';
import { texZuEingabe } from '../../core/texzueingabe.js';
import { loeseGleichung, standardZiel } from './gleichung.js';
import { vereinfache } from './vereinfachen.js';
import { vereinfacheBruchterm } from './bruchterm.js';
import { vereinfachePotenzterm, brauchtPotenzterm } from './potenzterm.js';
import { diagnose } from './fehler.js';

const fast = (a, b) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
const ohneKl = (k) => (k.t === 'kl' ? ohneKl(k.a) : k);

// Eingabe in Teile zerlegen: „x = 2; x = 3“, „x = 2 oder x = 3“, auch „x1 = 2, x2 = 3“, „x = ±3“ und „L = {2; 3}“
export function teile(text, v = 'x') {
  let t = String(text).trim();
  // Umformung hinter dem Strich („2x + 4 = 10 | −4“) weglassen; Betragsstriche stehen immer paarweise
  if ((t.match(/\|/g) || []).length % 2 === 1 && /[=<>≤≥].*\|/.test(t)) t = t.slice(0, t.lastIndexOf('|')).trim();
  const menge = /^(?:L|𝕃)\s*=\s*\{(.+)\}$/.exec(t);
  if (menge) t = menge[1].split(/;|,\s+/).map((x) => `${v} = ${x}`).join('; ');
  t = t.replace(/([a-zA-Z])\s*(?:_\s*\{?[1-4]\}?|[1-4₁₂₃₄]|_?\{?1[,/]2\}?)\s*=/g, '$1 =').replace(/,\s*(?=[a-zA-Z]\s*[=<>≤≥])/g, '; ').replace(/\+\/-|\+-/g, '±');
  return t.split(/;|\boder\b|\bund\b(?=\s*[a-zA-Z]\s*=)|∨|\|\|/).map((x) => x.trim()).filter(Boolean)
    .flatMap((x) => (x.split('±').length === 2 ? [x.replace('±', '+'), x.replace('±', '-')].map((y) => y.replace(/=\s*\+/, '= ')) : [x]));
}

// Art der Aufgabe
export function aufgabenArt(baum) {
  if (baum.t !== 'gl') return 'term';
  return baum.rel ? 'ungleichung' : 'gleichung';
}

// Lösungsmenge (für Vergleiche)
function menge(baum, opt) {
  const l = ohneKl(baum.l), r = ohneKl(baum.r);
  const vs = echteVariablen(baum);
  if (!vs.length) { const d = wertZahl(baum.l, { __grad: opt.winkel === 'grad' }) - wertZahl(baum.r, { __grad: opt.winkel === 'grad' }); return { art: Math.abs(d) < 1e-9 ? 'unendlich' : 'keine', werte: [] }; }
  if (vs.length === 1 && ((l.t === 'v' && !echteVariablen(r).length) || (r.t === 'v' && !echteVariablen(l).length))) {
    const w = wertZahl(l.t === 'v' ? r : l, { __grad: opt.winkel === 'grad' });
    if (Number.isFinite(w)) return { art: 'eindeutig', werte: [w] };
  }
  const res = loeseGleichung(baum, { ...opt, bereich: 'intervall' });
  if (res.typ === 'formel') throw new EingabeFehler('Für Formeln gibt es diesen Modus noch nicht.');
  return { art: res.art, werte: (res.loesungen || []).map((x) => x.wert).sort((a, b) => a - b), r: res };
}
const gleicheMenge = (a, b) => a.art === b.art && a.werte.length === b.werte.length && a.werte.every((x, i) => fast(x, b.werte[i]));

// Kette wie „-2 < x < 2“ in zwei Ungleichungen (beide müssen gelten)
const REL = /(<=|>=|≤|≥|<|>)/;
function kette(text) {
  const t = text.split(REL);
  if (t.length !== 5) return null;
  return [einlesen(`${t[0]} ${t[1]} ${t[2]}`), einlesen(`${t[2]} ${t[3]} ${t[4]}`)];
}

// Wahrheitswert einer Ungleichung an Stellen
const wahr = (baum, v, x, grad) => {
  try {
    const d = wertZahl(baum.l, { [v]: x, __grad: grad }) - wertZahl(baum.r, { [v]: x, __grad: grad });
    if (!Number.isFinite(d)) return false;
    return baum.rel === '<' ? d < -1e-12 : baum.rel === '>' ? d > 1e-12 : baum.rel === '≤' ? d <= 1e-12 : d >= -1e-12;
  } catch { return false; }
};

// Fertig?  Gleichung: nur noch „x = Zahl“, Term: vereinfachte Form, Ungleichung: „x < Zahl“
function istLoesungsform(baum, v) {
  const l = ohneKl(baum.l), r = ohneKl(baum.r);
  const zahl = (k) => !echteVariablen(k).length;
  return (l.t === 'v' && l.n === v && zahl(r)) || (r.t === 'v' && r.n === v && zahl(l)) || (!echteVariablen(baum).length);
}

// Prüft einen Schritt.  aufgabe: Text der Aufgabe, vorher: zuletzt akzeptierter Text, eingabe: neuer Text
export function pruefe(aufgabe, vorher, eingabe, opt = {}) {
  const A = einlesen(aufgabe);
  const art = aufgabenArt(A);
  const grad = opt.winkel === 'grad';
  let stuecke = teile(eingabe, echteVariablen(A)[0]);
  if (!stuecke.length) return { ok: false, meldung: 'Bitte etwas eingeben.' };
  const LEER = /^(keine(\s+(lösung(en)?|loesung(en)?|lsg\.?))?|nicht\s+lösbar|l\s*=\s*\{\s*\}|\{\s*\}|∅|l\s*=\s*∅)$/i;
  const ALLE = /^(alle(\s+(zahlen|x))?|unendlich(\s+viele)?(\s+(lösungen|loesungen))?|l\s*=\s*(r|ℝ|q|z|n))$/i;
  if (art !== 'term' && stuecke.length === 1 && ALLE.test(stuecke[0])) {
    const r = loeseGleichung(A, { ...opt, bereich: 'intervall' });
    const immer = r.art === 'unendlich' && (art !== 'ungleichung' || r.tex.endsWith('\\mathbb{R}'));
    return immer ? { ok: true, fertig: true, meldung: 'Geschafft! Jede Zahl ist eine Lösung.' } : { ok: false, meldung: 'Nicht jede Zahl ist eine Lösung. Rechne weiter.' };
  }
  if (stuecke.some((t) => LEER.test(t))) {
    if (art === 'term') return { ok: false, meldung: 'Hier ist ein Term gesucht.' };
    if (stuecke.length > 1) return { ok: false, meldung: '„Keine Lösung“ steht allein.' };
    const r = loeseGleichung(A, { ...opt, bereich: 'intervall' });
    return r.art === 'keine' ? { ok: true, fertig: true, meldung: 'Geschafft – die Gleichung hat wirklich keine Lösung!' } : { ok: false, meldung: 'Doch, es gibt Lösungen – rechne weiter.' };
  }
  setzeDezimal(/\d[.,]\d/.test(`${aufgabe} ${eingabe}`));
  let baeume;
  const ketten = [];
  try {
    baeume = stuecke.map((t, i) => { const k = art === 'ungleichung' ? kette(t) : null; if (k) { ketten[i] = k; return k[0]; } return einlesen(t); });
  } catch (e) { return { ok: false, meldung: e.message }; }
  const fremd = [...new Set(baeume.flatMap((b) => echteVariablen(b)).filter((x) => !echteVariablen(A).includes(x)))];
  if (fremd.length && echteVariablen(A).length === 1) {
    const r = substitution(A, baeume, fremd, opt, art, eingabe);
    if (r) return r;
    return { ok: false, meldung: `Bleib bei \\(${echteVariablen(A).join(', ')}\\) – eine neue Variable \\(${fremd[0]}\\) kann ich hier nur als Substitution prüfen, z. B. \\(z = ${echteVariablen(A)[0]}^2\\).` };
  }
  if (art === 'gleichung' && echteVariablen(A).length >= 2) return pruefeFormel(A, baeume, opt);
  if (art === 'term') {
    if (baeume.length > 1 || baeume[0].t === 'gl') return { ok: false, meldung: 'Hier ist ein Term gesucht – ohne Gleichheitszeichen.' };
    const B = baeume[0];
    const pa = alsPoly(A), pb = alsPoly(B);
    let gleich;
    if (pa && pb) gleich = pa.gleich(pb);
    else {
      const vs = [...new Set([...echteVariablen(A), ...echteVariablen(B)])];
      let verglichen = 0;
      gleich = [0.37, 1.73, -2.41, 3.9, 0.83].every((x) => {
        const env = Object.fromEntries(vs.map((v, i) => [v, x + i * 0.61])); const a = wertZahl(A, env), b = wertZahl(B, env);
        if (!Number.isFinite(a) && brauchtPotenzterm(A)) return true; // z. B. √x für negative x nicht definiert
        verglichen++;
        return (!Number.isFinite(a) && !Number.isFinite(b)) || fast(a, b);
      }) && verglichen >= 2;
    }
    if (!gleich) {
      const vs = echteVariablen(A);
      let zusatz = '';
      if (vs.length === 1 && pa && pb) { const x = 2; const a = pa.auswerten({ [vs[0]]: x }), b = pb.auswerten({ [vs[0]]: x }); zusatz = ` Probe mit \\(${vs[0]} = 2\\): Dein Term ergibt \\(${fmt(b)}\\), richtig wäre \\(${fmt(a)}\\).`; if (pa.neg().gleich(pb)) zusatz = ' Dein Term hat genau das umgekehrte Vorzeichen – prüfe die Minusklammern.'; }
      return { ok: false, meldung: `Der Term hat einen anderen Wert als vorher.${zusatz}` };
    }
    let fertig = false;
    if (!(pa && pb) && nennerMitVariable(A).length) {
      try {
        const ref = vereinfacheBruchterm(A).tex.split('=').map((x) => x.replace(/\s/g, ''));
        fertig = ref.includes(tex(B).replace(/\s/g, ''));
      } catch { fertig = false; }
    }
    if (!(pa && pb) && (brauchtPotenzterm(A) || brauchtPotenzterm(B) || nennerMitVariable(A).length)) {
      try {
        const ziel = vereinfachePotenzterm(A).ergebnisTex.replace(/\s/g, '');
        const rb = vereinfachePotenzterm(B);
        fertig = fertig || tex(B).replace(/\s/g, '') === ziel || (!rb.geaendert && rb.ergebnisTex.replace(/\s/g, '') === ziel);
      } catch { /* bleibt */ }
    }
    if (pa && pb) { const ziel = tex(ausPoly(pa)); fertig = tex(B) === ziel || (tex(B).replace(/\s/g, '').length <= ziel.replace(/\s/g, '').length && !/\\left\(/.test(tex(B)) && pb.terme.length === pa.terme.length); }
    return { ok: true, fertig, meldung: fertig ? 'Fertig vereinfacht!' : 'Richtig umgeformt.' };
  }
  if (baeume.some((b) => b.t !== 'gl')) return { ok: false, meldung: art === 'gleichung' ? 'Schreibe eine Gleichung, z. B. 2x = 6.' : 'Schreibe eine Ungleichung, z. B. x < 3.' };
  const v = echteVariablen(A)[0];
  if (art === 'ungleichung') {
    if (baeume.some((b) => !b.rel && !istLoesungsform(b, v))) return { ok: false, meldung: 'Hier ist eine Ungleichung gesucht (<, >, ≤, ≥).' };
    const ref = loeseGleichung(A, opt);
    const pts = [];
    for (let x = -30; x <= 30; x += 0.173) pts.push(x);
    (ref.intervalle || []).forEach((iv) => [iv.lo, iv.hi].filter(Number.isFinite).forEach((g) => pts.push(g, g - 1e-6, g + 1e-6)));
    const istWahr = (x) => baeume.some((b, i) => (ketten[i] ? ketten[i].every((k) => wahr(k, v, x, grad)) : b.rel ? wahr(b, v, x, grad) : false));
    const sollWahr = (x) => wahr(A, v, x, grad);
    const falsch = pts.filter((x) => istWahr(x) !== sollWahr(x));
    if (falsch.length) {
      const umgedreht = pts.filter((x) => !(ref.intervalle || []).some((iv) => fast(iv.lo, x) || fast(iv.hi, x))).every((x) => istWahr(x) !== sollWahr(x));
      return { ok: false, meldung: umgedreht ? 'Genau verkehrt herum: Hast du beim Teilen oder Malnehmen mit einer negativen Zahl vergessen, das Zeichen umzudrehen?' : `Die Lösungsmenge stimmt nicht mehr, z. B. bei \\(${v} = ${fmt(falsch[0])}\\).` };
    }
    const fertig = baeume.every((b, i) => (ketten[i] ? ketten[i].every((k) => !echteVariablen(k.l).length || !echteVariablen(k.r).length) : (() => { const l = ohneKl(b.l), r = ohneKl(b.r); return (l.t === 'v' && l.n === v && !echteVariablen(b.r).length) || (r.t === 'v' && r.n === v && !echteVariablen(b.l).length); })()));
    return { ok: true, fertig, meldung: fertig ? 'Geschafft – die Lösungsmenge ist richtig!' : 'Richtig umgeformt.' };
  }
  // Gleichung: Lösungsmengen vergleichen
  let soll, ist;
  try { soll = menge(A, opt); } catch (e) { return { ok: false, meldung: e.message }; }
  try {
    const ms = baeume.map((b) => menge(b, opt));
    if (ms.some((m) => m.art === 'unendlich' && baeume.length > 1)) return { ok: false, meldung: 'Diese Eingabe kann ich nicht prüfen.' };
    const werte = [...new Set(ms.flatMap((m) => m.werte))].sort((a, b) => a - b).filter((x, i, l) => i === 0 || !fast(x, l[i - 1]));
    ist = { art: ms.some((m) => m.art === 'unendlich') ? 'unendlich' : werte.length ? 'eindeutig' : 'keine', werte };
  } catch (e) { return { ok: false, meldung: `Das kann ich nicht prüfen: ${e.message}` }; }
  // auf zwei oder mehr Nachkommastellen gerundet gilt auch
  const kommazahl = /\d[.,]\d\d/.test(eingabe);
  const nah = (x, y) => Math.abs(x - y) <= Math.max(1e-3 * Math.max(1, Math.abs(x)), kommazahl ? 0.00501 : 0);
  const gerundet = !gleicheMenge(soll, ist) && soll.art === 'eindeutig' && ist.art === 'eindeutig' && soll.werte.length === ist.werte.length && soll.werte.every((x, i) => nah(x, ist.werte[i])) && baeume.every((b) => istLoesungsform(b, v));
  if (gerundet) return { ok: true, fertig: true, meldung: 'Geschafft – die Lösungen stimmen (gerundet)!' };
  const loesungsform = baeume.every((b) => istLoesungsform(b, v));
  const obermenge = soll.art !== 'unendlich' && ist.art === 'eindeutig' && ist.werte.length > soll.werte.length && soll.werte.every((x) => ist.werte.some((y) => fast(x, y)));
  if (obermenge && /sqrt|√|\^\s*\(?\s*\d+\s*\/|\|/.test(aufgabe)) {
    const zuviel = ist.werte.filter((y) => !soll.werte.some((x) => fast(x, y)));
    if (!loesungsform) return { ok: true, fertig: false, warnung: true, meldung: 'Richtig gerechnet. Achtung: Das war keine Äquivalenzumformung – am Ende ist eine Probe nötig.' };
    return { ok: true, fertig: false, warnung: true, meldung: `Richtig gerechnet – jetzt fehlt die Probe: \\(${v} = ${fmt(zuviel[0])}\\) erfüllt die Ausgangsgleichung nicht. Schreib nur die echten Lösungen auf.` };
  }
  if (!gleicheMenge(soll, ist)) {
    let m = 'Diese Gleichung hat andere Lösungen als die Zeile davor – im letzten Schritt steckt ein Fehler.';
    const dg = baeume.length === 1 && teile(vorher).length === 1 ? diagnose(vorher, eingabe) : null;
    const s = soll.werte, i2 = ist.werte;
    if (s.length === 1 && i2.length === 1 && fast(s[0], -i2[0])) m = 'Fast! Die Lösung hat aber das falsche Vorzeichen. Beim Bringen auf die andere Seite dreht sich das Vorzeichen um.';
    else if (i2.length > s.length && s.every((x) => i2.some((y) => fast(x, y)))) m = 'Deine Gleichung hat zusätzliche Lösungen. Das passiert z. B. beim Quadrieren – war das eine Äquivalenzumformung?';
    else if (i2.length < s.length && i2.every((x) => s.some((y) => fast(x, y)))) m = 'Dabei sind Lösungen verloren gegangen. Hast du durch einen Term mit der Variablen geteilt? Besser ausklammern.';
    else if (soll.art === 'unendlich' || ist.art === 'unendlich') m = 'Die Anzahl der Lösungen stimmt nicht mehr überein.';
    if (dg) m = dg;
    return { ok: false, meldung: m };
  }
  const fertig = loesungsform && (soll.art !== 'eindeutig' || baeume.length === soll.werte.length);
  return { ok: true, fertig, meldung: fertig ? (soll.art === 'unendlich' ? 'Geschafft – die Aussage ist immer wahr, jede Zahl ist Lösung!' : soll.art === 'keine' ? 'Geschafft – die Aussage ist falsch, es gibt keine Lösung!' : 'Geschafft – alle Lösungen stimmen!') : 'Richtig umgeformt.' };
}

// ---------- Substitution (z. B. z = x²) ----------
const nurVar = (b, s) => echteVariablen(b).every((x) => x === s);
function substitution(A, baeume, fremd, opt, art, eingabe) {
  if (art !== 'gleichung' || fremd.length !== 1 || baeume.some((b) => b.t !== 'gl' || b.rel)) return null;
  const s = fremd[0], v = echteVariablen(A)[0], sub = opt.subst;
  // Festlegung  z = g(x)
  if (baeume.length === 1) {
    const b = baeume[0], l = ohneKl(b.l), r = ohneKl(b.r);
    const def = l.t === 'v' && l.n === s && echteVariablen(r).length && echteVariablen(r).every((x) => x === v) ? r : r.t === 'v' && r.n === s && echteVariablen(l).length && echteVariablen(l).every((x) => x === v) ? l : null;
    if (def) return { ok: true, fertig: false, subst: { n: s, defText: eingabe.split('=')[def === r ? 1 : 0].trim(), letzte: null }, meldung: `Substitution festgelegt. Schreibe jetzt die ganze Gleichung mit \\(${s}\\) statt \\(${tex(def)}\\) auf.` };
  }
  if (!sub || sub.n !== s) return { ok: false, meldung: `Substitution: Lege zuerst fest, was \\(${s}\\) sein soll, z. B. \\(${s} = ${v}^2\\).` };
  if (baeume.some((b) => !nurVar(b, s))) return { ok: false, meldung: `Schreibe die Gleichung nur mit \\(${s}\\) – ohne \\(${v}\\).` };
  const g = (() => { try { return einlesen(sub.defText); } catch { return null; } })();
  const grad = opt.winkel === 'grad';
  if (!sub.letzte) {
    if (baeume.length > 1 || !g) return { ok: false, meldung: 'Schreibe zuerst die Gleichung mit der neuen Variablen auf.' };
    const b = baeume[0];
    const paare = [0.37, 1.21, -0.83, 1.9, -1.4, 0.55, 2.3].map((x) => {
      const dA = wertZahl(A.l, { [v]: x, __grad: grad }) - wertZahl(A.r, { [v]: x, __grad: grad });
      const z = wertZahl(g, { [v]: x, __grad: grad });
      const dE = wertZahl(b.l, { [s]: z, __grad: grad }) - wertZahl(b.r, { [s]: z, __grad: grad });
      return [dA, dE];
    });
    const [a0, e0] = paare.find(([a]) => Math.abs(a) > 1e-9) || [0, 0];
    const passt = Number.isFinite(a0) && Math.abs(e0) > 1e-12 && paare.every(([a, e]) => Number.isFinite(a) && Number.isFinite(e) && fast(a * e0, e * a0));
    if (!passt) return { ok: false, meldung: `Diese Gleichung passt nicht zur Aufgabe. Ersetze überall \\(${tex(g)}\\) durch \\(${s}\\) und lass den Rest unverändert.` };
    return { ok: true, fertig: false, subst: sub, neuLetzte: true, meldung: 'Richtig substituiert.' };
  }
  // spätere Schritte in z: Lösungsmenge gegen die vorige Zeile in z vergleichen
  let soll, ist;
  try { soll = menge(einlesen(sub.letzte), opt); ist = baeume.map((b) => menge(b, opt)); } catch (e) { return { ok: false, meldung: `Das kann ich nicht prüfen: ${e.message}` }; }
  const werte = [...new Set(ist.flatMap((m) => m.werte))].sort((a, b) => a - b).filter((x, i, l) => i === 0 || !fast(x, l[i - 1]));
  const imen = { art: ist.some((m) => m.art === 'unendlich') ? 'unendlich' : werte.length ? 'eindeutig' : 'keine', werte };
  if (!gleicheMenge(soll, imen)) {
    const dg = baeume.length === 1 ? diagnose(sub.letzte, eingabe) : null;
    return { ok: false, meldung: dg || `Diese Gleichung hat andere Lösungen als die Zeile davor (in \\(${s}\\)).` };
  }
  return { ok: true, fertig: false, neuLetzte: true, subst: sub, meldung: `Richtig. Vergiss am Ende die Rücksubstitution nicht: \\(${s}\\) wieder durch \\(${tex(g)}\\) ersetzen.` };
}

// ---------- Formeln umstellen: gleichwertig, wenn die Lösungen nach der Zielvariablen übereinstimmen ----------
function wurzelnNach(baum, nach, env, grad) {
  const f = (t) => { try { return wertZahl(baum.l, { ...env, [nach]: t, __grad: grad }) - wertZahl(baum.r, { ...env, [nach]: t, __grad: grad }); } catch { return NaN; } };
  const r = [];
  let a = -12, fa = f(a);
  for (let i = 1; i <= 480; i++) {
    const b = -12 + i * 0.05, fb = f(b);
    if (Number.isFinite(fa) && Number.isFinite(fb) && fa * fb < 0) {
      let lo = a, hi = b, flo = fa;
      for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2, fm = f(m); if (flo * fm <= 0) hi = m; else { lo = m; flo = fm; } }
      const x = (lo + hi) / 2;
      if (Math.abs(f(x)) < 1e-4 * (1 + Math.abs(fa) + Math.abs(fb))) r.push(x);
    } else if (Number.isFinite(fa) && Math.abs(fa) < 1e-12) r.push(a);
    a = b; fa = fb;
  }
  return r;
}
function pruefeFormel(A, baeume, opt) {
  if (baeume.length !== 1 || baeume[0].t !== 'gl' || baeume[0].rel) return { ok: false, meldung: 'Schreibe eine Gleichung, z. B. r^2 = A/pi.' };
  const B = baeume[0], vars = echteVariablen(A);
  const nach = opt.nach && vars.includes(opt.nach) ? opt.nach : standardZiel(A);
  if (echteVariablen(B).some((x) => !vars.includes(x))) return { ok: false, meldung: 'Es sind nur die Variablen der Formel erlaubt.' };
  const grad = opt.winkel === 'grad';
  const andere = vars.filter((x) => x !== nach);
  const env = (k) => Object.fromEntries(andere.map((x, i) => [x, 0.7 + ((k * 7 + i * 3) % 11) * 0.31]));
  let proben = 0;
  for (let k = 0; k < 9; k++) {
    const e = env(k);
    const wa = wurzelnNach(A, nach, e, grad), wb = wurzelnNach(B, nach, e, grad);
    proben += wa.length + wb.length;
    const dB = (t) => wertZahl(B.l, { ...e, [nach]: t, __grad: grad }) - wertZahl(B.r, { ...e, [nach]: t, __grad: grad });
    const dA = (t) => wertZahl(A.l, { ...e, [nach]: t, __grad: grad }) - wertZahl(A.r, { ...e, [nach]: t, __grad: grad });
    const skala = (g, t) => 1e-5 * (1 + Math.abs(wertZahl(g.l, { ...e, [nach]: t, __grad: grad })) + Math.abs(wertZahl(g.r, { ...e, [nach]: t, __grad: grad })));
    if (wb.some((t) => !(Math.abs(dA(t)) < skala(A, t)))) return { ok: false, meldung: 'Diese Gleichung hat andere Lösungen als die Zeile davor – im letzten Schritt steckt ein Fehler.' };
    if (wa.length && !wb.length) return { ok: false, meldung: 'Dabei sind Lösungen verloren gegangen oder verändert worden – prüfe die Umformung.' };
  }
  if (!proben) return { ok: false, meldung: 'Das kann ich bei dieser Formel nicht prüfen.' };
  const l = ohneKl(B.l), r = ohneKl(B.r);
  const fertig = (l.t === 'v' && l.n === nach && !echteVariablen(r).includes(nach)) || (r.t === 'v' && r.n === nach && !echteVariablen(l).includes(nach));
  return { ok: true, fertig, meldung: fertig ? `Geschafft – \\(${nach}\\) steht allein!` : 'Richtig umgeformt.' };
}

// Fertige Lösungen als Eingabetext prüfen (für die geführte pq-Formel)
export function endePruefen(aufgabe, text, opt) { try { return pruefe(aufgabe, aufgabe, text, opt); } catch (e) { return { ok: false, meldung: e.message }; } }
export function endeEingabe(aufgabe, opt) { const n = endLoesung(aufgabe, aufgabe, opt, null); return n?.eingabe || ''; }

const fmt = (x) => (Number.isInteger(x) ? String(x).replace('-', '-') : String(Math.round(x * 1000) / 1000).replace('.', '{,}'));

// Kandidaten für eine eingebbare Form eines Musterschritts
function kandidaten(t) {
  if (!t) return [];
  const raus = [];
  const roh = texZuEingabe(t);
  if (roh) raus.push(roh);
  let u = t.replace(/\;?\\checkmark/g, '').replace(/\\q?quad\s*\\text\{\s*\((wahr|falsch)\)\s*\}/g, '').replace(/\\qquad.*$/, '');
  if (u.includes('\\Rightarrow')) u = u.split('\\Rightarrow').at(-1);
  const stuecke = u.split(/\\quad\s*\\text\{\s*oder\s*\}\s*\\quad|\\text\{\s*oder\s*\}|,\s*\\quad|;\s*\\quad|\\quad/).map((x) => x.trim()).filter(Boolean);
  const teileE = [];
  for (let st of stuecke) {
    st = st.replace(/_\{[^}]*\}/g, '');
    if (st.includes('\\approx')) { const lhs = st.split(/=|\\approx/)[0]; st = `${lhs} = ${st.split('\\approx').at(-1)}`; }
    const glieder = st.split(/(?<![<>\\le\\ge])=/);
    if (glieder.length > 2) st = `${glieder[0]} = ${glieder.at(-1)}`;
    const [l, r] = st.split('=');
    if (r !== undefined && /^\s*\\pm/.test(r)) {
      const w = texZuEingabe(r.replace(/^\s*\\pm/, ''));
      const le = texZuEingabe(l);
      if (!w || !le) { teileE.length = 0; break; }
      teileE.push(`${le} = -(${w})`.replace(/-\((\w+)\)$/, '-$1'), `${le} = ${w}`);
      continue;
    }
    const e = texZuEingabe(st);
    if (!e) { teileE.length = 0; break; }
    teileE.push(e);
  }
  if (teileE.length) raus.push(teileE.join('; '));
  return [...new Set(raus)];
}

const intervallEingabe = (v, ivs) => ivs.map((iv) => {
  const z = (w, t) => (t ? texZuEingabe(t) : String(w)) || String(Math.round(w * 1e4) / 1e4);
  if (iv.lo === iv.hi) return `${v} = ${z(iv.lo, iv.loT)}`;
  const lo = Number.isFinite(iv.lo) ? `${z(iv.lo, iv.loT)} ${iv.loIn ? '<=' : '<'} ` : '';
  const hi = Number.isFinite(iv.hi) ? ` ${iv.hiIn ? '<=' : '<'} ${z(iv.hi, iv.hiT)}` : '';
  if (lo && !hi) return `${v} ${iv.loIn ? '>=' : '>'} ${z(iv.lo, iv.loT)}`;
  return `${lo}${v}${hi}`;
}).join('; ');

// Welche Umformung steckt zwischen zwei Zeilen?  Ergebnis wie auf Papier: '- 2x', ': 3', '\\cdot 6', 'Seiten getauscht'
export function umformung(vorher, nachher) {
  try {
    if (teile(vorher).length !== 1 || teile(nachher).length !== 1) return null;
    const A = einlesen(vorher), B = einlesen(nachher);
    if (A.t !== 'gl' || B.t !== 'gl' || A.rel || B.rel) return null;
    const [Lp, Rp, Ln, Rn] = [A.l, A.r, B.l, B.r].map(alsPoly);
    if (!Lp || !Rp || !Ln || !Rn) return null;
    if (Ln.gleich(Lp) && Rn.gleich(Rp)) return null; // nur vereinfacht
    if (Ln.gleich(Rp) && Rn.gleich(Lp)) return { op: '\\text{Seiten tauschen}', art: 'tausch' };
    const dl = Ln.sub(Lp), dr = Rn.sub(Rp);
    if (dl.gleich(dr)) {
      const t = polyTex(dl);
      return { op: t.startsWith('-') ? `- ${t.slice(1).trim()}` : `+ ${t}`, art: 'plus' };
    }
    // Multiplikation / Division mit einer Zahl
    const ref = Lp.null ? Rp : Lp, neu = Lp.null ? Rn : Ln;
    const t0 = ref.terme[0];
    if (!t0) return null;
    const gegen = neu.terme.find((t) => JSON.stringify(t.e) === JSON.stringify(t0.e));
    if (!gegen) return null;
    const k = gegen.c.div(t0.c);
    if (k.eq(1) || !Ln.gleich(Lp.skal(k)) || !Rn.gleich(Rp.skal(k))) return null;
    const kl = (b) => (b.vz < 0 ? `(${b.tex()})` : b.tex());
    if (!k.ganz && Math.abs(k.z) === 1) return { op: `: ${kl(new Bruch(k.n * k.z))}`, art: 'mal' };
    return { op: `\\cdot ${kl(k)}`, art: 'mal' };
  } catch { return null; }
}

// Nächster Musterschritt ab dem aktuellen Stand (für Tipp und „Schritt zeigen“)
export function naechsterSchritt(text, opt = {}, aufgabe = null) {
  const teileT = teile(text);
  let schritte = [], r = null, aktuellTex = null;
  if (teileT.length === 1) {
    const B = einlesen(teileT[0]);
    aktuellTex = tex(B);
    if (B.t !== 'gl') {
      if (brauchtPotenzterm(B)) schritte = vereinfachePotenzterm(B).schritte.slice(1);
      else if (nennerMitVariable(B).length) { try { schritte = vereinfacheBruchterm(B).schritte.slice(1); } catch { schritte = vereinfachePotenzterm(B).schritte.slice(1); } }
      else schritte = vereinfache(B).schritte;
    }
    else { r = loeseGleichung(B, { ...opt, bereich: 'intervall' }); schritte = r.schritte.slice(1); }
  } else if (aufgabe) {
    // mehrere Teilgleichungen: jede einzeln weiterführen
    const neu = [];
    let erster = null;
    for (const t of teileT) {
      let n = null; try { n = naechsterSchritt(t, opt, null); } catch { n = null; }
      if (n?.eingabe) { neu.push(n.eingabe); erster ||= n; } else neu.push(t);
    }
    const k = neu.join('; ');
    let ok = false; try { ok = erster && pruefe(aufgabe, text, k, opt).ok; } catch { ok = false; }
    if (ok) return { ...erster, eingabe: k };
    return endLoesung(aufgabe, text, opt, erster);
  } else return null;
  const v = echteVariablen(einlesen(teileT[0]))[0] || 'x';
  mitWarum(schritte, v);
  // Die Definitionsmenge ist kein Umformungsschritt, den man eingeben kann
  const umformbar = schritte.filter((x) => x.titel !== 'Definitionsmenge' && x.titel !== 'Hauptnenner bestimmen');
  if (umformbar.length) schritte = umformbar;
  else if (aufgabe && !r) return endLoesung(aufgabe, text, opt, null);
  const erster = schritte.find((x) => x.tex && x.tex !== aktuellTex) || schritte[0];
  if (!erster) return aufgabe ? endLoesung(aufgabe, text, opt, null) : null;
  const ergebnis = { titel: erster.titel, zeilen: erster.zeilen || [], tex: erster.tex, op: erster.op, warum: erster.warum || warumVon(erster, v), eingabe: null };
  const pruefeKand = (k) => {
    if (!aufgabe) return true;
    try { const p = pruefe(aufgabe, text, k, opt); return p.ok; } catch { return false; }
  };
  const norm = (t) => teile(t).map((x) => { try { return tex(einlesen(x)); } catch { return x.replace(/\s/g, ''); } }).join(';');
  const gleichWieJetzt = (k) => norm(k) === norm(text);
  for (const st of schritte) {
    for (const k of kandidaten(st.tex)) {
      if (!gleichWieJetzt(k) && pruefeKand(k)) { ergebnis.eingabe = k; if (st !== erster) ergebnis.titel = erster.titel; return ergebnis; }
    }
  }
  if (r?.intervalle && r.variable) { const k = intervallEingabe(r.variable, r.intervalle); if (k && !gleichWieJetzt(k) && pruefeKand(k)) ergebnis.eingabe = k; }
  if (!ergebnis.eingabe && r?.art === 'keine' && pruefeKand('keine Lösung')) ergebnis.eingabe = 'keine Lösung';
  if (!ergebnis.eingabe && r?.art === 'unendlich' && !r.intervalle && pruefeKand('0 = 0')) ergebnis.eingabe = '0 = 0';
  if (!ergebnis.eingabe && r?.loesungen?.length && r.variable) {
    const k = r.loesungen.map((l) => `${r.variable} = ${texZuEingabe(l.tex) || Math.round(l.wert * 1e4) / 1e4}`).join('; ');
    if (!gleichWieJetzt(k) && pruefeKand(k)) ergebnis.eingabe = k;
  }
  if (!ergebnis.eingabe && aufgabe) return endLoesung(aufgabe, text, opt, ergebnis);
  return ergebnis;
}

// Rückfall: die fertigen Lösungen der Aufgabe vorschlagen
function endLoesung(aufgabe, text, opt, basis) {
  try {
    const A = einlesen(aufgabe);
    const r = A.t === 'gl' ? loeseGleichung(A, { ...opt, bereich: 'intervall' }) : null;
    if (!r) {
      // Term: das fertige Ergebnis vorschlagen
      const ziel = nennerMitVariable(A).length ? vereinfacheBruchterm(A).tex.split('=')[0].trim() : null;
      const e = ziel && texZuEingabe(ziel);
      if (e && pruefe(aufgabe, text, e, opt).ok) return { titel: 'Zähler zusammenfassen und kürzen', zeilen: [], tex: ziel, warum: 'Jetzt steht alles auf einem Bruchstrich. Fasse den Zähler zusammen und kürze, wenn es geht.', eingabe: e };
      return basis;
    }
    let k = null;
    if (r.intervalle) k = intervallEingabe(r.variable, r.intervalle);
    else if (r.art === 'keine') k = 'keine Lösung';
    else if (r.loesungen?.length) k = r.loesungen.map((l) => `${r.variable} = ${texZuEingabe(l.tex) || Math.round(l.wert * 1e4) / 1e4}`).join('; ');
    if (k && pruefe(aufgabe, text, k, opt).ok) return { titel: basis?.titel || 'Lösungen aufschreiben', zeilen: basis?.zeilen || [], op: basis?.op, tex: basis?.tex, warum: basis?.warum || 'Die Rechnung ist so weit, dass man die Lösungen direkt hinschreiben kann.', eingabe: k };
  } catch { /* nichts */ }
  return basis;
}
