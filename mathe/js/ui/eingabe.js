// Eingabefelder für Terme und Zahlen: Vorschau als Formel, Symbolleiste fürs Tablet.

import { eingabeTex } from '../core/rechenwerk.js';

// KaTeX mit erlaubtem Cursor-Marker
const formel = (t) => { try { return window.katex.renderToString(t, { throwOnError: false, strict: false, trust: (c) => c.command === '\\htmlClass' }); } catch { return t; } };

const SYMBOLE = [
  { z: '²', t: 'x^{2}', ein: '^2' },
  { z: '^', t: 'x^{n}', ein: '^' },
  { z: '√', t: '\\sqrt{\\,}', ein: '√(|)' },
  { z: '/', t: '\\tfrac{a}{b}', ein: '/' },
  { z: 'π', t: '\\pi', ein: 'π' },
  { z: 'e', t: '\\mathrm{e}', ein: 'e' },
  { z: 'ln', t: '\\ln', ein: 'ln(|)' },
  { z: '(', t: '(', ein: '(' },
  { z: ')', t: ')', ein: ')' },
];

// Satz für Gleichungsfelder (Löser): alles, was die Handytastatur schlecht liefert
export const GLEICHUNG_SYMBOLE = [
  { z: 'x', t: 'x', ein: 'x' },
  { z: '²', t: 'x^{2}', ein: '^2' },
  { z: '^', t: 'x^{n}', ein: '^' },
  { z: '/', t: '\\tfrac{a}{b}', ein: '/' },
  { z: '√', t: '\\sqrt{\\,}', ein: 'sqrt(' },
  { z: '∛', t: '\\sqrt[3]{\\,}', ein: 'root(3, ' },
  { z: '(', t: '(', ein: '(' },
  { z: ')', t: ')', ein: ')' },
  { z: '=', t: '=', ein: ' = ' },
  { z: ';', t: ';', ein: '; ' },
  { z: 'π', t: '\\pi', ein: 'pi' },
];

let leiste = null, aktiv = null, satzNr = null;

function symbolleiste(satz = SYMBOLE) {
  if (!leiste) {
    leiste = document.createElement('div');
    leiste.className = 'symbolleiste';
    leiste.addEventListener('pointerdown', klick);
    document.body.append(leiste);
  }
  if (!leiste.isConnected) document.body.append(leiste);
  if (satzNr !== satz) {
    satzNr = satz;
    leiste.innerHTML = satz.map((s) => `<button type="button" data-ein="${s.ein}" tabindex="-1">${formel(s.t)}</button>`).join('');
  }
  return leiste;
}
function klick(e) {
  {
    const b = e.target.closest('[data-ein]');
    if (!b || !aktiv) return;
    e.preventDefault();
    const { selectionStart: a, selectionEnd: z, value } = aktiv;
    const roh = b.dataset.ein, k = roh.indexOf('|'), ein = roh.replace('|', '');
    const ziel = a + (k < 0 ? ein.length : k);
    aktiv.value = value.slice(0, a) + ein + value.slice(z);
    aktiv.setSelectionRange(ziel, ziel);
    aktiv.dispatchEvent(new Event('input', { bubbles: true }));
  }
}

// Symbolleiste an ein beliebiges Eingabefeld hängen (nur Touchgeräte)
export function symbolleisteFuer(input, satz = SYMBOLE) {
  if (!matchMedia('(pointer: coarse)').matches) {
    // Desktop: in Aufgaben eigene Zeile direkt unter den Eingabefeldern (verdeckt nichts), sonst schwebend neben/unter dem Feld
    input.addEventListener('focus', () => {
      aktiv = input;
      const l = symbolleiste(satz), reihe = input.closest('.felder, .menge, .lo-haupt');
      if (reihe) {
        l.classList.remove('schwebend'); l.classList.add('an', 'inline');
        l.style.left = l.style.top = '';
        if (l.previousElementSibling !== reihe) reihe.after(l);
        return;
      }
      if (l.classList.contains('inline')) { l.classList.remove('inline'); document.body.append(l); }
      const r = input.getBoundingClientRect();
      l.classList.add('an', 'schwebend');
      const rechts = !input.closest('.feld')?.parentElement?.querySelectorAll('input')[1] && r.right + 10 + l.offsetWidth < innerWidth - 8;
      l.style.left = `${rechts ? r.right + scrollX + 10 : Math.max(8, Math.min(r.left + scrollX, scrollX + innerWidth - l.offsetWidth - 8))}px`;
      l.style.top = `${rechts ? r.top + scrollY + (r.height - l.offsetHeight) / 2 : r.bottom + scrollY + 6}px`;
    });
    input.addEventListener('blur', () => setTimeout(() => {
      const neu = document.activeElement;
      if (neu === input || aktiv === neu) return;
      // inline bleibt stehen, damit „Prüfen“ beim Klicken nicht wegrutscht
      if (leiste?.classList.contains('inline') && !(neu?.tagName === 'INPUT' && !leiste.previousElementSibling?.contains(neu))) return;
      leiste?.classList.remove('an');
    }, 60));
    return;
  }
  // Touch: die eigene Bildschirmtastatur (gemeinsam/tastatur.js) hat alle Zeichen – Leiste nur, wenn sie ausgeschaltet ist
  const eigene = () => window.Bildschirmtastatur?.einstellungen().an;
  input.addEventListener('focus', () => { if (eigene()) { leiste?.classList.remove('an'); return; } aktiv = input; const l = symbolleiste(satz); if (l.classList.contains('inline')) { l.classList.remove('inline'); document.body.append(l); } l.classList.add('an'); l.classList.remove('schwebend'); leiste.style.left = leiste.style.top = ''; });
  input.addEventListener('blur', () => setTimeout(() => { if (document.activeElement !== input && document.activeElement?.tagName !== 'INPUT') leiste?.classList.remove('an'); }, 60));
}

