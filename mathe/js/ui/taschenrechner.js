// Wissenschaftlicher Taschenrechner als verschiebbares Pop-up (am Handy als Bogen von unten)
// Eingabe wird als Formel angezeigt (MATH), Brüche über eine eigene Taste mit Platzhaltern

import { einlesen, auswerten, anzeige, eingabeTex, RechenFehler } from '../core/rechenwerk.js';
import { Bruch } from '../core/bruch.js';

const VAR = ['A', 'B', 'C', 'D', 'E', 'F', 'M', 'x', 'y'];
const WINKEL = ['deg', 'rad', 'gra'];
const WINKEL_NAME = { deg: 'DEG', rad: 'RAD', gra: 'GRA' };

// Tasten: l = Beschriftung, ins = Einfügetext, s/insS = Zweitbelegung (SHIFT), k = Art
const T = (l, ins, s = '', insS = '', extra = {}) => ({ l, ins, s, insS, k: 'fn', ...extra });
const Z = (l) => ({ l, ins: l, k: 'zahl' });
const FUNKTIONEN = [
  { a: 'shift', l: 'SHIFT', k: 'shift' }, { a: 'alpha', l: 'ALPHA', k: 'alpha' }, { a: 'links', l: '◀', k: 'nav' }, { a: 'hr', l: '', k: 'nav' }, { a: 'rechts', l: '▶', k: 'nav' },
  T('▭⁄▭', 'bruch(□;□)', 'Abs', 'abs('), T('√▭', '√(', '∛', '∛('), T('x²', '^2', 'x³', '^3'), T('xʸ', '^', 'ʸ√x', 'wurzel(□;□)'), T('log', 'log(', '10ˣ', '10^'),
  T('ln', 'ln(', 'eˣ', 'e^'), T('x⁻¹', '⁻¹', 'x!', '!'), T('(', '(', 'kgV', 'kgV(□;□)'), T(')', ')', ';', ';'), { a: 'sd', l: 'S⇔D', s: 'Ran#', k: 'fn' },
  T('sin', 'sin(', 'sin⁻¹', 'sin⁻¹(', { hyp: true }), T('cos', 'cos(', 'cos⁻¹', 'cos⁻¹(', { hyp: true }), T('tan', 'tan(', 'tan⁻¹', 'tan⁻¹(', { hyp: true }), { a: 'hyp', l: 'hyp', k: 'fn' }, T('(−)', '-', '%', '%'),
  T('d/dx', 'ableit(□;□)'), T('∫', 'integral(□;□;□)'), T('Σ', 'summe(□;k;□;□)', 'Π', 'produkt(□;k;□;□)'), T('SOLVE', 'solve(□;0)', 'ggT', 'ggT(□;□)'), T('x', 'x', 'y', 'y'),
  { a: 'sto', l: 'STO', k: 'fn' }, { a: 'rcl', l: 'RCL', k: 'fn' }, T('π', 'π', 'e', 'e'), T('nCr', 'nCr(□;□)', 'nPr', 'nPr(□;□)'), { a: 'mplus', l: 'M+', s: 'M−', k: 'fn' },
];
const ZAHLEN = [
  Z('7'), Z('8'), Z('9'), { a: 'del', l: 'DEL', k: 'rot' }, { a: 'ac', l: 'AC', s: 'OFF', k: 'rot' },
  Z('4'), Z('5'), Z('6'), T('×', '×', '', '', { k: 'op' }), T('÷', '÷', 'mod', 'mod(□;□)', { k: 'op' }),
  Z('1'), Z('2'), Z('3'), T('+', '+', '', '', { k: 'op' }), T('−', '−', '', '', { k: 'op' }),
  Z('0'), T(',', ',', '', '', { k: 'zahl' }), T('×10ˣ', '×10^', '', '', { k: 'op' }), { a: 'ans', l: 'Ans', k: 'op' }, { a: 'gleich', l: '=', k: 'gleich' },
];
const TASTEN = [...FUNKTIONEN, ...ZAHLEN];

const OPERATOREN = new Set(['+', '−', '×', '÷', '^', '×10^', '^2', '^3', '⁻¹', '!', '%']);
// ganze Funktionsnamen auf einmal löschen
const NAMEN = '(?:a?(?:sin|cos|tan)h?(?:⁻¹)?|ableit|integral|summe|produkt|solve|zufall|abs|ln|log|wurzel|bruch|ggT|kgV|nCr|nPr|mod|√|∛)';
const NAME_VOR_CURSOR = new RegExp(`(?:${NAMEN}\\($|(?:Ans|×10\\^)$)`);

