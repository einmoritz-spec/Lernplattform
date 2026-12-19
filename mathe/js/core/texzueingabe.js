// LaTeX (wie in den Trainern und im Löser) zurück in die Eingabeschreibweise des Lösers übersetzen.
// Liefert null, wenn etwas vorkommt, das sich nicht sicher übersetzen lässt.

function klammerInhalt(s, i) {
  // s[i] === '{' → Inhalt bis zur passenden '}' und Index danach
  let tiefe = 0;
  for (let j = i; j < s.length; j++) {
    if (s[j] === '{') tiefe++;
    else if (s[j] === '}') { tiefe--; if (tiefe === 0) return [s.slice(i + 1, j), j + 1]; }
  }
  return null;
}

const einfach = (t) => /^\s*(\d+([.,]\d+)?|[a-zA-Zπ]|pi)\s*$/.test(t);
const huelle = (t) => (einfach(t) ? t.trim() : `(${t.trim()})`);

export function texZuEingabe(tex) {
  if (typeof tex !== 'string' || !tex.trim()) return null;
  let s = tex
    .replace(/\\(left|right|big|Big|bigg|Bigg)(?![a-zA-Z])/g, '')
    .replace(/\\(displaystyle|textstyle|quad|qquad)(?![a-zA-Z])/g, ' ')
    .replace(/\\[,;:! ]/g, ' ')
    .replace(/\\mathrm\{e\}/g, 'e')
    .replace(/\\(lvert|rvert|vert)(?![a-zA-Z])/g, '|')
    .replace(/\\(cdot|times)(?![a-zA-Z])/g, '*')
    .replace(/\\div(?![a-zA-Z])/g, '/')
    .replace(/\\(leq|le)(?![a-zA-Z])/g, '<=').replace(/\\(geq|ge)(?![a-zA-Z])/g, '>=')
    .replace(/\\lt(?![a-zA-Z])/g, '<').replace(/\\gt(?![a-zA-Z])/g, '>')
    .replace(/\\pi(?![a-zA-Z])/g, 'pi')
    .replace(/\{,\}/g, ',');
  if (/\\(text|mathbb|begin|end|in|notin|Rightarrow|Leftrightarrow|approx|pm|mp|infty|sum|int|lim|vec|overline)(?![a-zA-Z])/.test(s)) return null;
  // Brüche und Wurzeln von innen nach außen auflösen
  s = s.replace(/\\sqrt\[(\d+)\]\{/g, '\\sqrt{$1;');
  for (let runde = 0; runde < 60; runde++) {
    const m = /\\[dt]?frac\{/.exec(s) || /\\sqrt\{/.exec(s) || /\\log_\{/.exec(s);
    if (!m) break;
    const start = m.index;
    if (m[0].includes('frac')) {
      const a = klammerInhalt(s, start + m[0].length - 1);
      if (!a || s[a[1]] !== '{') return null;
      const b = klammerInhalt(s, a[1]);
      if (!b) return null;
      const vor = s.slice(0, start).trimEnd();
      const aussen = /[\^]$/.test(vor);
      const bruch = `${huelle(a[0])}/${huelle(b[0])}`;
      s = `${s.slice(0, start)}${aussen ? `(${bruch})` : bruch}${s.slice(b[1])}`;
    } else if (m[0].includes('sqrt')) {
      const a = klammerInhalt(s, start + m[0].length - 1);
      if (!a) return null;
      const n = /^(\d+);/.exec(a[0]);
      s = `${s.slice(0, start)}${n ? `sqrt_${n[1]}(${a[0].slice(n[0].length)})` : `sqrt(${a[0]})`}${s.slice(a[1])}`;
    } else {
      const a = klammerInhalt(s, start + m[0].length - 1);
      if (!a) return null;
      s = `${s.slice(0, start)}log_(${a[0]})${s.slice(a[1])}`;
    }
  }
  if (/\\sqrt\[/.test(s)) return null;
  s = s.replace(/\\(sin|cos|tan|ln|lg|log)(?![a-zA-Z])/g, '$1');
  // Exponenten und restliche Gruppen
  s = s.replace(/\^\{/g, '^{');
  for (let runde = 0; runde < 60 && s.includes('{'); runde++) {
    const i = s.indexOf('{');
    const a = klammerInhalt(s, i);
    if (!a) return null;
    s = `${s.slice(0, i)}(${a[0]})${s.slice(a[1])}`;
  }
  if (/\\|}/.test(s)) return null;
  // sin^(2)(x) → sin(x)^2
  for (let runde = 0; runde < 20; runde++) {
    const m = /(sin|cos|tan)\^\(([^()]*)\)\(/.exec(s);
    if (!m) break;
    let tiefe = 0, j = m.index + m[0].length - 1;
    for (; j < s.length; j++) { if (s[j] === '(') tiefe++; else if (s[j] === ')') { tiefe--; if (!tiefe) break; } }
    if (j >= s.length) return null;
    s = `${s.slice(0, m.index)}${m[1]}${s.slice(m.index + m[0].length - 1, j + 1)}^(${m[2]})${s.slice(j + 1)}`;
  }
  // ^(2) → ^2
  s = s.replace(/\^\((\d+|[a-zA-Z])\)/g, '^$1');
  // log_(2) → log_2
  s = s.replace(/log_\((\d+)\)/g, 'log_$1');
  return s.replace(/\s+/g, ' ').trim();
}
