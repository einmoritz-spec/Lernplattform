// Nachhilfe: fertige Aufgaben (Fotos aus dem Buch o. Ä.) zum gemeinsamen Durcharbeiten
// #/nachhilfe                 Übersicht aller Sammlungen
// #/nachhilfe/<sammlung>/<nr> eine Aufgabe

import { icon } from '../ui/icons.js';
import { mitFormeln } from '../ui/formel.js';
import { SchrittAnsicht } from '../ui/schritt.js';
import { Grafik, FARBEN } from '../ui/grafik.js';
import { SAMMLUNGEN } from './aufgaben/index.js';
import { baue } from './schritte.js';
import { meldeLauf } from '../melden.js';

const FARBE = '#0ea5e9';
const $ = (s, r = document) => r.querySelector(s);

let cache = null;
export async function sammlungen() {
  cache ||= Promise.all(SAMMLUNGEN.map((l) => l().then((m) => m.default)))
    .then((l) => l.filter(Boolean).sort((a, b) => (b.datum || '').localeCompare(a.datum || '')));
  return cache;
}

const datumText = (d) => (d ? new Date(`${d}T12:00`).toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }) : '');
const schluessel = (s, a) => `${s.id}/${a.nr}`;

export async function nachhilfeSeite(ansicht, teile, ktx) {
  const alle = await sammlungen();
  if (teile.length >= 2) {
    const s = alle.find((x) => x.id === teile[0]);
    const a = s?.aufgaben.find((x) => String(x.nr) === teile[1]);
    if (a) return aufgabeSeite(ansicht, s, a, ktx);
    location.replace('#/nachhilfe');
    return;
  }
  uebersicht(ansicht, alle, ktx);
}

function uebersicht(ansicht, alle, { speicher }) {
  const stand = speicher.nachhilfe || {};
  const zeile = (s, a) => {
    const f = stand[schluessel(s, a)];
    return `<div class="uz gross"><a class="uz-haupt" href="#/nachhilfe/${s.id}/${encodeURIComponent(a.nr)}">
      <span class="uz-icon nh-nr">${a.nr}</span>
      <span class="uz-text"><b>${mitFormeln(a.titel)}</b>${a.kurz ? `<small>${mitFormeln(a.kurz)}</small>` : ''}</span>
      ${f?.geloest ? `<span class="uz-stand${f.ohneHilfe ? ' ohne' : ''}">${icon('check')}</span>` : ''}
      ${icon('pfeil')}</a></div>`;
  };
  ansicht.innerHTML = `<section class="thema-seite nachhilfe" style="--farbe:${FARBE}">
    <div class="ts-kopf">
      <a class="ts-zurueck" href="#/">${icon('zurueck')}Startseite</a>
      <div class="ts-titel"><span><h1>Nachhilfe</h1><p>Aufgaben aus dem Buch mit Tipps und Musterlösung</p></span></div>
    </div>
    <div class="ts-inhalt">
      ${alle.length ? alle.map((s) => `<h2 class="nh-kopf"><span>${s.titel}</span><small>${[s.quelle, datumText(s.datum)].filter(Boolean).join(' · ')}</small></h2>
        <div class="ts-liste">${s.aufgaben.map((a) => zeile(s, a)).join('')}</div>`).join('')
      : `<div class="nh-leer">${icon('nachhilfe')}<b>Noch keine Aufgaben</b></div>`}
    </div>
  </section>`;
}

