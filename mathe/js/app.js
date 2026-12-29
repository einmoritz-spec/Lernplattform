import { laden, BEREICHE, JAHRGAENGE, bereich, alleThemen, thema, themaMit, themaHier, istFertig, jahrgangVon, jgTitel, klassen, schulformSetzen, TRAINER } from './daten.js';
import { istReal, REAL_TITEL, stufenFuer, passendeStufe, artenFuer, konkreteArt, NUR_GYM_WERKZEUGE } from './schulform.js';
import { kurzVon, erklaerungVon } from './trainer/real-texte.js';
import { hydrateIcons, icon } from './ui/icons.js';
import { mitFormeln, formel } from './ui/formel.js';
import { SchrittAnsicht } from './ui/schritt.js';
import { Grafik, FARBEN } from './ui/grafik.js';
import { tex } from './core/ausdruck.js';
import { einlesenFunktion, funktionTex } from './core/stueckweise.js';
import { aufgabeMitSamen, neuerSamen } from './core/samen.js';
import { taschenrechner } from './ui/taschenrechner.js';
import { hatArbeit } from './arbeit/bausteine.js';
import { merkeAufgabe, faellige, standDaten, tagNr } from './lernstand.js';
import { sucheIndex, finde } from './suche.js';
import { touchHinweise } from './ui/tipp-touch.js';
import { formelKopieren } from './ui/kopieren.js';
import { meldeLauf, verbindeMelden } from './melden.js';
import { pruefeSpeicher, stufeOk, maskiert } from './sicher.js';

const $ = (s, r = document) => r.querySelector(s);
const SPEICHER = 'mathe:v1';

// ---------- Speicher ----------
const speicher = (() => { try { return pruefeSpeicher(JSON.parse(localStorage.getItem(SPEICHER)) || {}); } catch { return {}; } })();
schulformSetzen(speicher.schulform);
speicher.klasse ??= 10;
speicher.fortschritt ??= {};
speicher.zuletzt ??= [];
speicher.zuletztZeit ??= {};
const WEITER_TAGE = 14; // „Weitermachen“ verfällt nach zwei Wochen
for (const id of speicher.zuletzt) speicher.zuletztZeit[id] ??= Date.now();
speicher.verlauf ??= [];
const VERLAUF_MAX = 400;
const neueEid = () => `v${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`;
function inVerlauf(e) { speicher.verlauf.unshift(e); if (speicher.verlauf.length > VERLAUF_MAX) speicher.verlauf.length = VERLAUF_MAX; }
const sichern = () => { try { localStorage.setItem(SPEICHER, JSON.stringify(speicher)); } catch { /* privat */ } };
verbindeMelden(speicher);

// ---------- Kunst für die Bereichs-Einstiege ----------
const KUNST = {
  zahlen: `<svg viewBox="0 0 320 180"><g fill="none" stroke="currentColor" stroke-width="2" opacity=".9">
    <text x="28" y="78" font-size="46" font-family="Cambria Math, serif" fill="currentColor" stroke="none">½</text>
    <text x="104" y="140" font-size="54" font-family="Cambria Math, serif" fill="currentColor" stroke="none" opacity=".75">√2</text>
    <text x="206" y="74" font-size="44" font-family="Cambria Math, serif" fill="currentColor" stroke="none" opacity=".85">x²</text>
    <text x="232" y="150" font-size="40" font-family="Cambria Math, serif" fill="currentColor" stroke="none" opacity=".6">%</text>
    <path d="M20 165h280" opacity=".35"/><path d="M60 160v10M120 160v10M180 160v10M240 160v10" opacity=".35"/></g></svg>`,
  raum: `<svg viewBox="0 0 320 180"><g fill="none" stroke="currentColor" stroke-width="2.4">
    <path d="M40 150 150 40l60 110z" fill="currentColor" fill-opacity=".1"/><circle cx="230" cy="80" r="46" opacity=".7"/>
    <path d="M150 40v110" stroke-dasharray="4 5" opacity=".6"/><path d="M150 138h12v12" opacity=".6"/>
    <path d="M190 150l90-40" opacity=".5"/></g></svg>`,
  funktionen: `<svg viewBox="0 0 320 180"><g fill="none" stroke="currentColor">
    <path d="M20 120h280M110 20v150" stroke-width="1.6" opacity=".45"/>
    <path d="M30 160c40-130 80-140 110-60s70 60 150-80" stroke-width="3"/>
    <path d="M150 140 250 40" stroke-width="2" opacity=".55"/><circle cx="196" cy="94" r="5" fill="currentColor"/></g></svg>`,
  daten: `<svg viewBox="0 0 320 180"><g fill="currentColor">
    <rect x="34" y="110" width="26" height="50" rx="3" opacity=".45"/><rect x="70" y="70" width="26" height="90" rx="3" opacity=".7"/>
    <rect x="106" y="40" width="26" height="120" rx="3"/><rect x="142" y="86" width="26" height="74" rx="3" opacity=".6"/>
    <g fill="none" stroke="currentColor" stroke-width="2.2" opacity=".8"><path d="M220 90 270 50M220 90l50 40M270 50l30-18M270 50l30 18M270 130l30-14M270 130l30 18"/></g>
    <circle cx="220" cy="90" r="5"/></g></svg>`,
};

// ---------- Kopfzeile ----------
// Passen die Bereichsnamen nicht in eine Zeile, erst die kurzen, dann die ganz kurzen Namen zeigen (Tablet hochkant)
function reiterPruefen() {
  const kopf = $('#kopf'), r = $('#reiter');
  if (!kopf || !r || !r.firstElementChild) return;
  kopf.classList.remove('reiter-kurz', 'reiter-mini');
  const bricht = () => r.lastElementChild.offsetTop > r.firstElementChild.offsetTop + 4;
  if (bricht() || matchMedia('(max-width: 900px)').matches) kopf.classList.add('reiter-kurz');
  if (bricht()) kopf.classList.add('reiter-mini');
}

function baueKopf(route) {
  const aktivB = route.bereich;
  $('#reiter').innerHTML = BEREICHE.map((b) =>
    `<a href="#/b/${b.id}" class="${b.id === aktivB ? 'aktiv' : ''}" style="--farbe:${b.farbe}"><span class="lang">${b.titel}</span><span class="kurz">${b.kurz}</span><span class="mini">${b.mini || b.kurz}</span></a>`).join('');
  reiterPruefen();
  const ub = $('#unterleiste');
  if (aktivB && route.jahrgang) {
    const meinJg = jahrgangVon(speicher.klasse);
    const farbe = BEREICHE.find((b) => b.id === aktivB).farbe;
    ub.style.setProperty('--farbe', farbe);
    ub.innerHTML = JAHRGAENGE.map((j) =>
      `<a href="#/b/${aktivB}/${j.id}" class="${j.id === route.jahrgang ? 'aktiv' : ''}"><span class="lang">Klasse </span>${j.titel}${j.id === meinJg ? '<i class="mein"></i>' : ''}</a>`).join('');
    ub.hidden = false;
  } else ub.hidden = true;
  $('#kopf').classList.toggle('durchsichtig', route.seite === 'start');
  $('#klasseNr').textContent = speicher.klasse;
}

// ---------- Ansichten ----------
const ansicht = $('#ansicht');
let aufraeumen = null;

function themenKarte(t, { mitBereich = false } = {}) {
  const b = BEREICHE.find((x) => x.id === t.bereich);
  const fertig = t.module.filter(istFertig);
  const fs = fertig.map((m) => speicher.fortschritt[m.id]?.geloest || 0).reduce((a, c) => a + c, 0);
  return `<a class="karte thema-karte${fertig.length ? ' offen' : ''}" href="#/t/${t.id}" style="--farbe:${b.farbe}">
    ${mitBereich ? `<span class="karte-bereich">${b.kurz}</span>` : ''}
    <span class="karte-titel">${t.titel}</span>
    <span class="karte-text">${t.inhalte}</span>
    <span class="karte-fuss">${fertig.length ? `<b>${icon('trainer')} ${fertig.length} ${fertig.length === 1 ? 'Übung' : 'Übungen'}</b>${fs ? `<em>${fs} gelöst</em>` : ''}` : '<span class="bald">in Arbeit</span>'}</span>
  </a>`;
}

// alle fertigen Übungen mit ihrem Thema
const uebungen = () => alleThemen().flatMap((t) => t.module.filter(istFertig).map((m) => ({ m, t })));

function modulKarte({ m, t }) {
  const b = BEREICHE.find((x) => x.id === t.bereich);
  const f = speicher.fortschritt[m.id];
  return `<div class="karte modul" style="--farbe:${b.farbe}">
    <span class="karte-bereich">Klasse ${jgTitel(t.jahrgang)} · ${b.kurz}</span>
    <span class="karte-titel">${m.titel}</span>
    ${f ? `<span class="karte-text">${f.geloest} gelöst${f.ohneHilfe ? ` · ${f.ohneHilfe} ohne Hilfe` : ''}</span>` : ''}
    <div class="stufen-wahl">${stufenFuer(m.id).map((s) => `<a href="#/ueben/${m.id}/${s}" class="stufe">${STUFE[s]}</a>`).join('')}</div>
  </div>`;
}

