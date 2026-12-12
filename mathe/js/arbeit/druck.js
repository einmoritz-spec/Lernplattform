// Druckansicht: Aufgabenblatt und Lösungsblatt (DIN A4 hoch)

import { mitFormeln } from '../ui/formel.js';
import { icon } from '../ui/icons.js';
import { TYPEN } from './bausteine.js';
import { NIVEAU } from './zusammenstellen.js';
import { texZeilen, zeigeGrafik, zeigeBalken } from './ansicht.js';

const BUCH = 'abcdefghijkl';
const pText = (p) => `${String(p).replace('.', ',')} P`;
const PLATZ = { kurz: 0, wahrfalsch: 0, zuordnen: 0, begruenden: 0, rechnen: 70, fehler: 60, bewerten: 60, beispiel: 50, komplex: 90, text: 110 };

function eingabeDruck(s) {
  const e = s.eingabe;
  if (e.art === 'felder') return `<div class="dr-felder">${e.felder.map((f) => `<span>${f.label ? mitFormeln(`\\(${f.label.replace(/\\\(|\\\)/g, '')}\\)`) : ''}<i></i>${f.nach ? mitFormeln(`\\(${f.nach.replace(/\\\(|\\\)/g, '')}\\)`) : ''}</span>`).join('')}</div>`;
  if (e.art === 'auswahl') return `<div class="dr-opt">${e.optionen.map((o) => `<span><b></b>${mitFormeln(o.text)}</span>`).join('')}</div>`;
  if (e.art === 'reihen') return `<div class="dr-reihen">${e.reihen.map((r) => `<div><span>${mitFormeln(r.label)}</span><span class="dr-opt">${r.optionen.map((o) => `<span><b></b>${mitFormeln(o.text)}</span>`).join('')}</span></div>`).join('')}</div>`;
  return '';
}

const loesungText = (s) => {
  const e = s.eingabe;
  if (e.art === 'auswahl') return mitFormeln(e.optionen.find((o) => o.id === s._soll)?.text || '') + (s.loesung ? `<small>${mitFormeln(s.loesung)}</small>` : '');
  return mitFormeln(s.loesung || '');
};

function blatt(b, loesung) {
  const seiten = b.aufgaben.map((a, i) => `<section class="dr-aufgabe dr-${a.typ}">
    <header><b>Aufgabe ${i + 1}</b><span>${TYPEN[a.typ] || ''}</span><em>${pText(a.pt)}</em></header>
    <p>${mitFormeln(a.text || '')}</p>${texZeilen(a.tex)}${a.grafik ? `<div class="dr-bild" id="drg${i}" hidden></div>` : ''}${a.balken ? `<div class="dr-bild" id="drb${i}" hidden></div>` : ''}${a.raum ? `<div class="dr-bild" id="drr${i}"></div>` : ''}
    ${a.teile.map((t, j) => `<div class="dr-teil">
      <div class="dr-frage"><b>${a.teile.length > 1 ? (a.typ === 'kurz' ? `${j + 1}.` : `${BUCH[j]})`) : ''}</b><span>${mitFormeln(t.step.frage)}</span><em>${pText(t.p)}</em></div>
      ${loesung ? `<div class="dr-loesung">${loesungText(t.step)}</div>` : eingabeDruck(t.step)}
    </div>`).join('')}
    ${!loesung && PLATZ[a.typ] ? `<div class="dr-platz" style="height:${PLATZ[a.typ]}px"></div>` : ''}
  </section>`).join('');
  return `<article class="dr-blatt">
    <header class="dr-kopf"><h1>${loesung ? 'Lösungsblatt' : 'Klassenarbeit'}</h1>
      <div class="dr-meta"><span>${b.d} Minuten</span><span>${b.pt} Punkte</span><span>${NIVEAU[b.n]?.titel || ''}</span></div>
      ${loesung ? '' : '<div class="dr-name"><span>Name: <i></i></span><span>Datum: <i></i></span><span>Punkte: <i class="kurz"></i> / ' + b.pt + '</span></div>'}
    </header>${seiten}</article>`;
}

export function druckSeite(host, b, code) {
  let loesung = false;
  host.innerHTML = `<section class="arb arb-druck">
    <header class="arb-leiste"><a class="zurueck" href="#/arbeit/${code}">${icon('zurueck')}Vorschau</a><h1>Drucken</h1>
      <div class="segment arb-seg" id="drArt"><button data-v="a" class="aktiv">Aufgabenblatt</button><button data-v="l">Lösungsblatt</button></div>
      <button class="knopf haupt" id="drDruck">${icon('liste')}Drucken</button></header>
    <div id="drBlatt"></div></section>`;
  const zeichne = () => {
    host.querySelector('#drBlatt').innerHTML = blatt(b, loesung);
    b.aufgaben.forEach((a, i) => {
      if (a.grafik) zeigeGrafik(host.querySelector(`#drg${i}`), a.grafik);
      if (a.balken) zeigeBalken(host.querySelector(`#drb${i}`), a.balken);
      if (a.raum) import('../ui/raum.js').then(({ Raum3D }) => { const h = host.querySelector(`#drr${i}`); if (h) new Raum3D(h).setze(a.raum.objekte, { bereich: a.raum.bereich }); }).catch(() => {});
    });
  };
  zeichne();
  host.querySelector('#drArt').addEventListener('click', (e) => {
    const bt = e.target.closest('[data-v]'); if (!bt) return;
    loesung = bt.dataset.v === 'l';
    host.querySelectorAll('#drArt [data-v]').forEach((x) => x.classList.toggle('aktiv', x === bt));
    zeichne();
  });
  host.querySelector('#drDruck').onclick = () => window.print();
  return null;
}
