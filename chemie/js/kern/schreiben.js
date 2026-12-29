// Formeln und Gleichungen schon beim Tippen richtig setzen: „SO42-“ → SO₄²⁻, „2H2+O2->2H2O“ → 2 H₂ + O₂ → 2 H₂O. Gelesen wird das von kern/formel.js.
const TIEF = '₀₁₂₃₄₅₆₇₈₉', HOCH = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const tief = (z) => [...z].map((c) => TIEF[c]).join(''), hoch = (z) => [...z].map((c) => HOCH[c]).join('');
// Eingabe in einfache Zeichen zurückführen, Hochgestelltes bekommt ein ^ davor
function roh(t) {
  let aus = '', oben = false;
  for (const c of t) {
    const i = TIEF.indexOf(c), j = HOCH.indexOf(c), v = c === '⁺' ? '+' : c === '⁻' ? '-' : '';
    if (j >= 0 || v) { if (!oben && !aus.endsWith('^')) aus += '^'; oben = true; aus += v || j; continue; }
    oben = false;
    aus += i >= 0 ? i : /[−–]/.test(c) ? '-' : /[∙*]/.test(c) ? '·' : c;
  }
  return aus;
}
const FOLGT = /^[A-Z0-9([]/; // danach beginnt ein neuer Stoff

/** gleichung = true: + und -> zwischen Stoffen erkennen */
export function schreibe(text, gleichung = false) {
  const t = roh(text); let aus = '', i = 0;
  const trenner = (z, n) => { aus = `${aus.replace(/ +$/, '')} ${z} `; i += n; while (t[i] === ' ') i++; };
  // „SO₄₂“ oder „Ca₂“ vor dem Vorzeichen: die letzte Zahl gehört zur Ladung
  const ladungszahl = () => {
    const z = /[₀-₉]+$/.exec(aus)?.[0] || '', wort = aus.split(/[\s·]/).pop();
    if (z.length > 1 || (z && /^\d*[A-Z][a-z]?[₀-₉]$/.test(wort))) aus = aus.slice(0, -1) + HOCH[TIEF.indexOf(z.at(-1))];
  };
  while (i < t.length) {
    const c = t[i], rest = t.slice(i);
    let m;
    if (gleichung && (m = /^(<=>|<->|->|=>|→|⇌)/.exec(rest))) { trenner(/^<|⇌/.test(m[0]) ? '⇌' : '→', m[0].length); continue; }
    if ((m = /^\^(\d*)([+-]?)/.exec(rest))) {
      const danach = rest.slice(m[0].length);
      if (gleichung && m[2] === '-' && danach[0] === '>') { aus += tief(m[1]); i += m[1].length + 1; continue; }
      if (gleichung && m[2] === '+' && FOLGT.test(danach)) { aus += tief(m[1]); trenner('+', m[0].length); continue; }
      if (!m[1] && m[2]) ladungszahl();
      aus += m[1] || m[2] ? hoch(m[1]) + (m[2] === '+' ? '⁺' : m[2] === '-' ? '⁻' : '') : '^'; i += m[0].length; continue;
    }
    if (gleichung && (m = /^\d+(?=[A-Za-z([])/.exec(rest)) && /(^|[ ])$/.test(aus)) { aus += `${m[0]} `; i += m[0].length; continue; }
    if (/\d/.test(c)) { aus += /[A-Za-z)\]₀-₉]$/.test(aus) ? TIEF[c] : c; i++; continue; }
    if (gleichung && c === '+' && /[⁺⁻]$/.test(aus)) { trenner('+', 1); continue; }
    if ((c === '+' || c === '-') && /[A-Za-z)\]₀-₉]$/.test(aus)) {
      if (gleichung && c === '+' && FOLGT.test(rest.slice(1))) { trenner('+', 1); continue; }
      ladungszahl();
      aus += c === '+' ? '⁺' : '⁻'; i++; continue;
    }
    if (gleichung && c === '+' && t[i + 1] && t[i + 1] !== ' ') { aus += '+ '; i++; continue; }
    aus += c; i++;
  }
  return aus;
}

/** So viele Zeichen löscht die Löschtaste auf einmal: „Na“, „²⁺“, „ → “ */
export function loeschLaenge(davor) {
  const m = / [+→⇌] $/.exec(davor) || /[⁰¹²³⁴-⁹]*[⁺⁻]$/.exec(davor) || /[A-Z][a-z]$/.exec(davor);
  return m ? m[0].length : 1;
}

/** Eingabefeld beim Tippen umschreiben, Schreibmarke bleibt an ihrer Stelle. danach() läuft nach jeder Änderung. */
export function schreibfeld(e, { gleichung = false, danach = () => {} } = {}) {
  const um = (ev) => {
    if (!ev?.isComposing) {
      const alt = e.value, neu = schreibe(alt, gleichung), p = e.selectionStart ?? alt.length;
      if (neu !== alt) { const q = p >= alt.length ? neu.length : Math.min(neu.length, schreibe(alt.slice(0, p), gleichung).length); e.value = neu; if (document.activeElement === e) e.setSelectionRange(q, q); }
    }
    danach();
  };
  e.addEventListener('input', um); e.addEventListener('compositionend', () => um());
  return um;
}