function start() {
  const jg = jahrgangVon(speicher.klasse);
  const meine = alleThemen().filter((t) => t.jahrgang === jg);
  const frist = Date.now() - WEITER_TAGE * 864e5;
  const imVerlauf = new Set(speicher.verlauf.filter((e) => e.art === 'aufgabe').map((e) => e.id));
  const zuletzt = speicher.zuletzt.filter((id) => imVerlauf.has(id) && (speicher.zuletztZeit[id] || 0) > frist).map((id) => ({ id, t: alleThemen().find((x) => x.module.some((m) => m.id === id)) })).filter((z) => z.t).slice(0, 4);
  const werkzeugLink = (m) => WERKZEUGE[m.titel]?.href || null;
  const faellig = faellige(speicher);
  const sd = standDaten(speicher);
  const modTitel = (id) => alleThemen().flatMap((t) => t.module).find((m) => m.id === id)?.titel || '';
  const bOf = (t) => BEREICHE.find((x) => x.id === t.bereich);
  // Die eine Sache, die jetzt dran ist
  let held;
  if (faellig.length) {
    const x = faellig[0];
    held = { href: `#/ueben/${x.id}/${x.st || 'mittel'}`, art: 'Wiederholung fällig', titel: x.titel, info: x.ka ? 'aus der Klassenarbeit' : x.s ? `${x.s + 1}. Wiederholung` : 'Fehler beim letzten Mal', zahl: faellig.length > 1 ? `1 von ${faellig.length}` : '', weg: `data-wdh-weg="${x.id}"`, knopf: 'Jetzt üben',
      danach: faellig.slice(1, 3).map((y) => `<a href="#/ueben/${y.id}/${y.st || 'mittel'}">${y.titel}</a>`).join(', ') };
  } else if (zuletzt.length) {
    const z = zuletzt[0], f = speicher.fortschritt[z.id];
    held = { href: `#/ueben/${z.id}`, art: 'Weitermachen', titel: modTitel(z.id), info: `${z.t.titel}${f ? ` · ${f.geloest} gelöst` : ''}`, zahl: '', weg: `data-weiter-weg="${z.id}"`, knopf: 'Weiter üben', danach: '' };
  } else {
    const t = meine.find((x) => x.module.some(istFertig)), m = t?.module.find(istFertig);
    if (m) held = { href: `#/ueben/${m.id}`, art: 'Los geht’s', titel: m.titel, info: t.titel, zahl: '', weg: '', knopf: 'Erste Aufgabe', danach: '' };
  }
  const weiter = zuletzt.filter((z) => !held || held.href !== `#/ueben/${z.id}`);
  // Woche Mo–So aus der Aktivität der letzten 28 Tage
  const wt = (new Date().getDay() + 6) % 7;
  const tage = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((n, i) => ({ n, w: i <= wt ? sd.akt[27 - wt + i] : null, heute: i === wt }));
  const stufeW = (w) => (w == null ? 'zukunft' : !w ? 'leer' : w < 3 ? 'w1' : w < 6 ? 'w2' : 'w3');
  const wSumme = tage.reduce((x, t) => x + (t.w || 0), 0), wTage = tage.filter((t) => t.w).length;
  const DATUM = new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
  ansicht.innerHTML = `
    <div class="start-inhalt">
      <div class="heute-kopf">
        <div><p>${DATUM}</p><h1>Heute dran</h1></div>
        <button class="start-suche" id="startSuche">${icon('suche')}<span>Thema oder Übung suchen</span><kbd>F</kbd></button>
      </div>
      <section class="heute-raster">
        ${held ? `<div class="heute-held">
          <a class="heute-held-link" href="${held.href}" aria-label="${held.knopf}: ${held.titel}"></a>
          <div class="heute-held-oben"><div><span class="heute-art">${held.art}</span><h2>${held.titel}</h2><p>${held.info}</p></div>${held.zahl ? `<span class="heute-zahl">${held.zahl}</span>` : ''}${held.weg ? `<button class="weiter-weg" ${held.weg} aria-label="Entfernen" data-tip="Entfernen">${icon('close')}</button>` : ''}</div>
          <div class="heute-held-unten"><span class="heute-knopf">${held.knopf}${icon('pfeil')}</span>${held.danach ? `<span class="heute-danach">Danach: ${held.danach}</span>` : ''}</div>
        </div>` : ''}
        <a class="heute-woche" href="#/lernstand">
          <span class="heute-art">Diese Woche</span>
          <span class="woche-tage">${tage.map((t) => `<span class="${stufeW(t.w)}${t.heute ? ' heute' : ''}"><i></i>${t.n}</span>`).join('')}</span>
          <span class="woche-text">${wSumme ? `<b>${wSumme} ${wSumme === 1 ? 'Aufgabe' : 'Aufgaben'}</b> an ${wTage} ${wTage === 1 ? 'Tag' : 'Tagen'}` : 'Noch nichts geübt'}</span>
          <span class="woche-link">Lernstand ansehen →</span>
        </a>
      </section>
      <a class="fit-karte${speicher.fit?.tag === tagNr() ? ' fertig' : ''}" href="#/fit/1"><span class="fit-icon">${icon(speicher.fit?.tag === tagNr() ? 'check' : 'shuffle')}</span><span class="fit-text"><b>Fit bleiben</b><small>${speicher.fit?.tag === tagNr() ? 'Heute geschafft – gern noch einmal' : `${FIT_N} gemischte Aufgaben aus Klasse ${jgTitel(jg)} und davor`}</small></span>${icon('pfeil')}</a>
      ${istReal() && speicher.klasse >= 9 ? `<a class="fit-karte" href="#/pruefung"><span class="fit-icon">${icon('flagge')}</span><span class="fit-text"><b>Abschlussprüfung</b><small>Probeprüfung und Übungen für das Ende der 10. Klasse</small></span>${icon('pfeil')}</a>` : ''}
      ${weiter.length ? `<section class="start-block">
        <h2>Weitermachen<a href="#/verlauf">${icon('verlauf')}Verlauf</a></h2>
        <div class="weiter-raster">${weiter.map((z) => { const b = bOf(z.t); const f = speicher.fortschritt[z.id]; const [n, ok] = sd.q[z.id] || [0, 0]; const pz = n ? Math.round((ok / n) * 100) : 0; return `<a class="weiter-karte p-${b.id}" href="#/ueben/${z.id}" title="${pz} % ohne Fehler"><span class="weiter-bereich">${b.mini || b.kurz}</span><span class="weiter-titel">${modTitel(z.id)}</span><span class="weiter-balken"><i style="width:${pz}%"></i></span><span class="weiter-info">${f ? `${f.geloest} gelöst` : z.t.titel}</span><button class="weiter-weg" data-weiter-weg="${z.id}" aria-label="Entfernen" data-tip="Entfernen">${icon('close')}</button></a>`; }).join('')}</div>
      </section>` : ''}
      <section class="start-block">
        <h2>Klasse ${speicher.klasse}</h2>
        <div class="klasse-raster">${meine.map((t) => {
          const b = BEREICHE.find((x) => x.id === t.bereich);
          const links = t.module.map((m) => (istFertig(m) ? `<a href="#/ueben/${m.id}">${icon('trainer')}<span>${m.titel}</span></a>` : werkzeugLink(m) ? `<a href="${werkzeugLink(m)}" class="wz-link">${icon(WERKZEUGE[m.titel].icon)}<span>${m.titel}</span></a>` : '')).join('');
          return `<div class="klasse-karte p-${b.id}" style="--farbe:${b.farbe}">
            <a class="klasse-kopf" href="#/t/${t.id}"><span class="klasse-bereich">${b.kurz}</span><span class="klasse-titel">${t.titel}</span><span class="klasse-anz">${t.module.filter(istFertig).length}${icon('pfeil')}</span></a>
            <div class="klasse-links">${links}</div>
          </div>`;
        }).join('')}</div>
      </section>
      <section class="start-block">
        <h2>Alle Themen</h2>
        <div class="bereiche">${BEREICHE.map((b) => `
          <a class="bereich-karte" href="#/b/${b.id}" style="--farbe:${b.farbe}">
            <span class="bereich-kunst">${KUNST[b.id]}</span>
            <span class="bereich-titel">${b.titel}</span>
            <span class="bereich-zahl">${bereich(b.id).themen.length} Themen<span class="bz-kl"> · Klasse 5–${klassen().at(-1)}</span></span>
          </a>`).join('')}
        </div>
      </section>
    </div>`;
  $('#startSuche').onclick = sucheOeffnen;
}

// ---------- Verlauf ----------
const modulInfo = (id) => { const t = themaMit(id); return t ? { titel: t.module.find((m) => m.id === id).titel, thema: t, b: BEREICHE.find((b) => b.id === t.bereich) } : null; };

function kennzahlen(e) {
  const sch = Object.values(e.schritte || {});
  return { fehl: sch.reduce((a, p) => a + (p.fehl?.length || 0), 0), tipps: sch.reduce((a, p) => a + (p.tipps || 0) + (p.erklaert ? 1 : 0), 0), auf: sch.filter((p) => p.aufgedeckt).length, n: sch.length };
}
function statusVon(e) {
  if (e.art === 'arbeit') return { klasse: 'arbeit', text: `${e.p} von ${e.max} Punkten` };
  if (e.art !== 'aufgabe') return { klasse: 'wz', text: e.art === 'grafik' ? 'Grafik' : '3D' };
  const k = kennzahlen(e);
  const teile = [k.fehl ? `${k.fehl} ${k.fehl === 1 ? 'Fehler' : 'Fehler'}` : '', k.tipps ? `${k.tipps} ${k.tipps === 1 ? 'Hilfe' : 'Hilfen'}` : '', k.auf ? `${k.auf} aufgedeckt` : ''].filter(Boolean);
  if (!e.fertig) return { klasse: 'offen', text: `Angefangen · ${k.n} ${k.n === 1 ? 'Schritt' : 'Schritte'}` };
  if (e.muster && k.auf === k.n) return { klasse: 'hilfe', text: 'Musterlösung angesehen' };
  if (!teile.length) return { klasse: 'perfekt', text: 'Ohne Hilfe gelöst' };
  return { klasse: k.auf ? 'hilfe' : 'fehler', text: `Gelöst · ${teile.join(' · ')}` };
}
const kategorie = (e) => (e.art !== 'aufgabe' ? 'werkzeug' : statusVon(e).klasse);

// Werkzeug-Sitzungen (Grafik, 3D) beim Verlassen merken
let werkzeugStart = null;
function werkzeugMerken(alt) {
  const art = alt === 'grafik' ? 'grafik' : alt === 'raum' ? 'raum' : null;
  const z = art === 'grafik' ? speicher.grafikZustand : art === 'raum' ? speicher.raumZustand : null;
  if (art && z) {
    const json = JSON.stringify(z);
    if (json !== werkzeugStart) {
      const kopie = JSON.parse(json);
      const letzter = speicher.verlauf[0];
      if (letzter?.art === art && Date.now() - letzter.ende < 20 * 6e4 && JSON.stringify(letzter.zustand) === werkzeugStart) Object.assign(letzter, { zustand: kopie, ende: Date.now() });
      else inVerlauf({ eid: neueEid(), art, zeit: Date.now(), ende: Date.now(), zustand: kopie });
      sichern();
    }
  }
  werkzeugStart = null;
}
function werkzeugBetreten(seite) {
  const z = seite === 'grafik' ? speicher.grafikZustand : seite === 'raum' ? speicher.raumZustand : null;
  werkzeugStart = z ? JSON.stringify(z) : null;
}

function werkzeugInhalt(e) {
  if (e.art === 'grafik') {
    const f = (e.zustand.funktionen || []).filter((x) => x.term?.trim()).slice(0, 3);
    const rest = (e.zustand.funktionen || []).length - f.length + (e.zustand.punkte || []).length;
    return f.map((x) => { try { return formel(`${x.name}(x) = ${funktionTex(einlesenFunktion(x.term))}`); } catch { return `<code>${maskiert(x.name)}(x) = ${maskiert(x.term)}</code>`; } }).join('') + (rest > 0 ? `<span class="vl-mehr">+${rest}</span>` : '');
  }
  const z = (e.zustand.zeilen || []).filter((x) => x.text?.trim());
  return `<span class="vl-zeilen">${z.slice(0, 4).map((x) => `<code>${x.text.replace(/[<>&]/g, '')}</code>`).join('')}${z.length > 4 ? `<span class="vl-mehr">+${z.length - 4}</span>` : ''}</span>`;
}