// Formel aus der Eingabe (mit Cursor), auch für Gleichungen und Listen: „x = 3; x = -2“
const CURSOR = '\\htmlClass{tr-cursor}{\\vphantom{X}}';
const TRENNER = { '=': '=', ';': ';\;', '<': '<', '>': '>', '≤': '\\le', '≥': '\\ge' };
// „12 000“ und „1 1/2“ versteht der Rechner nicht als Term, für die Anzeige aber schon
const zahlTex = (t) => {
  const g = /^([-−]?)(\d+) +(\d+)\/(\d+)$/.exec(t);
  if (g) return `${g[1] ? '-' : ''}${g[2]}\\tfrac{${g[3]}}{${g[4]}}`;
  return /^[-−]?\d{1,3}( \d{3})+(,\d+)?$/.test(t) ? t.replace(',', '{,}').replace(/ /g, '\\,') : null;
};
export function eingabeFormel(text, pos = null) {
  const teile = text.split(/([=;<>≤≥])/);
  let start = 0, out = '';
  for (const t of teile) {
    const ende = start + t.length;
    if (TRENNER[t] && t.length === 1) out += ` ${TRENNER[t]} `;
    else {
      const p = pos != null && pos >= start && pos <= ende ? pos - start : null;
      const lead = t.length - t.trimStart().length, inner = t.trim();
      if (!inner) out += p != null ? CURSOR : '';
      else {
        const q = p == null ? null : Math.max(0, Math.min(inner.length, p - lead));
        const x = eingabeTex(inner, q) ?? (q == null ? zahlTex(inner) : null);
        if (x == null) return null;
        out += x;
      }
    }
    start = ende;
  }
  return out;
}

// Ein Feld: <label> = <input> [Vorschau]. Mit Vorschau wird die Eingabe direkt als Formel im Feld gezeigt.
// variable: Taste der Bildschirmtastatur (sonst aus „f(t) =“ im Label), extra: Zusatzreihe der Bildschirmtastatur, z. B. 'A B C |'
// Wörter in Beschriftungen („Anzahl =“) gerade setzen, nicht wie ein Produkt aus Variablen
const wortLabel = (l) => (/\\(text|mathrm|begin)/.test(l) ? l : l.replace(/(^|[^\\a-zA-ZäöüÄÖÜß])([A-ZÄÖÜ]?[a-zäöüß]{3,})(?![a-zA-ZäöüÄÖÜß{])/g, '$1\\text{$2}'));

export function feld({ name, label = '', nach = '', platzhalter = '', breit = false, vorschau = true, formel: alsFormel, variable, extra }) {
  const fm = alsFormel ?? vorschau;
  const el = document.createElement('label');
  el.className = 'feld' + (breit ? ' breit' : '');
  el.innerHTML = `${label ? `<span class="feld-label">${formel(wortLabel(label))}</span>` : ''}
    <span class="ff${fm ? ' formel' : ''}"><input type="text" name="${name}" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="text" placeholder="${platzhalter}">${fm ? '<span class="ff-anz" aria-hidden="true"></span>' : ''}</span>
    ${nach ? `<span class="feld-label">${formel(nach)}</span>` : ''}`;
  const input = el.querySelector('input');
  const v = variable || (/^[a-zA-Z]\w*\(([a-z])\)/.exec(label.trim()) || [])[1];
  if (v && v !== 'x') input.dataset.tastaturVar = v;
  if (extra) input.dataset.tastaturExtra = extra;
  const box = el.querySelector('.ff'), anz = el.querySelector('.ff-anz');
  input.addEventListener('input', () => el.classList.remove('falsch', 'richtig'));
  if (anz) {
    let basisBreite = 0;
    const zeichne = () => {
      const v = input.value, fokus = document.activeElement === input;
      const auswahl = input.selectionStart !== input.selectionEnd;
      const t = v.trim() && !auswahl ? eingabeFormel(v, fokus ? input.selectionStart : null) : null;
      box.classList.toggle('roh', !t);
      box.classList.toggle('fokus', fokus);
      anz.innerHTML = t ? formel(t) : '';
      // Feld wächst mit der Formel
      if (!basisBreite) basisBreite = input.offsetWidth;
      if (basisBreite) input.style.width = t ? `${Math.max(basisBreite, anz.scrollWidth + 26)}px` : '';
      const kh = t ? Math.max(0, ...[...anz.querySelectorAll('.katex-html > span')].map((x) => x.getBoundingClientRect().height)) : 0;
      input.style.height = kh > 28 ? `${Math.ceil(kh) + 18}px` : '';
    };
    const nativ = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    Object.defineProperty(input, 'value', { get() { return nativ.get.call(this); }, set(w) { nativ.set.call(this, w); requestAnimationFrame(zeichne); }, configurable: true });
    ['input', 'focus', 'blur', 'keyup', 'click', 'select'].forEach((ev) => input.addEventListener(ev, zeichne));
    document.addEventListener('selectionchange', () => { if (document.activeElement === input) zeichne(); });
  }
  symbolleisteFuer(input);
  return el;
}
