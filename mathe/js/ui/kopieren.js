// Formeln kopieren und einfügen: Markierte Formeln (KaTeX) werden als Eingabetext kopiert
// (z. B. „f(x) = (1/4)x^3 - 3x + 5“), beim Einfügen in ein Eingabefeld fällt „f(x) =“ weg und LaTeX wird übersetzt.

import { texZuEingabe } from '../core/texzueingabe.js';

// Inhalt der Klammer ab s[i] === '{' und die Stelle danach
function gruppe(s, i) {
  for (let j = i, tiefe = 0; j < s.length; j++) {
    if (s[j] === '{') tiefe++;
    else if (s[j] === '}' && --tiefe === 0) return [s.slice(i + 1, j), j + 1];
  }
  return [s.slice(i + 1), s.length];
}
// Befehl mit 1 oder 2 Klammern ersetzen, z. B. \frac{a}{b}
function ersetze(s, muster, anzahl, bauen) {
  for (let m, runde = 0; runde < 200 && (m = muster.exec(s)); runde++) {
    const teile = [];
    let i = m.index + m[0].length;
    for (let k = 0; k < anzahl; k++) {
      while (s[i] === ' ') i++;
      const [inhalt, weiter] = s[i] === '{' ? gruppe(s, i) : [s[i] || '', i + 1];
      teile.push(inhalt); i = weiter;
    }
    s = s.slice(0, m.index) + bauen(...teile) + s.slice(i);
  }
  return s;
}
const ZEICHEN = {
  approx: '≈', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', cdot: '·', times: '×', div: ':', pm: '±', mp: '∓', mid: '|', vert: '|', lvert: '|', rvert: '|',
  to: '→', Rightarrow: '⇒', Leftrightarrow: '⇔', leftrightarrow: '↔', infty: '∞', in: '∈', notin: '∉', sim: '~', dots: '…', cdots: '…', ldots: '…', circ: '°',
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', mu: 'μ', sigma: 'σ', varphi: 'φ', pi: 'π', sum: 'Σ', int: '∫', Delta: 'Δ',
};
const einfach = (t) => /^-?([\d,.]+|[a-zA-Zπ])$/.test(t.trim());
const huelle = (t) => (einfach(t) ? t.trim() : `(${t.trim()})`);

// Lesbarer Text für alles, was sich nicht als Eingabe schreiben lässt (Matrizen, ≈, Text in Formeln …)
function lesbar(tex) {
  let s = String(tex)
    .replace(/\\\\/g, '⏎') // Zeilenwechsel zuerst merken
    .replace(/\\(left|right|displaystyle|textstyle|scriptstyle)(?![a-zA-Z])/g, '')
    .replace(/\{,\}/g, ',')
    .replace(/\\mathbb\{L\}/g, 'L').replace(/\\mathbb\{R\}/g, 'ℝ')
    .replace(/\\\{/g, '⦃').replace(/\\\}/g, '⦄')
    .replace(/\\hat\{=\}/g, '≙')
    .replace(/\\begin\{array\}\{[^}]*\}/g, '\\begin{array}')
    .replace(/\\%/g, '%').replace(/\\[,;:! ]/g, ' ').replace(/\\q?quad(?![a-zA-Z])/g, '  ');
  // Matrizen und untereinander stehende Zeilen
  s = s.replace(/\\begin\{([a-zA-Z]+)\}([\s\S]*?)\\end\{\1\}/g, (_, art, innen) => {
    const zeilen = innen.split('⏎').map((z) => z.trim()).filter(Boolean);
    if (art === 'pmatrix' || art === 'bmatrix') return `(${zeilen.map((z) => z.split('&').map((x) => x.trim()).join(' ')).join('; ')})`;
    return zeilen.map((z) => z.replace(/&/g, ' ')).join('; ');
  });
  s = ersetze(s, /\\[dt]?frac(?![a-zA-Z])/, 2, (a, b) => `${huelle(a)}/${huelle(b)}`);
  s = ersetze(s, /\\binom(?![a-zA-Z])/, 2, (a, b) => `(${a} über ${b})`);
  s = ersetze(s, /\\sqrt(?![a-zA-Z])/, 1, (a) => `√${huelle(a)}`);
  s = ersetze(s, /\\(text|mathrm|vec|overrightarrow|operatorname)(?![a-zA-Z])/, 1, (a) => a);
  s = ersetze(s, /\\overline(?![a-zA-Z])/, 1, (a) => (/^\d+$/.test(a) ? [...a].map((z) => `${z}\u0305`).join('') : `nicht ${a}`));
  return s
    .replace(/\^\s*\{?\\circ\}?/g, '°')
    .replace(/\\([a-zA-Z]+)/g, (_, w) => ZEICHEN[w] ?? w)
    .replace(/\^\{([^{}]*)\}/g, (_, e) => (einfach(e) ? `^${e}` : `^(${e})`))
    .replace(/[{}]/g, '').replace(/⦃/g, '{').replace(/⦄/g, '}')
    .replace(/⏎/g, '; ').replace(/\\/g, '').replace(/\s+/g, ' ').trim();
}

