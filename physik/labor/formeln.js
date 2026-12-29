// Formelsammlung: suchen, aufklappen, Werte eingeben, Rechenweg wie im Unterricht. Dazu Umrechner, Vorsätze, Konstanten, Tabellen.
// Rechnung: formeln-kern.js, Formeln: formeln-daten.js, Einheiten und Tabellen: formeln-werte.js
import { $, $$, esc, icon, formel, lies, flash } from '../../gemeinsam/nawi/js/kern.js';
import fach from '../fach.js';
import { FORMELN } from './formeln-daten.js';
import { KLASSEN, einheit, UMRECHNER, VORSAETZE, BEISPIEL_VORSATZ, KONSTANTEN, RICHTWERTE, TABELLEN } from './formeln-werte.js';
import { schreibe, zahl, hochZahl, eingabe, ziffern, stellenAus, loese, symTex, einsetzTex, einheitTex, namen, inRechen, vonRechen } from './formeln-kern.js';
import { STIL } from './formeln-stil.js';

const ID = new Map(FORMELN.map((f) => [f.id, f]));
const thema = (id) => fach.themen.find((t) => t.id === id);
const stufeTitel = (id) => fach.stufen.find((s) => s.id === id)?.titel;
const TABS = [['formeln', 'Formeln'], ['um', 'Umrechnen'], ['vor', 'Vorsätze'], ['konst', 'Konstanten'], ['tab', 'Tabellen']];
const FARBE = { kraft: 'var(--z-rot)', tempo: 'var(--z-blau)', beschl: 'var(--z-gruen)', strom: 'var(--z-orange)', spannung: 'var(--z-violett)' };
const farbe = (vd) => FARBE[vd.k] || 'var(--fach)';
const ortsfaktoren = [['Erde', 9.81], ['gerundet', 10], ['Mond', 1.62], ['Mars', 3.71], ['Jupiter', 24.8]];
const GRIECHISCH = ['ρ', 'λ', 'η', 'ω', 'Δ', 'Ω', 'µ', 'α', 'γ', 'φ'];

const BEISPIELE = [
  ['Anhalteweg bei 50 km/h', 'anhalteweg', 's', { v: ['50', 'km/h'], tr: ['1', 's'], a: ['8', 'm/s²'] }],
  ['Doppelt so schnell bremsen', 'bremsweg', 's', { v: ['100', 'km/h'], a: ['8', 'm/s²'] }],
  ['Stromkosten im Jahr', 'kosten', 'Ko', { W: ['150', 'kWh'], p: ['0,35', '€/kWh'] }],
  ['Teewasser kochen', 'waerme', 'Q', { c: ['4,19', 'kJ/(kg·K)'], m: ['1,0', 'kg'], dT: ['85', 'K'] }],
  ['Wie tief ist der Brunnen?', 'fall-s', 's', { g: ['9,81', 'm/s²'], t: ['2,5', 's'] }],
  ['Bahn eines Fernsehsatelliten', 'kepler3', 'r', { T: ['23,93', 'h'], M: ['5,972·10^24', 'kg'] }],
  ['Grünes Licht in Elektronenvolt', 'photon-l', 'E', { lam: ['532', 'nm'] }],
  ['Licht im Aquarium gefangen', 'grenzwinkel', 'a', { n1: ['1,33', ''], n2: ['1,00', ''] }],
];
const nah = (x, y, t = 0.02) => Math.abs(x - y) <= t * Math.abs(y);
// Aufträge: gelöst, sobald die passende Rechnung mit passenden Werten erscheint (Werte in SI)
const AUFTRAEGE = [
  ['gold', 'Wie viel wiegt ein Liter Gold?', (f, z, e) => f === 'dichte' && z === 'm' && nah(e.V, 0.001) && nah(e.rho, 19300)],
  ['anhalten', 'Wie lang ist der Anhalteweg bei 100 km/h auf nasser Straße (4 m/s²)?', (f, z, e) => f === 'anhalteweg' && z === 's' && nah(e.v, 100 / 3.6) && nah(e.a, 4)],
  ['pendel', 'Wie lang muss ein Pendel sein, das 2 s für eine Schwingung braucht?', (f, z, e) => f === 'fadenpendel' && z === 'l' && nah(e.T, 2)],
  ['diamant', 'Ab welchem Winkel wird Licht in Diamant total reflektiert?', (f, z, e) => f === 'grenzwinkel' && z === 'a' && nah(e.n1, 2.42) && nah(e.n2, 1)],
  ['mond', 'Wie schwer drückt dein Ranzen (6 kg) auf dem Mond?', (f, z, e) => f === 'gewichtskraft' && z === 'F' && nah(e.m, 6) && nah(e.g, 1.62)],
  ['echo', 'Ein Echo kommt nach 3 s zurück. Wie weit ist die Felswand?', (f, z, e) => f === 'echo' && z === 's' && nah(e.t, 3)],
];

// Beispielwert „54 g“ → ['54', 'g']
const teile = (b) => { const m = b.match(/^(\S+)\s*(.*)$/); return [m[1], m[2]]; };
const startWerte = (F) => Object.fromEntries(Object.keys(F.v).map((n) => { const [w, u] = teile(F.v[n].b); return [n, { text: w, einheit: u }]; }));
const startZiel = (F) => F.erst || Object.keys(F.sol)[0];
const symbol = (vd) => formel(vd.s);
const einheitName = (u) => u || 'ohne Einheit';
const gleichungTex = (F) => F.tex || `${schreibe(F.eq[0], symTex(F))} = ${schreibe(F.eq[1], symTex(F))}`;
const bereich = (F) => fach.bereiche.find((b) => b.id === thema(F.t).bereich);

