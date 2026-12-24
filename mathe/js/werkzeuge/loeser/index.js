// Werkzeug: Gleichungen & Terme – ein Löser für alles, Schritt für Schritt

import { Polynom } from '../../core/polynom.js';
import { einlesen, normalisieren, tex, polyTex, alsPoly, variablenVon, echteVariablen, nennerMitVariable, setzeDezimal, enthaelt, wertZahl, EingabeFehler } from '../../core/symbolik.js';
import { vereinfache } from './vereinfachen.js';
import { loeseGleichung, GRUNDMENGEN, standardZiel, konstantenAusrechnen } from './gleichung.js';
import { vereinfacheBruchterm } from './bruchterm.js';
import { vereinfachePotenzterm, brauchtPotenzterm, wertErgebnis } from './potenzterm.js';
import { QUAD } from './polygleichung.js';
import { istTranszendent } from './transzendent.js';
import { faktorisiere, polynomdivision, horner } from '../terme/index.js';
import { MERK } from './merk.js';
import { BEISPIELE } from './beispiele.js';
import { graphHtml } from './graph.js';
import { pruefe, naechsterSchritt, umformung, endePruefen, endeEingabe, teile } from './versuch.js';
import { neueAufgabe, TYPEN as UEB_TYPEN } from './aufgaben.js';
import { pqInfo, pqFrage, pqTipp, pqPruefe, pqZeile, pqLoesungWerte, PQ_STUFEN } from './pqversuch.js';
import { symbolleisteFuer, GLEICHUNG_SYMBOLE } from '../../ui/eingabe.js';
import { mitWarum } from './warum.js';
import { formel, mitFormeln } from '../../ui/formel.js';
import { icon } from '../../ui/icons.js';

const TERM_METHODEN = [['vereinfachen', 'Vereinfachen'], ['faktorisieren', 'Faktorisieren'], ['division', 'Division'], ['horner', 'Horner']];
const TYPEN = { linear: 'Lineare Gleichung', quadratisch: 'Quadratische Gleichung', nullprodukt: 'Produkt gleich null', bruchgleichung: 'Bruchgleichung', formel: 'Formel umstellen', aussage: 'Aussage', wurzelgleichung: 'Wurzelgleichung', potenzgleichung: 'Potenzgleichung', betragsgleichung: 'Betragsgleichung', exponentialgleichung: 'Exponentialgleichung', logarithmusgleichung: 'Logarithmusgleichung', naeherung: 'Näherungslösung', trigonometrisch: 'Trigonometrische Gleichung', ungleichung: 'Ungleichung' };

// ---------- Analyse ----------
export function analysiere(text, grad = false) {
  const roh = einlesen(text);
  const baum = roh.t === 'gl' ? konstantenAusrechnen(roh, grad) : roh;
  const vars = echteVariablen(baum);
  const bruch = nennerMitVariable(baum).length > 0;
  if (baum.t === 'gl') {
    if (baum.rel) return { art: 'gleichung', baum: roh, ungleichung: true, transzendent: true, trig: enthaelt(baum, (k) => k.t === 'fn' && ['sin', 'cos', 'tan'].includes(k.n)), vars, grad: null };
    if (istTranszendent(baum)) return { art: 'gleichung', baum: roh, transzendent: true, trig: enthaelt(baum, (k) => k.t === 'fn' && ['sin', 'cos', 'tan'].includes(k.n)), vars, grad: null };
    if (vars.length >= 2 || (variablenVon(baum).has('π') && vars.length)) return { art: 'gleichung', baum: roh, formel: true, vars, nach: standardZiel(baum) };
    if (bruch) return { art: 'gleichung', baum: roh, bruch: true, vars, grad: null };
    const pl = alsPoly(baum.l), pr = alsPoly(baum.r);
    if (!pl || !pr) return { art: 'gleichung', baum: roh, grad: null, vars };
    const d = pl.sub(pr), vs = d.variablen();
    return { art: 'gleichung', baum: roh, grad: vs.length === 1 ? d.grad(vs[0]) : vs.length ? null : 0, vars };
  }
  return { art: 'term', baum: roh, bruch, vars };
}

// Einzelvariable für die Polynom-Werkzeuge (die mit x rechnen)
function mitX(text, vars) {
  if (vars.length > 1) throw new EingabeFehler('Dafür darf nur eine Variable vorkommen.');
  const v = vars[0] || 'x';
  const roh = normalisieren(text);
  const ein = v === 'x' ? roh : roh.replace(new RegExp(v, 'g'), 'x');
  const zurueck = (t) => (v === 'x' ? t : t.replace(/(?<![a-zA-Z\\])x(?![a-zA-Z])/g, v));
  return { ein, zurueck, v };
}

const ausTerme = (r, zurueck) => ({
  schritte: r.schritte.map((s) => ({ titel: s.titel, zeilen: s.text ? [zurueck(s.text)] : [], tex: s.tex ? zurueck(s.tex) : undefined })),
  art: r.art, text: r.text, tex: zurueck(r.tex),
});

// Die Grundmenge gilt nur dort, wo sie auch zur Auswahl steht (nicht bei Ungleichungen und Winkeln)
const grundVon = (z, a) => (a.ungleichung || a.trig || a.formel ? 'R' : z.grund);

