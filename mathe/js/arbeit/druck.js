// Druckansicht: Aufgabenblatt und Lösungsblatt (DIN A4 hoch)

import { mitFormeln } from '../ui/formel.js';
import { icon } from '../ui/icons.js';
import { TYPEN } from './bausteine.js';
import { NIVEAU } from './zusammenstellen.js';
import { texZeilen, zeigeGrafik, zeigeBalken } from './ansicht.js';
import { istPruefung, istWahl, nameVon, TITEL } from '../pruefung/form.js';

const BUCH = 'abcdefghijkl';
const pText = (p) => `${String(p).replace('.', ',')} P`;
// Rechenplatz (Karos) unter Teilen, bei denen man etwas ausrechnet
const platz = (typ, t) => {
  const art = t.step.eingabe.art;
  if (typ === 'kurz' || typ === 'pr1' || art === 'auswahl' || art === 'reihen' || art === 'tabelle') return 0;
  return Math.min(190, (typ === 'text' ? 70 : 45) + 25 * t.p);
};
const linie = (name, f) => (f ? mitFormeln(`\\(${String(f).replace(/\\\(|\\\)/g, '')}\\)`) : name);

function eingabeDruck(s) {
  const e = s.eingabe;
  if (e.art === 'felder') return `<div class="dr-felder">${e.felder.map((f) => `<span>${f.label ? mitFormeln(`\\(${f.label.replace(/\\\(|\\\)/g, '')}\\)`) : ''}<i></i>${f.nach ? mitFormeln(`\\(${f.nach.replace(/\\\(|\\\)/g, '')}\\)`) : ''}</span>`).join('')}</div>`;
  if (e.art === 'auswahl') return `<div class="dr-opt">${e.optionen.map((o) => `<span><b></b>${mitFormeln(o.text)}</span>`).join('')}</div>`;
  if (e.art === 'reihen') return `<div class="dr-reihen">${e.reihen.map((r) => `<div><span>${mitFormeln(r.label)}</span><span class="dr-opt">${r.optionen.map((o) => `<span><b></b>${mitFormeln(o.text)}</span>`).join('')}</span></div>`).join('')}</div>`;
  if (e.art === 'menge') return `<div class="dr-felder"><span>${mitFormeln('\\(\\mathbb{L} = \\{\\)')}<i class="lang"></i>${mitFormeln('\\(\\}\\)')}</span></div>`;
  if (e.art === 'punkte') return `<div class="dr-felder"><span>Punkte:<i class="lang"></i></span></div>`;
  if (e.art === 'vektoren') return `<div class="dr-felder dr-vek">${e.vektoren.map((v) => `<span>${linie('', v.label)}<u><i></i><i></i><i></i></u></span>`).join('')}</div>`;
  if (e.art === 'tabelle') return `<table class="dr-tab"><tr><th></th>${e.spalten.map((x) => `<th>${mitFormeln(x)}</th>`).join('')}</tr>${e.zeilen.map((z, r) => `<tr><th>${mitFormeln(z)}</th>${e.spalten.map((_, c) => `<td>${mitFormeln((e.fest || {})[`r${r}c${c}`] ?? '')}</td>`).join('')}</tr>`).join('')}</table>`;
  return '';
}

const loesungText = (s) => {
  const e = s.eingabe;
  if (e.art === 'auswahl') {
    const opt = e.optionen.find((o) => o.id === s._soll)?.text;
    if (!opt) return mitFormeln(s.loesung || '');
    const roh = (x) => String(x).replace(/\\[()]|\s/g, '');
    return mitFormeln(opt) + (s.loesung && roh(s.loesung) !== roh(opt) ? `<small>${mitFormeln(s.loesung)}</small>` : '');
  }
  return mitFormeln(s.loesung || '');
};

function blatt(b, loesung) {
  const seiten = b.aufgaben.map((a, i) => `${b.x === 'pr' && i === 1 ? '<h2 class="dr-abschnitt neu">Teil 2: 160 Minuten, mit Taschenrechner und Tafelwerk</h2>' : ''}${istWahl(b, i) && !istWahl(b, i - 1) ? '<h2 class="dr-abschnitt neu">Wahlaufgaben: Bearbeite eine der drei Aufgaben</h2>' : ''}<section class="dr-aufgabe dr-${a.typ}">
    <header><b>${nameVon(b, i)}</b><span>${TYPEN[a.typ] || ''}</span><em>${pText(a.pt)}</em></header>
    <p>${mitFormeln(a.text || '')}</p>${texZeilen(a.tex)}${a.grafik ? `<div class="dr-bild" id="drg${i}" hidden></div>` : ''}${a.balken ? `<div class="dr-bild" id="drb${i}" hidden></div>` : ''}${a.raum ? `<div class="dr-bild" id="drr${i}"></div>` : ''}
    ${a.teile.map((t, j) => `<div class="dr-teil">
      <div class="dr-frage"><b>${a.teile.length > 1 ? (a.typ === 'kurz' || a.typ === 'pr1' ? `${j + 1}.` : `${BUCH[j]})`) : ''}</b><span>${mitFormeln(t.step.frage)}</span><em>${pText(t.p)}</em></div>
      ${loesung ? `<div class="dr-loesung">${loesungText(t.step)}</div>` : `${platz(a.typ, t) ? `<div class="dr-platz" style="height:${platz(a.typ, t)}px"></div>` : ''}${eingabeDruck(t.step)}`}
    </div>`).join('')}
  </section>`).join('');
  return `<article class="dr-blatt">
    <header class="dr-kopf"><h1>${loesung ? 'Lösungsblatt' : TITEL[b.x] || 'Klassenarbeit'}</h1>
      <div class="dr-meta"><span>${b.d} Minuten</span><span>${b.pt} Punkte</span><span>${istPruefung(b) ? 'Realschulabschluss' : NIVEAU[b.n]?.titel || ''}</span></div>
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
  window.Dunkel?.pause(true); // Papier ist weiß: Die Vorschau bleibt hell, bis man die Seite verlässt
  return () => window.Dunkel?.pause(false);
}
