// Werkzeug: Prozent- und Zinsrechner – Prozentwert, Grundwert, Prozentsatz, Veränderung, Zinsen, Zinseszins

import { icon } from '../../ui/icons.js';
import { lies, esc, dezTex, schritteHtml, ergebnisHtml } from '../gemeinsam.js';

const Z = (x) => dezTex(x, 4);
// Geld immer mit zwei Stellen, wenn es Cent gibt
const geldZahl = (x) => dezTex(x, 2).replace(/(\{,\}\d)$/, '$10');
const GELD = (x) => `${geldZahl(x)}\\,€`;

export const MODI = {
  wert: { titel: 'Prozentwert W gesucht', felder: [['g', 'Grundwert G', ''], ['p', 'Prozentsatz p', '%']] },
  grund: { titel: 'Grundwert G gesucht', felder: [['w', 'Prozentwert W', ''], ['p', 'Prozentsatz p', '%']] },
  satz: { titel: 'Prozentsatz p gesucht', felder: [['w', 'Prozentwert W', ''], ['g', 'Grundwert G', '']] },
  aenderung: { titel: 'Erhöhen / Vermindern', felder: [['g', 'Ausgangswert', ''], ['p', 'Änderung', '%']], extra: 'richtung' },
  zinsen: { titel: 'Zinsen berechnen', felder: [['k', 'Kapital K', '€'], ['p', 'Zinssatz p', '%'], ['t', 'Zeit t', '']], extra: 'einheit' },
  zinseszins: { titel: 'Zinseszins', felder: [['k', 'Startkapital K₀', '€'], ['p', 'Zinssatz p', '%'], ['t', 'Laufzeit n', 'Jahre']] },
};