// Termwert ohne Variable, z. B. |−5| + 3, ln(e³), sin(π/6)
function zahlenTerm(a, grad) {
  if (a.vars.length || !enthaelt(a.baum, (k) => k.t === 'fn' && k.n !== 'sqrt')) return null;
  const neu = konstantenAusrechnen(a.baum, grad);
  const p = enthaelt(neu, (k) => k.t === 'fn' || k.t === 'pow' && k.wurzel) ? null : alsPoly(neu);
  let ende;
  if (p && p.konstant) ende = tex({ t: 'z', b: p.wert });
  else {
    const w = wertZahl(a.baum, { __grad: grad });
    if (!Number.isFinite(w)) throw new EingabeFehler('Dieser Term hat keinen Wert. Prüfe Wurzeln und Logarithmen.');
    ende = `\\approx ${String(Number(w.toFixed(4))).replace('.', '{,}')}`;
  }
  return {
    typ: 'Term', merk: 'vereinfachen', analyse: a,
    schritte: [{ titel: 'Term', tex: tex(a.baum) }, { titel: 'Wert ausrechnen', zeilen: ['Der Term enthält keine Variable. Man kann seinen Wert direkt ausrechnen.'], tex: ende.startsWith('\\approx') ? `${tex(a.baum)} ${ende}` : `${tex(a.baum)} = ${ende}` }],
    art: 'eindeutig', text: 'Wert', tex: ende,
  };
}

// √(x²) ist |x|: Stimmt das Ergebnis für negative Zahlen nur bis auf das Vorzeichen, gehört ein Betrag dazu
function betragBeachten(a, r) {
  if (!r.rechner.annahme || a.vars.length !== 1) return r;
  let ende = r.ergebnis, fn;
  try { fn = (x) => wertErgebnis(ende, { [a.vars[0]]: x }); fn(-1); } catch { return r; }
  const paare = [-0.6, -1.7, -3.2].map((x) => [wertZahl(a.baum, { [a.vars[0]]: x }), fn(x)]).filter(([o]) => Number.isFinite(o));
  const gleich = (p, q) => Math.abs(p - q) < 1e-9 * Math.max(1, Math.abs(p));
  if (!paare.length || paare.every(([o, e]) => gleich(o, e))) return r;
  if (paare.every(([o, e]) => gleich(o, Math.abs(e)))) {
    const t = `\\left|${r.ergebnisTex}\\right|`;
    return { ...r, ergebnisTex: t, geaendert: true, schritte: [...r.schritte, { titel: 'Betrag beachten', zeilen: ['Eine Wurzel ist nie negativ. Deshalb gilt \\(\\sqrt{a^2} = |a|\\).'], tex: t }] };
  }
  return { ...r, ergebnisTex: `${r.ergebnisTex}\\quad (${a.vars[0]} \\ge 0)` };
}

export function loese(z) {
  setzeDezimal(/\d[.,]\d/.test(z.eingabe));
  const a = analysiere(z.eingabe, z.winkel === 'grad');
  if (a.art === 'gleichung') {
    const r = loeseGleichung(a.baum, { grund: grundVon(z, a), methode: z.methodeG, nach: z.nach, winkel: z.winkel, bereich: z.bereich });
    const typ = r.parameter ? 'Gleichung mit Parameter' : r.typ === 'hoeher' ? `Gleichung ${a.grad}. Grades` : TYPEN[r.typ] || 'Gleichung';
    if (r.parameter) r.merk = 'parameter';
    return { ...r, typ, merk: r.merk, analyse: a };
  }
  const wertT = zahlenTerm(a, z.winkel === 'grad');
  if (wertT) return wertT;
  const pot = brauchtPotenzterm(a.baum);
  const m = a.bruch || pot ? 'vereinfachen' : z.methodeT;
  if (pot) {
    const r = betragBeachten(a, vereinfachePotenzterm(a.baum));
    const wurzel = r.rechner.stil.wurzel;
    return {
      typ: wurzel ? 'Wurzelterm' : 'Potenzterm', merk: wurzel ? 'wurzelterm' : 'potenzterm', analyse: a, schritte: r.schritte,
      art: 'eindeutig', text: r.geaendert ? 'Vereinfacht' : 'Schon vereinfacht', tex: r.ergebnisTex,
    };
  }
  if (a.bruch) {
    let r;
    try { r = vereinfacheBruchterm(a.baum); } catch (e) {
      // z. B. Quotient von Produkten mit mehreren Variablen: mit den Potenzgesetzen kürzen
      const p = vereinfachePotenzterm(a.baum);
      if (p.ergebnis.some((g) => [...g.f.values()].some((x) => x.art === 't'))) throw e;
      return { typ: 'Potenzterm', merk: 'potenzterm', analyse: a, schritte: p.schritte, art: 'eindeutig', text: p.geaendert ? 'Vereinfacht' : 'Schon vereinfacht', tex: p.ergebnisTex };
    }
    return { ...r, typ: 'Bruchterm', merk: 'bruchterm', analyse: a };
  }
  if (m === 'vereinfachen') {
    const { schritte, ergebnis } = vereinfache(a.baum);
    return {
      typ: 'Term', merk: 'vereinfachen', analyse: a,
      schritte: [{ titel: 'Term', tex: tex(a.baum) }, ...schritte],
      art: 'eindeutig', text: schritte.length ? 'Vereinfacht' : 'Schon vereinfacht', tex: tex(ergebnis),
    };
  }
  const { ein, zurueck, v } = mitX(z.eingabe, a.vars);
  if (m === 'faktorisieren') {
    const p = alsPoly(a.baum);
    if (!p) throw new EingabeFehler('Nur ganzrationale Terme lassen sich so faktorisieren.');
    const poly = new Polynom(Array.from({ length: Math.max(1, p.grad(v) + 1) }, (_, i) => p.koef(v, i)));
    const r = faktorisiere(poly);
    if (r.fehler) throw new EingabeFehler(r.fehler);
    return { typ: 'Term', merk: 'faktorisieren', analyse: a, ...ausTerme(r, zurueck) };
  }
  const zweit = normalisieren(m === 'division' ? z.divisor : z.stelle);
  if (!zweit) throw new EingabeFehler(m === 'division' ? 'Bitte einen Divisor eingeben.' : 'Bitte eine Stelle eingeben.');
  const r = m === 'division' ? polynomdivision(ein, v === 'x' ? zweit : zweit.replace(new RegExp(v, 'g'), 'x')) : horner(ein, zweit);
  return { typ: 'Term', merk: m, analyse: a, ...ausTerme(r, zurueck) };
}

