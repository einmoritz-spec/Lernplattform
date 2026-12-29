import { merkeArbeit } from '../lernstand.js';
import { meldeArbeit } from '../melden.js';
// Arbeitsansicht: alle Aufgaben untereinander, Timer, Autospeichern, Abgabe

import { formel, mitFormeln } from '../ui/formel.js';
import { icon } from '../ui/icons.js';
import { baueEingabe, leseTeil, setzeTeil } from '../ui/eingaben.js';
import { bewerteTeil, bewerte } from './bewertung.js';
import { TYPEN } from './bausteine.js';
import { istPruefung, istWahl, nameVon, gewertet, TITEL, TEIL1_MIN, TEIL2_MIN } from '../pruefung/form.js';

const AKTIV = Object.assign(document.createElement('div'), { className: 'aktiv' });
const BUCH = 'abcdefghijkl';
const mmss = (s) => `${s < 0 ? '+' : ''}${String(Math.floor(Math.abs(s) / 60)).padStart(2, '0')}:${String(Math.abs(s) % 60).padStart(2, '0')}`;
const pText = (p) => `${String(p).replace('.', ',')} P`;

export async function zeigeGrafik(host, gr) {
  host.hidden = false;
  const { Grafik, FARBEN } = await import('../ui/grafik.js');
  const g = new Grafik(host, { einheiten: gr.einheiten || { x: 12, y: 10 } });
  g.einheiten = gr.einheiten || { x: 12, y: 10 };
  g.kam.zoom = 1;
  g.zentriere(gr.mitte?.x || 0, gr.mitte?.y || 0);
  g.setze({ funktionen: gr.funktionen || (gr.f ? [{ f: gr.f, farbe: FARBEN[0] }] : []), kreuze: [], punkte: gr.punkte || [], flaechen: gr.flaechen || [], polygone: gr.polygone || [], texte: gr.texte || [], boegen: gr.boegen || [], raster: gr.raster !== false });
}
export async function zeigeBalken(host, bl) {
  host.hidden = false;
  const { Balken } = await import('../ui/balken.js');
  new Balken(host).setze({ erwartung: null, labels: null, alleFarbig: false, markiert: [], ...bl });
}

export function texZeilen(tex) {
  if (!tex) return '';
  const l = Array.isArray(tex) ? tex : [tex];
  return `<div class="arb-tex">${l.map((t) => formel(t, { block: true })).join('')}</div>`;
}