export function rechne(modus, v, opt = {}) {
  const sc = [];
  const frage = (t, tex) => sc.push({ titel: t, tex });
  if (modus === 'wert') {
    const W = (v.g * v.p) / 100;
    frage('Formel', `W = G \\cdot \\frac{p}{100}`);
    frage('Einsetzen', `W = ${Z(v.g)} \\cdot \\frac{${Z(v.p)}}{100} = ${Z(W)}`);
    sc.push({ titel: 'Dreisatz', text: 'Dasselbe als Dreisatz: Erst 1 % ausrechnen, dann mit \\(p\\) malnehmen.', tex: `\\begin{aligned}100\\,\\% &\\;\\hat{=}\\; ${Z(v.g)}\\\\ 1\\,\\% &\\;\\hat{=}\\; ${Z(v.g)} : 100 = ${Z(v.g / 100)}\\\\ ${Z(v.p)}\\,\\% &\\;\\hat{=}\\; ${Z(v.g / 100)} \\cdot ${Z(v.p)} = ${Z(W)}\\end{aligned}` });
    return { schritte: sc, tex: `W = ${Z(W)}`, wert: W };
  }
  if (modus === 'grund') {
    if (v.p === 0) return { fehler: 'Der Prozentsatz darf nicht 0 sein.' };
    const G = (v.w * 100) / v.p;
    frage('Formel', `G = \\frac{W \\cdot 100}{p} = W : \\frac{p}{100}`);
    frage('Einsetzen', `G = \\frac{${Z(v.w)} \\cdot 100}{${Z(v.p)}} = ${Z(G)}`);
    sc.push({ titel: 'Dreisatz', tex: `\\begin{aligned}${Z(v.p)}\\,\\% &\\;\\hat{=}\\; ${Z(v.w)}\\\\ 1\\,\\% &\\;\\hat{=}\\; ${Z(v.w)} : ${Z(v.p)} = ${Z(v.w / v.p)}\\\\ 100\\,\\% &\\;\\hat{=}\\; ${Z(v.w / v.p)} \\cdot 100 = ${Z(G)}\\end{aligned}` });
    return { schritte: sc, tex: `G = ${Z(G)}`, wert: G };
  }
  if (modus === 'satz') {
    if (v.g === 0) return { fehler: 'Der Grundwert darf nicht 0 sein.' };
    const p = (v.w / v.g) * 100;
    frage('Formel', `p = \\frac{W}{G} \\cdot 100\\,\\%`);
    frage('Einsetzen', `p = \\frac{${Z(v.w)}}{${Z(v.g)}} \\cdot 100\\,\\% = ${Z(v.w / v.g)} \\cdot 100\\,\\% = ${Z(p)}\\,\\%`);
    return { schritte: sc, tex: `p = ${Z(p)}\\,\\%`, wert: p };
  }
  if (modus === 'aenderung') {
    const vorz = opt.richtung === 'ab' ? -1 : 1;
    const f = 1 + (vorz * v.p) / 100, neu = v.g * f, d = neu - v.g;
    frage('Wachstumsfaktor', `q = 1 ${vorz > 0 ? '+' : '-'} \\frac{${Z(v.p)}}{100} = ${Z(f)}`);
    sc.push({ titel: 'Neuer Wert', text: 'Ausgangswert mal Wachstumsfaktor.', tex: `G_{\\text{neu}} = ${Z(v.g)} \\cdot ${Z(f)} = ${Z(neu)}` });
    frage('Änderung', `${Z(neu)} - ${Z(v.g)} = ${d < 0 ? '-' : '+'}${Z(Math.abs(d))}`);
    return { schritte: sc, tex: `G_{\\text{neu}} = ${Z(neu)}`, wert: neu };
  }
  if (modus === 'zinsen') {
    const einh = opt.einheit || 'jahre';
    const teiler = einh === 'jahre' ? 1 : einh === 'monate' ? 12 : 360;
    const tJahre = v.t / teiler;
    const zins = v.k * (v.p / 100) * tJahre;
    frage('Formel', `Z = K \\cdot \\frac{p}{100} \\cdot t`);
    if (einh !== 'jahre') sc.push({ titel: 'Zeit in Jahren', text: einh === 'monate' ? 'Ein Jahr hat 12 Monate.' : 'Im Bankwesen rechnet man das Jahr mit 360 Tagen.', tex: `t = \\frac{${Z(v.t)}}{${teiler}}\\text{ Jahre}` });
    frage('Einsetzen', `Z = ${geldZahl(v.k)} \\cdot \\frac{${Z(v.p)}}{100} \\cdot ${einh === 'jahre' ? Z(v.t) : `\\frac{${Z(v.t)}}{${teiler}}`} = ${GELD(zins)}`);
    return { schritte: sc, tex: `Z = ${GELD(zins)}`, wert: zins };
  }
  // Zinseszins
  const n = Math.round(v.t);
  if (!(n >= 0 && n <= 100) || Math.abs(v.t - n) > 1e-9) return { fehler: 'Die Laufzeit muss eine ganze Zahl von 0 bis 100 Jahren sein.' };
  const q = 1 + v.p / 100, Kn = v.k * q ** n;
  frage('Formel', `K_n = K_0 \\cdot \\left(1 + \\frac{p}{100}\\right)^{n}`);
  frage('Einsetzen', `K_{${n}} = ${Z(v.k)} \\cdot \\left(1 + \\frac{${Z(v.p)}}{100}\\right)^{${n}} = ${Z(v.k)} \\cdot ${Z(q)}^{${n}} = ${GELD(Kn)}`);
  const zeilen = [];
  let k = v.k;
  for (let j = 1; j <= n; j++) { const z = k * (v.p / 100); zeilen.push([j, k, z, k + z]); k += z; }
  return { schritte: sc, tex: `K_{${n}} = ${GELD(Kn)}`, wert: Kn, tabelle: zeilen, zinsen: Kn - v.k };
}

