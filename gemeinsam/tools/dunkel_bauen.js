/* Dunkles Design: baut aus den hellen Stylesheets die Dateien dunkel.css
     node gemeinsam/tools/dunkel_bauen.js            schreibt mathe/, englisch/, schueler/, gemeinsam/nawi/ (Physik, Biologie, Chemie) und mathe/apps/ableiten/ neu
     node gemeinsam/tools/dunkel_bauen.js --pruefen  meldet nur, ob eine Datei veraltet ist (Ende 1)
   Nach jeder Änderung an einer hellen CSS-Datei laufen lassen. Farben je Bereich: dunkel/farben.js, Einzelheiten von Hand: dunkel/<bereich>.css.
   So geht es: Jede Regel, die Farben setzt, kommt in derselben Reihenfolge noch einmal, nur mit dunklen Farben. Weil auch die unveränderten
   Farbangaben mitkommen und „:where(html.gs-dunkel)“ nichts zählt, gewinnt im Dunkeln immer dieselbe Regel wie im Hellen.
   Alles steht in @media screen, gedruckt wird hell. */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BEREICHE } from './dunkel/farben.js';

const HIER = dirname(fileURLToPath(import.meta.url)), WURZEL = join(HIER, '../..');
const FAMILIE = /^(--[\w-]+|color|caret-color|accent-color|scrollbar-color|color-scheme|-webkit-text-fill-color|text-decoration(-color)?|background(-(?!blend)[\w-]+)?|border(-(top|right|bottom|left|inline|block)(-start|-end)?)?(-(color|width|style))?|outline(-(color|width|style))?|column-rule|box-shadow|text-shadow|fill|stroke)$/;

/* ---------- CSS lesen: Baum aus { kopf, kinder | angaben } ---------- */
function lies(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  let i = 0;
  const bis = (zeichen) => { let t = '', tiefe = 0, str = ''; for (; i < css.length; i++) { const c = css[i]; if (str) { if (c === str) str = ''; } else if (c === '"' || c === "'") str = c; else if (c === '(') tiefe++; else if (c === ')') tiefe--; else if (!tiefe && zeichen.includes(c)) break; t += c; } return t.trim(); };
  const block = () => {
    const l = [];
    while (i < css.length) {
      const t = bis(';{}'), c = css[i++];
      if (c === '{') { if (/^@(media|supports|layer|container)/.test(t)) l.push({ kopf: t, kinder: block() }); else if (/^@/.test(t)) { block(); } else l.push({ kopf: t, angaben: block().filter((x) => x.p) }); }
      else { const d = t.indexOf(':'); if (t && t[0] !== '@' && d > 0) l.push({ p: t.slice(0, d).trim().toLowerCase().replace(/^(--.*)$/, () => t.slice(0, d).trim()), v: t.slice(d + 1).trim() }); if (c !== ';') return l; }
    }
    return l;
  };
  return block();
}
const teile = (s) => { const r = []; let t = '', n = 0; for (const c of s) { if ('(['.includes(c)) n++; if (')]'.includes(c)) n--; if (c === ',' && !n) { r.push(t.trim()); t = ''; } else t += c; } r.push(t.trim()); return r; };

/* ---------- Farben ---------- */
function rgba(s) {
  s = s.toLowerCase(); if (s === 'white') s = '#fff'; if (s === 'black') s = '#000';
  if (s[0] === '#') { let h = s.slice(1); if (h.length < 5) h = [...h].map((x) => x + x).join(''); return [0, 2, 4].map((k) => parseInt(h.slice(k, k + 2), 16)).concat(h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1); }
  const z = s.match(/[\d.]+%?/g).map((x) => (x.endsWith('%') ? parseFloat(x) / 100 : +x)); return [z[0], z[1], z[2], z[3] ?? 1];
}
const hex = (c) => '#' + c.slice(0, 3).map((x) => Math.round(x).toString(16).padStart(2, '0')).join('');
const mische = (a, b, t) => { const x = rgba(a), y = rgba(b); return hex([0, 1, 2].map((k) => x[k] * t + y[k] * (1 - t))); };
function hsl([r, g, b]) { r /= 255; g /= 255; b /= 255; const a = Math.max(r, g, b), i = Math.min(r, g, b), d = a - i, l = (a + i) / 2; const h = !d ? 0 : a === r ? ((g - b) / d + 6) % 6 : a === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l, d]; }
function ausHsl(h, s, l) { const f = (n) => { const k = (n + h / 30) % 12; return 255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))); }; return hex([f(0), f(8), f(4)]); }