export function arbeitAnsicht(host, b, ktx, { code, laufend }) {
  const { speicher, sichern, inVerlauf, neueEid } = ktx;
  const uebung = b.m === 'ueben';
  const antworten = laufend.antworten;
  const geprueft = laufend.geprueft ||= {};
  // Probeprüfung: erst Teil 1 ohne Hilfsmittel (Phase 1), danach Teil 2 mit einer Wahlaufgabe (Phase 2)
  const phase = b.x === 'pr' ? laufend.phase || 1 : 0;
  const dabei = (i) => !phase || (phase === 1 ? i === 0 : i > 0);
  const zaehlt = (i) => dabei(i) && (!istWahl(b, i) || laufend.wahl === i - 4);
  const minuten = phase === 1 ? TEIL1_MIN : phase === 2 ? TEIL2_MIN : b.d;
  const beginn = phase === 2 ? laufend.start2 : laufend.start;
  const punkte = phase === 1 ? b.aufgaben[0].pt : phase === 2 ? b.pt - b.aufgaben[0].pt : b.pt;
  let danach = null; // Aufräumen von Teil 2, wenn von Teil 1 aus weitergegangen wurde
  host.innerHTML = `<section class="arb arb-lauf ${uebung ? 'ueben-modus' : ''}">
    <header class="arb-leiste">
      <a class="zurueck" href="#/arbeit/${code}">${icon('zurueck')}<span>${istPruefung(b) ? 'Übersicht' : 'Vorschau'}</span></a>
      <h1>${phase ? `Prüfung, Teil ${phase}` : TITEL[b.x] || (uebung ? 'Übungsarbeit' : 'Klassenarbeit')}</h1>
      <span class="arb-pt">${punkte} Punkte</span>
      <span class="arb-timer" id="arbTimer"></span>
      <button class="knopf haupt" id="arbAbgeben">${icon('check')}${phase === 1 ? 'Teil 1 abgeben' : 'Abgeben'}</button>
    </header>
    <p class="arb-zeit-um" id="arbZeitUm" role="status" hidden>Die Zeit ist um. Deine Antworten sind gespeichert. Du kannst jetzt abgeben.</p>
    <div class="arb-rumpf">
      <nav class="arb-seite" id="arbSeite">
        ${b.aufgaben.map((a, i) => (!dabei(i) ? '' : `<div class="arb-sz"><a href="#arb${i}" data-i="${i}"><i class="punkt"></i><span><b>${istPruefung(b) ? nameVon(b, i).replace('Aufgabe ', '<span class="lang">Aufgabe </span>').replace('Wahlaufgabe ', 'Wahl<span class="lang">aufgabe</span> ') : `<span class="lang">Aufgabe </span>${i + 1}`}</b><small>${istWahl(b, i) ? a.titel : TYPEN[a.typ] || ''}</small></span><em>${a.pt} P</em></a>${i === (phase === 2 ? 1 : 0) ? '<button class="arb-zu" id="arbZu" aria-label="Seitenleiste einklappen">‹</button>' : ''}</div>`)).join('')}
      </nav>
      <button class="arb-auf" id="arbAuf" aria-label="Seitenleiste zeigen">›</button>
      <div class="arb-aufgaben" id="arbListe"></div>
    </div>
  </section>`;
  const liste = host.querySelector('#arbListe');
  const setzeAl = () => host.querySelector('.arb-lauf')?.style.setProperty('--al', `${host.querySelector('.arb-leiste').offsetHeight}px`);
  setzeAl(); addEventListener('resize', setzeAl);
  const teilEls = {};

  b.aufgaben.forEach((a, i) => {
    if (!dabei(i)) return;
    if (istWahl(b, i) && !istWahl(b, i - 1)) {
      liste.insertAdjacentHTML('beforeend', `<div class="arb-wahl" id="arbWahl"><h2>Wahlaufgabe</h2><p>Bearbeite eine der drei Aufgaben. Nur sie wird gewertet.</p><div role="radiogroup" aria-label="Wahlaufgabe">${b.aufgaben.map((x, k) => (istWahl(b, k) ? `<button type="button" role="radio" data-w="${k - 4}">${x.titel}</button>` : '')).join('')}</div></div>`);
    }
    const el = document.createElement('article');
    el.className = `arb-aufgabe typ-${a.typ}${a.grafik || a.raum || a.balken ? ' mit-bild' : ''}`; el.id = `arb${i}`;
    el.innerHTML = `<header><h2>${istWahl(b, i) ? a.titel : nameVon(b, i)}</h2><span class="arb-typ">${TYPEN[a.typ] || ''}</span><span class="arb-p">${pText(a.pt)}</span></header>
      <p class="arb-text">${mitFormeln(a.text || '')}</p>${texZeilen(a.tex)}<div class="arb-raum" hidden></div><div class="arb-grafik" hidden></div><div class="arb-balken" hidden></div><div class="arb-teile"></div>`;
    liste.append(el);
    if (a.raum) {
      const r = el.querySelector('.arb-raum'); r.hidden = false;
      import('../ui/raum.js').then(({ Raum3D }) => { const R = new Raum3D(r); R.setze(a.raum.objekte, { bereich: a.raum.bereich }); }).catch(() => { r.hidden = true; });
    }
    if (a.grafik) zeigeGrafik(el.querySelector('.arb-grafik'), a.grafik);
    if (a.balken) zeigeBalken(el.querySelector('.arb-balken'), a.balken);
    const teile = el.querySelector('.arb-teile');
    a.teile.forEach((t, j) => {
      const s = t.step, schl = `${i}:${j}`;
      const mehr = a.teile.length > 1;
      const marke = a.typ === 'kurz' || a.typ === 'pr1' ? `${j + 1}.` : `${BUCH[j]})`;
      const d = document.createElement('div');
      d.className = 'arb-teil';
      d.innerHTML = `<div class="arb-frage">${mehr ? `<b>${marke}</b>` : ''}<span>${mitFormeln(s.frage)}</span><em>${pText(t.p)}</em></div><div class="arb-ein"></div>
        ${uebung ? `<div class="arb-pruef"><button class="knopf mini" data-pruef>${icon('check')}Prüfen</button><button class="knopf mini leise" data-loes>${icon('tipp')}Lösung</button><span class="arb-rueck"></span></div>` : ''}`;
      teile.append(d);
      const ein = d.querySelector('.arb-ein');
      baueEingabe(s, ein, AKTIV);
      setzeTeil(s.eingabe, ein, antworten[schl]);
      teilEls[schl] = { d, ein, t, s };
    });
  });

  // Auswahl anklicken
  liste.addEventListener('click', (e) => {
    const o = e.target.closest('.option');
    if (o) { o.parentElement.querySelectorAll('.option').forEach((x) => x.classList.remove('gewaehlt')); o.classList.add('gewaehlt'); lesen(); }
    const pr = e.target.closest('[data-pruef]'), lo = e.target.closest('[data-loes]');
    if (pr || lo) {
      const k = Object.keys(teilEls).find((x) => teilEls[x].d.contains(e.target));
      const { d, t, s } = teilEls[k];
      const rueck = d.querySelector('.arb-rueck');
      if (pr) {
        lesen();
        geprueft[k] = true; sichern();
        zeigePruefung(k);
      } else rueck.innerHTML = `<span class="arb-loesung">${mitFormeln(s.loesung || '')}</span>`;
    }
  });

  // Ergebnis von „Prüfen“ anzeigen (auch nach dem Neuladen)
  function zeigePruefung(k) {
    const { d, t } = teilEls[k];
    const r = bewerteTeil(t, antworten[k]);
    d.classList.toggle('richtig', r.voll); d.classList.toggle('falsch', !r.voll && antworten[k] != null);
    d.querySelector('.arb-rueck').innerHTML = r.voll ? `${icon('check')}Richtig` : antworten[k] == null ? 'Noch keine Antwort.' : r.p > 0 ? `${pText(r.p)} von ${pText(t.p)}` : `${icon('close')}Noch nicht richtig`;
  }

  let speicherTimer = 0;
  const lesen = () => {
    for (const [k, { s, ein }] of Object.entries(teilEls)) {
      const w = leseTeil(s.eingabe, ein);
      // Antwort geändert: die alte Rückmeldung passt nicht mehr
      if (geprueft[k] && JSON.stringify(w) !== JSON.stringify(antworten[k] ?? null)) {
        delete geprueft[k];
        const d = teilEls[k].d; d.classList.remove('richtig', 'falsch'); d.querySelector('.arb-rueck').innerHTML = '';
      }
      if (w == null) delete antworten[k]; else antworten[k] = w;
    }
    fortschritt();
    clearTimeout(speicherTimer);
    speicherTimer = setTimeout(() => { sichern(); }, 400);
  };
  const fortschritt = () => {
    b.aufgaben.forEach((a, i) => {
      const n = a.teile.filter((_, j) => antworten[`${i}:${j}`] != null).length;
      const link = host.querySelector(`#arbSeite a[data-i="${i}"]`);
      if (!link) return;
      link.classList.toggle('fertig', n === a.teile.length); link.classList.toggle('teils', n > 0 && n < a.teile.length);
    });
  };
  liste.addEventListener('input', lesen);
  liste.addEventListener('click', (e) => { if (e.target.closest('.reihe-knoepfe button, [data-m]')) setTimeout(lesen, 0); });
  // Wahlaufgabe: nur die gewählte ist zu sehen, Antworten der anderen bleiben gespeichert
  const zeigeWahl = () => {
    host.querySelectorAll('#arbWahl [data-w]').forEach((x) => x.setAttribute('aria-checked', String(+x.dataset.w === laufend.wahl)));
    b.aufgaben.forEach((_, i) => {
      if (!istWahl(b, i) || !dabei(i)) return;
      host.querySelector(`#arb${i}`).hidden = !zaehlt(i);
      host.querySelector(`#arbSeite a[data-i="${i}"]`).classList.toggle('nicht', laufend.wahl != null && !zaehlt(i));
    });
  };
  const waehle = (w) => { laufend.wahl = w; sichern(); zeigeWahl(); };
  if (phase === 2) {
    zeigeWahl();
    host.querySelector('#arbWahl').addEventListener('click', (e) => { const w = e.target.closest('[data-w]'); if (w) waehle(+w.dataset.w); });
  }
  fortschritt();
  if (uebung) for (const k of Object.keys(geprueft)) if (teilEls[k]) zeigePruefung(k);
  // Seite wird geschlossen oder in den Hintergrund gelegt: sofort speichern
  const gleich = (e) => { if ((e.type === 'pagehide' || document.visibilityState === 'hidden') && speicher.arbeiten.laufend === laufend) sichern(); };
  addEventListener('pagehide', gleich); document.addEventListener('visibilitychange', gleich);

  // Seitenleiste einklappen
  const rumpf = host.querySelector('.arb-rumpf');
  const zuStand = (zu) => { rumpf.classList.toggle('zu', zu); try { localStorage.setItem('mathe:arbSeiteZu', zu ? '1' : ''); } catch { /* egal */ } };
  try { if (localStorage.getItem('mathe:arbSeiteZu')) rumpf.classList.add('zu'); } catch { /* egal */ }
  host.querySelector('#arbZu').onclick = () => zuStand(true);
  host.querySelector('#arbAuf').onclick = () => zuStand(false);
  // aktive Aufgabe in der Seitenleiste markieren
  const beob = new IntersectionObserver((eintraege) => {
    const sicht = eintraege.filter((x) => x.isIntersecting).map((x) => +x.target.id.slice(3));
    if (!sicht.length) return;
    const i = Math.min(...sicht);
    host.querySelectorAll('#arbSeite a').forEach((l) => l.classList.toggle('aktiv', +l.dataset.i === i));
  }, { rootMargin: '-140px 0px -55% 0px' });
  liste.querySelectorAll('.arb-aufgabe').forEach((x) => beob.observe(x));
  host.querySelector('#arbSeite').addEventListener('click', (e) => {
    const a = e.target.closest('a'); if (!a) return;
    e.preventDefault();
    if (istWahl(b, +a.dataset.i) && !zaehlt(+a.dataset.i)) waehle(+a.dataset.i - 4);
    document.getElementById(`arb${a.dataset.i}`).scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Hilfsmittel: Taschenrechner sperren
  const setzeSperre = (an) => {
    if (an) { document.body.dataset.rechnerSperre = ''; document.querySelector('#knopfRechner.aktiv')?.click(); } // offenen Rechner schließen
    document.body.dataset.rechnerSperre = an ? '1' : '';
  };
  const sperreTeilA = (e) => setzeSperre(!!e.target.closest('#arb0'));
  setzeSperre(b.h === 'ohne' || phase === 1);
  if (b.h === 'teilA') liste.addEventListener('focusin', sperreTeilA);

  // Timer
  const timer = host.querySelector('#arbTimer');
  const zeitUm = host.querySelector('#arbZeitUm');
  const tick = () => {
    const s = Math.floor((Date.now() - beginn) / 1000);
    if (uebung) timer.textContent = mmss(s);
    else { const rest = minuten * 60 - s; timer.textContent = mmss(rest); timer.classList.toggle('knapp', rest < 300 && rest >= 0); timer.classList.toggle('vorbei', rest < 0); zeitUm.hidden = rest > 0; if (rest < -3600) timer.textContent = 'Zeit um'; }
    timer.title = uebung ? 'Deine Zeit' : s < minuten * 60 ? 'Restzeit' : 'Zeit seit dem Ende';
  };
  tick();
  const iv = setInterval(tick, 1000);

  // Abgeben
  const knopf = host.querySelector('#arbAbgeben');
  let sicher = 0;
  knopf.onclick = () => {
    lesen();
    if (phase === 2 && laufend.wahl == null) {
      host.querySelector('#arbWahl').scrollIntoView({ behavior: 'smooth', block: 'center' }); ktx.flash('Wähle zuerst eine Wahlaufgabe'); return;
    }
    const offen = b.aufgaben.reduce((n, a, i) => n + (zaehlt(i) ? a.teile : []).filter((_, j) => antworten[`${i}:${j}`] == null).length, 0);
    if (!sicher && offen) {
      knopf.classList.add('warn'); knopf.innerHTML = `${offen} offen. Abgeben?`; knopf.title = `${offen} ${offen === 1 ? 'Teil ist' : 'Teile sind'} noch ohne Antwort. Noch einmal tippen zum Abgeben.`;
      sicher = setTimeout(() => { sicher = 0; knopf.classList.remove('warn'); knopf.innerHTML = `${icon('check')}${phase === 1 ? 'Teil 1 abgeben' : 'Abgeben'}`; }, 4000);
      return;
    }
    clearTimeout(sicher);
    if (phase === 1) {
      Object.assign(laufend, { phase: 2, start2: Date.now(), dauer1: Math.round((Date.now() - laufend.start) / 1000) });
      sichern(); ende();
      scrollTo(0, 0);
      danach = arbeitAnsicht(host, b, ktx, { code, laufend });
      return;
    }
    const g = gewertet(b, antworten, laufend.wahl);
    const dauer = Math.round((Date.now() - beginn) / 1000) + (laufend.dauer1 || 0);
    const erg = bewerte(g.b, g.antworten);
    const eid = neueEid();
    const th = {};
    for (const x of erg.aufgaben) for (const t of x.teile) if (t.thema) { const z = (th[t.thema] ||= [0, 0]); z[0] += t.p; z[1] += t.max; }
    merkeArbeit(speicher, erg);
    inVerlauf({ eid, art: 'arbeit', zeit: laufend.start, ende: Date.now(), code, antworten: JSON.parse(JSON.stringify(antworten)), p: erg.p, max: erg.max, prozent: erg.prozent, dauer, themen: istPruefung(b) ? Object.keys(th) : b.themen, th, d: b.d, modus: b.m, ...(b.x ? { x: b.x } : {}), ...(laufend.wahl != null ? { wahl: laufend.wahl } : {}) });
    meldeArbeit(g.b, erg, { eid, start: laufend.start, dauer });
    delete speicher.arbeiten.laufend; sichern();
    location.replace(`#/arbeit/ergebnis/${eid}`); // „Zurück“ soll die Arbeit nicht neu starten
  };

  const ende = () => { clearInterval(iv); removeEventListener('resize', setzeAl); removeEventListener('pagehide', gleich); document.removeEventListener('visibilitychange', gleich); beob.disconnect(); clearTimeout(speicherTimer); sichern(); document.body.dataset.rechnerSperre = ''; };
  return () => (danach || ende)();
}
