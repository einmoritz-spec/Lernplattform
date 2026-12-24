// Werkzeug: Zahlenrechner – Primfaktorzerlegung, Teiler, Teilbarkeit, ggT und kgV (mit Euklid)

import { icon } from '../../ui/icons.js';
import { schritteHtml, ergebnisHtml } from '../gemeinsam.js';

const MAX = 1e9;

export function faktoren(n) {
  const f = [];
  for (let p = 2; p * p <= n; p += p === 2 ? 1 : 2) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) f.push([p, e]); }
  if (n > 1) f.push([n, 1]);
  return f;
}
// lange Aufzählungen auf mehrere Zeilen verteilen
const inZeilen = (l, je, trenner) => `\\begin{aligned}&${Array.from({ length: Math.ceil(l.length / je) }, (_, i) => l.slice(i * je, (i + 1) * je).join(trenner)).join(`${trenner.trim()}\\\\ &`)}\\end{aligned}`;
const potTex = (f) => (f.length ? f.map(([p, e]) => (e > 1 ? `${p}^{${e}}` : String(p))).join(' \\cdot ') : '1');
const produktTex = (f) => f.flatMap(([p, e]) => Array(e).fill(p)).join(' \\cdot ') || '1';
const ggTz = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
export function teiler(n) {
  const t = [];
  for (let i = 1; i * i <= n; i++) if (n % i === 0) { t.push(i); if (i * i !== n) t.push(n / i); }
  return t.sort((a, b) => a - b);
}

function zerlegung(n, name) {
  const f = faktoren(n);
  const leiter = [];
  let rest = n;
  for (const [p, e] of f) for (let i = 0; i < e; i++) { leiter.push(`${rest} & : ${p} \\\\`); rest /= p; }
  leiter.push('1');
  const prim = f.length === 1 && f[0][1] === 1;
  return { f, prim, schritt: { titel: `Primfaktorzerlegung von ${n}`, text: n === 1 ? '1 ist keine Primzahl und hat keine Primfaktoren.' : prim ? `${n} ist eine Primzahl – nur durch 1 und sich selbst teilbar.` : 'Immer durch die kleinste passende Primzahl teilen, bis 1 übrig bleibt.', tex: n === 1 ? undefined : `\\begin{gathered}\\begin{array}{r|l}${leiter.map((z) => z).join('')}\\end{array}\\\\ ${n} = ${produktTex(f)}${potTex(f) === produktTex(f) ? '' : ` = ${potTex(f)}`}\\end{gathered}` } };
}

function teilbarkeit(n) {
  const qs = String(n).split('').reduce((s, c) => s + +c, 0);
  const regeln = [
    [2, 'letzte Ziffer gerade', n % 2 === 0], [3, `Quersumme ${qs}`, n % 3 === 0], [4, `letzte zwei Ziffern ${n % 100}`, n % 4 === 0], [5, 'letzte Ziffer 0 oder 5', n % 5 === 0],
    [6, 'durch 2 und durch 3', n % 6 === 0], [8, `letzte drei Ziffern ${n % 1000}`, n % 8 === 0], [9, `Quersumme ${qs}`, n % 9 === 0], [10, 'letzte Ziffer 0', n % 10 === 0],
  ];
  return `<div class="rw-regeln">${regeln.map(([d, g, ja]) => `<div class="${ja ? 'ja' : 'nein'}"><b>${d}</b><span>${ja ? 'teilbar' : 'nicht teilbar'}</span><i>${g}</i></div>`).join('')}</div>`;
}

