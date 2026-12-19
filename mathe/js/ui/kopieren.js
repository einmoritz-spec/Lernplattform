// Formeln kopieren und einfügen: Markierte Formeln (KaTeX) werden als Eingabetext kopiert
// (z. B. „f(x) = (1/4)x^3 - 3x + 5“), beim Einfügen in ein Eingabefeld fällt „f(x) =“ weg und LaTeX wird übersetzt.

import { texZuEingabe } from '../core/texzueingabe.js';

// LaTeX → Eingabetext; Brüche vor einer Variablen in Klammern, damit 1/4x nicht als 1/(4x) gelesen wird
export function formelText(tex) {
  let s = texZuEingabe(tex);
  if (!s) {
    s = String(tex).replace(/\\(left|right|displaystyle|mathrm|,|;|!|quad)/g, ' ').replace(/\\cdot/g, '·').replace(/[{}]/g, '').replace(/\\/g, '').replace(/\s+/g, ' ').trim();
  }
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