async function aufgabeSeite(ansicht, s, def, { speicher, sichern, flash }) {
  const i = s.aufgaben.indexOf(def), vor = s.aufgaben[i - 1], nach = s.aufgaben[i + 1];
  document.body.dataset.seite = 'nachhilfe-aufgabe';
  const link = (a) => `#/nachhilfe/${s.id}/${encodeURIComponent(a.nr)}`;
  ansicht.innerHTML = `<section class="ueben nachhilfe" style="--farbe:${FARBE}">
    <div class="ueben-leiste">
      <div class="ul-links">
        <a class="ul-zurueck" href="#/nachhilfe" aria-label="Zurück" data-tip="Zurück (Esc)">${icon('zurueck')}</a>
        <div class="ul-titel">
          <span class="ul-ober">${[s.titel, s.quelle].filter(Boolean).join(' · ')}</span>
          <h1>${def.nr ? `<span class="nh-h-nr">${def.nr}</span>` : ''}${mitFormeln(def.titel)}</h1>
        </div>
      </div>
      <div class="ul-mitte">${s.aufgaben.length > 1 ? `<div class="segment nh-blaettern">
        ${vor ? `<a href="${link(vor)}" aria-label="Vorige Aufgabe" data-tip="Vorige Aufgabe">${icon('chevron')}</a>` : `<span class="aus">${icon('chevron')}</span>`}
        <span class="nh-zahl">${i + 1} / ${s.aufgaben.length}</span>
        ${nach ? `<a href="${link(nach)}" aria-label="Nächste Aufgabe" data-tip="Nächste Aufgabe">${icon('chevron')}</a>` : `<span class="aus">${icon('chevron')}</span>`}
      </div>` : ''}</div>
      <div class="ul-rechts">
        ${def.anleitung ? `<button class="ul-knopf" id="knopfWie" data-tip="Vorgehen mit Beispiel">${icon('buch')}<span>Anleitung</span></button>` : ''}
        <button class="ul-knopf" id="knopfMuster" data-tip="Alle Schritte mit Lösung zeigen">${icon('liste')}<span>Musterlösung</span></button>
        <span class="ul-trenner"></span>
        <button class="ul-knopf haupt" id="nochmal">${icon('nochmal')}<span>Neu starten</span></button>
        <button class="ul-knopf ul-menue" data-menue aria-label="Werkzeuge" data-tip="Werkzeuge: Taschenrechner, Notizen …">${icon('menue')}</button>
      </div>
    </div>
    <div class="ueben-flaeche">
      <div class="ueben-schritte" id="schritte"></div>
      <div class="ueben-grafik"><div id="grafik"></div></div>
    </div>
  </section>`;

  const fl = $('.ueben-flaeche');
  const grafik = new Grafik($('#grafik'), { einheiten: { x: 12, y: 10 } });
  let aufgabe, lauf;
  const ansichtSchritte = new SchrittAnsicht($('#schritte'), {
    erklaerung: def.anleitung || null, titel: def.titel, mitLeiste: false,
    onGrafik: (st, ctx) => {
      const u = aufgabe.nachSchritt?.(st.id, ctx);
      if (u) { grafik.setze(u); fl.classList.remove('ohne-grafik'); requestAnimationFrame(() => window.dispatchEvent(new Event('resize'))); }
    },
    // Angefangenes merken, damit es nach dem Neuladen weitergeht
    onProtokoll: (p) => {
      lauf.protokoll(p);
      const offen = (speicher.nachhilfeOffen ||= {});
      if (p.fertig) delete offen[schluessel(s, def)];
      else offen[schluessel(s, def)] = { schritte: p.schritte, lauf: lauf.merk() };
      sichern();
    },
    onFehler: (st, a) => lauf.fehler(aufgabe, st, a),
    onFertig: ({ ohneHilfe, nurMelden, nochmal }) => {
      if (nochmal) { starte(); return; }
      if (nurMelden) {
        const f = ((speicher.nachhilfe ||= {})[schluessel(s, def)] ||= { geloest: 0, ohneHilfe: 0 });
        f.geloest++; if (ohneHilfe) f.ohneHilfe++;
        sichern();
        return;
      }
      location.hash = nach ? link(nach) : '#/nachhilfe';
    },
  });
  const starte = (fortsetzen = null) => {
    aufgabe = baue(def);
    lauf = meldeLauf({ u: `nachhilfe:${schluessel(s, def)}`, t: def.titel, th: `Nachhilfe: ${s.titel}`, art: 'nachhilfe' }, fortsetzen?.lauf);
    ansichtSchritte.starte(aufgabe, { fortsetzen });
    // Abbildung aus dem Buch (als SVG nachgezeichnet) direkt in den Aufgabenkasten
    if (def.bild) $('#schritte .aufgabe').insertAdjacentHTML('beforeend', `<div class="nh-bild">${def.bild}</div>`);
    const gr = aufgabe.grafik;
    fl.classList.toggle('ohne-grafik', !gr || (!gr.funktionen?.length && !gr.punkte?.length && !gr.flaechen?.length && !gr.polygone?.length));
    if (gr) {
      grafik.einheiten = gr.einheiten || { x: 12, y: 10 };
      grafik.kam.zoom = 1;
      grafik.zentriere(gr.mitte?.x || 0, gr.mitte?.y || 0);
      grafik.setze({ funktionen: (gr.funktionen || []).map((f, k) => (typeof f === 'function' ? { f, farbe: FARBEN[k] } : f)), kreuze: [], punkte: gr.punkte || [], flaechen: gr.flaechen || [], polygone: gr.polygone || [], texte: gr.texte || [], boegen: gr.boegen || [], raster: gr.raster !== false });
    }
    $('.ueben-schritte').scrollTop = 0;
  };
  $('#knopfWie')?.addEventListener('click', () => ansichtSchritte.zeigeErklaerung());
  $('#knopfMuster').addEventListener('click', () => ansichtSchritte.musterloesung());
  $('#nochmal').addEventListener('click', () => { if (speicher.nachhilfeOffen) { delete speicher.nachhilfeOffen[schluessel(s, def)]; sichern(); } starte(); flash?.('Neu gestartet'); });
  // erst Bild und Grafik aufbauen, dann die erledigten Schritte übernehmen
  starte(speicher.nachhilfeOffen?.[schluessel(s, def)] || null);
}