// ---------- Darstellung ----------
function schritteHtml(schritte, lang) {
  return `<ol class="rw-schritte lo-schritte">${schritte.map((s, i) => `<li>
    <div class="rw-s-kopf"><span class="schritt-nr">${i + 1}</span><b>${s.titel}</b>${s.op ? `<span class="lo-op">${formel(`\\mid\\ ${s.op}`)}</span>` : ''}</div>
    ${lang && s.warum ? `<p class="lo-warum"><b class="lo-warum-l">Warum?</b>${mitFormeln(s.warum)}</p>` : ''}
    ${lang && s.zeilen?.length ? `<ul class="lo-zeilen">${s.zeilen.map((z) => `<li>${mitFormeln(z)}</li>`).join('')}</ul>` : ''}
    ${s.tex ? `<div class="rw-tex">${formel(s.tex, { block: true })}</div>` : ''}
  </li>`).join('')}</ol>`;
}

function merkHtml(key) {
  const m = MERK[key];
  if (!m) return '';
  return `<details class="lo-merk"><summary>${icon('buch')}So geht's: ${m.titel}</summary><ul>${m.punkte.map((p) => `<li>${mitFormeln(p)}</li>`).join('')}</ul><div class="lo-bsp"><span>Beispiel</span>${formel(m.beispiel, { block: true })}</div></details>`;
}

function probeHtml(probe, v) {
  if (!probe?.length) return '';
  return `<h2 class="rw-h2">Probe</h2><div class="lo-probe">${probe.map((p) => `<div class="lo-probe-k ${p.ok ? 'ok' : 'falsch'}">
    <span>${formel(`${v} = ${p.wertTex || p.wert.tex()}`)}</span>
    <div>${formel(`\\displaystyle \\text{links: }\\ ${p.links}`)}</div><div>${formel(`\\displaystyle \\text{rechts: }\\ ${p.rechts}`)}</div>
    <b>${p.ok ? '✓ Beide Seiten stimmen überein.' : '✗ Die Seiten sind verschieden.'}</b></div>`).join('')}</div>`;
}


// Substitution z = x² → Gleichung mit z (nur für Gleichungen mit Potenzen von x²)
const substText = (aufgabe, defText, s) => {
  try {
    const A = einlesen(aufgabe), d = einlesen(defText), v = echteVariablen(A)[0];
    const dp = alsPoly(d);
    if (!dp || dp.terme.length !== 1 || dp.terme[0].c.z !== 1 || dp.terme[0].c.n !== 1) return null;
    const m = dp.terme[0].e[v]; if (!m || m < 2) return null;
    const P = alsPoly(A.l).sub(alsPoly(A.r));
    const k = {};
    for (const t of P.terme) { const pw = t.e[v] || 0; if (pw % m) return null; k[pw / m] = t.c; }
    let out = '';
    Object.keys(k).map(Number).sort((a, b) => b - a).forEach((e) => {
      const c = k[e]; if (c.null) return;
      const a = c.abs(), sg = c.vz < 0 ? '-' : '+';
      const zahl = a.ganz ? (a.z === 1 && e ? '' : String(a.z)) : `(${a.z}/${a.n})`;
      const kern = e === 0 ? (a.ganz ? String(a.z) : `(${a.z}/${a.n})`) : `${zahl}${s}${e === 1 ? '' : `^${e}`}`;
      out += out ? ` ${sg} ${kern}` : `${sg === '-' ? '-' : ''}${kern}`;
    });
    return `${out} = 0`;
  } catch { return null; }
};