export function prozentWerkzeug(huelle, { speicher, sichern }) {
  const zu = speicher.prozentZustand || (speicher.prozentZustand = { modus: 'wert', werte: { g: '80', p: '15' }, richtung: 'auf', einheit: 'jahre' });
  huelle.innerHTML = `<section class="rw">
    <div class="rw-eingabe">
      <div class="rw-kopf"><h1>Prozent und Zinsen</h1>
        <button class="ul-knopf" id="pBsp">${icon('zufall')}<span>Beispiel</span></button>
        <button class="ul-knopf" id="pLeer">${icon('reset')}<span>Leeren</span></button>
      </div>
      <label class="rw-auswahl"><span>Aufgabe</span><select id="pModus">${Object.entries(MODI).map(([k, m]) => `<option value="${k}">${m.titel}</option>`).join('')}</select></label>
      <div class="rw-felderliste" id="pFelder"></div>
      <div class="rw-optionen" id="pOpt"></div>
    </div>
    <div class="rw-weg" id="pWeg"></div>
  </section>`;
  const q = (s) => huelle.querySelector(s), weg = q('#pWeg'), felder = q('#pFelder'), opt = q('#pOpt');
  const baue = () => {
    const m = MODI[zu.modus];
    q('#pModus').value = zu.modus;
    felder.innerHTML = m.felder.map(([k, name, einheit]) => `<label class="rw-feld"><span>${name}</span><div><input data-k="${k}" inputmode="decimal" autocomplete="off" value="${esc(zu.werte[k] ?? '')}">${einheit ? `<i>${einheit}</i>` : ''}</div></label>`).join('');
    opt.innerHTML = m.extra === 'richtung'
      ? `<div class="segment" data-s="richtung"><button data-v="auf">Erhöhen</button><button data-v="ab">Vermindern</button></div>`
      : m.extra === 'einheit' ? `<div class="segment" data-s="einheit"><button data-v="jahre">Jahre</button><button data-v="monate">Monate</button><button data-v="tage">Tage</button></div>` : '';
    rechneAus();
  };
  const rechneAus = () => {
    sichern();
    const m = MODI[zu.modus], v = {};
    let ok = true;
    for (const [k] of m.felder) {
      // „15 %“ im Prozentfeld heißt 15, „1.000 €“ heißt tausend
      const roh = String(zu.werte[k] ?? '').replace(/€/g, '');
      const b = lies(k === 'p' ? roh.replace(/%/g, '') : roh, { tausender: k !== 'p' }), el = felder.querySelector(`[data-k="${k}"]`);
      const leer = !(zu.werte[k] ?? '').trim();
      v[k] = b && !leer ? b.wert : null;
      el.classList.toggle('fehler', !leer && !b);
      if (v[k] == null) ok = false;
    }
    opt.querySelectorAll('[data-v]').forEach((b) => b.classList.toggle('aktiv', b.dataset.v === zu[b.parentElement.dataset.s]));
    if (!ok) { weg.innerHTML = `<p class="rw-leer">${felder.querySelector('.fehler') ? 'Bitte nur Zahlen eingeben.' : 'Gib alle Werte ein.'}</p>`; return; }
    const r = rechne(zu.modus, v, { richtung: zu.richtung, einheit: zu.einheit });
    if (r.fehler) { weg.innerHTML = `<p class="rw-leer">${r.fehler}</p>`; return; }
    const tab = r.tabelle ? `<h2 class="rw-h2">Jahr für Jahr</h2><div class="rw-tabelle"><table><thead><tr><th>Jahr</th><td>Kapital</td><td>Zinsen</td><td>Neues Kapital</td></tr></thead><tbody>${r.tabelle.map(([j, a, z, e]) => `<tr><th>${j}</th><td>${a.toFixed(2).replace('.', ',')} €</td><td>${z.toFixed(2).replace('.', ',')} €</td><td>${e.toFixed(2).replace('.', ',')} €</td></tr>`).join('')}</tbody></table></div>` : '';
    weg.innerHTML = `${schritteHtml(r.schritte)}${ergebnisHtml('eindeutig', 'Ergebnis', r.tex)}${tab}`;
  };
  q('#pModus').addEventListener('change', (e) => { zu.modus = e.target.value; baue(); });
  felder.addEventListener('input', (e) => { const k = e.target.dataset.k; if (k) { zu.werte[k] = e.target.value; rechneAus(); } });
  opt.addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b) { zu[b.parentElement.dataset.s] = b.dataset.v; rechneAus(); } });
  q('#pLeer').onclick = () => { zu.werte = {}; baue(); felder.querySelector('input')?.focus(); };
  q('#pBsp').onclick = () => {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const g = r(4, 60) * 10, p = [2, 3, 5, 8, 10, 12, 15, 20, 25, 30][r(0, 9)];
    const w = (g * p) / 100;
    zu.werte = { wert: { g, p }, grund: { w, p }, satz: { w, g }, aenderung: { g, p }, zinsen: { k: r(5, 100) * 100, p: r(1, 6), t: r(1, 12) * 30 }, zinseszins: { k: r(5, 100) * 100, p: r(1, 6), t: r(3, 15) } }[zu.modus];
    if (zu.modus === 'zinsen') zu.einheit = 'tage';
    Object.keys(zu.werte).forEach((k) => { zu.werte[k] = String(zu.werte[k]).replace('.', ','); });
    baue();
  };
  baue();
  return () => {};
}