function katex(tex, block = false) {
  try {
    return window.katex.renderToString(tex, { displayMode: block, throwOnError: false, strict: false, trust: (c) => c.command === '\\htmlClass' });
  } catch { return ''; }
}

export function taschenrechner({ speicher, sichern, werkzeuge: holeWerkzeuge = () => [] }) {
  // je nach Schulform eine andere Liste, deshalb jedes Mal frisch
  const alleWerkzeuge = () => (typeof holeWerkzeuge === 'function' ? holeWerkzeuge() : holeWerkzeuge);
  const z = (speicher.taschenrechner ||= { verlauf: [], vars: {}, winkel: 'deg' });
  z.verlauf ||= []; z.vars ||= {}; z.winkel ||= 'deg';

  const LABEL = { '▭⁄▭': '<span class="tr-ik-bruch" aria-label="Bruch"><i></i><b></b><i></i></span>', '√▭': '<span class="tr-ik-wurzel">√<i></i></span>' };
  const taste = (t, i) => t.a === 'hr'
    ? `<div class="tr-zelle"><i></i><div class="tr-hr"><button class="tr-taste nav" data-v2="hoch" aria-label="Nach oben">▲</button><button class="tr-taste nav" data-v2="runter" aria-label="Nach unten">▼</button></div></div>`
    : `<div class="tr-zelle"><i>${t.s || ''}</i><button class="tr-taste ${t.k}${t.a ? ` a-${t.a}` : ''}" data-i="${i}"${t.l === '▭⁄▭' ? ' aria-label="Bruch"' : ''}>${LABEL[t.l] || t.l}</button></div>`;
  const huelle = document.createElement('div');
  huelle.className = 'tr-fenster';
  huelle.hidden = true;
  huelle.setAttribute('role', 'dialog');
  huelle.setAttribute('aria-label', 'Taschenrechner');
  huelle.innerHTML = `
    <div class="tr-kopf" id="trKopf"><span class="tr-griff" aria-hidden="true"></span><button class="tr-titel" id="trTitel" aria-haspopup="true" aria-expanded="false"><b id="trTitelText">Taschenrechner</b><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button><span class="tr-fueller"></span><span class="tr-wz-akt" id="trWzAkt"></span>
      <button class="tr-ikon" id="trVerlaufKnopf" data-tip="Verlauf" aria-label="Verlauf"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg></button>
      <button class="tr-ikon" id="trZu" data-tip="Schließen" aria-label="Schließen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </div>
    <div class="tr-anzeige" id="trAnzeige">
      <div class="tr-status" id="trStatus"></div>
      <div class="tr-formel" id="trFormel"></div>
      <input class="tr-roh" id="trEin" data-tastatur="aus" inputmode="none" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Rechnung">
      <div class="tr-ergebnis" id="trErg"></div>
      <div class="tr-vars" id="trVars" hidden></div>
    </div>
    <div class="tr-tasten tr-fn" id="trFn">${FUNKTIONEN.map((t, i) => taste(t, i)).join('')}</div>
    <div class="tr-tasten tr-zahlen" id="trZahlen">${ZAHLEN.map((t, i) => taste(t, i + FUNKTIONEN.length)).join('')}</div>
    <div class="tr-verlauf" id="trVerlauf" hidden></div>
    <div class="tr-wz-menue" id="trWzMenue" hidden></div>
    <div class="tr-wz-box" id="trWzBox" hidden></div>`;
  document.body.appendChild(huelle);

  const q = (s) => huelle.querySelector(s);
  const ein = q('#trEin'), formelEl = q('#trFormel'), erg = q('#trErg'), status = q('#trStatus'), varsZeile = q('#trVars'), verlaufBox = q('#trVerlauf');
  const zustand = { shift: false, alpha: false, hyp: false, ausstehend: null, letzt: null, bruch: true, nachErgebnis: false, verlaufPos: -1 };

  const umgebung = () => { const env = { ...z.vars }; if (z.ans) env.Ans = z.ans; return env; };
  const wertAus = (v) => (v ? { f: v.f, b: v.b ? { z: v.b.z, n: v.b.n } : null } : null);

  // ----- Anzeige -----
  const formelZeichnen = () => {
    const t = ein.value;
    if (!t) { formelEl.innerHTML = katex('\\htmlClass{tr-cursor}{\\vphantom{X}}'); return; }
    const tex = eingabeTex(t, zustand.nachErgebnis ? null : (ein.selectionStart ?? t.length));
    formelEl.innerHTML = tex ? katex(tex) : `<span class="tr-rohtext">${t.replace(/</g, '&lt;')}</span>`;
    const c = formelEl.querySelector('.tr-cursor');
    if (c) { const fr = formelEl.getBoundingClientRect(), cr = c.getBoundingClientRect(); if (cr.right > fr.right - 8 || cr.left < fr.left + 8) formelEl.scrollLeft += cr.left - fr.left - fr.width / 2; }
    else formelEl.scrollLeft = formelEl.scrollWidth;
  };

  const ergebnisZeichnen = (res, mitPi, vorschau = false) => {
    erg.classList.toggle('vorschau', vorschau);
    erg.classList.remove('fehler');
    if (!res) { erg.innerHTML = ''; return; }
    const a = anzeige(res, { bruch: zustand.bruch, mitPi });
    const dez = a.symbolisch && zustand.bruch && !vorschau ? `<span class="tr-dez">${res.b && res.b.istDezimal?.() ? '=' : '≈'} ${a.dezText}</span>` : '';
    erg.innerHTML = `${dez}<span class="tr-haupt">${katex(`${vorschau ? '' : '=' }${a.tex}`)}</span>`;
  };
  const fehlerZeigen = (m) => { erg.classList.add('fehler'); erg.classList.remove('vorschau'); erg.textContent = m; };

  // Rückmeldung nach STO und M+: welcher Wert steht jetzt im Speicher?
  const speicherZeigen = (name, v) => {
    erg.classList.remove('fehler', 'vorschau');
    erg.innerHTML = `<span class="tr-haupt">${katex(`${name} = ${anzeige(v, { bruch: zustand.bruch }).tex}`)}</span>`;
  };

  const statusZeichnen = () => {
    const teile = [];
    if (zustand.shift) teile.push('<b class="s">SHIFT</b>');
    if (zustand.alpha || zustand.ausstehend) teile.push(`<b class="a">${zustand.ausstehend === 'sto' ? 'STO' : zustand.ausstehend === 'rcl' ? 'RCL' : 'ALPHA'}</b>`);
    if (zustand.hyp) teile.push('<b class="h">hyp</b>');
    teile.push(`<button class="chip" data-chip="winkel" data-tip="Winkelmaß wechseln">${WINKEL_NAME[z.winkel]}</button>`);
    if (z.vars.M !== undefined && z.vars.M.f !== 0) teile.push('<span>M</span>');
    teile.push(`<button class="chip" data-chip="bruch" data-tip="Bruch/Dezimal umschalten">${zustand.bruch ? 'Bruch' : 'Dezimal'}</button>`);
    status.innerHTML = teile.join('');
    q('.a-shift').classList.toggle('an', zustand.shift);
    q('.a-alpha').classList.toggle('an', zustand.alpha || !!zustand.ausstehend);
    q('.a-hyp').classList.toggle('an', zustand.hyp);
    huelle.classList.toggle('mit-shift', zustand.shift);
    varsZeile.hidden = !(zustand.alpha || zustand.ausstehend);
  };
  const varsZeichnen = () => {
    varsZeile.innerHTML = `<span>${zustand.ausstehend === 'sto' ? 'Speichern in' : zustand.ausstehend === 'rcl' ? 'Abrufen aus' : 'Variable'}</span>${VAR.map((v) => `<button data-v="${v}" title="${z.vars[v] !== undefined ? 'Wert: ' + anzeige(z.vars[v]).text : 'leer'}"${z.vars[v] !== undefined ? ' class="belegt"' : ''}>${v}</button>`).join('')}`;
  };

  // ----- Eingabe -----
  const auswahl = (a, b = a) => { ein.setSelectionRange(a, b); };
  const einfuegen = (text) => {
    if (zustand.nachErgebnis) {
      ein.value = OPERATOREN.has(text) && z.ans ? 'Ans' : '';
      zustand.nachErgebnis = false;
      auswahl(ein.value.length);
    }
    zustand.verlaufPos = -1;
    const a = ein.selectionStart ?? ein.value.length, b = ein.selectionEnd ?? a;
    ein.value = ein.value.slice(0, a) + text + ein.value.slice(b);
    const platz = text.indexOf('□');
    if (platz >= 0) auswahl(a + platz, a + platz + 1); else auswahl(a + text.length);
    if (!handy()) ein.focus({ preventScroll: true });
    vorschau();
  };

  const vorschau = () => {
    formelZeichnen();
    if (!ein.value.trim() || ein.value.includes('□')) { ergebnisZeichnen(null); return; }
    try { const r = auswerten(einlesen(ein.value), umgebung(), z.winkel); ergebnisZeichnen(r, /π/.test(ein.value), true); } catch { ergebnisZeichnen(null); }
  };

  const gleich = () => {
    const text = ein.value.trim().replace(/=+$/, ''); // "2+3=" aus der Zwischenablage
    if (!text) return;
    if (text.includes('□')) { fehlerZeigen('Nicht alle Felder sind ausgefüllt'); return; }
    try {
      const r = auswerten(einlesen(text), umgebung(), z.winkel);
      z.ans = wertAus(r);
      const mitPi = /π/.test(text);
      const a = anzeige(r, { bruch: true, mitPi });
      z.verlauf.unshift({ a: text, e: a.text, t: a.tex, w: z.ans });
      if (z.verlauf.length > 50) z.verlauf.length = 50;
      Object.assign(zustand, { nachErgebnis: true, letzt: { r, mitPi }, verlaufPos: -1 });
      formelZeichnen();
      ergebnisZeichnen(r, mitPi);
      sichern();
    } catch (e) {
      fehlerZeigen(e instanceof RechenFehler ? e.message : 'Syntaxfehler');
    }
  };

  // ----- Cursor-Navigation -----
  const NAME_AB = new RegExp(`^(?:${NAMEN}\\(|Ans|×10\\^)`);
  const setzeCursor = (p) => {
    const t = ein.value;
    p = Math.max(0, Math.min(t.length, p));
    if (t[p] === '□') auswahl(p, p + 1); else auswahl(p);
  };
  // ein Schritt: ganzes Funktionswort samt "(" wird übersprungen
  const schrittRechts = (t, b) => { const m = NAME_AB.exec(t.slice(b)); return b + (m ? m[0].length : 1); };
  const schrittLinks = (t, a) => { const m = NAME_VOR_CURSOR.exec(t.slice(0, a)); return a - (m ? m[0].length : 1); };

  const springe = (richtung) => {
    zustand.verlaufPos = -1;
    const t = ein.value, a = ein.selectionStart ?? 0, b = ein.selectionEnd ?? a;
    if (zustand.nachErgebnis) { zustand.nachErgebnis = false; setzeCursor(t.length); formelZeichnen(); return; }
    if (richtung > 0) setzeCursor(b >= t.length ? t.length : schrittRechts(t, b));
    else setzeCursor(a <= 0 ? 0 : schrittLinks(t, a));
    formelZeichnen();
  };

  // Aufbau der Klammerstruktur: umgebende Funktionsaufrufe mit ihren Argumenten
  const struktur = (t, p) => {
    const keller = [], fertig = [];
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (c === '(') {
        const m = new RegExp(`${NAMEN}$`).exec(t.slice(0, i));
        keller.push({ name: m ? m[0] : '', offen: i, args: [i + 1], ende: -1 });
      } else if (c === ';' && keller.length) keller.at(-1).args.push(i + 1);
      else if (c === ')' && keller.length) { const f = keller.pop(); f.ende = i; fertig.push(f); }
    }
    fertig.push(...keller.map((f) => ({ ...f, ende: t.length })));
    return fertig
      .filter((f) => f.offen < p && p <= f.ende)
      .sort((x, y) => y.offen - x.offen) // innerste zuerst
      .map((f) => ({ ...f, idx: f.args.filter((st) => st <= p).length - 1, grenzen: f.args.map((st, k) => [st, k + 1 < f.args.length ? f.args[k + 1] - 1 : f.ende]) }));
  };
  const OBEN = { bruch: { 1: 0 }, wurzel: { 1: 0 }, integral: { 0: 2, 1: 2 }, summe: { 0: 3, 1: 3, 2: 3 }, produkt: { 0: 3, 1: 3, 2: 3 } };
  const UNTEN = { bruch: { 0: 1 }, wurzel: { 0: 1 }, integral: { 0: 1, 2: 1 }, summe: { 0: 2, 3: 2 }, produkt: { 0: 2, 3: 2 } };

  const vertikal = (richtung) => {
    let t = ein.value;
    const a = ein.selectionStart ?? t.length;
    // eine unveränderte Zeile aus dem Verlauf: weiter blättern statt den Cursor zu bewegen
    const blaettert = zustand.verlaufPos >= 0 && z.verlauf[zustand.verlaufPos]?.a === t;
    // gerade gerechnet: die oberste Zeile im Verlauf ist schon zu sehen
    if (zustand.nachErgebnis && z.verlauf[0]?.a === t) zustand.verlaufPos = 0;
    if (!zustand.nachErgebnis && !blaettert && t.trim()) {
      for (const f of struktur(t, a)) {
        const ziel = (richtung < 0 ? OBEN : UNTEN)[f.name.replace(/\($/, '')]?.[f.idx];
        if (ziel === undefined || !f.grenzen[ziel]) continue;
        const [von, bis] = f.grenzen[ziel];
        if (t.slice(von, bis) === '□') auswahl(von, bis); else auswahl(bis);
        formelZeichnen();
        return;
      }
      // keine Struktur: an den Anfang bzw. das Ende der Eingabe
      setzeCursor(richtung < 0 ? 0 : t.length); formelZeichnen();
      return;
    }
    // leere Eingabe oder nach Ergebnis: Verlauf durchblättern
    const n = Math.max(-1, Math.min(z.verlauf.length - 1, zustand.verlaufPos + (richtung < 0 ? 1 : -1)));
    zustand.verlaufPos = n;
    ein.value = n < 0 ? '' : z.verlauf[n].a;
    zustand.nachErgebnis = false; auswahl(ein.value.length); vorschau();
  };

  const aktion = (t) => {
    switch (t.a) {
      case 'shift': zustand.shift = !zustand.shift; zustand.alpha = false; break;
      case 'alpha': zustand.alpha = !zustand.alpha; zustand.ausstehend = null; zustand.shift = false; varsZeichnen(); break;
      case 'links': springe(-1); break;
      case 'rechts': springe(1); break;
      case 'modus': z.winkel = WINKEL[(WINKEL.indexOf(z.winkel) + 1) % 3]; sichern(); if (zustand.nachErgebnis) gleich(); else vorschau(); break;
      case 'hyp': zustand.hyp = !zustand.hyp; break;
      case 'sd': {
        if (zustand.shift) { zustand.shift = false; einfuegen('zufall()'); break; }
        zustand.bruch = !zustand.bruch;
        if (zustand.nachErgebnis && zustand.letzt) ergebnisZeichnen(zustand.letzt.r, zustand.letzt.mitPi); else vorschau();
        break;
      }
      case 'sto': zustand.shift = false; zustand.alpha = false; if (!z.ans) { fehlerZeigen('Noch kein Ergebnis'); zustand.ausstehend = null; } else zustand.ausstehend = 'sto'; varsZeichnen(); break;
      case 'rcl': zustand.shift = false; zustand.alpha = false; zustand.ausstehend = 'rcl'; varsZeichnen(); break;
      case 'mplus': {
        const minus = zustand.shift; zustand.shift = false;
        let r;
        try { r = ein.value.trim() && !zustand.nachErgebnis ? auswerten(einlesen(ein.value), umgebung(), z.winkel) : z.ans; }
        catch (e) { fehlerZeigen(e instanceof RechenFehler ? e.message : 'Syntaxfehler'); break; }
        if (!r) { fehlerZeigen('Noch kein Ergebnis'); break; }
        // wie gerechnet: M + Wert bzw. M − Wert, Brüche bleiben dabei genau
        const m = z.vars.M ?? { f: 0, b: { z: 0, n: 1 } };
        const summe = auswerten(einlesen(minus ? 'M-Ans' : 'M+Ans'), { M: m, Ans: wertAus(r) }, z.winkel);
        z.vars.M = wertAus(summe);
        sichern(); speicherZeigen('M', z.vars.M); break;
      }
      case 'del': {
        if (zustand.nachErgebnis) { zustand.nachErgebnis = false; auswahl(ein.value.length); }
        const a = ein.selectionStart ?? 0, b = ein.selectionEnd ?? a;
        if (a > 0) {
          const m = NAME_VOR_CURSOR.exec(ein.value.slice(0, a));
          const n = m ? m[0].length : 1;
          ein.value = ein.value.slice(0, a - n) + ein.value.slice(a);
          if (a !== b) auswahl(a - n, a - n + (b - a)); else auswahl(a - n);
        }
        vorschau(); break;
      }
      case 'ac': {
        if (zustand.shift) { schliessen(); zustand.shift = false; break; }
        ein.value = ''; erg.innerHTML = ''; erg.classList.remove('fehler', 'vorschau');
        Object.assign(zustand, { nachErgebnis: false, letzt: null, ausstehend: null, alpha: false, shift: false, hyp: false });
        formelZeichnen(); break;
      }
      case 'gleich': gleich(); break;
      case 'ans': zustand.shift = false; einfuegen('Ans'); break;
    }
    statusZeichnen();
  };

  const druecke = (t) => {
    if (t.a) { aktion(t); return; }
    let text = zustand.shift && t.insS ? t.insS : t.ins;
    if (t.hyp && zustand.hyp) text = `${zustand.shift ? 'a' : ''}${t.l}h(`;
    zustand.shift = false; zustand.hyp = false;
    einfuegen(text);
    statusZeichnen();
  };

  huelle.addEventListener('click', (e) => {
    const b = e.target.closest('.tr-taste'); if (!b) return;
    if (b.dataset.v2) { vertikal(b.dataset.v2 === 'hoch' ? -1 : 1); statusZeichnen(); return; }
    druecke(TASTEN[+b.dataset.i]);
  });
  huelle.addEventListener('pointerdown', (e) => { if (e.target.closest('.tr-taste, .tr-vars button, .tr-status .chip')) e.preventDefault(); });
  // Klick in die Formel: Cursor an die angeklickte Stelle (auch in Zähler und Nenner)
  let mess = null;
  const positionAn = (cx, cy) => {
    const t = ein.value;
    const pos = [0];
    for (let i = 0; i < t.length;) { const m = NAME_AB.exec(t.slice(i)); i += m ? m[0].length : 1; pos.push(i); }
    if (!mess) { mess = formelEl.cloneNode(false); mess.removeAttribute('id'); mess.classList.add('tr-mess'); formelEl.parentNode.append(mess); }
    mess.style.width = `${formelEl.clientWidth}px`;
    // Bezugspunkt: der sichtbare Cursor; im Messfeld wird dieselbe Stelle gerendert
    const dc = formelEl.querySelector('.tr-cursor');
    if (!dc) return null;
    const dr = dc.getBoundingClientRect();
    const p0 = ein.selectionStart ?? t.length;
    const t0 = eingabeTex(t, p0);
    if (!t0) return null;
    mess.innerHTML = katex(t0);
    const c0 = mess.querySelector('.tr-cursor').getBoundingClientRect();
    const ox = dr.left - c0.left, oy = (dr.top + dr.bottom) / 2 - (c0.top + c0.bottom) / 2;
    let beste = null, bw = Infinity;
    for (const p of pos) {
      const tex = eingabeTex(t, p); if (!tex) continue;
      mess.innerHTML = katex(tex);
      const c = mess.querySelector('.tr-cursor'); if (!c) continue;
      const cr = c.getBoundingClientRect();
      const w = (cx - (cr.left + ox)) ** 2 + (2.5 * (cy - ((cr.top + cr.bottom) / 2 + oy))) ** 2;
      if (w < bw) { bw = w; beste = p; }
    }
    mess.innerHTML = '';
    return beste;
  };
  formelEl.addEventListener('click', (ev) => {
    const t = ein.value;
    if (!t) { if (!handy()) ein.focus({ preventScroll: true }); return; }
    const p = positionAn(ev.clientX, ev.clientY);
    zustand.nachErgebnis = false;
    if (!handy()) ein.focus({ preventScroll: true });
    setzeCursor(p ?? t.length);
    formelZeichnen();
  });

  status.addEventListener('click', (e) => {
    const c = e.target.closest('[data-chip]'); if (!c) return;
    if (c.dataset.chip === 'winkel') aktion({ a: 'modus' }); else aktion({ a: 'sd' });
  });
  varsZeile.addEventListener('click', (e) => {
    const b = e.target.closest('[data-v]');
    if (!b) return;
    const v = b.dataset.v;
    if (zustand.ausstehend === 'sto') { z.vars[v] = wertAus(z.ans); sichern(); speicherZeigen(v, z.vars[v]); }
    else einfuegen(v);
    zustand.alpha = false; zustand.ausstehend = null;
    varsZeichnen(); statusZeichnen();
  });

  // physische Tastatur
  ein.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); gleich(); return; }
    if (e.key === 'Escape') { schliessen(); return; }
    if (e.key === 'Tab') { e.preventDefault(); springe(e.shiftKey ? -1 : 1); return; }
    if (e.key === 'Backspace') { e.preventDefault(); aktion({ a: 'del' }); return; }
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); vertikal(e.key === 'ArrowUp' ? -1 : 1); return; }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); springe(e.key === 'ArrowRight' ? 1 : -1); statusZeichnen(); return; }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      if (e.key === '/') { einfuegen('÷'); return; }
      einfuegen({ '*': '×', '-': '−' }[e.key] || e.key);
    }
  });
  ein.addEventListener('input', () => { zustand.nachErgebnis = false; vorschau(); });
  ein.addEventListener('keyup', (e) => { if (e.key.startsWith('Arrow') || e.key === 'Home' || e.key === 'End') formelZeichnen(); });
  huelle.addEventListener('keydown', (e) => e.stopPropagation());

  // ----- Verlauf -----
  // Ein altes Ergebnis übernehmen: die Rechnung selbst, solange sie heute noch dasselbe ergibt.
  // Hängt sie an Ans, einem Speicher oder dem Zufall, kommt der damalige Wert in die Eingabe.
  const alsEingabe = (v) => {
    if (!v.w || !/Ans|zufall|(?<![A-Za-z])[A-FMxy](?![a-z])/.test(v.a)) return `(${v.a})`;
    const { f, b } = v.w;
    if (b) return `(${new Bruch(b.z, b.n).ganz ? b.z : `${b.z}÷${b.n}`})`;
    const [m, e] = String(f).split('e');
    return `(${m.replace('.', ',')}${e ? `×10^${Number(e)}` : ''})`;
  };
  const verlaufZeichnen = () => {
    verlaufBox.innerHTML = `<div class="tr-vl-kopf"><b>Verlauf</b><button id="trVlLeer" ${z.verlauf.length ? '' : 'disabled'}>Leeren</button><button id="trVlZu">Zurück</button></div>
      <div class="tr-vl-liste">${z.verlauf.length ? z.verlauf.map((v, i) => `<div class="tr-vl-eintrag"><button data-a="${i}" class="tr-vl-a">${katex(eingabeTex(v.a) || v.a)}</button><button data-e="${i}" class="tr-vl-e">${katex(`= ${v.t || v.e}`)}</button></div>`).join('') : '<p class="tr-vl-leer">Noch nichts gerechnet.</p>'}</div>`;
  };
  q('#trVerlaufKnopf').onclick = () => { verlaufBox.hidden = !verlaufBox.hidden; if (!verlaufBox.hidden) verlaufZeichnen(); };
  verlaufBox.addEventListener('click', (e) => {
    const a = e.target.closest('[data-a]'), r = e.target.closest('[data-e]');
    if (e.target.closest('#trVlZu')) { verlaufBox.hidden = true; return; }
    if (e.target.closest('#trVlLeer')) { z.verlauf = []; sichern(); verlaufZeichnen(); return; }
    if (a) { ein.value = z.verlauf[+a.dataset.a].a; zustand.nachErgebnis = false; verlaufBox.hidden = true; auswahl(ein.value.length); vorschau(); }
    if (r) { verlaufBox.hidden = true; einfuegen(alsEingabe(z.verlauf[+r.dataset.e])); }
  });

  // ----- Öffnen, Schließen, Verschieben -----
  function handy() { return window.matchMedia('(max-width: 700px)').matches; }
  const begrenzen = () => {
    if (handy()) { huelle.style.left = huelle.style.top = ''; return; }
    const b = huelle.getBoundingClientRect();
    const x = Math.min(Math.max(0, z.x ?? 0), Math.max(0, innerWidth - b.width));
    // der Rechner bleibt ganz im Fenster, sonst fehlen unten die Zifferntasten
    const y = Math.min(Math.max(0, z.y ?? 0), Math.max(0, innerHeight - b.height - 6));
    huelle.style.left = `${x}px`; huelle.style.top = `${y}px`;
  };
  const platzieren = () => {
    if (z.x === undefined || z.y === undefined) {
      const kopf = document.getElementById('kopf');
      z.x = Math.max(8, innerWidth - 400);
      z.y = (kopf ? kopf.offsetHeight : 60) + 12;
    }
    begrenzen();
  };
  let ziehen = null;
  q('#trKopf').addEventListener('pointerdown', (e) => {
    if (handy() || e.target.closest('button')) return;
    const b = huelle.getBoundingClientRect();
    ziehen = { dx: e.clientX - b.left, dy: e.clientY - b.top };
    q('#trKopf').setPointerCapture(e.pointerId);
    huelle.classList.add('zieht');
  });
  q('#trKopf').addEventListener('pointermove', (e) => {
    if (!ziehen) return;
    z.x = e.clientX - ziehen.dx; z.y = e.clientY - ziehen.dy;
    begrenzen();
    z.x = parseFloat(huelle.style.left); z.y = parseFloat(huelle.style.top);
  });
  // wächst der Rechner (Speicherzeile, Werkzeug), rückt er nach oben
  if (window.ResizeObserver) new ResizeObserver(() => { if (!huelle.hidden && !ziehen) begrenzen(); }).observe(huelle);
  const ziehEnde = () => { if (ziehen) { ziehen = null; huelle.classList.remove('zieht'); sichern(); } };
  q('#trKopf').addEventListener('pointerup', ziehEnde);
  q('#trKopf').addEventListener('pointercancel', ziehEnde);
  window.addEventListener('resize', () => { if (!huelle.hidden) begrenzen(); });

  // ----- Werkzeuge im Rechner -----
  const wzMenue = q('#trWzMenue'), wzBox = q('#trWzBox'), titelKnopf = q('#trTitel'), titelText = q('#trTitelText');
  const instanzen = new Map();
  let aktivWz = null;
  const wzZu = () => { wzMenue.hidden = true; titelKnopf.setAttribute('aria-expanded', 'false'); };
  const zeigeWz = async (w) => {
    wzZu();
    if (w.href) { schliessen(); location.hash = w.href; return; }
    aktivWz = w.id === 'rechner' ? null : w;
    huelle.classList.toggle('tr-wz', !!aktivWz);
    titelText.textContent = aktivWz ? aktivWz.text : 'Taschenrechner';
    wzBox.hidden = !aktivWz;
    if (!handy()) begrenzen();
    q('#trVerlaufKnopf').hidden = !!aktivWz;
    verlaufBox.hidden = true;
    for (const [id, el] of instanzen) { const an = !!aktivWz && aktivWz.id === id; el.hidden = !an; if (el._akt) el._akt.hidden = !an; }
    if (aktivWz && !instanzen.has(aktivWz.id)) {
      const el = document.createElement('div'); el.className = 'tr-wz-inhalt'; el.innerHTML = '<p class="tr-wz-laed">Lädt …</p>';
      wzBox.append(el); instanzen.set(aktivWz.id, el);
      try { const start = await aktivWz.lade(); el.innerHTML = ''; start(el, { speicher, sichern });
        // Beispiel/Leeren wandern als Symbolknöpfe in die Kopfzeile des Rechners
        const akt = document.createElement('span'); akt.className = 'tr-wz-akt-gr';
        el.querySelectorAll('.rw-kopf > .ul-knopf').forEach((b) => { const t = b.textContent.trim(); b.className = 'tr-ikon'; b.dataset.tip = t; b.setAttribute('aria-label', t); b.querySelector('span')?.remove(); akt.append(b); });
        el._akt = akt; akt.hidden = !(aktivWz && instanzen.get(aktivWz.id) === el); q('#trWzAkt').append(akt);
        if (!handy()) begrenzen(); }
      catch (err) { el.innerHTML = '<p class="tr-wz-laed">Konnte nicht geladen werden.</p>'; instanzen.delete(aktivWz.id); }
    }
    wzMenueZeichnen();
    if (!aktivWz && !handy()) ein.focus({ preventScroll: true });
  };
  const wzMenueZeichnen = () => {
    const alle = [{ id: 'rechner', text: 'Taschenrechner', ik: 'Σ' }, ...alleWerkzeuge()];
    wzMenue.innerHTML = alle.map((w) => `<button class="tr-wz-punkt${(aktivWz ? aktivWz.id : 'rechner') === w.id ? ' aktiv' : ''}" data-w="${w.id}"><i>${w.ik || '▦'}</i><span>${w.text}</span></button>`).join('');
  };
  titelKnopf.addEventListener('click', () => {
    if (!alleWerkzeuge().length) return;
    if (!wzMenue.hidden) { wzZu(); return; }
    wzMenueZeichnen(); wzMenue.hidden = false; titelKnopf.setAttribute('aria-expanded', 'true');
  });
  wzMenue.addEventListener('click', (e) => {
    const b = e.target.closest('[data-w]'); if (!b) return;
    zeigeWz(b.dataset.w === 'rechner' ? { id: 'rechner' } : alleWerkzeuge().find((w) => w.id === b.dataset.w));
  });
  huelle.addEventListener('pointerdown', (e) => { if (!wzMenue.hidden && !e.target.closest('#trWzMenue, #trTitel')) wzZu(); });
  const mitWerkzeug = (id) => { const w = alleWerkzeuge().find((x) => x.id === id); if (w) zeigeWz(w); };

  const oeffnen = () => {
    huelle.hidden = false;
    platzieren(); statusZeichnen(); varsZeichnen(); formelZeichnen();
    if (!handy() && !aktivWz) ein.focus({ preventScroll: true });
    document.documentElement.classList.add('tr-offen');
    document.dispatchEvent(new CustomEvent('taschenrechner', { detail: true }));
  };
  const schliessen = () => {
    huelle.hidden = true;
    document.documentElement.classList.remove('tr-offen');
    document.dispatchEvent(new CustomEvent('taschenrechner', { detail: false }));
  };
  q('#trZu').onclick = schliessen;
  const umschalten = () => (huelle.hidden ? oeffnen() : schliessen());
  // Esc (und damit auch „Zurück“ am Handy) schließt zuerst den Rechner, nicht die Seite dahinter
  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || huelle.hidden || e.target.closest?.('input, textarea')) return;
    if (['suche', 'werkzeugMenue', 'klasseWahl'].some((id) => document.getElementById(id)?.hidden === false)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (!wzMenue.hidden) wzZu(); else if (!verlaufBox.hidden) verlaufBox.hidden = true; else schliessen();
  }, true);

  statusZeichnen();
  return { oeffnen, schliessen, umschalten, mitWerkzeug, istOffen: () => !huelle.hidden };
}