// LaTeX → Eingabetext; Brüche vor einer Variablen in Klammern, damit 1/4x nicht als 1/(4x) gelesen wird
export function formelText(tex) {
  // gemischte Zahl 1 7/12 als 19/12, sonst würde 17/12 oder 1 · 7/12 daraus
  const ganz = String(tex).replace(/(^|[^\d\w{}^,.])(\d+)\s*\\[dt]?frac\{(\d+)\}\{(\d+)\}/g, (_, v, g, z, n) => `${v}\\frac{${+g * +n + +z}}{${n}}`);
  const s = texZuEingabe(ganz) || lesbar(ganz);
  return s
    .replace(/(^|[^\w.,)])(\d+(?:[.,]\d+)?)\/(\d+(?:[.,]\d+)?)(?=\s*[a-zA-Zπ(√])/g, '$1($2/$3)')
    .replace(/\s*\*\s*/g, '·')
    .replace(/(\d)·(?=[a-zA-Zπ(])/g, '$1');
}

const katexVon = (n) => (n?.nodeType === 1 ? n : n?.parentElement)?.closest?.('.katex');
const texVon = (el) => el.querySelector('annotation[encoding="application/x-tex"]')?.textContent || '';
const BLOCK = /^(P|DIV|LI|H[1-6]|TR|SECTION|ARTICLE|UL|OL|TABLE|BR)$/;

function textAus(knoten) {
  let out = '';
  for (const k of knoten.childNodes) {
    if (k.nodeType === 3) out += k.textContent;
    else if (k.nodeType === 1) {
      if (k.classList.contains('katex')) out += formelText(texVon(k));
      else if (k.classList.contains('katex-mathml') || /^(SELECT|BUTTON|SCRIPT|STYLE)$/.test(k.tagName)) continue;
      else {
        const inner = textAus(k);
        out += BLOCK.test(k.tagName) ? `${inner}\n` : inner;
      }
    }
  }
  return out;
}

const PRAEFIX = /^\s*[a-zA-Z][a-zA-Z0-9_]*'*\s*\(\s*[a-z]\s*\)\s*=\s*/;
export function einfuegeText(roh) {
  let t = String(roh).trim();
  if (/\\[a-zA-Z]|\^\{/.test(t)) t = formelText(t);
  t = t.replace(/\s*\n\s*/g, ' ');
  if (PRAEFIX.test(t)) t = t.replace(PRAEFIX, '');
  return t;
}

export function formelKopieren(doc = document) {
  if (doc.__formelKopieren) return;
  doc.__formelKopieren = true;
  doc.addEventListener('copy', (e) => {
    const sel = doc.getSelection?.();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    const ziel = doc.activeElement;
    if (ziel && /^(INPUT|TEXTAREA)$/.test(ziel.tagName) && ziel.selectionStart !== ziel.selectionEnd) return; // Markierung im Eingabefeld: nichts ändern
    const r = sel.getRangeAt(0).cloneRange();
    const a = katexVon(r.startContainer), b = katexVon(r.endContainer);
    if (a) r.setStartBefore(a);
    if (b) r.setEndAfter(b);
    const frag = r.cloneContents();
    if (!frag.querySelector?.('.katex')) return;
    const box = doc.createElement('div');
    box.append(frag);
    const text = textAus(box).replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
    if (!text) return;
    e.clipboardData.setData('text/plain', text);
    e.preventDefault();
  });
  doc.addEventListener('paste', (e) => {
    const f = e.target;
    if (!f || !/^(INPUT|TEXTAREA)$/.test(f.tagName) || (f.type && !['text', ''].includes(f.type))) return;
    if (f.closest?.('[data-kein-formel-einfuegen]')) return;
    const roh = e.clipboardData?.getData('text/plain');
    if (!roh) return;
    const t = einfuegeText(roh);
    if (t === roh) return;
    e.preventDefault();
    const a = f.selectionStart ?? f.value.length, z = f.selectionEnd ?? a;
    f.setRangeText(t, a, z, 'end');
    f.dispatchEvent(new Event('input', { bubbles: true }));
  }, true);
}