export function farbe(P, rolle, s, hellerGrund) {
  const c = rgba(s), h = hex(c), D = P[rolle] || {};
  if (c[3] < 1) {
    const L = hsl(c)[2];
    if (rolle === 'sh') return L < .4 ? `rgba(0,0,0,${Math.min(.6, +(c[3] * 2.6).toFixed(2))})` : s;
    if (L > .9) return rolle === 'txt' ? s : c[3] > .55 ? `rgba(${rgba(P.karte).slice(0, 3).join(',')},${c[3]})` : `rgba(255,255,255,${+(c[3] * .45).toFixed(2)})`;
    if (L < .2 && c[3] < .2) return `rgba(255,255,255,${+(c[3] * 1.15).toFixed(3)})`;
    return s;
  }
  if (rolle === 'txt' && hellerGrund && hsl(c)[2] > .85) return P.tinte;
  if (D[h]) return D[h];
  const [H, S, L, K] = hsl(c), grau = K < (L > .85 && (H < 30 || H > 65) ? .06 : .13);   // Beige zählt als Grau
  if (rolle === 'svg') return L > .84 ? (grau ? (L > .985 ? P.karte : P.linie) : farbe(P, 'bg', s)) : farbe(P, 'txt', s);
  if (rolle === 'bg') {
    if (L > .72) return grau ? (L > .985 ? P.karte : L > .93 ? P.flaeche : P.linie2) : mische(ausHsl(H, .75, .58), P.karte, L > .93 ? .13 : L > .85 ? .22 : .3);
    if (grau && L < .3) return P.text;
    return s;
  }
  if (rolle === 'bd' || rolle === 'sh') {
    if (L > .72) return grau ? (L > .88 ? P.linie : P.linie2) : mische(ausHsl(H, .75, .6), P.karte, L > .9 ? .3 : .45);
    if (grau && L < .5) return P.grau;
    return L < .5 ? ausHsl(H, Math.min(.85, S), .62) : s;
  }
  if (L > .75) return s;
  if (grau) return L < .22 ? P.text : L < .4 ? mische(P.text, P.grau, .55) : L < .56 ? P.grau : P.leise;
  return ausHsl(H, Math.min(.92, S), H > 200 && H < 290 ? .77 : .7);
}
const ROLLE = (p) => (p.startsWith('--') ? 'var' : p.startsWith('background') ? 'bg' : /^(border|outline|column)/.test(p) ? 'bd' : p.endsWith('shadow') ? 'sh' : /^(fill|stroke)$/.test(p) ? 'svg' : 'txt');
/* var(--name, Ersatz): Klammern zählen, weil der Ersatz selbst Klammern haben kann */
function mitErsatz(P, rolle, v) {
  const m = /var\((--[\w-]+)\s*,/.exec(v); if (!m) return null;
  let e = m.index + m[0].length, n = 1; const a = e; while (n && e < v.length) { if (v[e] === '(') n++; if (v[e] === ')') n--; e++; }
  const neu = P.namen?.[rolle]?.[m[1]], ganz = `var(${m[1]},${v.slice(a, e - 1).trim()})`;
  return [v.slice(0, m.index), neu?.includes(`var(${m[1]})`) ? neu.replace(`var(${m[1]})`, ganz) : ganz, v.slice(e), !!neu, m[1], v.slice(a, e - 1).trim()];
}
function wert(P, rolle, v, hellerGrund) {
  const x = mitErsatz(P, rolle, v);
  if (x) { const innen = wert(P, rolle, x[5], hellerGrund); return wert(P, rolle, x[0], hellerGrund) + x[1].replace(x[5], () => innen) + wert(P, rolle, x[2], hellerGrund); }
  return v.split(/(url\((?:"[^"]*"|'[^']*'|[^)]*)\))/).map((t, k) => (k % 2 ? t : t
    .replace(/var\((--[\w-]+)\)|#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\b(?:white|black)\b(?!-)/g, (s, name) => {
      if (name && rolle === 'txt' && hellerGrund && P.namen?.txt?.[name] && /navy|ink/.test(name)) return P.tinte;
      if (name) return P.namen?.[rolle]?.[name] || s;
      if (/color-mix/.test(t) && rolle !== 'bg' && hex(rgba(s)) === '#000000') return '#fff';
      return farbe(P, rolle, s, hellerGrund);
    })
    .replace(/color-mix\(in srgb, *var\((--[\w-]+)\) (\d+)%/g, (s, n, z) => (rolle === 'bg' && z < 30 ? `color-mix(in srgb,var(${n}) ${Math.round(z * 1.7 + 3)}%` : s)))).join('');
}
function hellIst(P, v) { // Wird der Grund dieser Regel im Dunkeln hell? Dann braucht weiße Schrift Tinte
  const f = v.match(/^(#[0-9a-f]{3,8}|var\(--[\w-]+\))/i)?.[0]; if (!f) return false;
  const w = P.werte?.[f] || (f[0] === '#' ? f : null); return !!w && hsl(rgba(w))[2] > .6;
}
function regeln(P, baum, spaet) {
  let aus = '';
  for (const r of baum) {
    if (r.kinder) { if (/\bprint\b/.test(r.kopf)) continue; const t = regeln(P, r.kinder, spaet); if (t) aus += `${r.kopf}{${t}}\n`; continue; }
    if (/\.gs-dunkel|qr\b/.test(r.kopf)) continue;   // schon dunkel gemacht, und QR-Codes bleiben schwarz auf weiß
    const l = (r.angaben || []).filter((a) => FAMILIE.test(a.p)); if (!l.length) continue;
    const g = l.filter((a) => /^background(-color)?$/.test(a.p)).pop(), hell = g && hellIst(P, wert(P, 'bg', g.v));
    const kopf = teile(r.kopf).map((s) => (/^:root/.test(s) ? s.replace(/^:root/, 'html.gs-dunkel') : /^html(?![\w-])/.test(s) ? s.replace(/^html/, 'html:where(.gs-dunkel)') : (spaet ? 'html.gs-dunkel ' : ':where(html.gs-dunkel) ') + s));
    aus += `${kopf.join(',')}{${l.map(({ p, v }) => { const ro = ROLLE(p); return `${p}:${ro === 'var' ? P.variablen?.[p] || wert(P, /schatten|shadow/.test(p) ? 'sh' : /-(text|tinte|grau|leise|shift|alpha)$/.test(p) ? 'txt' : 'bg', v) : wert(P, ro, v, hell)}`; }).join(';')}}\n`;
  }
  return aus;
}
/* Farben in Zeichnungen, die das Skript baut (fill="#…"): zählt weniger als jede CSS-Regel, wie das Attribut selbst */
function zeichnungen(P, ordner) {
  const f = new Set(), geh = (d) => readdirSync(d, { withFileTypes: true }).forEach((x) => (x.isDirectory() ? geh(join(d, x.name)) : /\.js$/.test(x.name) && (readFileSync(join(d, x.name), 'utf8').match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi) || []).forEach((c) => f.add(c))));
  ordner.forEach((o) => geh(join(WURZEL, o)));
  let aus = '';
  for (const c of [...f].sort()) for (const [a, ro] of [['fill', 'svg'], ['stroke', 'svg']]) {
    const n = farbe(P, ro, c); if (n.toLowerCase() === c.toLowerCase()) continue;
    aus += `:where(html.gs-dunkel svg ${a === 'fill' && hsl(rgba(c))[2] > .9 ? ':not(text,tspan)' : ''}[${a}="${c}"]:not(${P.bilder || '.fw-marke *'},[class*="qr"] *)){${a}:${n}}\n`;
  }
  return aus;
}
export function baue(name) {
  const P = BEREICHE[name], lade = (d) => lies(readFileSync(join(WURZEL, d), 'utf8'));
  let t = `/* Erzeugt von gemeinsam/tools/dunkel_bauen.js, nicht von Hand ändern (Einzelheiten: gemeinsam/tools/dunkel/${name}.css) */\n@media screen{\nhtml.gs-dunkel{color-scheme:dark}\n`;
  for (const d of P.dateien) t += regeln(P, lade(d), false);
  for (const d of P.spaet || []) t += regeln(P, lade(d), true);
  if (P.zeichnungen) t += zeichnungen(P, P.zeichnungen);
  const hand = join(HIER, 'dunkel', name + '.css'); if (existsSync(hand)) t += readFileSync(hand, 'utf8').replace(/\/\*[\s\S]*?\*\/\s*/g, '').trim() + '\n';
  return t + '}\n';
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const nur = process.argv.includes('--pruefen'); let alt = 0;
  for (const [n, P] of Object.entries(BEREICHE)) {
    const z = join(WURZEL, P.ziel), t = baue(n), da = existsSync(z) ? readFileSync(z, 'utf8') : '';
    if (nur) { if (da !== t) { alt++; console.log('veraltet:', P.ziel); } } else { writeFileSync(z, t); console.log(P.ziel, Math.round(t.length / 1024) + ' KB'); }
  }
  if (nur && !alt) console.log('dunkel.css überall aktuell'); process.exitCode = alt ? 1 : 0;
}