// ---------- Werkzeug ----------
export function loeserWerkzeug(huelle, { speicher, sichern }) {
  const z = speicher.loeserZustand || (speicher.loeserZustand = {});
  Object.assign(z, { modus: 'loesen', eingabe: '3(x - 2) + 4 = 2x - 1', methodeT: 'vereinfachen', methodeG: 'passend', winkel: 'bogen', bereich: 'intervall', tiefe: 'lang', grund: 'R', divisor: 'x - 1', stelle: '2', ...z });

  huelle.innerHTML = `<section class="rw lo">
    <div class="rw-eingabe">
      <div class="rw-kopf"><h1>Gleichungen &amp; Terme</h1><a class="rw-chip lo-weg" href="#/werkzeug/wegweiser">${icon('pfeil')}Welcher Lösungsweg? – Wegweiser</a></div>
      <label class="rw-feld lo-haupt"><span>Term oder Gleichung</span><div><input id="loEin" data-tastatur-extra="; < > ≤ ≥ ␣" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="z. B. 3(x − 2) + 4 = 2x − 1"></div></label>
      <div class="lo-vorschau" id="loVorschau"></div>
      <div class="lo-optionen" id="loOpt"></div>
      <label class="rw-feld" id="loZweitW" hidden><span id="loZweitL"></span><div><input id="loZweit" autocomplete="off" spellcheck="false"></div></label>
      <div class="lo-leiste">
        <button class="rw-chip" id="loBspKnopf">${icon('tabelle')}Beispiele</button>
        <button class="rw-chip" id="loLeer">${icon('reset')}Leeren</button>
        <div class="segment lo-tiefe" id="loTiefe"><button data-t="lang">Ausführlich</button><button data-t="kurz">Kurz</button></div>
      </div>
      <div class="lo-ueben"><span>Neue Aufgabe</span><div class="lo-ueben-k" id="loTypen">${UEB_TYPEN.map((t) => `<button class="rw-chip" data-typ="${t.id}">${t.titel}</button>`).join('')}</div><small id="loStand"></small></div>
      <div class="lo-bib" id="loBib" hidden>
        <div class="lo-bib-suche">${icon('suche')}<input id="loBibSuche" type="search" placeholder="Beispiele durchsuchen …" autocomplete="off"></div>
        <div class="lo-bib-liste" id="loBibListe"></div>
      </div>
    </div>
    <div class="rw-weg lo-rechts">
      <div class="segment lo-modus" id="loModus"><button data-m="loesen">Lösungsweg</button><button data-m="versuch">Selbst versuchen</button></div>
      <div id="loWeg"></div>
    </div>
  </section>`;

  const q = (s) => huelle.querySelector(s);
  const ein = q('#loEin'), vorschau = q('#loVorschau'), opt = q('#loOpt'), weg = q('#loWeg');
  const zweitW = q('#loZweitW'), zweit = q('#loZweit');

  const segment = (id, liste, aktiv, tips = {}) => `<div class="segment" id="${id}">${liste.map(([k, t]) => `<button data-k="${k}" class="${k === aktiv ? 'aktiv' : ''}"${tips[k] ? ` data-tip="${tips[k]}"` : ''}>${t}</button>`).join('')}</div>`;
  const MENGEN_TIP = { N: 'Natürliche Zahlen: 0, 1, 2, 3, …', Z: 'Ganze Zahlen: …, −2, −1, 0, 1, 2, …', Q: 'Rationale Zahlen: alle Brüche, z. B. ½, −0,75', R: 'Reelle Zahlen: alle Zahlen auf dem Zahlenstrahl, auch √2 und π' };

  const rechne = () => {
    q('#loTiefe').querySelectorAll('button').forEach((b) => b.classList.toggle('aktiv', b.dataset.t === z.tiefe));
    ein.classList.remove('fehler');
    let a = null;
    try {
      if (!z.eingabe.trim()) throw new EingabeFehler('');
      setzeDezimal(/\d[.,]\d/.test(z.eingabe));
      a = analysiere(z.eingabe, z.winkel === 'grad');
      vorschau.innerHTML = formel(tex(a.baum), { block: true });
    } catch (e) {
      vorschau.innerHTML = e.message ? `<span class="lo-fehler">${e.message}</span>` : '';
      opt.innerHTML = ''; zweitW.hidden = true;
      weg.innerHTML = `<p class="rw-leer">${e.message ? 'Bitte die Eingabe prüfen.' : 'Gib einen Term oder eine Gleichung ein – oder wähle ein Beispiel.'}</p>`;
      if (e.message) ein.classList.add('fehler');
      sichern();
      return;
    }
    // Optionen
    let o = '';
    if (a.art === 'term') { if (!a.bruch && !brauchtPotenzterm(a.baum)) o += segment('loMT', TERM_METHODEN, z.methodeT); }
    else if (a.formel) {
      const nach = a.vars.includes(z.nach) ? z.nach : a.nach;
      o += `<div class="lo-grund"><span>Umstellen nach</span>${segment('loNach', a.vars.map((v) => [v, formel(v)]), nach)}</div>`;
    } else {
      if (a.grad >= 2) o += segment('loMG', QUAD, QUAD.some(([k]) => k === z.methodeG) ? z.methodeG : 'passend');
      if (a.trig) {
        o += `<div class="lo-grund"><span>Winkel</span>${segment('loW', [['bogen', 'Bogenmaß'], ['grad', 'Gradmaß']], z.winkel)}</div>`;
        if (!a.ungleichung) o += `<div class="lo-grund"><span>Lösungen</span>${segment('loB', [['intervall', z.winkel === 'grad' ? '0° bis 360°' : formel('[0;\\,2\\pi[')], ['alle', 'alle (mit k)']], z.bereich)}</div>`;
      }
      if (!a.trig && !a.ungleichung && (a.vars?.length || a.grad === null)) o += `<div class="lo-grund"><span>Grundmenge</span>${segment('loG', Object.keys(GRUNDMENGEN).map((k) => [k, formel(GRUNDMENGEN[k])]), z.grund, MENGEN_TIP)}</div>`;
    }
    opt.innerHTML = o;
    const zw = a.art === 'term' && !a.bruch && (z.methodeT === 'division' || z.methodeT === 'horner');
    zweitW.hidden = !zw;
    if (zw) {
      q('#loZweitL').textContent = z.methodeT === 'division' ? 'Divisor' : `Stelle ${a.vars[0] || 'x'}₀`;
      const w = z.methodeT === 'division' ? z.divisor : z.stelle;
      if (zweit.value !== w) zweit.value = w;
    }
    q('#loModus').querySelectorAll('button').forEach((b) => b.classList.toggle('aktiv', b.dataset.m === z.modus));
    q('#loTiefe').hidden = z.modus === 'versuch';
    // Der Rechenweg wird beim eigenen Versuch nicht vorgegeben
    const methoden = q('#loMG'); if (methoden) methoden.hidden = z.modus === 'versuch';
    if (z.modus === 'versuch') { versuchZeichnen(a); sichern(); return; }
    try {
      const r = loese(z);
      const lang = z.tiefe === 'lang';
      const v = r.variable || r.analyse.vars?.[0] || 'x';
      mitWarum(r.schritte, v);
      weg.innerHTML = `<div class="lo-typ"><span class="lo-chip">${r.typ}</span>${merkHtml(r.merk)}</div>
        ${schritteHtml(r.schritte, lang)}
        <div class="rw-ergebnis ${r.art}"><span>${r.text}</span>${formel(r.tex, { block: true })}</div>
        ${graphHtml(r, r.analyse.baum, { grad: z.winkel === 'grad' })}
        ${probeHtml(r.probe, v)}`;
    } catch (e) {
      weg.innerHTML = `<p class="rw-leer">${e instanceof EingabeFehler || e.message ? e.message : 'Das kann der Löser noch nicht.'}</p>`;
    }
    sichern();
  };

  // Selbst versuchen
  const vopt = () => {
    let nach;
    try { const a = analysiere(z.eingabe); if (a.formel) nach = a.vars.includes(z.nach) ? z.nach : a.nach; } catch { /* egal */ }
    let ohne = false;
    try { const a = analysiere(z.eingabe); ohne = a.ungleichung || a.trig || a.formel; } catch { /* egal */ }
    return { grund: ohne ? 'R' : z.grund, winkel: z.winkel, bereich: 'intervall', nach, subst: z.versuch?.subst };
  };
  const versuchZeichnen = (a, fokus = false) => {
    if (!z.versuch || z.versuch.aufgabe !== z.eingabe) z.versuch = { aufgabe: z.eingabe, schritte: [], fertig: false, hilfe: 0 };
    const vs = z.versuch;
    const pq = a.art === 'gleichung' && !a.formel && !a.transzendent && !a.ungleichung ? pqInfo(z.eingabe) : null;
    if (pq && !vs.art) vs.art = 'pq';
    const artSchalter = pq ? `<div class="segment lo-v-art" id="loVArt"><button data-vart="pq" class="${vs.art === 'pq' ? 'aktiv' : ''}">Geführt (pq-Formel)</button><button data-vart="frei" class="${vs.art === 'frei' ? 'aktiv' : ''}">Frei umformen</button></div>` : '';
    if (pq && vs.art === 'pq') { pqZeichnen(pq, artSchalter, fokus); return; }
    const poly = a.art === 'term' && !a.bruch && !brauchtPotenzterm(a.baum) ? alsPoly(a.baum) : null;
    if (poly && !vs.schritte.length && tex(a.baum).replace(/\s/g, '') === polyTex(poly).replace(/\s/g, '')) {
      weg.innerHTML = '<p class="rw-leer">Dieser Term ist schon vereinfacht. Zum Üben gib eine Gleichung oder einen Term mit Klammern ein, oder wähle oben „Neue Aufgabe“.</p>';
      return;
    }
    const alle = [z.eingabe, ...vs.schritte];
    const opHtml = (o) => (o ? formel(`\\mid\\ ${o.op}`) : '');
    const zeilen = alle.map((t, i) => {
      let f = t; try { f = formel(teile(t).map((s) => tex(einlesen(s))).join('\\quad\\text{oder}\\quad ')); } catch { /* roh */ }
      const letzte = i === alle.length - 1;
      const o = letzte ? null : umformung(t, alle[i + 1]);
      return `<li class="${i ? 'ok' : 'start'}"><span class="lo-v-nr">${i ? '✓' : ''}</span><span class="lo-v-f">${f}</span><span class="lo-v-op${letzte ? ' entwurf' : ''}"${letzte ? ' id="loVOp"' : ''}>${opHtml(o)}</span></li>`;
    }).join('');
    const nachV = vopt().nach;
    const ziel = a.formel ? `Stelle die Formel nach \\(${nachV}\\) um, bis \\(${nachV}\\) allein steht. Jeder Schritt gilt für beide Seiten.` : a.art === 'term' ? 'Vereinfache Schritt für Schritt.' : a.ungleichung ? 'Forme um, bis die Variable allein steht (z. B. x < 3).' : 'Forme um, bis die Variable allein steht. Mehrere Lösungen mit „;“ trennen.';
    weg.innerHTML = `<div class="lo-versuch">
      ${artSchalter}
      <p class="lo-v-ziel">${mitFormeln(ziel)}</p>
      <ol class="lo-v-liste">${zeilen}</ol>
      ${vs.fertig ? `<div class="rw-ergebnis eindeutig"><span>Geschafft!</span><p class="lo-v-lob">Alles richtig umgeformt.</p></div><div class="lo-v-knoepfe"><button class="rw-chip" data-v="muster">${icon('buch')}Lösungsweg vergleichen</button><button class="rw-chip" data-v="neu">${icon('reset')}Neu beginnen</button></div>` : `
      <div class="lo-v-ein"><input id="loVEin" data-tastatur-extra="; < > ≤ ≥ ␣" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="nächster Schritt …" value="${(vs.entwurf || '').replace(/"/g, '&quot;')}"><button class="knopf haupt" data-v="pruefen">Prüfen</button></div>
      <div class="lo-v-vorschau" id="loVVor"></div>
      ${vs.meldung ? `<div class="lo-v-meldung ${vs.warnung ? 'warnung' : vs.meldungOk ? 'ok' : 'falsch'}">${mitFormeln(vs.meldung)}</div>` : ''}
      ${vs.tipp ? `<div class="lo-v-tipp">${mitFormeln(vs.tipp)}</div>` : ''}
      <div class="lo-v-knoepfe"><button class="rw-chip" data-v="tipp">${icon('tipp')}${vs.tippStufe ? 'Noch ein Tipp' : 'Tipp'}</button><button class="rw-chip" data-v="zeigen">${icon('pfeil')}Schritt zeigen</button>${vs.schritte.length ? `<button class="rw-chip" data-v="zurueck">${icon('undo')}Letzten Schritt löschen</button>` : ''}</div>`}
    </div>`;
    const vin = q('#loVEin');
    if (vin) {
      const vor = () => {
        vs.entwurf = vin.value;
        const opEl = q('#loVOp');
        if (opEl) { let o = null; try { if (vin.value.trim()) o = umformung(alle.at(-1), vin.value); } catch { o = null; } opEl.innerHTML = opHtml(o); }
        let h = ''; try { if (vin.value.trim()) h = formel(teile(vin.value).map((s) => tex(einlesen(s))).join('\\quad\\text{oder}\\quad ')); } catch { h = ''; } q('#loVVor').innerHTML = h; };
      symbolleisteFuer(vin, GLEICHUNG_SYMBOLE);
      vin.addEventListener('input', () => { vor(); sichern(); });
      vin.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); versuchAktion('pruefen'); } });
      vor();
      if (fokus) vin.focus();
    }
  };

  // Geführte pq-Formel
  const pqZeichnen = (pq, artSchalter, fokus) => {
    const vs = z.versuch;
    const st = (vs.pq ||= { stufe: pq.schonNormal ? 1 : 0, werte: {}, meldung: '', ok: false, tippN: 0, tipp: '', fertig: false });
    const feldHtml = (id, label, wert, platz) => `<label class="lo-pq-f"><span>${label}</span><input id="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${platz || ''}" value="${(wert || '').replace(/"/g, '&quot;')}"></label>`;
    const fertigeZeilen = PQ_STUFEN.slice(0, 3).map((x, i) => (i < st.stufe ? `<li class="ok"><span class="lo-v-nr">✓</span><span class="lo-pq-t">${x.titel}</span><span class="lo-v-f">${formel(pqZeile(i, pq))}</span></li>` : '')).join('');
    let aktiv = '';
    if (!st.fertig) {
      const i = st.stufe, x = PQ_STUFEN[i];
      const felder = i === 0 ? feldHtml('loPq0', 'Gleichung', st.werte.nf, 'x^2 + … = 0')
        : i === 1 ? `<div class="lo-pq-paar">${feldHtml('loPq1', 'p =', st.werte.p, '')}${feldHtml('loPq2', 'q =', st.werte.q, '')}</div>`
        : i === 2 ? feldHtml('loPq3', 'D =', st.werte.d, 'z. B. 1/4')
        : feldHtml('loPq4', 'Lösungen', st.werte.l, pq.D.vz < 0 ? 'keine Lösung' : 'x = …; x = …');
      aktiv = `<li class="aktiv"><span class="lo-v-nr">${i + 1}</span><div class="lo-pq-k"><b>${x.titel}</b><p>${mitFormeln(pqFrage(i, pq))}</p>${felder}
        <div class="lo-v-vorschau" id="loPqVor"></div>
        ${st.meldung ? `<div class="lo-v-meldung ${st.ok ? 'ok' : 'falsch'}">${mitFormeln(st.meldung)}</div>` : ''}
        ${st.tipp ? `<div class="lo-v-tipp">${mitFormeln(st.tipp)}</div>` : ''}
        <div class="lo-v-knoepfe"><button class="knopf haupt" data-v="pq-pruefen">Prüfen</button><button class="rw-chip" data-v="pq-tipp">${icon('tipp')}${st.tippN ? 'Noch ein Tipp' : 'Tipp'}</button><button class="rw-chip" data-v="pq-zeigen">${icon('pfeil')}Zeigen</button></div></div></li>`;
    }
    const offen = PQ_STUFEN.slice(st.fertig ? 4 : st.stufe + 1).map((x, k) => `<li class="spaeter"><span class="lo-v-nr">${(st.fertig ? 4 : st.stufe + 1) + k + 1}</span><span class="lo-pq-t">${x.titel}</span></li>`).join('');
    let ende = '';
    if (st.fertig) {
      const lz = `<li class="ok"><span class="lo-v-nr">✓</span><span class="lo-pq-t">Lösungen</span><span class="lo-v-f">${formel(pq.D.vz < 0 ? '\\mathbb{L} = \\{\\}' : (() => { try { const r = loese({ ...z, modus: 'loesen' }); return r.tex; } catch { return ''; } })())}</span></li>`;
      ende = `${lz}`;
    }
    weg.innerHTML = `<div class="lo-versuch lo-pq">
      ${artSchalter}
      <p class="lo-v-ziel">Löse die Gleichung mit der pq-Formel – jeder Schritt wird einzeln geprüft.</p>
      <div class="lo-pq-start">${formel(tex(einlesen(z.eingabe)), { block: true })}</div>
      <ol class="lo-v-liste lo-pq-liste">${fertigeZeilen}${aktiv}${offen}${ende}</ol>
      ${st.fertig ? `<div class="rw-ergebnis eindeutig"><span>Geschafft!</span><p class="lo-v-lob">Alle vier Schritte richtig.</p></div><div class="lo-v-knoepfe"><button class="rw-chip" data-v="muster">${icon('buch')}Lösungsweg vergleichen</button><button class="rw-chip" data-v="neu">${icon('reset')}Neu beginnen</button></div>` : ''}
    </div>`;
    const felderEl = [...weg.querySelectorAll('.lo-pq-f input')];
    const vor = (el) => {
      const sel = ['loPq0', 'loPq4'].includes(el.id);
      const k = { loPq0: 'nf', loPq1: 'p', loPq2: 'q', loPq3: 'd', loPq4: 'l' }[el.id];
      st.werte[k] = el.value;
      const v = q('#loPqVor');
      if (!v) return;
      let h = '';
      if (sel && el.value.trim()) { try { h = formel(teile(el.value).map((x) => tex(einlesen(x))).join('\\quad\\text{oder}\\quad ')); } catch { h = ''; } }
      v.innerHTML = h;
    };
    felderEl.forEach((el) => {
      symbolleisteFuer(el, GLEICHUNG_SYMBOLE);
      el.addEventListener('input', () => { vor(el); sichern(); });
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); vor(el); versuchAktion('pq-pruefen'); } });
      vor(el);
    });
    if (fokus && felderEl[0]) felderEl[0].focus();
  };

  const versuchAktion = (was) => {
    const vs = z.versuch, a = analysiere(z.eingabe);
    const vorher = vs.schritte.at(-1) || z.eingabe;
    if (was === 'muster') { z.modus = 'loesen'; rechne(); return; }
    if (was === 'neu') { z.versuch = null; rechne(); return; }
    if (was.startsWith('pq-')) { pqAktion(was); return; }
    if (was === 'zurueck') { vs.schritte.pop(); vs.meldung = vs.tipp = ''; vs.tippStufe = 0; }
    if (was === 'pruefen') {
      const t = (vs.entwurf || '').trim();
      if (!t) return;
      let res; try { res = pruefe(z.eingabe, vorher, t, vopt()); } catch (e) { res = { ok: false, meldung: e.message || 'Das kann ich nicht prüfen.' }; }
      vs.meldung = res.meldung; vs.meldungOk = res.ok; vs.warnung = !!res.warnung; vs.tipp = '';
      if (res.subst) vs.subst = { ...res.subst };
      if (res.neuLetzte && vs.subst) vs.subst.letzte = t;
      if (res.ok) { vs.schritte.push(t); vs.entwurf = ''; vs.fertig = !!res.fertig; vs.tippStufe = 0; if (vs.fertig) zaehle(vs); }
    }
    if (was === 'tipp' || was === 'zeigen') {
      vs.hilfe = (vs.hilfe || 0) + 1;
      let n = null;
      const sb = vs.subst;
      if (sb && !sb.letzte) {
        n = { titel: 'Gleichung mit der neuen Variablen aufschreiben', eingabe: substText(z.eingabe, sb.defText, sb.n), warum: `Ersetze überall \\(${tex(einlesen(sb.defText))}\\) durch \\(${sb.n}\\). Alles andere bleibt stehen.` };
      } else if (sb && sb.letzte) {
        const teileZ = teile(sb.letzte), losungsform = teileZ.every((t) => /^\s*[a-zA-Z]\s*=\s*[-\d.,/ ()sqrtpi*+]+$/.test(t));
        if (losungsform && !/<|>/.test(sb.letzte)) {
          n = { titel: 'Rücksubstitution', warum: `Du suchst \\(${vs.aufgabe.match(/[a-zA-Z]/)?.[0] || 'x'}\\), nicht \\(${sb.n}\\). Setze für \\(${sb.n}\\) wieder \\(${tex(einlesen(sb.defText))}\\) ein und löse jede der Gleichungen.`, eingabe: teileZ.map((t) => `${sb.defText} = ${t.split('=')[1].trim()}`).join('; ') };
        } else { try { n = naechsterSchritt(sb.letzte, vopt(), null); } catch { n = null; } }
      } else { try { n = naechsterSchritt(vorher, vopt(), z.eingabe); } catch { n = null; } }
      if (!n) vs.tipp = 'Hier fällt mir kein Tipp ein – schau in den Lösungsweg.';
      else if (was === 'tipp') {
        // Tipp 1: was als Nächstes dran ist und warum; Tipp 2: die konkrete Umformung
        vs.tippStufe = (vs.tippStufe || 0) + 1;
        if (vs.tippStufe === 1) vs.tipp = `<b>Nächster Schritt: ${n.titel}</b>${n.warum ? `<br>${n.warum}` : ''}`;
        else vs.tipp = `<b>${n.titel}</b>${n.op ? ` \\(\\mid\\ ${n.op}\\)` : ''}${n.zeilen?.[0] ? `<br>${n.zeilen[0]}` : n.warum ? `<br>${n.warum}` : ''}`;
      }
      else if (n.eingabe) { vs.entwurf = n.eingabe; vs.tipp = `<b>${n.titel}</b> – prüfe den Schritt und mach dann weiter.`; }
      else vs.tipp = `<b>${n.titel}</b>${n.tex ? ` \\(${n.tex}\\)` : ''}`;
    }
    versuchZeichnen(a, true);
    sichern();
  };
  weg.addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b) versuchAktion(b.dataset.v); });
  // Statistik der Übungsaufgaben (nur Anzeige)
  const stand = () => speicher.loeserStand || (speicher.loeserStand = { n: 0, ohne: 0 });
  const standZeigen = () => { const st = speicher.loeserStand; q('#loStand').textContent = st?.n ? `${st.n} geschafft · ${st.ohne} ohne Hilfe` : ''; };
  const zaehle = (vs) => {
    if (!z.ueb || z.ueb.aufgabe !== vs.aufgabe || vs.gezaehlt) return;
    vs.gezaehlt = true;
    const st = stand(); st.n++; if (!vs.hilfe) st.ohne++;
    standZeigen();
  };

  const pqAktion = (was) => {
    const vs = z.versuch, st = vs.pq, pq = pqInfo(z.eingabe);
    if (!pq || !st) return;
    const i = st.stufe;
    if (was === 'pq-tipp') { vs.hilfe = (vs.hilfe || 0) + 1; st.tippN = Math.min(2, st.tippN + 1); st.tipp = pqTipp(i, pq, st.tippN); st.meldung = ''; }
    if (was === 'pq-zeigen') {
      vs.hilfe = (vs.hilfe || 0) + 1;
      let ende = '';
      if (i === 3) { try { ende = pq.D.vz < 0 ? 'keine Lösung' : endeEingabe(z.eingabe, vopt()); } catch { ende = ''; } }
      Object.assign(st.werte, pqLoesungWerte(i, pq, ende));
      st.meldung = ''; st.tipp = '';
    }
    if (was === 'pq-pruefen') {
      const res = pqPruefe(i, st.werte, pq, z.eingabe, vopt(), (t) => endePruefen(z.eingabe, t, vopt()));
      st.meldung = res.meldung; st.ok = res.ok; st.tipp = '';
      if (res.ok) { st.stufe++; st.tippN = 0; st.meldung = i === 3 ? '' : res.meldung; if (res.fertig || i === 3) { st.fertig = true; vs.fertig = true; zaehle(vs); } }
    }
    versuchZeichnen(analysiere(z.eingabe), true);
    sichern();
  };

  q('#loTypen').addEventListener('click', (e) => {
    const b = e.target.closest('[data-typ]');
    if (!b) return;
    z.eingabe = neueAufgabe(b.dataset.typ);
    z.modus = 'versuch'; z.versuch = null; z.ueb = { typ: b.dataset.typ, aufgabe: z.eingabe };
    ein.value = z.eingabe;
    if (matchMedia('(max-width: 900px)').matches) { bib.hidden = true; q('#loBspKnopf').classList.remove('aktiv'); }
    rechne();
    if (matchMedia('(max-width: 900px)').matches) weg.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  weg.addEventListener('click', (e) => {
    const b = e.target.closest('[data-vart]');
    if (!b || !z.versuch) return;
    z.versuch.art = b.dataset.vart;
    versuchZeichnen(analysiere(z.eingabe));
    sichern();
  });
  symbolleisteFuer(ein, GLEICHUNG_SYMBOLE);
  standZeigen();

  q('#loModus').addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (b) { z.modus = b.dataset.m; rechne(); } });

  // Beispielbibliothek
  const bib = q('#loBib'), bibListe = q('#loBibListe'), bibSuche = q('#loBibSuche');
  z.bibOffen ||= {};
  const bibZeichnen = () => {
    const such = bibSuche.value.trim().toLowerCase().replace(/\s/g, '');
    bibListe.innerHTML = BEISPIELE.map((g, gi) => {
      const treffer = g.liste.map((b, i) => ({ b, i })).filter(({ b }) => !such || b.t.toLowerCase().replace(/\s/g, '').includes(such) || g.titel.toLowerCase().includes(such));
      if (!treffer.length) return '';
      const offen = such || z.bibOffen[gi];
      return `<details ${offen ? 'open' : ''} data-g="${gi}"><summary>${g.titel}<span>${treffer.length}</span></summary><div class="lo-bib-k">${treffer.map(({ b, i }) => {
        let t = b.t; try { setzeDezimal(/\d[.,]\d/.test(t)); t = formel(tex(einlesen(b.t))); } catch { /* roh */ }
        return `<button data-g="${gi}" data-i="${i}">${t}${b.z ? `<small>${b.m === 'division' ? ': ' : 'x₀ = '}${b.z}</small>` : ''}</button>`;
      }).join('')}</div></details>`;
    }).join('') || '<p class="rw-leer">Nichts gefunden.</p>';
  };
  q('#loBspKnopf').onclick = () => { bib.hidden = !bib.hidden; q('#loBspKnopf').classList.toggle('aktiv', !bib.hidden); if (!bib.hidden) { bibZeichnen(); } };
  bibSuche.addEventListener('input', bibZeichnen);
  bibListe.addEventListener('toggle', (e) => { const d = e.target.closest('details'); if (d && !bibSuche.value) { z.bibOffen[d.dataset.g] = d.open; sichern(); } }, true);
  bibListe.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-i]');
    if (!b) return;
    const bsp = BEISPIELE[+b.dataset.g].liste[+b.dataset.i];
    z.eingabe = bsp.t;
    if (!bsp.t.includes('=')) z.methodeT = bsp.m || 'vereinfachen';
    if (bsp.m === 'division') z.divisor = bsp.z;
    if (bsp.m === 'horner') z.stelle = bsp.z;
    ein.value = z.eingabe;
    if (matchMedia('(max-width: 900px)').matches) { bib.hidden = true; q('#loBspKnopf').classList.remove('aktiv'); }
    rechne();
    if (matchMedia('(max-width: 900px)').matches) weg.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  ein.addEventListener('input', () => { z.eingabe = ein.value; rechne(); });
  zweit.addEventListener('input', () => { if (z.methodeT === 'division') z.divisor = zweit.value; else z.stelle = zweit.value; rechne(); });
  opt.addEventListener('click', (e) => {
    const b = e.target.closest('[data-k]');
    if (!b) return;
    const seg = b.closest('.segment').id;
    if (seg === 'loMT') z.methodeT = b.dataset.k;
    if (seg === 'loMG') z.methodeG = b.dataset.k;
    if (seg === 'loG') z.grund = b.dataset.k;
    if (seg === 'loNach') z.nach = b.dataset.k;
    if (seg === 'loW') z.winkel = b.dataset.k;
    if (seg === 'loB') z.bereich = b.dataset.k;
    rechne();
  });
  q('#loTiefe').addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (b) { z.tiefe = b.dataset.t; rechne(); } });
  q('#loLeer').onclick = () => { z.eingabe = ''; ein.value = ''; rechne(); ein.focus(); };

  ein.value = z.eingabe;
  rechne();
  return () => {};
}