/* ---------- Suche ---------- */
const flach = (s) => String(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/μ/g, 'µ').replace(/[₀-₉]/g, (c) => '0123456789'['₀₁₂₃₄₅₆₇₈₉'.indexOf(c)]);
const TEXSYM = { '\\rho': 'ρ rho', '\\lambda': 'λ lambda', '\\eta': 'η eta', '\\omega': 'ω omega', '\\Delta': 'Δ delta', '\\mu': 'µ mu my', '\\alpha': 'α alpha', '\\beta': 'β beta', '\\gamma': 'γ gamma', '\\varphi': 'φ phi', '\\vartheta': 'ϑ theta', '\\Phi': 'Φ phi', '\\delta': 'δ delta', '\\varepsilon': 'ε epsilon', '\\sigma': 'σ sigma', '\\pi': 'π pi', '\\tau': 'τ tau' };
const zeichenVon = (tex) => {
  const extra = Object.entries(TEXSYM).filter(([k]) => tex.includes(k)).map(([, v]) => v);
  const s = tex.replace(/\\text\{([^}]*)\}/g, '$1').replace(/\\[a-zA-Z]+/g, ' ').replace(/[{}_^$|\\']/g, '');
  return [s, ...extra];
};
const INDEX = FORMELN.map((F, i) => {
  const t = thema(F.t), vs = Object.values(F.v || {});
  const sym = new Set(vs.flatMap((v) => [...zeichenVon(v.s).flatMap((x) => x.split(/\s+/)), ...zeichenVon(v.s.split('_')[0])[0].split(/\s+/)]).filter(Boolean));
  const einh = new Set(vs.flatMap((v) => KLASSEN[v.k].liste.map((e) => flach(e.n))).filter(Boolean));
  const haupt = new Set(vs.map((v) => flach(teile(v.b)[1])).filter(Boolean));
  return { F, i, sym, einh, haupt, name: flach(F.name), text: flach([F.name, t.titel, F.kw, ...vs.map((v) => v.n), ...vs.map((v) => KLASSEN[v.k].name), F.info ? F.text + ' ' + F.tex : '', bereich(F).titel].join(' ')), greek: flach([...sym].join(' ')) };
});
export function suche(q, liste = INDEX) {
  const w = q.trim().split(/\s+/).filter(Boolean);
  if (!w.length) return null;
  const punkte = liste.map((e) => {
    let p = 0;
    for (const x of w) {
      let f = flach(x);
      if (f === 'ohm') f = 'ω';
      let s = 0;
      if (e.sym.has(x)) s = 60; // Formelzeichen genau
      else if (e.haupt.has(f)) s = 45; // Einheit genau, wie in der Formel
      else if (e.einh.has(f)) s = 25;
      if (x.length === 1) { /* ein Zeichen: nur Formelzeichen und Einheit */ }
      else if (e.name.startsWith(f)) s = Math.max(s, 90); else if (e.name.includes(f)) s = Math.max(s, 70);
      else if (new RegExp(`(^|[\\s(-])${f.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}`).test(e.text)) s = Math.max(s, 35);
      else if (x === 'Ω' || f === 'ω') { if (e.einh.has('ω')) s = Math.max(s, 25); }
      else if (f.length > 2 && e.text.includes(f)) s = Math.max(s, 20);
      else if (e.greek.split(' ').includes(f)) s = Math.max(s, 40);
      if (!s) return null;
      p += s;
    }
    return { e, p };
  }).filter(Boolean).sort((a, b) => b.p - a.p || a.e.i - b.e.i);
  return punkte.map((x) => x.e.F);
}

export default (el) => {
  const stil = document.createElement('style'); stil.textContent = STIL; document.head.append(stil);
  const lese = (s, k, d) => { try { return JSON.parse(s.getItem(k)) ?? d; } catch { return d; } };
  const Z = lese(sessionStorage, 'physik:formeln', null) || { tab: 'formeln', q: '', stufe: 'alle', offen: null, oben: 'anhalteweg', werte: {}, nur: false, um: { k: 'tempo', w: '50', von: 'km/h', nach: 'm/s' }, vor: { w: '3,5', von: 'k', nach: '', basis: 'm' }, scroll: 0 };
  const merk = new Set(lese(localStorage, 'physik:formeln:merk', []));
  const geloest = new Set(lese(localStorage, 'physik:formeln:auftraege', []));
  const speichern = () => { try { sessionStorage.setItem('physik:formeln', JSON.stringify(Z)); } catch {} };
  const merken = () => { try { localStorage.setItem('physik:formeln:merk', JSON.stringify([...merk])); localStorage.setItem('physik:formeln:auftraege', JSON.stringify([...geloest])); } catch {} };
  const zustand = (F) => (Z.werte[F.id] ||= { ziel: startZiel(F), ein: startWerte(F), ziel_einheit: null, st: 0, x: null, selbst: false, offen: 0 });

  const wurzel = document.createElement('div'); wurzel.className = 'fsm';
  wurzel.innerHTML = `<div class="fsm-leiste">
      <div class="stufen fsm-tabs" role="tablist">${TABS.map(([k, n]) => `<button type="button" role="tab" data-tab="${k}">${n}</button>`).join('')}</div>
      <div class="fsm-suchzeile"><label class="fsm-suche">${icon('suche')}<input type="search" data-tastatur="mix" enterkeyhint="search" autocomplete="off" spellcheck="false" placeholder="Wort, Zeichen oder Einheit" aria-label="Formeln suchen"><button type="button" class="fsm-leer" aria-label="Suche leeren" hidden>${icon('zu')}</button></label></div>
      <div class="fsm-griech" hidden>${GRIECHISCH.map((g) => `<button type="button" data-g="${g}">${g}</button>`).join('')}</div>
    </div>
    <div class="fsm-filter"><div class="fsm-chips">${[['alle', 'Alle'], ...fach.stufen.map((s) => [s.id, s.titel])].map(([k, n]) => `<button type="button" data-stufe="${k}">${k === 'alle' ? n : `Kl. ${n}`}</button>`).join('')}<button type="button" data-nur aria-pressed="false">${icon('merken')}Gemerkt</button></div></div>
    <div class="fsm-inhalt"></div>`;
  el.append(wurzel);
  const inhalt = $('.fsm-inhalt', wurzel), feld = $('.fsm-suche input', wurzel), leiste = $('.fsm-leiste', wurzel);
  const abbrueche = new AbortController(), opt = { signal: abbrueche.signal };
  const beobachter = new Set();
  let uhr = 0;
  const kopfHoehe = () => { wurzel.style.setProperty('--fsm-kopf', `${Math.round($('#kopf')?.getBoundingClientRect().height || 60)}px`); wurzel.style.setProperty('--fsm-hoehe', `${Math.round(leiste.getBoundingClientRect().height)}px`); };
  addEventListener('resize', kopfHoehe, opt);

  /* ---------- Formelkarte ---------- */
  const karte = (F, platz = '') => {
    const b = bereich(F), offen = platz === 'oben' || Z.offen === F.id;
    return `<article class="fsm-karte${offen ? ' offen' : ''}" data-id="${F.id}" data-platz="${platz}" style="--b:${b.farbe}">
      <button type="button" class="fsm-kopf" aria-expanded="${offen}">
        <span class="fsm-titel">${esc(F.name)}${thema(F.t).ea || F.ea ? '<em class="ea">eA</em>' : ''}</span>
        <span class="fsm-tex">${formel(gleichungTex(F))}</span>
        <span class="fsm-meta">Kl. ${stufeTitel(thema(F.t).stufe)} · ${esc(thema(F.t).titel)}</span>
      </button>
      ${offen ? `<div class="fsm-innen">${detail(F)}</div>` : ''}
    </article>`;
  };

  function detail(F) {
    const aktion = `<div class="fsm-aktion">
      <button type="button" class="knopf still" data-merk aria-pressed="${merk.has(F.id)}">${icon('merken')}${merk.has(F.id) ? 'Gemerkt' : 'Merken'}</button>
      <a class="knopf still" href="#/t/${F.t}">${icon('buch')}Zum Thema</a></div>`;
    if (F.info) return `<p class="fsm-info-tex">${formel(F.tex, true)}</p><p>${esc(F.text)}</p>${aktion}`;
    const W = zustand(F);
    return `<div class="fsm-detail">
      <div class="fsm-rechner" data-tastatur-gruppe data-tastatur-extra="·10^ −">
        <div class="fsm-gesucht" role="radiogroup" aria-label="Gesuchte Größe"><span>Gesucht</span>${Object.keys(F.sol).map((n) => `<button type="button" role="radio" aria-checked="${n === W.ziel}" data-ziel="${n}" title="${esc(F.v[n].n)}" style="--v:${farbe(F.v[n])}">${symbol(F.v[n])}</button>`).join('')}</div>
        <div class="fsm-zeilen">${Object.entries(F.v).map(([n, vd]) => zeile(F, W, n, vd)).join('')}</div>
        ${F.hinweis ? `<p class="fsm-hinweis">${esc(F.hinweis)}</p>` : ''}
        <div class="fsm-knoepfe"><button type="button" class="knopf leise" data-zufall>${icon('misch')}Neue Werte</button><button type="button" class="knopf still" data-zurueck>${icon('nochmal')}Beispiel</button><button type="button" class="knopf still" data-selbst aria-pressed="${W.selbst}">${icon('stift')}Selbst rechnen</button></div>
      </div>
      <div class="fsm-weg" aria-live="polite"></div>
      <div class="fsm-diagramm"></div>
    </div>${aktion}`;
  }

  function zeile(F, W, n, vd) {
    const ziel = n === W.ziel, e = W.ein[n];
    const einh = ziel ? (W.ziel_einheit ?? e.einheit) : e.einheit;
    const wahl = KLASSEN[vd.k].liste.length > 1 && !vd.fest && !vd.rein;
    const einhFeld = wahl ? `<select data-einheit="${n}" aria-label="Einheit für ${esc(vd.n)}">${KLASSEN[vd.k].liste.filter((u) => u.n !== '' || vd.k === 'anteil').map((u) => `<option value="${esc(u.n)}"${u.n === einh ? ' selected' : ''}>${esc(u.n || '—')}</option>`).join('')}</select>` : `<span class="fsm-fix">${esc(einh)}</span>`;
    const tab = vd.wahl && vd.wahl !== 'g' && TABELLEN.find((t) => t.id === vd.wahl);
    let zusatz = '';
    if (!ziel && tab) zusatz = `<select class="fsm-stoff" data-stoff="${n}" aria-label="Stoff wählen"><option value="">Stoff aus Tabelle wählen</option>${tab.werte.map(([s, a], i) => `<option value="${i}">${esc(s)}: ${esc(a)}${tab.einh ? ' ' + esc(tab.einh) : ''}</option>`).join('')}</select>`;
    if (!ziel && vd.wahl === 'g') zusatz = `<div class="fsm-orte">${ortsfaktoren.map(([o, x]) => `<button type="button" data-ort="${n}" data-x="${x}">${o}</button>`).join('')}</div>`;
    return `<div class="fsm-zeile${ziel ? ' ziel' : ''}${vd.fest ? ' fest' : ''}" data-n="${n}" style="--v:${farbe(vd)}">
      <label class="fsm-name" for="fsm-${F.id}-${n}"><b>${symbol(vd)}</b><span>${esc(vd.ohneName ? vd.n : vd.n)}</span></label>
      <div class="fsm-eingabe">${ziel ? `<output id="fsm-${F.id}-${n}" data-aus>?</output>` : vd.fest ? `<output id="fsm-${F.id}-${n}">${esc(zahl(lies(e.text), Math.min(ziffern(e.text), 11)).text)}</output>` : `<input id="fsm-${F.id}-${n}" data-in="${n}" data-tastatur="zahl" inputmode="decimal" enterkeyhint="next" autocomplete="off" value="${esc(e.text)}">`}${einhFeld}</div>
      ${zusatz}
    </div>`;
  }

  // Zahlen lesen, Fehler am Feld zeigen
  function eingaben(F, W) {
    const ein = {};
    for (const [n, e] of Object.entries(W.ein)) ein[n] = { wert: lies(e.text), einheit: e.einheit, text: e.text };
    return ein;
  }
  const stellen = (F, W) => W.st || stellenAus(Object.entries(F.v).filter(([n, v]) => n !== W.ziel && !v.fest && !(v.min === 1 && v.k === 'zahl') && !(n === 'n' && v.k === 'zahl')).map(([n]) => W.ein[n].text));

  /* ---------- Rechenweg ---------- */
  function rechenweg(F, W) {
    const ein = eingaben(F, W), zv = F.v[W.ziel], zu = W.ziel_einheit ?? W.ein[W.ziel].einheit;
    const r = loese(F, W.ziel, ein, zu);
    const gegeben = Object.keys(F.v).filter((n) => n !== W.ziel && namen(F.sol[W.ziel]).has(n));
    const gz = (n) => { const e = ein[n]; return Number.isFinite(e.wert) ? zahl(e.wert, Math.max(1, Math.min(ziffern(e.text), 11))).tex + einheitTex(F.v[n], e.einheit) : '?'; };
    const tex = (t) => `<div class="fsm-mathe">${formel(`\\displaystyle ${t}`)}</div>`;
    const zs = symTex(F)(W.ziel).tex;
    const schritte = [];
    schritte.push(['Gegeben', gegeben.map((n) => tex(`${F.v[n].s} = ${gz(n)}`)).join('')]);
    schritte.push(['Gesucht', `<div class="fsm-mathe">${formel(zv.s)} <span class="fsm-grau">${esc(zv.n)}${zu ? ` in ${esc(zu)}` : ''}</span></div>`]);
    if (r.fehler) {
      return { r, html: `<ol class="fsm-schritte">${schritte.map(([t, h]) => `<li><h4>${t}</h4>${h}</li>`).join('')}</ol><p class="fsm-fehler" role="alert">${icon('warnung')}<span>${esc(r.fehler)}</span></p>` };
    }
    const um = [];
    for (const n of gegeben) {
      const vd = F.v[n], e = ein[n], rech = r.rech[n];
      if (vd.k === 'winkel' ? e.einheit !== '°' : e.einheit !== rech) {
        const x = vd.k === 'winkel' ? (e.wert * einheit(vd.k, e.einheit).f * 180) / Math.PI : r.env[n];
        um.push(tex(`${vd.s} = ${gz(n)} = ${zahl(x, 5, true).tex}${einheitTex(vd, rech)}`));
      }
    }
    if (um.length) schritte.push(['Umrechnen', um.join('')]);
    const frei = F.eq[0].o === 'var' && F.eq[0].n === W.ziel;
    schritte.push(['Formel', tex(gleichungTex(F))]);
    const nach = schreibe(F.sol[W.ziel], symTex(F));
    schritte.push([frei ? `Nach ${formel(zv.s)} steht sie schon frei` : `Umgestellt nach ${formel(zv.s)}`, frei ? '' : tex(`${zs} = ${nach}`)]);
    schritte.push(['Einsetzen', tex(`${zs} = ${schreibe(F.sol[W.ziel], einsetzTex(F, r.env, r.rech))}`)]);
    const st = stellen(F, W);
    const gerundet = (x) => { const z = zahl(x, st), lang = zahl(x, 12, true); return { z, zeichen: z.tex === lang.tex ? '=' : '\\approx' }; };
    const roh = vonRechen(zv, r.env[W.ziel], r.rech[W.ziel], r.rech[W.ziel]);
    const a = gerundet(roh), gleich = zu === r.rech[W.ziel];
    let erg = `${zs} ${a.zeichen} ${a.z.tex}${einheitTex(zv, r.rech[W.ziel])}`;
    const b = gerundet(r.wert);
    if (!gleich) erg += ` ${b.zeichen === '=' && a.zeichen === '=' ? '=' : '\\approx'} ${b.z.tex}${einheitTex(zv, zu)}`;
    schritte.push(['Ergebnis', `<div class="fsm-mathe fsm-ergebnis">${formel(`\\displaystyle ${erg}`)}</div>`]);
    const ziffernWahl = `<div class="fsm-ziffern"><span>Gültige Ziffern</span>${[0, 2, 3, 4, 5].map((n) => `<button type="button" data-st="${n}" aria-pressed="${(W.st || 0) === n}">${n || 'auto'}</button>`).join('')}</div><p class="fsm-grau">${W.st ? `Gerundet auf ${W.st} gültige Ziffern.` : `Gerundet auf ${st} gültige Ziffern, so genau wie die ungenaueste Angabe (mindestens 2, höchstens 4).`}</p>`;
    return { r, st, anzeige: b.z, einh: zu, schritte, ziffernWahl };
  }

  function zeigeErgebnis(karteEl, F) {
    const W = zustand(F), weg = $('.fsm-weg', karteEl); if (!weg) return;
    const d = rechenweg(F, W), aus = $('[data-aus]', karteEl);
    $$('[data-in]', karteEl).forEach((i) => i.classList.toggle('falsch', !!d.r.fehler && d.r.feld === i.dataset.in && i.value.trim() !== ''));
    if (aus) { aus.innerHTML = d.r.fehler ? '?' : esc(d.anzeige.text); aus.classList.toggle('leer', !!d.r.fehler); }
    const zeigeAlles = !W.selbst || W.offen >= 9;
    if (W.selbst && !zeigeAlles && aus) aus.textContent = '?';
    if (d.html) weg.innerHTML = d.html;
    else {
      const sichtbar = zeigeAlles ? d.schritte : d.schritte.slice(0, 2 + W.offen);
      weg.innerHTML = `<ol class="fsm-schritte">${sichtbar.map(([t, h], i) => `<li class="${t === 'Ergebnis' ? 'erg' : ''}"><h4>${t}</h4>${h}</li>`).join('')}</ol>` +
        (zeigeAlles ? d.ziffernWahl : `<div class="fsm-selbst" data-tastatur-gruppe data-tastatur-extra="·10^ −"><label>Dein Ergebnis<span><input data-meins data-tastatur="zahl" inputmode="decimal" enterkeyhint="done" autocomplete="off"><b>${esc(d.einh)}</b></span></label><div><button type="button" class="knopf haupt" data-pruef>Prüfen</button><button type="button" class="knopf leise" data-tipp>${W.offen + 2 >= d.schritte.length - 1 ? 'Lösung zeigen' : 'Nächster Schritt'}</button></div><p class="fsm-rueck" role="status"></p></div>`);
    }
    $('.fsm-diagramm', karteEl).hidden = !zeigeAlles;
    if (zeigeAlles) diagramm($('.fsm-diagramm', karteEl), F, W, karteEl);
    if (!d.r.fehler && zeigeAlles) pruefeAuftraege(F, W, d.r);
  }

  function pruefeAuftraege(F, W, r) {
    const si = {};
    for (const [n, vd] of Object.entries(F.v)) {
      const x = r.env[n]; if (x == null) continue;
      si[n] = vd.k === 'winkel' ? x : x * einheit(vd.k, r.rech[n]).f;
    }
    for (const [id, text, ok] of AUFTRAEGE) {
      if (!geloest.has(id) && ok(F.id, W.ziel, si)) { geloest.add(id); merken(); flash('Auftrag gelöst'); zeigeAuftraege(); }
    }
  }

  /* ---------- Diagramm: wie hängt die gesuchte Größe von einer gegebenen ab ---------- */
  function diagramm(box, F, W, karteEl) {
    if (!box) return;
    const nutzt = namen(F.sol[W.ziel]);
    const frei = Object.keys(F.v).filter((n) => n !== W.ziel && nutzt.has(n) && !F.v[n].fest);
    if (!frei.length) { box.innerHTML = ''; return; }
    if (!frei.includes(W.x)) W.x = frei.find((n) => !['g'].includes(n)) || frei[0];
    const x = W.x, vd = F.v[x], zv = F.v[W.ziel], zu = W.ziel_einheit ?? W.ein[W.ziel].einheit;
    const ein = eingaben(F, W), x0 = ein[x].wert;
    if (!Number.isFinite(x0)) { box.innerHTML = ''; return; }
    const winkel = vd.k === 'winkel' && ein[x].einheit === '°';
    let lo = Math.min(0, x0 * 2), hi = Math.max(0, x0 * 2);
    if (hi === lo) { lo = 0; hi = 10; }
    if (winkel) { lo = 0; hi = Math.max(90, vd.max || 90); if (vd.max > 90 && x0 <= 90) hi = 90; }
    if (vd.min === 1) { lo = 1; hi = Math.max(2 * x0, 4); }
    if (W.bereich && W.bereich.x === x && x0 >= W.bereich.lo && x0 <= W.bereich.hi) { lo = W.bereich.lo; hi = W.bereich.hi; } else W.bereich = { x, lo, hi };
    const bei = (v) => { const r = loese(F, W.ziel, { ...ein, [x]: { ...ein[x], wert: v } }, zu); return r.fehler ? null : r.wert; };
    const N = 160, pts = [];
    for (let i = 0; i <= N; i++) { const v = lo + ((hi - lo) * i) / N; const y = bei(v); pts.push(y == null ? null : [v, y]); }
    const ys = pts.filter(Boolean).map((p) => p[1]), y0 = bei(x0);
    if (ys.length < 3) { box.innerHTML = ''; return; }
    let yMin = Math.min(0, ...ys), yMax = Math.max(0, ...ys);
    const ref = y0 != null ? Math.abs(y0) : 0;
    if (ref && yMax > ref * 4.5) yMax = ref * 4.5;
    if (ref && yMin < -ref * 4.5) yMin = -ref * 4.5;
    if (yMax === yMin) yMax = yMin + 1;
    const B = Math.max(280, Math.round(box.clientWidth || 600)), H = B < 480 ? 210 : 240, l = 54, r = 14, o = 14, u = 34;
    const X = (v) => l + ((v - lo) / (hi - lo)) * (B - l - r), Y = (v) => o + (1 - (v - yMin) / (yMax - yMin)) * (H - o - u);
    const sch = (sp, n) => { const q = sp / n, e = 10 ** Math.floor(Math.log10(q)); return [1, 2, 5, 10].map((k) => k * e).find((k) => k >= q); };
    const marken = (a, b, n) => { const s = sch(b - a, n), l_ = []; for (let v = Math.ceil(a / s - 1e-9) * s; v <= b + s * 1e-9; v += s) l_.push(+v.toPrecision(12)); return l_; };
    const lab = (v) => zahl(v, 3, true).text;
    let d = '', an = false;
    for (const p of pts) {
      if (!p || p[1] > yMax * 1.02 + 1e-300 || p[1] < yMin * 1.02 - 1e-300) { an = false; continue; }
      d += `${an ? 'L' : 'M'}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`; an = true;
    }
    const col = farbe(zv);
    const kurz = (v) => v.s.replace(/\\text\{([^}]*)\}/g, '$1').replace(/\\hat\s*\{?\\?(\w+)\}?/g, '$1̂').replace(/\\(\w+)/g, (_, c) => ({ rho: 'ρ', lambda: 'λ', eta: 'η', omega: 'ω', Delta: 'Δ', mu: 'µ', alpha: 'α', beta: 'β', gamma: 'γ', varphi: 'φ', vartheta: 'ϑ', Phi: 'Φ', delta: 'δ', varepsilon: 'ε', tfrac: '', bar: '', vec: '', imath: 'i' })[c] ?? '').replace(/_\{([^}]*)\}|_(\w)/g, (_, a, b) => `\u0001${a ?? b}\u0002`).replace(/[{}]/g, '');
    const svgName = (v) => esc(kurz(v)).replace(/\u0001/g, '<tspan dy="3" font-size="10">').replace(/\u0002/g, '</tspan><tspan dy="-3">\u200b</tspan>');
    const xu = ein[x].einheit;
    // Was passiert beim Verdoppeln?
    let satz = '';
    if (y0 != null && x0 !== 0 && !winkel && Math.abs(y0) > 0) {
      const y2 = bei(x0 * 2);
      if (y2 != null) {
        const q = y2 / y0, nahe = (z) => Math.abs(q - z) < 1e-6 * Math.abs(z);
        const w = nahe(2) ? 'doppelt so groß' : nahe(4) ? 'viermal so groß' : nahe(8) ? 'achtmal so groß' : nahe(0.5) ? 'halb so groß' : nahe(0.25) ? 'ein Viertel so groß' : nahe(Math.SQRT2) ? '√2 mal so groß, also etwa 1,41-mal' : nahe(1) ? 'gleich groß' : `${zahl(q, 3, true).text}-mal so groß`;
        satz = `Verdoppelst du ${formel(vd.s)}, wird ${formel(zv.s)} ${w}.`;
      }
    }
    box.innerHTML = `<div class="fsm-dkopf"><h4>Abhängigkeit</h4>${frei.length > 1 ? `<div class="fsm-xwahl">${frei.map((n) => `<button type="button" data-x-wahl="${n}" aria-pressed="${n === x}">${symbol(F.v[n])}</button>`).join('')}</div>` : ''}</div>
      <svg viewBox="0 0 ${B} ${H}" width="${B}" height="${H}" role="slider" tabindex="0" aria-label="${esc(zv.n)} abhängig von ${esc(vd.n)}, ziehen ändert ${esc(vd.n)}" aria-valuetext="${esc(ein[x].text)} ${esc(xu)}">
        ${marken(yMin, yMax, 4).map((v) => `<line x1="${l}" x2="${B - r}" y1="${Y(v)}" y2="${Y(v)}" class="fsm-gitter"/><text x="${l - 6}" y="${Y(v) + 4}" text-anchor="end">${lab(v)}</text>`).join('')}
        ${marken(lo, hi, B < 420 ? 4 : 6).map((v) => `<line y1="${o}" y2="${H - u}" x1="${X(v)}" x2="${X(v)}" class="fsm-gitter"/><text x="${X(v)}" y="${H - u + 16}" text-anchor="middle">${lab(v)}</text>`).join('')}
        <line x1="${l}" x2="${B - r}" y1="${Y(0)}" y2="${Y(0)}" class="fsm-achse"/><line x1="${X(Math.max(lo, 0))}" x2="${X(Math.max(lo, 0))}" y1="${o}" y2="${H - u}" class="fsm-achse"/>
        <path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
        ${y0 != null && Math.abs(y0) <= Math.max(yMax, -yMin) * 1.02 ? `<path d="M${X(x0)} ${Y(0)}V${Y(y0)}H${X(Math.max(lo, 0))}" class="fsm-lot"/><circle cx="${X(x0)}" cy="${Y(y0)}" r="16" fill="${col}" opacity=".18"/><circle cx="${X(x0)}" cy="${Y(y0)}" r="7" fill="${col}" stroke="var(--flaeche)" stroke-width="2"/>` : ''}
        <text x="${B - r}" y="${H - 4}" text-anchor="end" class="fsm-achsname">${svgName(vd)}${xu ? ` in ${esc(xu)}` : ''}</text><text x="4" y="11" class="fsm-achsname">${svgName(zv)}${zu ? ` in ${esc(zu)}` : ''}</text>
      </svg>
      <p class="fsm-satz">${satz} <span class="fsm-grau">Zieh am Punkt.</span></p>`;
    const svg = $('svg', box);
    const setze = (v, taste = false) => {
      v = Math.min(hi, Math.max(lo, v));
      const s = hi - lo, schritt = sch(s, 100);
      v = +(Math.round(v / schritt) * schritt).toPrecision(8);
      if (vd.min === 1) v = Math.max(1, Math.round(v));
      if (vd.gt === 0 && v <= 0) v = schritt;
      W.ein[x].text = eingabe(v, 4);
      const inp = $(`[data-in="${x}"]`, karteEl); if (inp) inp.value = W.ein[x].text;
      speichern(); zeigeErgebnis(karteEl, F);
      if (taste) $('.fsm-diagramm svg', karteEl)?.focus({ preventScroll: true });
    };
    svg.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
      const rc = svg.getBoundingClientRect(), pid = ev.pointerId;
      const zuX = (cx) => lo + (((cx - rc.left) / rc.width) * B - l) / (B - l - r) * (hi - lo);
      // das SVG wird beim Ziehen neu gebaut, deshalb am Fenster mithören
      const bew = (m) => { if (m.pointerId === pid) { m.preventDefault(); setze(zuX(m.clientX)); } };
      const ende = (m) => { if (m.pointerId !== pid) return; removeEventListener('pointermove', bew); removeEventListener('pointerup', ende); removeEventListener('pointercancel', ende); };
      addEventListener('pointermove', bew, { signal: abbrueche.signal, passive: false }); addEventListener('pointerup', ende, opt); addEventListener('pointercancel', ende, opt);
      setze(zuX(ev.clientX));
    });
    svg.addEventListener('keydown', (ev) => {
      const s = sch(hi - lo, 40);
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowUp') { ev.preventDefault(); setze(x0 + s, true); } else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowDown') { ev.preventDefault(); setze(x0 - s, true); }
    });
  }

  /* ---------- Formelliste ---------- */
  let gefunden = [];
  function zeigeAuftraege() {
    const box = $('.fsm-auftraege', wurzel); if (!box) return;
    box.innerHTML = `<h2>Probier das</h2><ul>${AUFTRAEGE.map(([id, t]) => `<li class="${geloest.has(id) ? 'ok' : ''}"><span class="fsm-haken">${geloest.has(id) ? icon('ok') : ''}</span><span>${esc(t)}</span></li>`).join('')}</ul>`;
  }
  function zeigeFormeln() {
    const treffer = suche(Z.q);
    const passt = (F) => (Z.stufe === 'alle' || thema(F.t).stufe === Z.stufe) && (!Z.nur || merk.has(F.id));
    let html = '', oben = '';
    if (treffer) {
      gefunden = treffer.filter(passt);
      html = gefunden.length ? `<p class="fsm-anzahl">${gefunden.length} ${gefunden.length === 1 ? 'Formel' : 'Formeln'}</p><div class="fsm-raster">${gefunden.map((F) => karte(F)).join('')}</div>` : `<p class="fsm-nichts">Nichts gefunden. Versuche ein Zeichen wie ρ, eine Einheit wie N/m oder ein Wort.</p>${Z.stufe !== 'alle' || Z.nur ? '<p><button type="button" class="knopf leise" data-alle>In allen Klassen suchen</button></p>' : ''}`;
    } else {
      const liste = FORMELN.filter(passt); gefunden = liste;
      if (Z.stufe === 'alle' && !Z.nur) {
        const F = ID.get(Z.oben);
        oben = `<section class="fsm-oben"><div class="fsm-beispiele" role="group" aria-label="Beispiele">${BEISPIELE.map(([t], i) => `<button type="button" data-bsp="${i}">${esc(t)}</button>`).join('')}</div>${F ? `<div class="fsm-raster">${karte(F, 'oben')}</div>` : ''}<div class="fsm-auftraege"></div></section>`;
      }
      const gruppen = fach.bereiche.map((b) => ({ b, l: liste.filter((F) => thema(F.t).bereich === b.id).sort((a, c) => fach.themen.indexOf(thema(a.t)) - fach.themen.indexOf(thema(c.t))) })).filter((g) => g.l.length);
      const sprung = gruppen.length > 2 ? `<nav class="fsm-sprung" aria-label="Bereiche">${gruppen.map((g) => `<button type="button" data-sprung="${g.b.id}" style="--b:${g.b.farbe}">${esc(g.b.titel)}</button>`).join('')}</nav>` : '';
      html = gruppen.length ? sprung + gruppen.map((g) => `<section class="fsm-gruppe" id="fsm-b-${g.b.id}" style="--b:${g.b.farbe}"><h2>${esc(g.b.titel)}<small>${g.l.length}</small></h2><div class="fsm-raster">${g.l.map((F) => karte(F)).join('')}</div></section>`).join('') : '<p class="fsm-nichts">Noch keine gemerkten Formeln. Tippe in einer Formel auf Merken.</p>';
    }
    inhalt.innerHTML = oben + html;
    zeigeAuftraege();
    $$('.fsm-karte.offen', inhalt).forEach((k) => { const F = ID.get(k.dataset.id); if (!F.info) zeigeErgebnis(k, F); });
  }

  // Formel aufklappen (in der Liste) oder schließen
  function umschalten(k) {
    const id = k.dataset.id, F = ID.get(id);
    if (k.dataset.platz === 'oben') { Z.oben = null; k.parentElement.remove(); speichern(); return; }
    const war = Z.offen === id;
    const vorher = k.getBoundingClientRect().top;
    $$('.fsm-karte.offen', inhalt).filter((x) => x.dataset.platz !== 'oben').forEach((x) => { x.classList.remove('offen'); $('.fsm-kopf', x).setAttribute('aria-expanded', 'false'); $('.fsm-innen', x)?.remove(); });
    Z.offen = war ? null : id;
    if (!war) {
      // nur eine offene Rechnung: oberes Beispiel weg
      $('.fsm-oben .fsm-raster', inhalt)?.remove(); Z.oben = null;
      k.classList.add('offen'); $('.fsm-kopf', k).setAttribute('aria-expanded', 'true');
      k.insertAdjacentHTML('beforeend', `<div class="fsm-innen">${detail(F)}</div>`);
      if (!F.info) zeigeErgebnis(k, F);
    }
    const nachher = k.getBoundingClientRect().top;
    scrollBy(0, nachher - vorher);
    if (!war) sichtbarMachen(k);
    speichern();
  }
  const sanft = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
  function sichtbarMachen(k) {
    const r = k.getBoundingClientRect(), oben = leiste.getBoundingClientRect().bottom + 10;
    if (r.top < oben || r.top > innerHeight * 0.35) scrollBy({ top: r.top - oben, behavior: sanft() });
  }
  function oeffneOben(id, ziel, werte) {
    const F = ID.get(id); if (!F) return;
    Object.assign(Z, { q: '', stufe: 'alle', nur: false, oben: id, offen: null, tab: 'formeln' }); feld.value = '';
    if (!F.info) {
      const W = (Z.werte[id] = { ziel: ziel || startZiel(F), ein: startWerte(F), ziel_einheit: null, st: 0, x: null, selbst: false, offen: 0 });
      for (const [n, [w, u]] of Object.entries(werte || {})) if (W.ein[n]) W.ein[n] = { text: w, einheit: u };
    }
    zeige();
    const k = $('.fsm-karte[data-platz="oben"]', inhalt);
    if (k) scrollBy({ top: k.getBoundingClientRect().top - leiste.getBoundingClientRect().bottom - 10, behavior: sanft() });
    speichern();
  }

  /* ---------- Umrechner ---------- */
  const TEMP = { '°C': [(x) => x + 273.15, (k) => k - 273.15], K: [(x) => x, (k) => k], '°F': [(x) => ((x - 32) * 5) / 9 + 273.15, (k) => ((k - 273.15) * 9) / 5 + 32] };
  const einheitenVon = (k) => (k === 'temperatur' ? ['°C', 'K', '°F'] : KLASSEN[k].liste.map((e) => e.n).filter((n) => !(k === 'frequenz' && n === '1/s')));
  const um = (k, x, a, b) => (k === 'temperatur' ? TEMP[b][1](TEMP[a][0](x)) : (x * einheit(k, a).f) / einheit(k, b).f);
  const zeigeZahl = (x, n = 6) => zahl(x, n, true).text;
  function zeigeUm() {
    const U = Z.um, E = einheitenVon(U.k);
    if (!E.includes(U.von)) U.von = E[0];
    if (!E.includes(U.nach)) U.nach = E[1] || E[0];
    const wahl = (id, v) => `<select data-um="${id}" aria-label="${id === 'von' ? 'von Einheit' : 'in Einheit'}">${E.map((n) => `<option${n === v ? ' selected' : ''}>${n}</option>`).join('')}</select>`;
    inhalt.innerHTML = `<section class="fsm-um"><div class="fsm-chips frei">${UMRECHNER.map((k) => `<button type="button" data-uk="${k}" aria-pressed="${k === U.k}">${k === 'temperatur' ? 'Temperatur' : KLASSEN[k].name}</button>`).join('')}</div>
      <div class="fsm-umfeld" data-tastatur-gruppe data-tastatur-extra="·10^ −">
        <div><input data-um="w" data-tastatur="zahl" inputmode="decimal" enterkeyhint="done" value="${esc(U.w)}" aria-label="Zahl" autocomplete="off">${wahl('von', U.von)}</div>
        <button type="button" class="fsm-tausch" data-tausch aria-label="Einheiten tauschen">⇄</button>
        <div><output data-um-aus></output>${wahl('nach', U.nach)}</div>
      </div>
      <p class="fsm-umweg" data-um-weg></p>
      <table class="fsm-umtab"><tbody></tbody></table></section>`;
    rechneUm();
  }
  function rechneUm() {
    const U = Z.um, x = lies(U.w), aus = $('[data-um-aus]', inhalt), tb = $('.fsm-umtab tbody', inhalt);
    if (!aus) return;
    if (!Number.isFinite(x)) { aus.textContent = '?'; $('[data-um-weg]', inhalt).textContent = 'Gib eine Zahl ein, zum Beispiel 3,5 oder 2·10^5.'; tb.innerHTML = ''; return; }
    const y = um(U.k, x, U.von, U.nach);
    aus.textContent = zeigeZahl(y);
    let weg = '';
    if (U.k === 'temperatur') weg = { '°C>K': 'Rechne + 273,15', 'K>°C': 'Rechne − 273,15', '°C>°F': 'Rechne · 1,8 und dann + 32', '°F>°C': 'Rechne − 32 und dann : 1,8' }[`${U.von}>${U.nach}`] || (U.von === U.nach ? '' : 'Erst in Kelvin umrechnen, dann weiter.');
    else if (U.von !== U.nach) {
      const q = einheit(U.k, U.von).f / einheit(U.k, U.nach).f;
      weg = q >= 1 ? `1 ${U.von} = ${zeigeZahl(q)} ${U.nach}, also mal ${zeigeZahl(q)}` : `1 ${U.nach} = ${zeigeZahl(1 / q)} ${U.von}, also geteilt durch ${zeigeZahl(1 / q)}`;
    }
    $('[data-um-weg]', inhalt).textContent = weg;
    tb.innerHTML = einheitenVon(U.k).filter((n) => n !== U.von).map((n) => `<tr class="${n === U.nach ? 'an' : ''}"><th><button type="button" data-nach="${n}">${esc(n)}</button></th><td>${zeigeZahl(um(U.k, x, U.von, n))}</td></tr>`).join('');
  }

  /* ---------- Vorsätze ---------- */
  const BASEN = ['m', 'g', 's', 'W', 'J', 'N', 'Hz', 'V', 'A', 'Ω', 'F', 'Pa', 'L', 'Bq'];
  const vs = (z) => VORSAETZE.find((v) => v[0] === z);
  function zeigeVor() {
    const V = Z.vor, wahl = (id, v) => `<select data-vor="${id}" aria-label="${id === 'von' ? 'Vorsatz vorher' : 'Vorsatz nachher'}">${VORSAETZE.map(([z, n]) => `<option value="${z}"${z === v ? ' selected' : ''}>${z ? `${n} (${z})` : 'ohne Vorsatz'}</option>`).join('')}</select>`;
    inhalt.innerHTML = `<section class="fsm-um"><div class="fsm-umfeld vor" data-tastatur-gruppe data-tastatur-extra="·10^ −">
        <div><input data-vor="w" data-tastatur="zahl" inputmode="decimal" enterkeyhint="done" value="${esc(V.w)}" aria-label="Zahl" autocomplete="off">${wahl('von', V.von)}</div>
        <select data-vor="basis" aria-label="Einheit" class="fsm-basis">${BASEN.map((b) => `<option${b === V.basis ? ' selected' : ''}>${b}</option>`).join('')}</select>
        <div><output data-vor-aus></output>${wahl('nach', V.nach)}</div>
      </div>
      <p class="fsm-umweg" data-vor-weg></p>
      <div class="fsm-leiter" role="group" aria-label="Zielvorsatz"></div></section>`;
    rechneVor();
  }
  function rechneVor() {
    const V = Z.vor, x = lies(V.w), aus = $('[data-vor-aus]', inhalt); if (!aus) return;
    const a = vs(V.von), b = vs(V.nach), n = a[2] - b[2];
    const hoch = (e) => `10<sup>${String(e).replace('-', '−')}</sup>`;
    aus.textContent = Number.isFinite(x) ? zeigeZahl(x * 10 ** n, 9) : '?';
    $('[data-vor-weg]', inhalt).innerHTML = Number.isFinite(x) ? `${esc(zeigeZahl(x, 9))} ${a[0]}${V.basis} = ${esc(zeigeZahl(x, 9))} · ${hoch(n)} ${b[0]}${V.basis}${n ? `<br><span class="fsm-grau">Das Komma wandert ${Math.abs(n)} ${Math.abs(n) === 1 ? 'Stelle' : 'Stellen'} nach ${n > 0 ? 'rechts' : 'links'}.</span>` : ''}` : 'Gib eine Zahl ein.';
    $('.fsm-leiter', inhalt).innerHTML = [...VORSAETZE].reverse().map(([z, name, e]) => `<button type="button" data-vnach="${z}" class="${z === V.nach ? 'an' : ''}${z === V.von ? ' von' : ''}"><b>${z || '1'}</b><span>${name}</span><em>${hoch(e)}</em><small>${BEISPIEL_VORSATZ[e]}</small></button>`).join('');
  }

  /* ---------- Konstanten und Tabellen ---------- */
  const gruppiert = (w) => { const [g, k] = w.split(','); return (g.length > 4 ? g.replace(/\B(?=(\d{3})+$)/g, '\\,') : g) + (k ? `{,}${k}` : ''); };
  const konstText = ([, , w, e]) => (e ? `${w}·10^${e}` : w);
  function zeigeKonst() {
    const liste = (l, exakt) => `<ul class="fsm-konst">${l.map((k, i) => { const [name, sym, w, e, u, ex, unsicher] = k; return `<li><div><b>${esc(name)}</b><div class="fsm-mathe">${formel(`${sym} = ${gruppiert(w)}${e ? ` \\cdot 10^{${e}}` : ''}${u ? `\\,${u}` : ''}`)}</div>${exakt ? `<small>${ex ? 'exakt festgelegt' : `Unsicherheit ${unsicher}${e ? ` · 10${hochZahl(e)}` : ''}`}</small>` : ''}</div><button type="button" class="knopf leise" data-kopie="${esc(konstText(k))}" aria-label="${esc(name)} kopieren">Kopieren</button></li>`; }).join('')}</ul>`;
    inhalt.innerHTML = `<section class="fsm-um breit"><h2>Naturkonstanten</h2><p class="fsm-grau">Werte nach CODATA 2022.</p>${liste(KONSTANTEN, true)}<h2>Richtwerte für Astronomie</h2>${liste(RICHTWERTE, false)}</section>`;
  }
  const TAB_FORMEL = { dichte: ['dichte', 'rho', 'm'], waermekap: ['waerme', 'c', 'Q'], brechzahl: ['brechung', 'n2', 'b'], rhoel: ['widerstand-draht', 'rho', 'R'], ausdehnung: ['laengenausdehnung', 'a', 'dl'], ortsfaktor: ['gewichtskraft', 'g', 'F'] };
  function zeigeTab() {
    inhalt.innerHTML = `<section class="fsm-um breit fsm-tabellen">${TABELLEN.map((t) => `<div><h2>${t.titel}</h2><table><thead><tr><th>Stoff oder Ort</th><th>${t.einh ? `in ${t.einh}` : ''}</th><th></th></tr></thead><tbody>${t.werte.map(([n, a], i) => `<tr><td>${esc(n)}</td><td>${esc(a)}</td><td><button type="button" class="knopf still" data-ein="${t.id}:${i}">Einsetzen</button></td></tr>`).join('')}</tbody></table><a href="#/t/${t.thema}">aus „${esc(thema(t.thema).titel)}“</a></div>`).join('')}</section>`;
  }
  function tabellenWert(tid, i) {
    const t = TABELLEN.find((x) => x.id === tid), [id, n, ziel] = TAB_FORMEL[tid], F = ID.get(id), [, a, x] = t.werte[i];
    const w = a.replace('etwa ', '');
    oeffneOben(id, ziel, { [n]: [w, t.einh || ''] });
    return x;
  }

  /* ---------- Darstellung ---------- */
  function zeige() {
    $$('[data-tab]', wurzel).forEach((b) => { b.classList.toggle('aktiv', b.dataset.tab === Z.tab); b.setAttribute('aria-selected', b.dataset.tab === Z.tab); });
    const f = Z.tab === 'formeln';
    $('.fsm-suchzeile', wurzel).hidden = !f; $('.fsm-filter', wurzel).hidden = !f; if (!f) $('.fsm-griech', wurzel).hidden = true;
    $$('[data-stufe]', wurzel).forEach((b) => b.setAttribute('aria-pressed', b.dataset.stufe === Z.stufe));
    $('[data-nur]', wurzel).setAttribute('aria-pressed', Z.nur);
    $('.fsm-leer', wurzel).hidden = !Z.q;
    ({ formeln: zeigeFormeln, um: zeigeUm, vor: zeigeVor, konst: zeigeKonst, tab: zeigeTab })[Z.tab]();
    kopfHoehe(); speichern();
  }

  const karteVon = (e) => e.target.closest('.fsm-karte');
  wurzel.addEventListener('click', (e) => {
    const t = e.target.closest('button, a'); if (!t) return;
    const d = t.dataset, k = karteVon(e);
    if (d.tab) { Z.tab = d.tab; zeige(); scrollTo(0, Math.min(scrollY, wurzel.offsetTop)); return; }
    if (d.stufe) { Z.stufe = d.stufe; zeige(); return; }
    if ('nur' in d) { Z.nur = !Z.nur; zeige(); return; }
    if ('alle' in d) { Z.stufe = 'alle'; Z.nur = false; zeige(); return; }
    if (t.classList.contains('fsm-leer')) { Z.q = ''; feld.value = ''; zeige(); feld.focus(); return; }
    if (d.g) { feld.value = `${feld.value}${feld.value && !feld.value.endsWith(' ') ? ' ' : ''}${d.g}`; Z.q = feld.value; zeige(); feld.focus(); return; }
    if (d.bsp != null) { const [, id, ziel, werte] = BEISPIELE[+d.bsp]; oeffneOben(id, ziel, werte); return; }
    if (d.sprung) { const s = $(`#fsm-b-${d.sprung}`, inhalt); scrollBy({ top: s.getBoundingClientRect().top - leiste.getBoundingClientRect().bottom - 6, behavior: sanft() }); return; }
    if (d.uk) { Z.um = { ...Z.um, k: d.uk, von: '', nach: '' }; const E = einheitenVon(d.uk); const vor = { tempo: ['km/h', 'm/s'], energie: ['kWh', 'J'], druck: ['bar', 'Pa'], dichte: ['g/cm³', 'kg/m³'], temperatur: ['°C', 'K'], volumen: ['L', 'm³'], zeit: ['h', 's'], masse: ['g', 'kg'], laenge: ['km', 'm'] }[d.uk]; [Z.um.von, Z.um.nach] = vor || [E[0], E[1]]; zeige(); return; }
    if ('tausch' in d) { const y = lies(Z.um.w), neu = Number.isFinite(y) ? um(Z.um.k, y, Z.um.von, Z.um.nach) : NaN; [Z.um.von, Z.um.nach] = [Z.um.nach, Z.um.von]; if (Number.isFinite(neu)) Z.um.w = eingabe(neu, 6); zeige(); return; }
    if (d.nach != null) { Z.um.nach = d.nach; $('select[data-um="nach"]', inhalt).value = d.nach; rechneUm(); speichern(); return; }
    if (d.vnach != null) { Z.vor.nach = d.vnach; $('select[data-vor="nach"]', inhalt).value = d.vnach; rechneVor(); speichern(); return; }
    if (d.kopie != null) { kopiere(d.kopie); return; }
    if (d.ein) { const [tid, i] = d.ein.split(':'); tabellenWert(tid, +i); return; }
    if (!k) return;
    const F = ID.get(k.dataset.id);
    if (t.classList.contains('fsm-kopf')) { umschalten(k); return; }
    if ('merk' in d) { merk.has(F.id) ? merk.delete(F.id) : merk.add(F.id); merken(); t.setAttribute('aria-pressed', merk.has(F.id)); t.innerHTML = `${icon('merken')}${merk.has(F.id) ? 'Gemerkt' : 'Merken'}`; return; }
    if (F.info) return;
    const W = zustand(F);
    const neu = () => { $('.fsm-innen', k).innerHTML = detail(F); zeigeErgebnis(k, F); speichern(); };
    if (d.ziel) {
      if (W.ziel === d.ziel) return;
      // Ergebnis mitnehmen, damit die Rechnung beim Umstellen stimmig bleibt
      const alt = loese(F, W.ziel, eingaben(F, W), W.ziel_einheit ?? W.ein[W.ziel].einheit);
      if (!alt.fehler) W.ein[W.ziel] = { text: eingabe(alt.wert, 5), einheit: W.ziel_einheit ?? W.ein[W.ziel].einheit };
      W.ziel = d.ziel; W.ziel_einheit = null; W.offen = 0; W.bereich = null; neu(); $(`[data-ziel="${d.ziel}"]`, k).focus({ preventScroll: true }); return;
    }
    if ('zufall' in d) { zufall(F, W); neu(); return; }
    if ('zurueck' in d) { Z.werte[F.id] = { ...W, ein: startWerte(F), ziel_einheit: null, st: 0, offen: 0, bereich: null }; neu(); return; }
    if ('selbst' in d) { W.selbst = !W.selbst; W.offen = 0; t.setAttribute('aria-pressed', W.selbst); zeigeErgebnis(k, F); speichern(); return; }
    if ('tipp' in d) { const n = rechenweg(F, W).schritte.length; W.offen = W.offen + 2 >= n - 1 ? 9 : W.offen + 1; zeigeErgebnis(k, F); speichern(); return; }
    if ('pruef' in d) { pruefe(k, F, W); return; }
    if (d.st != null) { W.st = +d.st; zeigeErgebnis(k, F); speichern(); return; }
    if (d.xWahl) { W.x = d.xWahl; W.bereich = null; diagramm($('.fsm-diagramm', k), F, W, k); speichern(); return; }
    if (d.ort) { W.ein[d.ort] = { text: String(d.x).replace('.', ','), einheit: W.ein[d.ort].einheit }; $(`[data-in="${d.ort}"]`, k).value = W.ein[d.ort].text; zeigeErgebnis(k, F); speichern(); }
  }, opt);

  function pruefe(k, F, W) {
    const inp = $('[data-meins]', k), aus = $('.fsm-rueck', k), x = lies(inp.value);
    const d = rechenweg(F, W);
    if (!Number.isFinite(x)) { aus.textContent = 'Gib eine Zahl ein.'; return; }
    const tol = 0.5 * 10 ** (Math.floor(Math.log10(Math.abs(d.r.wert) || 1)) - d.st + 1);
    const ok = Math.abs(x - d.r.wert) <= Math.max(tol, 0.015 * Math.abs(d.r.wert));
    if (ok) { W.offen = 9; zeigeErgebnis(k, F); flash('Richtig gerechnet'); speichern(); return; }
    const faktor = x && d.r.wert ? Math.log10(Math.abs(x / d.r.wert)) : 0;
    aus.textContent = Math.abs(faktor - Math.round(faktor)) < 0.01 && Math.round(faktor) ? 'Die Ziffern passen, die Zehnerpotenz nicht. Prüfe die Einheiten.' : d.r.wert && Math.abs(x + d.r.wert) < 0.015 * Math.abs(d.r.wert) ? 'Prüfe das Vorzeichen.' : 'Noch nicht. Schau dir den nächsten Schritt an.';
  }

  function zufall(F, W) {
    const basisWerte = startWerte(F);
    for (let i = 0; i < 60; i++) {
      const ein = { ...W.ein };
      for (const [n, vd] of Object.entries(F.v)) {
        if (n === W.ziel || vd.fest || vd.wahl === 'g') continue;
        const tab = vd.wahl && TABELLEN.find((t) => t.id === vd.wahl);
        if (tab) { const t = tab.werte[Math.floor(Math.random() * tab.werte.length)]; ein[n] = { text: t[1].replace('etwa ', ''), einheit: tab.einh }; continue; }
        const [w, u] = teile(F.v[n].b), b = lies(w) || 1;
        let v = +(b * (0.4 + Math.random() * 2)).toPrecision(2);
        if (vd.k === 'winkel') v = Math.round(10 + Math.random() * 65);
        if (/^-?\d+$/.test(w) && Math.abs(b) < 40 && vd.k === 'zahl') v = Math.max(vd.min ?? 1, Math.round(b * (0.5 + Math.random() * 2)));
        ein[n] = { text: eingabe(v, 3), einheit: u };
      }
      const alt = W.ein; W.ein = ein;
      const r = loese(F, W.ziel, eingaben(F, W), W.ziel_einheit ?? ein[W.ziel].einheit);
      if (!r.fehler && Math.abs(r.wert) > 0) break;
      W.ein = alt;
    }
    W.offen = 0; W.bereich = null; W.ein = { ...basisWerte, ...W.ein };
  }

  async function kopiere(t) {
    try { await navigator.clipboard.writeText(t); }
    catch { const a = document.createElement('textarea'); a.value = t; a.dataset.tastatur = 'aus'; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); }
    flash(`Kopiert: ${t}`);
  }

  wurzel.addEventListener('input', (e) => {
    const t = e.target, d = t.dataset;
    if (t === feld) { clearTimeout(uhr); uhr = setTimeout(() => { Z.q = feld.value; zeige(); }, 90); return; }
    if (d.um) { Z.um[d.um] = t.value; rechneUm(); speichern(); return; }
    if (d.vor) { Z.vor[d.vor] = t.value; rechneVor(); speichern(); return; }
    const k = karteVon(e); if (!k) return;
    const F = ID.get(k.dataset.id), W = zustand(F);
    if (d.in) { W.ein[d.in].text = t.value; W.offen = 0; zeigeErgebnis(k, F); speichern(); }
  }, opt);
  wurzel.addEventListener('change', (e) => {
    const t = e.target, d = t.dataset, k = karteVon(e); if (!k) return;
    const F = ID.get(k.dataset.id), W = zustand(F);
    if (d.einheit) {
      const n = d.einheit, vd = F.v[n];
      if (n === W.ziel) W.ziel_einheit = t.value; else {
        // Größe bleibt gleich, nur die Zahl wird umgerechnet
        const x = lies(W.ein[n].text), alt = W.ein[n].einheit;
        if (Number.isFinite(x)) { const neu = (x * einheit(vd.k, alt).f) / einheit(vd.k, t.value).f; W.ein[n].text = eingabe(neu, Math.max(3, ziffern(W.ein[n].text))); $(`[data-in="${n}"]`, k).value = W.ein[n].text; }
        W.ein[n].einheit = t.value;
      }
      W.bereich = null; zeigeErgebnis(k, F); speichern();
    }
    if (d.stoff && t.value !== '') {
      const tab = TABELLEN.find((x) => x.id === F.v[d.stoff].wahl), [, a] = tab.werte[+t.value];
      W.ein[d.stoff] = { text: a.replace('etwa ', ''), einheit: tab.einh };
      $(`[data-in="${d.stoff}"]`, k).value = W.ein[d.stoff].text;
      const s = $(`[data-einheit="${d.stoff}"]`, k); if (s) s.value = tab.einh;
      W.bereich = null; zeigeErgebnis(k, F); speichern();
    }
  }, opt);
  wurzel.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    if (e.target === feld) {
      clearTimeout(uhr); Z.q = feld.value; zeige(); feld.blur();
      const k = $('.fsm-karte', inhalt); if (k && Z.q && !k.classList.contains('offen')) umschalten(k);
    } else if (e.target.matches('[data-meins]')) $('[data-pruef]', karteVon(e)).click();
    else if (e.target.matches('[data-in]')) {
      const l = $$('[data-in]', karteVon(e)), n = l[l.indexOf(e.target) + 1];
      if (n) { n.focus(); n.select(); } else e.target.blur();
    }
  }, opt);
  feld.addEventListener('focus', () => { $('.fsm-griech', wurzel).hidden = false; kopfHoehe(); }, opt);
  wurzel.addEventListener('focusout', (e) => { const n = e.relatedTarget; if (e.target.closest('.fsm-suchzeile, .fsm-griech') && !n?.closest?.('.fsm-suchzeile, .fsm-griech')) setTimeout(() => { if (!document.activeElement?.closest?.('.fsm-suchzeile, .fsm-griech')) { $('.fsm-griech', wurzel).hidden = true; kopfHoehe(); } }, 150); }, opt);
  // Griechische Tasten sollen dem Suchfeld den Fokus nicht nehmen
  $('.fsm-griech', wurzel).addEventListener('pointerdown', (e) => e.preventDefault(), opt);
  $('.fsm-griech', wurzel).addEventListener('mousedown', (e) => e.preventDefault(), opt);

  // Escape: erst Suche leeren oder Formel zuklappen, danach geht die App zurück
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || Z.tab !== 'formeln') return;
    if (Z.q) { e.stopImmediatePropagation(); e.preventDefault(); Z.q = ''; feld.value = ''; feld.blur(); zeige(); return; }
    const k = Z.offen && $('.fsm-karte.offen[data-platz=""]', inhalt);
    if (k) { e.stopImmediatePropagation(); e.preventDefault(); umschalten(k); $('.fsm-kopf', k).focus({ preventScroll: true }); }
  }, { capture: true, signal: abbrueche.signal });

  const hell = () => $$('.fsm-karte.offen', inhalt).forEach((k) => { const F = ID.get(k.dataset.id); if (!F.info) zeigeErgebnis(k, F); });
  document.addEventListener('gs-darstellung', hell, opt);
  // Diagramm passt sich der Breite an
  let breite = 0;
  const ro = new ResizeObserver(() => { const b = wurzel.clientWidth; if (b !== breite) { breite = b; $$('.fsm-karte.offen', inhalt).forEach((k) => { const F = ID.get(k.dataset.id); if (!F.info && !$('.fsm-diagramm', k).hidden) diagramm($('.fsm-diagramm', k), F, zustand(F), k); }); kopfHoehe(); } });
  beobachter.add(ro);
  addEventListener('scroll', () => { Z.scroll = scrollY; }, { passive: true, signal: abbrueche.signal });

  feld.value = Z.q;
  const zurueckScroll = Z.scroll;
  zeige(); ro.observe(wurzel);
  // nach „Zum Thema“ und zurück wieder an dieselbe Stelle
  if (zurueckScroll > 50) requestAnimationFrame(() => requestAnimationFrame(() => scrollTo(0, zurueckScroll)));

  return () => {
    clearTimeout(uhr); speichern(); abbrueche.abort(); beobachter.forEach((b) => b.disconnect()); wurzel.remove(); stil.remove();
  };
};