export function rechne(a, b) {
  const sc = [];
  const za = zerlegung(a);
  sc.push(za.schritt);
  let zb = null;
  if (b != null) { zb = zerlegung(b); sc.push(zb.schritt); }
  const t = teiler(a);
  sc.push({ titel: `Teiler von ${a}`, text: `${t.length} Teiler${t.length > 40 ? ' (die ersten 40)' : ''}:`, tex: inZeilen(t.slice(0, 40).map(String), 8, ',\\ ') });
  if (b == null) return { schritte: sc, za, tex: za.prim ? `${a}\\text{ ist eine Primzahl}` : `${a} = ${potTex(za.f)}` };

  // ggT und kgV über Primfaktoren
  const primen = [...new Set([...za.f, ...zb.f].map(([p]) => p))].sort((x, y) => x - y);
  const ex = (f, p) => f.find(([q]) => q === p)?.[1] || 0;
  const gF = primen.map((p) => [p, Math.min(ex(za.f, p), ex(zb.f, p))]).filter(([, e]) => e > 0);
  const kF = primen.map((p) => [p, Math.max(ex(za.f, p), ex(zb.f, p))]).filter(([, e]) => e > 0);
  // große Ergebnisse passen nicht exakt in normale Zahlen, darum BigInt
  const g = ggTz(a, b), k = String(BigInt(a / g) * BigInt(b));
  sc.push({ titel: 'ggT über die Primfaktoren', text: 'Alle Primfaktoren, die in beiden Zahlen vorkommen – jeweils mit der kleineren Hochzahl.', tex: `\\begin{aligned}${a} &= ${potTex(za.f)}\\\\ ${b} &= ${potTex(zb.f)}\\\\ \\text{ggT} &= ${gF.length ? potTex(gF) : '1'} = ${g}\\end{aligned}` });
  sc.push({ titel: 'kgV über die Primfaktoren', text: 'Alle vorkommenden Primfaktoren – jeweils mit der größeren Hochzahl.', tex: `\\text{kgV} = ${potTex(kF)} = ${k}` });
  // Euklid
  const eu = [];
  let x = Math.max(a, b), y = Math.min(a, b);
  while (y) { eu.push(`${x} &= ${Math.floor(x / y)} \\cdot ${y} + ${x % y}`); [x, y] = [y, x % y]; }
  sc.push({ titel: 'Probe mit dem euklidischen Algorithmus', text: 'Immer mit Rest teilen; der letzte Rest vor 0 ist der ggT.', tex: `\\begin{aligned}${eu.join('\\\\')}\\end{aligned}\\\\ \\Rightarrow\\ \\text{ggT} = ${g}` });
  sc.push({ titel: 'Zusammenhang', text: 'Es gilt immer: Produkt der Zahlen = ggT mal kgV.', tex: `${a} \\cdot ${b} = ${BigInt(a) * BigInt(b)} = ${g} \\cdot ${k}` });
  return { schritte: sc, za, zb, g, k, tex: `\\begin{gathered}\\text{ggT}(${a};\\,${b}) = ${g}\\\\ \\text{kgV}(${a};\\,${b}) = ${k}\\end{gathered}` };
}

export function zahlenWerkzeug(huelle, { speicher, sichern }) {
  const zu = speicher.zahlenZustand || (speicher.zahlenZustand = { a: '84', b: '90' });
  huelle.innerHTML = `<section class="rw">
    <div class="rw-eingabe">
      <div class="rw-kopf"><h1>Zahlenrechner</h1>
        <button class="ul-knopf" id="zBsp">${icon('zufall')}<span>Beispiel</span></button>
        <button class="ul-knopf" id="zLeer">${icon('reset')}<span>Leeren</span></button>
      </div>
      <div class="rw-zeile rw-gross"><input id="za" inputmode="numeric" autocomplete="off" aria-label="Zahl a"><span class="rw-op">und</span><input id="zb" inputmode="numeric" autocomplete="off" aria-label="Zahl b"></div>
      <p class="rw-hinweis">Eine Zahl: Primfaktoren, Teiler, Teilbarkeit. Zwei Zahlen: zusätzlich ggT und kgV. Bis ${MAX.toLocaleString('de-DE')}.</p>
    </div>
    <div class="rw-weg" id="zWeg"></div>
  </section>`;
  const q = (s) => huelle.querySelector(s), weg = q('#zWeg');
  // Punkte und Leerzeichen nur als Tausendertrennung: 1.000 ja, 3.5 nein
  const lies = (t) => { let s = t.trim(); if (/^\d{1,3}([.\s]\d{3})+$/.test(s)) s = s.replace(/[.\s]/g, ''); return /^\d+$/.test(s) && +s >= 1 && +s <= MAX ? +s : null; };
  const aus = () => {
    sichern();
    const a = lies(zu.a), leerB = !zu.b.trim(), b = leerB ? null : lies(zu.b);
    q('#za').classList.toggle('fehler', zu.a.trim() !== '' && a == null);
    q('#zb').classList.toggle('fehler', !leerB && b == null);
    if (a == null) { weg.innerHTML = `<p class="rw-leer">Gib eine ganze Zahl von 1 bis ${MAX.toLocaleString('de-DE')} ein.</p>`; return; }
    if (!leerB && b == null) { weg.innerHTML = `<p class="rw-leer">Die zweite Zahl muss eine ganze Zahl von 1 bis ${MAX.toLocaleString('de-DE')} sein.</p>`; return; }
    const r = rechne(a, b);
    weg.innerHTML = `${ergebnisHtml('eindeutig', b == null ? (r.za.prim ? 'Primzahl' : 'Primfaktorzerlegung') : 'ggT und kgV', r.tex)}<h2 class="rw-h2">Teilbarkeit von ${a}</h2>${teilbarkeit(a)}<h2 class="rw-h2">Rechenweg</h2>${schritteHtml(r.schritte)}`;
  };
  q('#za').value = zu.a; q('#zb').value = zu.b;
  q('#za').addEventListener('input', (e) => { zu.a = e.target.value; aus(); });
  q('#zb').addEventListener('input', (e) => { zu.b = e.target.value; aus(); });
  q('#zLeer').onclick = () => { zu.a = zu.b = ''; q('#za').value = q('#zb').value = ''; aus(); q('#za').focus(); };
  q('#zBsp').onclick = () => {
    const r = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
    const g = r(2, 12); zu.a = String(g * r(2, 12)); zu.b = String(g * r(2, 12));
    q('#za').value = zu.a; q('#zb').value = zu.b; aus();
  };
  aus();
  return () => {};
}