// Zeichnungen im Aufgabentext gehören nicht in den Verlauf (Platz im Speicher und auf der Karte)
const ohneBild = (t) => (t || '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<\/?(div|table|tr|td|th|span|br)\b[^>]*>/g, ' ').trim();
function verlaufKarte(e) {
  if (e.art === 'aufgabe') {
    const mi = modulInfo(e.id);
    if (!mi) return '';
    const st = statusVon(e);
    const tx = Array.isArray(e.tex) ? e.tex[0] : e.tex;
    const punkte = (e.reihenfolge || Object.keys(e.schritte || {})).map((sid) => {
      const p = e.schritte[sid]; const k = p.eingabe != null ? (p.fehl?.length || p.tipps || p.erklaert ? 'g' : 'r') : p.aufgedeckt ? 'a' : 'o';
      return `<i class="p-${k}" title="${maskiert(p.titel)}"></i>`;
    }).join('');
    return `<a class="vl-karte" href="#/verlauf/${e.eid}" style="--farbe:${mi.b.farbe}">
      <span class="vl-oben"><span class="vl-titel">${mi.titel}</span><span class="vl-stufe s-${e.stufe}">${STUFE[e.stufe]}</span><span class="vl-zeit">${zeitText(e.zeit)}</span></span>
      <span class="vl-text">${mitFormeln(ohneBild(e.text))}</span>
      ${tx ? `<span class="vl-formel">${formel(tx)}</span>` : ''}
      <span class="vl-unten"><span class="vl-punkte">${punkte}</span><span class="vl-status ${st.klasse}">${st.text}</span></span>
      <button class="vl-weg" data-weg="${e.eid}" aria-label="Entfernen" data-tip="Entfernen">${icon('close')}</button>
    </a>`;
  }
  if (e.art === 'arbeit') {
    const th = (e.themen || []).map((id) => thema(id)?.titel).filter(Boolean).join(', ');
    return `<a class="vl-karte arbeit-karte" href="#/arbeit/ergebnis/${e.eid}" style="--farbe:#7c3aed">
      <span class="vl-oben"><span class="vl-titel">${icon('liste')}${{ pr: 'Probeprüfung', pr1: 'Prüfungsteil 1', pra: 'Prüfungsaufgabe' }[e.x] || 'Klassenarbeit'}</span><span class="vl-zeit">${zeitText(e.zeit)}</span></span>
      <span class="vl-text">${th}</span>
      <span class="vl-unten"><span class="vl-status arbeit">${e.p} von ${e.max} P · ${e.prozent} %</span></span>
      <button class="vl-weg" data-weg="${e.eid}" aria-label="Entfernen" data-tip="Entfernen">${icon('close')}</button>
    </a>`;
  }
  return `<a class="vl-karte werkzeug-karte" href="#/verlauf/${e.eid}" style="--farbe:${e.art === 'grafik' ? '#2563eb' : '#0d9488'}">
    <span class="vl-oben"><span class="vl-titel">${icon(e.art === 'grafik' ? 'grafik' : 'raum3d')}${e.art === 'grafik' ? 'Grafik' : '3D'}</span><span class="vl-zeit">${zeitText(e.zeit)}</span></span>
    <span class="vl-formel vl-werkzeug">${werkzeugInhalt(e)}</span>
    <span class="vl-unten"><span class="vl-status wz">Öffnen</span></span>
    <button class="vl-weg" data-weg="${e.eid}" aria-label="Entfernen" data-tip="Entfernen">${icon('close')}</button>
  </a>`;
}

async function verlaufSeite() {
  const f = (speicher.verlaufFilter ||= { art: 'alle', status: 'alle', bereich: 'alle', q: '' });
  let grenze = 60;
  const alle = speicher.verlauf;
  const heute = new Date(); heute.setHours(0, 0, 0, 0);
  const woche = heute.getTime() - ((heute.getDay() + 6) % 7) * 864e5;
  const aufg = alle.filter((e) => e.art === 'aufgabe');
  const fertigeW = aufg.filter((e) => e.fertig && e.zeit >= woche);
  const quote = fertigeW.length ? Math.round((100 * fertigeW.filter((e) => kategorie(e) === 'perfekt').length) / fertigeW.length) : null;
  const kacheln = [
    ['Heute', aufg.filter((e) => e.zeit >= heute.getTime()).length, 'Aufgaben'],
    ['Diese Woche', aufg.filter((e) => e.zeit >= woche).length, 'Aufgaben'],
    ['Ohne Hilfe', quote == null ? '–' : `${quote} %`, 'diese Woche'],
    ['Offen', aufg.filter((e) => !e.fertig).length, 'angefangen'],
  ];
  const seg = (name, opts) => `<div class="segment vl-seg" data-f="${name}">${opts.map(([v, t]) => `<button data-v="${v}" class="${f[name] === v ? 'aktiv' : ''}">${t}</button>`).join('')}</div>`;
  ansicht.innerHTML = `<section class="verlauf">
    <div class="vl-kopf">
      <h1>Verlauf</h1>
      <div class="vl-kacheln">${kacheln.map(([a, b, c]) => `<div class="vl-kachel"><span>${a}</span><b>${b}</b><small>${c}</small></div>`).join('')}</div>
    </div>
    <div class="vl-filter">
      ${seg('art', [['alle', 'Alles'], ['aufgabe', 'Aufgaben'], ['arbeit', 'Arbeiten'], ['grafik', 'Grafik'], ['raum', '3D']])}
      ${seg('status', [['alle', 'Alle'], ['perfekt', 'Ohne Hilfe'], ['fehler', 'Mit Fehlern'], ['hilfe', 'Mit Hilfe'], ['offen', 'Offen']])}
      <div class="vl-bereiche" data-f="bereich"><button data-v="alle" class="${f.bereich === 'alle' ? 'aktiv' : ''}">Alle Bereiche</button>${BEREICHE.map((b) => `<button data-v="${b.id}" style="--farbe:${b.farbe}" class="${f.bereich === b.id ? 'aktiv' : ''}"><i></i>${b.kurz}</button>`).join('')}</div>
      <label class="vl-suche">${icon('suche')}<input type="search" placeholder="Suchen …" value="${f.q.replace(/"/g, '')}"></label>
    </div>
    <div class="vl-liste"></div>
  </section>`;
  const liste = $('.vl-liste');
  const passt = (e) => {
    if (f.art !== 'alle' && e.art !== f.art) return false;
    if (f.status !== 'alle' && (e.art !== 'aufgabe' || kategorie(e) !== f.status)) return false;
    if (f.bereich !== 'alle' && (e.art !== 'aufgabe' || modulInfo(e.id)?.thema.bereich !== f.bereich)) return false;
    if (f.q) {
      const mi = e.art === 'aufgabe' ? modulInfo(e.id) : null;
      const hay = `${mi?.titel || ''} ${mi?.thema.titel || ''} ${e.text || ''} ${e.art === 'grafik' ? 'Grafik ' + (e.zustand.funktionen || []).map((x) => x.term).join(' ') : ''} ${e.art === 'raum' ? '3D ' + (e.zustand.zeilen || []).map((x) => x.text).join(' ') : ''}`.toLowerCase();
      if (!f.q.toLowerCase().split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  };
  const zeichne = () => {
    const treffer = alle.filter(passt);
    if (!alle.length) { liste.innerHTML = `<div class="vl-leer">${icon('verlauf')}<b>Noch nichts gerechnet</b><span>Jede Aufgabe und jede Grafik landet automatisch hier.</span><a class="knopf haupt" href="#/">Zur Startseite</a></div>`; return; }
    if (!treffer.length) { liste.innerHTML = '<div class="vl-leer"><b>Nichts gefunden</b></div>'; return; }
    const gruppen = new Map();
    for (const e of treffer.slice(0, grenze)) { const k = tagText(e.zeit); if (!gruppen.has(k)) gruppen.set(k, []); gruppen.get(k).push(e); }
    liste.innerHTML = [...gruppen].map(([tag, es]) => `<div class="vl-tag"><h2>${tag}<span>${es.length}</span></h2><div class="vl-raster">${es.map(verlaufKarte).join('')}</div></div>`).join('')
      + (treffer.length > grenze ? `<button class="knopf leise vl-mehr-knopf" data-mehr>${treffer.length - grenze} weitere anzeigen</button>` : '')
      + `<button class="vl-leeren" data-leeren>Verlauf leeren</button>`;
  };
  $('.vl-filter').addEventListener('click', (e) => {
    const b = e.target.closest('[data-v]'); if (!b) return;
    const name = b.closest('[data-f]').dataset.f;
    f[name] = b.dataset.v; sichern();
    b.closest('[data-f]').querySelectorAll('[data-v]').forEach((x) => x.classList.toggle('aktiv', x === b));
    grenze = 60; zeichne();
  });
  $('.vl-suche input').addEventListener('input', (e) => { f.q = e.target.value.trim(); sichern(); grenze = 60; zeichne(); });
  liste.addEventListener('click', (e) => {
    const weg = e.target.closest('[data-weg]');
    if (weg) { e.preventDefault(); speicher.verlauf = speicher.verlauf.filter((x) => x.eid !== weg.dataset.weg); sichern(); verlaufSeite(); return; }
    if (e.target.closest('[data-mehr]')) { grenze += 60; zeichne(); }
    const l = e.target.closest('[data-leeren]');
    if (l) { if (l.classList.contains('sicher')) { speicher.verlauf = []; speicher.zuletzt = []; sichern(); verlaufSeite(); } else { l.classList.add('sicher'); l.textContent = 'Wirklich alles löschen?'; } }
  });
  zeichne();
}

// ---------- Bereichs- und Themenseiten ----------
// Rechner-Werkzeuge: Routenname → Modul (lazy)
const RECHNER = {
  lgs: () => import('./werkzeuge/lgs/index.js').then((m) => m.lgsWerkzeug),
  quadratisch: () => import('./werkzeuge/quadratisch/index.js').then((m) => m.quadratischWerkzeug),
  dreieck: () => import('./werkzeuge/dreieck/index.js').then((m) => m.dreieckWerkzeug),
  binomial: () => import('./werkzeuge/binomial/index.js').then((m) => m.binomialWerkzeug),
  bruch: () => import('./werkzeuge/bruch/index.js').then((m) => m.bruchWerkzeug),
  prozent: () => import('./werkzeuge/prozent/index.js').then((m) => m.prozentWerkzeug),
  zahlen: () => import('./werkzeuge/zahlen/index.js').then((m) => m.zahlenWerkzeug),
  vektor: () => import('./werkzeuge/vektor/index.js').then((m) => m.vektorWerkzeug),
  statistik: () => import('./werkzeuge/statistik/index.js').then((m) => m.statistikWerkzeug),
  baum: () => import('./werkzeuge/baum/index.js').then((m) => m.baumWerkzeug),
  terme: () => import('./werkzeuge/terme/index.js').then((m) => m.termeWerkzeug),
  integral: () => import('./werkzeuge/integral/index.js').then((m) => m.integralWerkzeug),
  matrix: () => import('./werkzeuge/matrix/index.js').then((m) => m.matrixWerkzeug),
  kurve: () => import('./werkzeuge/kurve/index.js').then((m) => m.kurveWerkzeug),
  loeser: () => import('./werkzeuge/loeser/index.js').then((m) => m.loeserWerkzeug),
};
const WERKZEUGE = {
  Grafik: { href: '#/werkzeug/grafik', icon: 'grafik', text: 'Grafik' },
  '3D': { href: '#/werkzeug/3d', icon: 'raum3d', text: '3D' },
  'Grafisches Ableiten': { href: '#/werkzeug/ableiten', icon: 'tangent', text: 'Grafisches Ableiten' },
  'LGS-Rechner': { href: '#/werkzeug/lgs', icon: 'rechner', text: 'LGS-Rechner' },
  'Gleichungsrechner': { href: '#/werkzeug/loeser', icon: 'loeser', text: 'Gleichungen & Terme' },
  'Dreiecksrechner': { href: '#/werkzeug/dreieck', icon: 'rechner', text: 'Dreiecksrechner' },
  'Binomial-Rechner': { href: '#/werkzeug/binomial', icon: 'rechner', text: 'Binomial-Rechner' },
  Bruchrechner: { href: '#/werkzeug/bruch', icon: 'rechner', text: 'Bruchrechner' },
  Prozentrechner: { href: '#/werkzeug/prozent', icon: 'rechner', text: 'Prozentrechner' },
  Zahlenrechner: { href: '#/werkzeug/zahlen', icon: 'rechner', text: 'Zahlenrechner' },
  Vektorrechner: { href: '#/werkzeug/vektor', icon: 'rechner', text: 'Vektorrechner' },
  Statistik: { href: '#/werkzeug/statistik', icon: 'rechner', text: 'Statistik-Rechner' },
  'Baumdiagramm-Rechner': { href: '#/werkzeug/baum', icon: 'rechner', text: 'Baumdiagramm' },
  'Term-Rechner': { href: '#/werkzeug/loeser', icon: 'loeser', text: 'Gleichungen & Terme' },
  Integralrechner: { href: '#/werkzeug/integral', icon: 'rechner', text: 'Integralrechner' },
  Matrizenrechner: { href: '#/werkzeug/matrix', icon: 'rechner', text: 'Matrizenrechner' },
  Kurvendiskussion: { href: '#/werkzeug/kurve', icon: 'rechner', text: 'Kurvendiskussion' },
  'Löser': { href: '#/werkzeug/loeser', icon: 'loeser', text: 'Gleichungen & Terme' },
};
const uebungenVon = (t) => t.module.filter(istFertig);
const werkzeugeVon = (t) => t.module.map((m) => WERKZEUGE[m.titel]).filter((w, i, l) => w && l.findIndex((x) => x?.href === w.href) === i);
const arbeitVon = (t) => (hatArbeit(t.id) ? { href: `#/arbeit/t/${t.id}`, icon: 'liste', text: 'Klassenarbeit' } : null);
const werkzeugKnoepfe = (w, mitText = false) => (w.length ? `<span class="wz-knoepfe${mitText ? ' mit-text' : ''}">${w.map((x) => `<a href="${x.href}" class="wz-knopf" ${mitText ? '' : `data-tip="${x.text}" `}aria-label="${x.text}">${icon(x.icon)}${mitText ? `<span>${x.text}</span>` : ''}</a>`).join('')}</span>` : '');
const stufeVon = (id) => passendeStufe(id, speicher.stufen?.[id] || 'mittel');
const werkzeugDa = (id) => !istReal() || !NUR_GYM_WERKZEUGE.includes(id);

function fortschrittRing(t) {
  const u = uebungenVon(t), n = u.filter((m) => speicher.fortschritt[m.id]?.geloest).length;
  const r = 15, U = 2 * Math.PI * r, anteil = u.length ? n / u.length : 0;
  return `<span class="ring" title="${n} von ${u.length} Übungen geübt"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="${r}" class="ring-bg"/><circle cx="18" cy="18" r="${r}" class="ring-fg" stroke-dasharray="${U * anteil} ${U}"/></svg><b>${n}/${u.length}</b></span>`;
}

function uebungZeile(m, { mitStufen = false } = {}) {
  const f = speicher.fortschritt[m.id];
  const stand = f?.geloest ? `<span class="uz-stand">${icon('check')}${f.geloest}</span>` : '';
  const stufen = mitStufen ? `<span class="uz-stufen">${stufenFuer(m.id).map((s) => `<a href="#/ueben/${m.id}/${s}" class="s-${s}${stufeVon(m.id) === s && f ? ' zuletzt' : ''}">${STUFE[s]}</a>`).join('')}</span>` : '';
  return `<div class="uz${mitStufen ? ' gross' : ''}">
    <a class="uz-haupt" href="#/ueben/${m.id}/${stufeVon(m.id)}">
      <span class="uz-icon">${icon(m.id.startsWith('text-') ? 'buch' : 'trainer')}</span>
      <span class="uz-text"><b>${m.titel}</b><small>${kurzVon(m.id)}</small></span>
      ${stand}
      ${mitStufen ? '' : icon('pfeil')}
    </a>${stufen}</div>`;
}

function themaBlock(t) {
  const u = uebungenVon(t), w = werkzeugeVon(t);
  return `<article class="thema-block">
    <a class="tb-kopf" href="#/t/${t.id}">
      <span class="tb-titel"><h2>${t.titel}</h2><p>${t.inhalte}</p></span>
      ${u.length ? fortschrittRing(t) : ''}
    </a>
    ${u.length ? `<div class="tb-liste">${u.map((m) => uebungZeile(m)).join('')}</div>` : '<p class="tb-leer">Übungen folgen.</p>'}
    ${w.length || arbeitVon(t) ? `<div class="tb-werkzeuge">${arbeitVon(t) ? `<a href="${arbeitVon(t).href}">${icon('liste')}Teste dich</a>` : ''}${werkzeugKnoepfe(w, true)}</div>` : ''}
  </article>`;
}

function bereichSeite(bid, jg) {
  const b = bereich(bid), bm = BEREICHE.find((x) => x.id === bid);
  const themen = b.themen.filter((t) => t.jahrgang === jg).map((t) => ({ ...t, bereich: bid }));
  ansicht.innerHTML = `<section class="bereich-seite" style="--farbe:${bm.farbe}">
    <div class="bs-kopf"><h1>${bm.titel}</h1><span>Klasse ${jgTitel(jg)}</span></div>
    ${themen.length ? `<div class="bs-themen">${themen.map(themaBlock).join('')}</div>`
      : `<p class="leer">In Klasse ${jgTitel(jg)} gibt es hier keine eigenen Themen.</p>`}
  </section>`;
}

function themaSeite(id) {
  const t = thema(id);
  if (!t) return start();
  const b = BEREICHE.find((x) => x.id === t.bereich);
  const u = uebungenVon(t), ka = arbeitVon(t);
  const w = [...(u.some((m) => erklaerungVon(m.id)) ? [{ href: `#/spick/${t.id}`, icon: 'buch', text: 'Spickzettel' }] : []), ...werkzeugeVon(t)];
  const anwenden = u.filter((m) => m.id.startsWith('text-')), lernen = u.filter((m) => !m.id.startsWith('text-'));
  const ids = new Set(u.map((m) => m.id));
  const zuletzt = speicher.verlauf.filter((e) => e.art === 'aufgabe' && ids.has(e.id)).slice(0, 6);
  const geloest = u.reduce((a, m) => a + (speicher.fortschritt[m.id]?.geloest || 0), 0);
  ansicht.innerHTML = `<section class="thema-seite" style="--farbe:${b.farbe}">
    <div class="ts-kopf">
      <a class="ts-zurueck" href="#/b/${t.bereich}/${t.jahrgang}">${icon('zurueck')}${b.kurz} · Klasse ${jgTitel(t.jahrgang)}</a>
      <div class="ts-titel">
        <span><h1>${t.titel}</h1><p>${t.inhalte}</p></span>
        ${u.length ? `<span class="ts-zahlen">${fortschrittRing(t)}<span><b>${geloest}</b> Aufgaben gelöst</span></span>` : ''}
      </div>
      ${werkzeugKnoepfe(w, true)}
    </div>
    <div class="ts-inhalt">
      ${lernen.length ? `<h2>Lernen</h2><div class="ts-liste">${lernen.map((m) => uebungZeile(m, { mitStufen: true })).join('')}</div>` : ''}
      ${anwenden.length ? `<h2>Anwenden</h2><div class="ts-liste">${anwenden.map((m) => uebungZeile(m, { mitStufen: true })).join('')}</div>` : ''}
      ${!u.length ? '<p class="tb-leer">Übungen folgen.</p>' : ''}
      ${ka ? `<h2>Teste dich</h2><a class="ts-test" href="${ka.href}">${icon('liste')}<span><b>Klassenarbeit zu diesem Thema</b><small>Gemischte Aufgaben wie in einer Arbeit, mit Punkten</small></span>${icon('pfeil')}</a>` : ''}
      ${zuletzt.length ? `<h2>Zuletzt gerechnet<a href="#/verlauf">${icon('verlauf')}Verlauf</a></h2><div class="vl-raster">${zuletzt.map(verlaufKarte).join('')}</div>` : ''}
    </div>
  </section>`;
  ansicht.querySelectorAll('.vl-weg').forEach((x) => x.remove());
}

const STUFE = { leicht: 'Leicht', mittel: 'Mittel', schwer: 'Schwer' };
const zeitText = (ms) => new Date(ms).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
function tagText(ms) {
  const d = new Date(ms), h = new Date(); h.setHours(0, 0, 0, 0);
  const diff = Math.round((h - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5);
  if (diff === 0) return 'Heute';
  if (diff === 1) return 'Gestern';
  return d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', ...(d.getFullYear() !== h.getFullYear() ? { year: 'numeric' } : {}) });
}

async function uebenSeite(id, stufe = 'mittel', { samen: festSamen = null, rueckblick = null, fit = null, art: artWahl = null } = {}) {
  const laden = TRAINER[id];
  if (!laden) return start();
  const tr = await laden();
  // Aufgabenart (nur bei Trainern mit mehreren Arten): „mix“ = alle gemischt
  const arten = tr.arten || null;
  let art = arten ? (fit ? 'mix' : artWahl || rueckblick?.art || speicher.arten?.[id] || 'mix') : null;
  if (arten && art !== 'mix' && !arten.some((a) => a.id === art)) art = 'mix';
  // Realschulgang: nur Aufgabenarten und Stufen aus dem Lehrplan. Verlauf und geteilte Aufgaben bleiben, wie sie waren.
  const wieGeteilt = !!rueckblick || (festSamen != null && !fit);
  const wahlArten = artenFuer(id, arten);
  if (arten && art !== 'mix' && !artWahl && !wieGeteilt && !wahlArten.some((a) => a.id === art)) art = 'mix';
  if (!wieGeteilt) stufe = passendeStufe(id, stufe, art);
  const titel = (istReal() && REAL_TITEL[id]) || tr.titel;
  const t = themaMit(id);
  if (!t) return start();
  if (!rueckblick && !fit) { speicher.zuletzt = [id, ...speicher.zuletzt.filter((z) => z !== id)].slice(0, 5); speicher.zuletztZeit[id] = Date.now(); (speicher.stufen ||= {})[id] = stufe; sichern(); }
  const rb = rueckblick;

  const stufenLinks = () => (wieGeteilt ? tr.stufen : stufenFuer(id, art)).map((s) => `<a href="#/ueben/${id}/${s}" class="${s === stufe ? 'aktiv' : ''}">${STUFE[s]}</a>`).join('');
  const zurueckZiel = rb ? '#/verlauf' : fit ? '#/' : `#/t/${t.id}`;
  ansicht.innerHTML = `<section class="ueben${rb ? ' rueckblick' : ''}" style="--farbe:${BEREICHE.find((x) => x.id === t.bereich).farbe}">
    <div class="ueben-leiste">
      <div class="ul-links">
        <a class="ul-zurueck" href="${zurueckZiel}" aria-label="Zurück" data-tip="Zurück (Esc)">${icon('zurueck')}</a>
        <div class="ul-titel">
          <span class="ul-ober">${rb ? `Verlauf · ${tagText(rb.zeit)}, ${zeitText(rb.zeit)}` : fit ? `Fit bleiben · ${fit.n} von ${FIT_N}` : t.titel}</span>
          <h1>${titel}${rb ? `<span class="rb-status ${statusVon(rb).klasse}">${statusVon(rb).text}</span>` : `<span class="zaehler" id="zaehler"></span>`}</h1>
        </div>
      </div>
      <div class="ul-mitte">${rb ? `<span class="ul-stufe">${STUFE[stufe]}</span>` : fit ? `<span class="ul-stufe">${t.titel}</span>` : `<div class="segment" id="stufenWahl">${stufenLinks()}</div>`}${rb && art && art !== 'mix' ? `<span class="ul-stufe">${arten.find((a) => a.id === art)?.titel || ''}</span>` : ''}</div>
      <div class="ul-rechts">
        <button class="ul-knopf" id="knopfWie" data-tip="Vorgehen mit Beispiel">${icon('buch')}<span>Anleitung</span></button>
        ${rb ? '' : `<button class="ul-knopf" id="knopfMuster" data-tip="Alle Schritte mit Lösung zeigen">${icon('liste')}<span>Musterlösung</span></button>`}
        <span class="ul-trenner"></span>
        ${rb ? `<a class="ul-knopf" href="#/ueben/${id}/${stufe}">${icon('shuffle')}<span>Neue Aufgabe</span></a>
        <a class="ul-knopf haupt" href="#/ueben/${id}/${stufe}/${rb.samen}${art && art !== 'mix' ? `/${art}` : ''}">${icon('nochmal')}<span>Nochmal rechnen</span></a>`
        : fit ? `<a class="ul-knopf haupt" href="#/fit/${fit.n + 1}">${icon('pfeil')}<span>${fit.n < FIT_N ? 'Weiter' : 'Fertig'}</span></a>` : `<button class="ul-knopf haupt" id="neueAufgabe">${icon('shuffle')}<span>Neue Aufgabe</span></button>`}
        <button class="ul-knopf ul-menue" data-menue aria-label="Werkzeuge" data-tip="Werkzeuge: Taschenrechner, Notizen …">${icon('menue')}</button>
      </div>
    </div>
    <div class="ueben-flaeche">
      <div class="ueben-schritte" id="schritte"></div>
      <div class="ueben-grafik"><div id="grafik"></div><div id="raum" hidden></div><div id="balken" hidden></div></div>
    </div>
  </section>`;

  const grafik = new Grafik($('#grafik'), { einheiten: { x: 12, y: 10 } });
  let aufgabe, raum = null, balken = null;
  // Ein leeres Koordinatensystem (Kurve kommt erst nach dem Lösen) nimmt keinen Platz weg – die Aufgabe bekommt ihn
  const grafikPlatz = () => {
    const fl = $('.ueben-flaeche'); if (!fl || !aufgabe) return;
    const i = grafik.inhalt || {};
    const leer = !aufgabe.grafik || ['funktionen', 'punkte', 'kreuze', 'flaechen', 'polygone', 'texte', 'boegen'].every((k) => !i[k]?.length);
    const vorher = fl.classList.contains('ohne-grafik');
    const leereBalken = aufgabe.balken && !(balken?.daten || aufgabe.balken).werte?.some((w) => w);
    const jetzt = leer && !aufgabe.raum && (!aufgabe.balken || leereBalken);
    fl.classList.toggle('ohne-grafik', jetzt);
    if (vorher && !jetzt) requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
  };
  const RaumKlasse = (await import('./ui/raum.js')).Raum3D;
  const zaehler = () => {
    if (rb) return;
    const f = speicher.fortschritt[id] || {};
    $('#zaehler').innerHTML = f.geloest ? `${icon('check')}<span>${f.geloest}</span>` : '';
  };
  const erklaerung = erklaerungVon(id);
  const { wozuVon, FREI } = await import('./trainer/wozu.js');
  let modus = speicher.modus === 'frei' && FREI[id] ? 'frei' : 'schritte', nurAnsehen = false;
  // „Im Löser“-Knopf je Schritt: Aufgabe (oder Teilaufgabe) in den Löser übernehmen
  const loeserCache = new Map();
  const loeserLink = async (s, a) => {
    const f = s.eingabe?.art === 'felder' && s.eingabe.felder?.length === 1 ? s.eingabe.felder[0].label : null;
    let roh = null;
    if (f && /(=|\\Rightarrow[^=]*)\s*$/.test(f.trim()) && !/^\s*[a-zA-Z]\s*(=|\\approx)\s*$/.test(f.trim())) roh = f.split('\\Rightarrow')[0].replace(/=\s*$/, '');
    else if (!f || !/[a-z]/i.test(f)) roh = Array.isArray(a.tex) ? (a.tex.length === 1 ? a.tex[0] : null) : a.tex;
    if (!roh || typeof roh !== 'string') return null;
    if (!loeserCache.has(roh)) {
      loeserCache.set(roh, (async () => {
        const [{ texZuEingabe }, lo] = await Promise.all([import('./core/texzueingabe.js'), import('./werkzeuge/loeser/index.js')]);
        const e = texZuEingabe(roh);
        if (!e || /^\s*[a-zA-Z]\s*(\(|_)/.test(e) || /[a-zA-Z]{3,}/.test(e.replace(/sqrt|sin|cos|tan|ln|lg|log|exp|abs|pi/g, '')) || !/[\d+\-*/^=]/.test(e)) return null;
        const an = lo.analysiere(e);
        if (!an.vars?.length || an.formel) return null;
        lo.loese({ eingabe: e, methodeT: 'vereinfachen', methodeG: 'passend', grund: 'R', winkel: 'bogen', bereich: 'intervall', divisor: 'x - 1', stelle: '2' });
        return e;
      })().catch(() => null));
    }
    const e = await loeserCache.get(roh);
    if (!e) return null;
    return () => {
      const z = (speicher.loeserZustand ||= {});
      Object.assign(z, { eingabe: e, methodeT: 'vereinfachen', versuch: null });
      sichern();
      location.hash = '#/werkzeug/loeser';
    };
  };
  const ansichtSchritte = new SchrittAnsicht($('#schritte'), {
    erklaerung, titel, mitLeiste: false, loeserLink,
    wozu: (sid, ids) => wozuVon(id, sid, ids),
    frei: rb ? null : FREI[id] || null,
    onModus: (m, { muster = false, nurAnsehen: ansehen = false } = {}) => {
      modus = m; nurAnsehen = ansehen;
      if (!ansehen) { speicher.modus = m; sichern(); }
      zeigeAufgabe({ muster });
    },
    onProtokoll: (p) => {
      if (rb || nurAnsehen) return;
      if (!eintrag) {
        const tx = Array.isArray(aufgabe.tex) ? aufgabe.tex.slice(0, 3) : aufgabe.tex || '';
        eintrag = { eid: neueEid(), art: 'aufgabe', id, stufe, samen, zeit: Date.now(), text: ohneBild(aufgabe.text), tex: tx, ...(dieArt && dieArt !== 'mix' ? { aart: dieArt } : {}) };
        inVerlauf(eintrag);
      }
      Object.assign(eintrag, { ende: Date.now(), schritte: p.schritte, reihenfolge: p.reihenfolge, muster: p.muster, fertig: p.fertig, tipps: p.tipps, aufgedeckt: p.aufgedeckt });
      sichern();
      lauf.protokoll(p, `m${eintrag.eid}`);
    },
    onFehler: (s, a) => { if (!rb && !nurAnsehen) lauf.fehler(aufgabe, s, a); },
    onGrafik: (s, ctx) => {
      const u = aufgabe.nachSchritt?.(s.id, ctx);
      if (u?.balken) balken?.setze(u.balken);
      else if (u?.raum) raum?.setze(u.raum, { bereich: aufgabe.raum?.bereich });
      else if (u) grafik.setze(u);
      else if (s.id === 'L' && aufgabe.loesungen) grafik.setze({ kreuze: aufgabe.loesungen.map((z) => ({ x: z.wert, y: 0 })) });
      grafikPlatz();
    },
    onFertig: ({ ohneHilfe, nurMelden, nochmal, aehnlich }) => {
      if (nochmal) { const ziel = `#/ueben/${id}/${stufe}/${samen}${dieArt && dieArt !== 'mix' ? `/${dieArt}` : ''}`; if (location.hash === ziel) zeige(); else location.hash = ziel; return; }
      if (aehnlich) { location.hash = `#/ueben/${id}/${stufe}`; return; }
      if (nurMelden) {
        if (nurAnsehen) return;
        const f = (speicher.fortschritt[id] ||= { geloest: 0, ohneHilfe: 0 });
        f.geloest++; if (ohneHilfe) f.ohneHilfe++;
        const meldung = rb ? null : merkeAufgabe(speicher, id, stufe, ohneHilfe);
        sichern(); zaehler();
        if (meldung) flash(meldung);
        return;
      }
      neu();
    },
  });
  let samen, dieArt = art, eintrag = null, ersteRunde = true, lauf = null;
  const neu = async () => {
    samen = ersteRunde && festSamen != null ? festSamen : neuerSamen();
    dieArt = wieGeteilt && samen === festSamen || rb ? art : konkreteArt(id, arten, stufe, art, samen);
    ersteRunde = false; eintrag = null; nurAnsehen = false;
    lauf = meldeLauf({ u: id, t: titel, th: t.titel, st: stufe });
    await zeigeAufgabe();
  };
  // Aufgabe (zum aktuellen Samen) anzeigen – auch beim Wechsel zwischen „Schritt für Schritt“ und „Frei lösen“
  const erzeuge = () => aufgabeMitSamen(() => (arten ? tr.neueAufgabe(stufe, dieArt) : tr.neueAufgabe(stufe)), samen);
  const zeigeAufgabe = async ({ muster = false } = {}) => {
    aufgabe = erzeuge();
    ansichtSchritte.starte(aufgabe, { rueckblick: rb, modus, kopie: erzeuge });
    // Aufgabenart wählen: kleines Auswahlfeld oben in der Aufgabenkarte
    if (arten && !rb && !fit) {
      $('#schritte .aufgabe-optionen')?.insertAdjacentHTML('afterbegin', `<label class="aufgabe-art" data-tip="Aufgabenart wählen">${icon('liste')}<select id="artWahl" aria-label="Aufgabenart"><option value="mix">Alle Aufgabenarten</option>${(wahlArten.some((a) => a.id === art) || art === 'mix' ? wahlArten : arten).map((a) => `<option value="${a.id}"${a.id === art ? ' selected' : ''}>${a.titel}</option>`).join('')}</select></label>`);
      $('#artWahl').addEventListener('change', (e) => {
        art = e.target.value;
        (speicher.arten ||= {})[id] = art; sichern();
        const st = passendeStufe(id, stufe, art);
        if (festSamen != null || st !== stufe) { location.hash = `#/ueben/${id}/${st}`; return; }
        $('#stufenWahl').innerHTML = stufenLinks();
        neu();
      });
    }
    const gr = aufgabe.grafik;
    $('.ueben-flaeche').classList.toggle('ohne-grafik', !gr && !aufgabe.raum && !aufgabe.balken);
    $('#grafik').hidden = !!(aufgabe.raum || aufgabe.balken); $('#raum').hidden = !aufgabe.raum; $('#balken').hidden = !aufgabe.balken;
    if (aufgabe.balken) {
      if (!balken) balken = new (await import('./ui/balken.js')).Balken($('#balken'));
      balken.setze({ erwartung: null, labels: null, alleFarbig: false, markiert: [], ...aufgabe.balken });
    }
    if (aufgabe.raum) {
      if (!raum) raum = new RaumKlasse($('#raum'));
      raum.zuruecksetzen();
      raum.setze(aufgabe.raum.objekte, { bereich: aufgabe.raum.bereich });
    }
    if (gr) {
      grafik.einheiten = gr.einheiten || { x: 12, y: 10 };
      grafik.kam.zoom = 1;
      grafik.zentriere(gr.mitte?.x || 0, gr.mitte?.y || 0);
      grafik.setze({ funktionen: gr.funktionen || (gr.f ? [{ f: gr.f, farbe: FARBEN[0] }] : []), kreuze: [], punkte: gr.punkte || [], flaechen: gr.flaechen || [], polygone: gr.polygone || [], texte: gr.texte || [], boegen: gr.boegen || [], raster: gr.raster !== false });
    }
    grafikPlatz();
    $('.ueben-schritte').scrollTop = 0;
    if (muster) ansichtSchritte.musterloesung();
  };
  const wie = $('#knopfWie');
  if (erklaerung) wie.onclick = () => ansichtSchritte.zeigeErklaerung(); else wie.remove();
  $('#knopfMuster')?.addEventListener('click', () => ansichtSchritte.musterloesung());
  if (!rb && !fit) $('#neueAufgabe').onclick = () => { if (festSamen != null) { location.hash = `#/ueben/${id}/${stufe}`; return; } neu(); };
  zaehler();
  neu();
}

// ---------- Fit bleiben: täglich fünf gemischte Aufgaben ----------
const FIT_N = 5;
function fitAufgaben(runde) {
  const jgs = JAHRGAENGE.map((j) => j.id), i = jgs.indexOf(jahrgangVon(speicher.klasse));
  const erlaubt = new Set(jgs.slice(Math.max(0, i - 1), i + 1));
  const themen = alleThemen().filter((t) => erlaubt.has(t.jahrgang)).map((t) => ({ t, m: t.module.filter((m) => istFertig(m) && !m.id.startsWith('text-')) })).filter((x) => x.m.length);
  let z = (tagNr() * 7919 + runde * 104729) >>> 0;
  const rnd = () => { z = (z + 0x6D2B79F5) >>> 0; let x = z; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const mischen = (l) => l.map((v) => [rnd(), v]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  // Fällige Wiederholungen zuerst, dann je ein Thema nur einmal
  const wdh = new Set(faellige(speicher).map((x) => x.id));
  const aus = [], benutzt = new Set();
  for (const x of mischen(themen)) {
    if (aus.length >= FIT_N) break;
    if (benutzt.has(x.t.id)) continue;
    const bevorzugt = x.m.find((m) => wdh.has(m.id));
    const m = bevorzugt || mischen(x.m)[0];
    benutzt.add(x.t.id);
    aus.push({ id: m.id, stufe: stufeVon(m.id) });
  }
  return aus;
}
async function fitSeite(n) {
  const f = (speicher.fit ||= { tag: 0, runde: 0 });
  if (f.rtag !== tagNr()) { f.rtag = tagNr(); f.runde = 0; }
  if (n > FIT_N) {
    f.tag = tagNr(); sichern();
    ansicht.innerHTML = `<section class="fit-ende"><span class="fit-haken">${icon('check')}</span><h1>Fit für heute</h1><p>${FIT_N} gemischte Aufgaben geschafft.</p><div><a class="knopf haupt" href="#/">Zur Startseite</a><a class="knopf" href="#/fit/1" id="fitNochmal">Noch einmal fünf</a></div></section>`;
    $('#fitNochmal').onclick = () => { f.runde++; sichern(); };
    return;
  }
  const liste = fitAufgaben(f.runde || 0);
  const x = liste[n - 1];
  if (!x) { location.hash = '#/'; return; }
  await uebenSeite(x.id, x.stufe, { samen: ((tagNr() % 100000) * 100 + (f.runde || 0) * 10 + n) % 2147483647, fit: { n } });
}

// ---------- Spickzettel: alle Merkkästen eines Themas auf einer Seite ----------
function spickSeite(id) {
  const t = thema(id), b = BEREICHE.find((x) => x.id === t.bereich);
  const karten = t.module.filter((m) => istFertig(m) && erklaerungVon(m.id)).map((m) => `<article class="spick-karte"><h2><a href="#/ueben/${m.id}">${m.titel}</a></h2>${erklaerungVon(m.id).bild ? `<div class="erklaer-bild">${erklaerungVon(m.id).bild}</div>` : ''}<ul>${erklaerungVon(m.id).punkte.map((p) => `<li>${mitFormeln(p)}</li>`).join('')}</ul>${erklaerungVon(m.id).beispiel ? `<div class="erklaer-beispiel"><span>Beispiel</span>${mitFormeln(erklaerungVon(m.id).beispiel)}</div>` : ''}</article>`).join('');
  ansicht.innerHTML = `<section class="spick" style="--farbe:${b.farbe}">
    <div class="spick-kopf"><a class="ts-zurueck" href="#/t/${t.id}">${icon('zurueck')}${t.titel}</a><div><h1>Spickzettel</h1><button class="ul-knopf" id="spickDruck" data-tip="Drucken">${icon('liste')}<span>Drucken</span></button></div><p>${t.titel}</p></div>
    ${karten ? `<div class="spick-raster">${karten}</div>` : '<p class="leer">Für dieses Thema gibt es noch keinen Spickzettel.</p>'}
  </section>`;
  $('#spickDruck').onclick = () => window.print();
}

async function raumSeite() {
  const { raumWerkzeug } = await import('./werkzeuge/raum/index.js');
  aufraeumen = raumWerkzeug(ansicht, { speicher, sichern, flash });
}

async function grafikSeite() {
  const { grafikWerkzeug } = await import('./werkzeuge/grafik/index.js');
  aufraeumen = grafikWerkzeug(ansicht, { speicher, sichern, flash });
}

function flash(text) {
  const el = $('#flash');
  el.textContent = text;
  el.classList.add('an');
  clearTimeout(flash.t);
  flash.t = setTimeout(() => el.classList.remove('an'), 1600);
}


// ---------- Zurücksetzen ----------
function zuruecksetzen() {
  const box = document.createElement('div');
  box.className = 'overlay reset-box';
  const OPT = [
    ['verlauf', 'Verlauf leeren', 'Alle gerechneten Aufgaben, Grafiken und Klassenarbeiten im Verlauf.'],
    ['wdh', 'Wiederholung leeren', 'Die Liste „Wiederholen“ und „Weitermachen“ auf der Startseite.'],
    ['alles', 'Alles zurücksetzen', 'Verlauf, Fortschritt, Lernstand, Einstellungen – die App ist danach wie neu.'],
  ];
  box.innerHTML = `<div class="reset-dialog"><h2>Zurücksetzen</h2>${OPT.map(([k, t, b]) => `<button class="reset-opt${k === 'alles' ? ' gefahr' : ''}" data-k="${k}"><b>${t}</b><span>${b}</span></button>`).join('')}<button class="knopf leise" data-zu>Abbrechen</button></div>`;
  document.body.append(box);
  box.addEventListener('click', (e) => {
    if (e.target === box || e.target.closest('[data-zu]')) { box.remove(); return; }
    const b = e.target.closest('[data-k]');
    if (!b) return;
    if (!b.classList.contains('sicher')) { box.querySelectorAll('.sicher').forEach((x) => { x.classList.remove('sicher'); x.querySelector('b').textContent = OPT.find(([k]) => k === x.dataset.k)[1]; }); b.classList.add('sicher'); b.querySelector('b').textContent = 'Wirklich? Noch einmal tippen'; return; }
    const k = b.dataset.k;
    if (k === 'verlauf') { speicher.verlauf = []; speicher.zuletzt = []; speicher.zuletztZeit = {}; }
    if (k === 'wdh') { speicher.wdh = {}; speicher.zuletzt = []; speicher.zuletztZeit = {}; }
    if (k === 'alles') {
      try { Object.keys(localStorage).filter((x) => x.startsWith('mathe:')).forEach((x) => localStorage.removeItem(x)); } catch { /* egal */ }
      location.hash = '#/'; location.reload(); return;
    }
    sichern(); box.remove(); flash("Zurückgesetzt"); zeige();
  });
}

// ---------- Router ----------
// Übergeordnete Seite für Zurück/Esc (gemeinsam/zurueck.js): Übung → Thema → Bereich → Startseite
if (window.LP_ZURUECK) LP_ZURUECK.eltern = () => {
  const r = leseRoute(), t = (id) => thema(id);
  if (r.seite === 'thema') return `#/b/${r.bereich}/${r.jahrgang}`;
  if (r.seite === 'ueben') { const th = themaMit(r.id); return th ? `#/t/${th.id}` : '#/'; }
  if (r.seite === 'spick') return t(r.id) ? `#/t/${r.id}` : '#/';
  if (r.seite === 'rueckblick') return '#/verlauf';
  if (r.seite === 'arbeit' && r.teile.length) return ansicht.querySelector('.zurueck[href="#/pruefung"]') || (speicher.arbeiten?.laufend?.pruefung && speicher.arbeiten.laufend.code === r.teile[0]) ? '#/pruefung' : '#/arbeit';
  if (r.seite === 'pruefung' && r.teile.length) return '#/pruefung';
  if (r.seite === 'nachhilfe' && r.teile.length) return '#/nachhilfe';
  return '#/';
};
function leseRoute() {
  const teile = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map((x) => { try { return decodeURIComponent(x); } catch { return x; } });
  if (teile[0] === 'b' && bereich(teile[1])) return { seite: 'bereich', bereich: teile[1], jahrgang: JAHRGAENGE.some((j) => j.id === teile[2]) ? teile[2] : jahrgangVon(speicher.klasse) };
  if (teile[0] === 't' && thema(teile[1])) { const t = themaHier(teile[1]) || thema(teile[1]); return { seite: 'thema', id: t.id, bereich: t.bereich, jahrgang: t.jahrgang }; }
  if (teile[0] === 'ueben') {
    const t = themaMit(teile[1]);
    const mitSamen = /^\d+$/.test(teile[3] || '');
    return { seite: 'ueben', id: teile[1], stufe: stufeOk(teile[2]), samen: mitSamen ? +teile[3] : null, art: (mitSamen ? teile[4] : teile[3]) || null, bereich: t?.bereich };
  }
  if (teile[0] === 'fit') return { seite: 'fit', n: +teile[1] || 1 };
  if (teile[0] === 'spick' && thema(teile[1])) return { seite: 'spick', id: (themaHier(teile[1]) || thema(teile[1])).id };
  if (teile[0] === 'pruefung') return { seite: 'pruefung', teile: teile.slice(1) };
  if (teile[0] === 'arbeit') return { seite: 'arbeit', teile: teile.slice(1) };
  if (teile[0] === 'lernstand') return { seite: 'lernstand' };
  if (teile[0] === 'nachhilfe') return { seite: 'nachhilfe', teile: teile.slice(1) };
  if (teile[0] === 'stand' && teile[1]) return { seite: 'stand', code: teile[1] };
  if (teile[0] === 'verlauf') return { seite: teile[1] ? 'rueckblick' : 'verlauf', eid: teile[1] };
  if (teile[0] === 'werkzeug' && (teile[1] === 'terme' || teile[1] === 'quadratisch')) teile[1] = 'loeser';
  if (teile[0] === 'werkzeug') return { seite: (teile[1] || '').startsWith('3d') ? 'raum' : (teile[1] || '').startsWith('ableiten') ? 'ableiten' : teile[1] === 'wegweiser' ? 'wegweiser' : RECHNER[teile[1]] ? 'rechner' : 'grafik', rechner: teile[1] };
  return { seite: 'start' };
}

const arbeitKtx = { speicher, sichern, inVerlauf, neueEid, alleThemen, BEREICHE, flash: (t) => flash(t), themaTitel: (id) => thema(id)?.titel || id, modulTitel: (id) => modulInfo(id)?.titel || id };
let letzteSeite = null;
async function zeige() {
  window.Laden?.an();
  try { await zeigeSeite(); } finally { window.Laden?.aus(); }
}
async function zeigeSeite() {
  aufraeumen?.(); aufraeumen = null;
  werkzeugMerken(letzteSeite);
  const r = leseRoute();
  letzteSeite = r.seite;
  baueKopf(r);
  document.body.dataset.seite = r.seite;
  if (r.seite === 'start') start();
  if (r.seite === 'bereich') bereichSeite(r.bereich, r.jahrgang);
  if (r.seite === 'thema') themaSeite(r.id);
  if (r.seite === 'ueben') await uebenSeite(r.id, r.stufe, { samen: r.samen, art: r.art });
  if (r.seite === 'fit') await fitSeite(r.n);
  if (r.seite === 'spick') spickSeite(r.id);
  if (r.seite === 'verlauf') await verlaufSeite();
  if (r.seite === 'nachhilfe') await (await import('./nachhilfe/index.js')).nachhilfeSeite(ansicht, r.teile, { speicher, sichern, flash });
  if (r.seite === 'lernstand') await (await import('./lernstand.js')).lernstandSeite(ansicht, { speicher, flash });
  if (r.seite === 'stand') await (await import('./lernstand.js')).geteilteSeite(ansicht, r.code);
  if (r.seite === 'pruefung') { const m = await import('./pruefung/index.js'); aufraeumen = (await m.pruefungSeite(ansicht, r.teile, arbeitKtx)) || null; }
  if (r.seite === 'arbeit') { const m = await import('./arbeit/index.js'); const f = await m.arbeitSeite(ansicht, r.teile, arbeitKtx); aufraeumen = f || null; }
  if (r.seite === 'rueckblick') {
    const e = speicher.verlauf.find((x) => x.eid === r.eid);
    if (!e) location.hash = '#/verlauf';
    else if (e.art === 'arbeit') { letzteSeite = null; location.replace(`#/arbeit/ergebnis/${e.eid}`); return; }
    else if (e.art === 'aufgabe') await uebenSeite(e.id, e.stufe, { samen: e.samen, rueckblick: e, art: e.aart || null });
    else { if (e.art === 'grafik') speicher.grafikZustand = JSON.parse(JSON.stringify(e.zustand)); else speicher.raumZustand = JSON.parse(JSON.stringify(e.zustand)); sichern(); letzteSeite = null; location.replace(`#/werkzeug/${e.art === 'grafik' ? 'grafik' : '3d'}`); return; }
  }
  werkzeugBetreten(r.seite);
  if (r.seite === 'grafik') await grafikSeite();
  if (r.seite === 'raum') await raumSeite();
  if (werkzeugStart === null) werkzeugBetreten(r.seite); // die Startbeispiele allein sind keine Sitzung
  if (r.seite === 'rechner') { const start = await RECHNER[r.rechner](); aufraeumen = start(ansicht, { speicher, sichern }); }
  if (r.seite === 'wegweiser') ansicht.innerHTML = '<iframe class="app-rahmen" src="apps/wegweiser/index.html" title="Gleichungen lösen – Wegweiser"></iframe>';
  if (r.seite === 'ableiten') ansicht.innerHTML = '<iframe class="app-rahmen" src="apps/ableiten/index.html" title="Grafisches Ableiten" allow="fullscreen"></iframe>';
  ansicht.querySelectorAll('[data-icon]').forEach((el) => { if (!el.querySelector('.ic')) el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon)); });
  window.scrollTo(0, 0);
}

// ---------- Suche ----------
function sucheOeffnen() {
  $('#suche').hidden = false;
  const e = $('#sucheEingabe');
  e.value = ''; sucheZeigen('');
  setTimeout(() => e.focus(), 0);
}
const SUCHE_EXTRA = [
  { titel: 'Gleichungen & Terme', stich: 'loeser gleichung gleichungen term terme loesen umformen vereinfachen faktorisieren ausklammern pq formel umstellen bruchterm', href: '#/werkzeug/loeser', icon: 'loeser' },
  { titel: 'Grafik', stich: 'funktionsplotter plotter graph funktion zeichnen koordinatensystem', href: '#/werkzeug/grafik', icon: 'grafik' },
  { titel: '3D', stich: 'raum vektoren ebenen geraden koerper dreidimensional', href: '#/werkzeug/3d', icon: 'raum3d' },
  { titel: 'Wegweiser: Gleichungen lösen', stich: 'wegweiser schaubild flussdiagramm entscheidungsbaum welches verfahren gleichung loesen loesungsweg', href: '#/werkzeug/wegweiser', icon: 'pfeil' },
  { titel: 'Grafisches Ableiten', stich: 'ableiten ableitung steigung tangente', href: '#/werkzeug/ableiten', icon: 'tangent' },
  { titel: 'Klassenarbeit', stich: 'klassenarbeit uebungsarbeit test pruefung klausur', href: '#/arbeit', icon: 'liste' },
  { titel: 'Abschlussprüfung Klasse 10', stich: 'abschlusspruefung pruefung probepruefung realschulabschluss abschluss pruefungsvorbereitung zehnte', href: '#/pruefung', icon: 'flagge', nurReal: true },
  { titel: 'Lernstand', stich: 'fortschritt wiederholung wiederholen schwaechen', href: '#/lernstand', icon: 'flagge' },
  { titel: 'Verlauf', stich: 'verlauf gerechnet zuletzt', href: '#/verlauf', icon: 'verlauf' },
  { titel: 'Taschenrechner', stich: 'rechner taschenrechner rechnen', href: '#rechner', icon: 'rechner', aktion: 'rechner' },
];
let sucheDocs = null;
function sucheZeigen(q) {
  sucheDocs ||= sucheIndex({ themen: alleThemen(), bereiche: BEREICHE, jahrgaenge: JAHRGAENGE, werkzeuge: WERKZEUGE, extra: SUCHE_EXTRA.filter((x) => (x.nurReal ? istReal() : werkzeugDa(x.href.split('/').pop()))), istFertig, kurz: Object.fromEntries(alleThemen().flatMap((t) => t.module).filter((m) => m.id).map((m) => [m.id, kurzVon(m.id)])) });
  const jg = jahrgangVon(speicher.klasse);
  let liste = q.trim() ? finde(sucheDocs, q, jg) : sucheDocs.filter((d) => d.art === 'thema' && d.jg === jg);
  liste = liste.slice(0, 14);
  const ART_NAME = { uebung: 'Übung', thema: 'Thema', werkzeug: 'Werkzeug', bereich: 'Bereich' };
  const zeile = (d) => `<a href="${d.href}"${d.aktion ? ` data-aktion="${d.aktion}"` : ''} class="such-t a-${d.art}" style="--farbe:${d.farbe || '#475569'}">${d.art === 'werkzeug' ? `<span class="such-ic">${icon(d.icon || 'rechner')}</span>` : d.art === 'uebung' ? `<span class="such-ic">${icon('trainer')}</span>` : '<span class="such-ic such-punkt"></span>'}<span class="such-text"><b>${d.titel}</b><span>${d.unter}</span></span><em class="such-art">${ART_NAME[d.art]}</em></a>`;
  $('#sucheErgebnis').innerHTML = (q.trim() ? '' : `<h3 class="such-h">Klasse ${speicher.klasse}</h3>`) + liste.map(zeile).join('')
    || `<p class="leer">Nichts gefunden zu „${maskiert(q)}“.</p>`;
  sucheAuswahl(0);
}
function sucheAuswahl(i) {
  const as = [...$('#sucheErgebnis').querySelectorAll('a')];
  as.forEach((a, k) => a.classList.toggle('gewaehlt', k === i));
  as[i]?.scrollIntoView({ block: 'nearest' });
  sucheAuswahl.i = as.length ? Math.max(0, Math.min(i, as.length - 1)) : -1;
}
function sucheOeffne(a) {
  $('#suche').hidden = true;
  if (a.dataset.aktion === 'rechner') { $('#knopfRechner').click(); return; }
  location.hash = a.getAttribute('href');
}

// ---------- Schulform ----------
const formKnoepfe = () => [['gym', 'Gymnasium'], ['real', 'Realschule']].map(([f, n]) => `<button type="button" data-form="${f}" aria-pressed="${(f === 'real') === istReal()}">${n}</button>`).join('');
function formAnzeigen() {
  document.body.dataset.schulform = istReal() ? 'real' : 'gym';
  $('#formWahl').innerHTML = formKnoepfe();
  document.querySelectorAll('[data-nur]').forEach((x) => { x.hidden = (x.dataset.nur === 'real') !== istReal(); });
}
function formWechseln(f) {
  if ((f === 'real') === istReal()) return;
  speicher.schulform = f;
  schulformSetzen(f);
  if (!klassen().includes(speicher.klasse)) speicher.klasse = klassen().at(-1);
  sichern();
  sucheDocs = null;
  formAnzeigen();
  flash(istReal() ? 'Realschule, Klasse 5 bis 10' : 'Gymnasium, Klasse 5 bis 12');
  if (location.hash.startsWith('#/pruefung')) location.hash = '#/'; else zeige();
}

// ---------- Klasse ----------
function klasseWahl() {
  const w = $('#klasseWahl');
  if (!w.hidden) { w.hidden = true; return; }
  w.innerHTML = `${klassen().map((k) => `<button data-k="${k}" class="${k === speicher.klasse ? 'aktiv' : ''}">${k}</button>`).join('')}<div class="schulform" role="group" aria-label="Schulform">${formKnoepfe()}</div>`;
  const r = $('#knopfKlasse').getBoundingClientRect();
  w.style.top = `${r.bottom + 6}px`;
  w.style.right = `${Math.max(8, innerWidth - r.right)}px`;
  w.hidden = false;
}

// ---------- Start ----------
async function init() {
  hydrateIcons();
  // tatsächliche Höhe der Kopfzeile für klebende Elemente
  const khSetzen = () => document.documentElement.style.setProperty('--kh', `${$('#kopf').offsetHeight}px`);
  new ResizeObserver(khSetzen).observe($('#kopf'));
  window.addEventListener('resize', reiterPruefen);
  touchHinweise();
  if (document.fonts) document.fonts.ready.then(reiterPruefen);
  await laden();
  formAnzeigen();
  window.addEventListener('hashchange', zeige);
  const RW_LISTE = [
    ['bruch', 'Bruch', '⅔'], ['prozent', 'Prozent', '%'], ['zahlen', 'Zahlen', '№'], ['lgs', 'Gleichungssystem', '⎨'], ['loeser', 'Gleichungen & Terme', '𝑥'],
    ['dreieck', 'Dreieck', '△'], ['vektor', 'Vektor', '→'], ['binomial', 'Binomial', '𝐶'], ['baum', 'Baumdiagramm', '⑂'], ['statistik', 'Statistik', '▥'],
    ['integral', 'Integral', '∫'], ['matrix', 'Matrix', '▦'], ['kurve', 'Kurvendiskussion', '∿'],
  ].map(([id, text, ik]) => ({ id, text, ik, lade: RECHNER[id] }));
  const rechner = taschenrechner({
    speicher, sichern,
    werkzeuge: () => [...RW_LISTE,
      { id: 'grafik', text: 'Grafik ↗', ik: '📈', href: '#/werkzeug/grafik' },
      { id: '3d', text: '3D ↗', ik: '◈', href: '#/werkzeug/3d' },
      { id: 'ableiten', text: 'Grafisches Ableiten ↗', ik: '⤴', href: '#/werkzeug/ableiten' }].filter((w) => werkzeugDa(w.id)),
  });
  const menue = $('#werkzeugMenue'), menueKnopf = $('#knopfMenue');
  const menueZu = () => { menue.hidden = true; menueKnopf.setAttribute('aria-expanded', 'false'); menueKnopf.classList.remove('offen'); };
  // Das Menü öffnet sich auch aus der Übungsleiste (dort ist die Kopfzeile ausgeblendet)
  let menueAnker = menueKnopf;
  document.addEventListener('click', (e) => { const k = e.target.closest('[data-menue]'); if (!k) return; menueAnker = k; menueKnopf.onclick(); });
  menueKnopf.onclick = () => {
    if (!menue.hidden) { menueZu(); return; }
    const anker = menueAnker?.isConnected && menueAnker.offsetParent ? menueAnker : menueKnopf; menueAnker = menueKnopf;
    const r = anker.getBoundingClientRect();
    menue.style.top = `${r.bottom + 6}px`;
    menue.style.right = `${Math.max(8, innerWidth - r.right)}px`;
    const aktiv = (location.hash.match(/^#\/werkzeug\/([^/]+)/) || [])[1];
    menue.querySelectorAll('[data-r]').forEach((x) => x.classList.toggle('aktiv', !!aktiv && (aktiv === x.dataset.r || (x.dataset.r === 'loeser' && ['terme', 'quadratisch'].includes(aktiv)))));
    menue.hidden = false; menueKnopf.setAttribute('aria-expanded', 'true'); menueKnopf.classList.add('offen');
  };
  menue.addEventListener('click', (e) => { const f = e.target.closest('[data-form]'); if (e.target.closest('a, button')) menueZu(); if (f) formWechseln(f.dataset.form); });
  // Bildschirmtastatur (gemeinsam/tastatur.js): an/aus, nur auf Touch-Geräten
  const kbKnopf = $('#knopfTastatur'), kb = window.Bildschirmtastatur;
  if (kbKnopf && kb?.verfuegbar) {
    const zeig = () => { kbKnopf.querySelector('.wz-an').textContent = kb.einstellungen().an ? 'an' : 'aus'; };
    kbKnopf.hidden = false; zeig();
    kbKnopf.addEventListener('click', () => { kb.setze('an', !kb.einstellungen().an); zeig(); });
  }
  document.addEventListener('pointerdown', (e) => { if (!menue.hidden && !e.target.closest('#werkzeugMenue, #knopfMenue, [data-menue]')) menueZu(); });
  ansicht.addEventListener('click', (e) => {
    const a = e.target.closest('[data-weiter-weg]'), b = e.target.closest('[data-wdh-weg]');
    if (!a && !b) return;
    e.preventDefault(); e.stopPropagation();
    if (a) { speicher.zuletzt = speicher.zuletzt.filter((x) => x !== a.dataset.weiterWeg); delete speicher.zuletztZeit[a.dataset.weiterWeg]; }
    if (b) delete (speicher.wdh || {})[b.dataset.wdhWeg];
    sichern(); start();
  }, true);
  $('#werkzeugMenue').addEventListener('click', (e) => { if (e.target.closest('[data-zettel-neu], [data-zettel-liste]')) { $('#werkzeugMenue').hidden = true; $('#knopfMenue').classList.remove('offen'); } }, true);
  $('#knopfSichern').onclick = () => { $('#werkzeugMenue').hidden = true; window.LernplattformSicherung?.oeffnen({ akzent: 'var(--blau)', flaeche: 'var(--hell)' }); };
  $('#knopfTeilen').onclick = () => { $('#werkzeugMenue').hidden = true; window.LernplattformTeilen?.oeffnen({ akzent: 'var(--blau)', flaeche: 'var(--hell)' }); };
  $('#knopfMelden').onclick = () => { $('#werkzeugMenue').hidden = true; window.LPMelden?.oeffnen(); };
  $('#knopfReset').onclick = () => { $('#werkzeugMenue').hidden = true; zuruecksetzen(); };
  $('#knopfRechner').onclick = () => { if (document.body.dataset.rechnerSperre) { flash('Hier ohne Taschenrechner'); return; } rechner.umschalten(); };
  document.addEventListener('taschenrechner', (e) => $('#knopfRechner').classList.toggle('aktiv', e.detail));
  $('#knopfSuche').onclick = sucheOeffnen;
  $('#knopfKlasse').onclick = klasseWahl;
  $('#klasseWahl').addEventListener('click', (e) => {
    const f = e.target.closest('[data-form]');
    if (f) { $('#klasseWahl').hidden = true; formWechseln(f.dataset.form); return; }
    const b = e.target.closest('[data-k]');
    if (!b) return;
    speicher.klasse = +b.dataset.k; sichern();
    $('#klasseWahl').hidden = true;
    zeige();
  });
  $('#sucheEingabe').addEventListener('input', (e) => sucheZeigen(e.target.value));
  $('#sucheEingabe').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sucheAuswahl((sucheAuswahl.i ?? 0) + (e.key === 'ArrowDown' ? 1 : -1)); return; }
    if (e.key === 'Enter') { const a = $('#sucheErgebnis').querySelectorAll('a')[sucheAuswahl.i ?? 0]; if (a) sucheOeffne(a); }
  });
  $('#suche').addEventListener('click', (e) => {
    const a = e.target.closest('#sucheErgebnis a');
    if (a) { e.preventDefault(); sucheOeffne(a); return; }
    if (e.target.id === 'suche') $('#suche').hidden = true;
  });
  document.addEventListener('pointerdown', (e) => { if (!e.target.closest('#klasseWahl, #knopfKlasse')) $('#klasseWahl').hidden = true; });

  document.addEventListener('keydown', (e) => {
    const tippt = e.target.closest('input, textarea');
    if (e.key === 'Escape') {
      if (!$('#suche').hidden) { $('#suche').hidden = true; return; }
      if (!$('#klasseWahl').hidden) { $('#klasseWahl').hidden = true; return; }
      if (!$('#werkzeugMenue').hidden) { $('#werkzeugMenue').hidden = true; $('#knopfMenue').classList.remove('offen'); return; }
      if (tippt && !window.LP_ZURUECK?.aktiv) { e.target.blur(); return; }
      if (window.LP_ZURUECK) LP_ZURUECK.seiteZurueck(); else if (location.hash && location.hash !== '#/') history.back();
      return;
    }
    if (tippt) return;
    const r = leseRoute();
    if (e.key === 'f') { e.preventDefault(); sucheOeffnen(); return; }
    if (e.key === 'c') { e.preventDefault(); if (document.body.dataset.rechnerSperre) { flash('Hier ohne Taschenrechner'); return; } rechner.umschalten(); return; }
    if (e.key === 'v') { location.hash = '#/verlauf'; return; }
    if (e.key === 'h') { $('#kopf').classList.toggle('versteckt'); khSetzen(); window.dispatchEvent(new Event('resize')); return; }
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && r.bereich) {
      const d = e.key === 'ArrowRight' ? 1 : -1;
      if (e.ctrlKey || e.metaKey) {
        const i = BEREICHE.findIndex((b) => b.id === r.bereich);
        location.hash = `#/b/${BEREICHE[(i + d + BEREICHE.length) % BEREICHE.length].id}/${r.jahrgang}`;
      } else {
        const i = JAHRGAENGE.findIndex((j) => j.id === r.jahrgang);
        const n = JAHRGAENGE[Math.max(0, Math.min(JAHRGAENGE.length - 1, i + d))];
        location.hash = `#/b/${r.bereich}/${n.id}`;
      }
    }
  });
  await zeige();
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('../sw.js', { scope: '../' }).catch(() => {});
}

init().finally(() => window.Laden?.aus());   // Ladebildschirm vom Start (gemeinsam/laden.js)

export { tex, mitFormeln };

formelKopieren(document);
