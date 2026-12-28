// Arbeitsblatt drucken: dasselbe Blatt wie der Baustein „Krimi-Rätsel“ im Arbeitsblatt-Editor, A4 hoch.
// Gezeichnet wird mit den Dateien des Editors (grundschule/js/blatt). Sie laden erst, wenn jemand drucken will.
(() => {
'use strict';
const WEG = '../grundschule/js/blatt/', DATEIEN = ['kern', 'layout', 'krimi-schrift', 'krimi-pruefen', 'krimi-vorlagen', 'krimi-tipps', 'bausteine-krimi'];
const SCHRIFTEN = ['10px GS', '10px Krimi', '10px Andika', '700 10px Andika'];
const hole = (name) => new Promise((ja, nein) => { const s = document.createElement('script'); s.src = WEG + name + '.js'; s.onload = ja; s.onerror = () => { s.remove(); nein(new Error(name)); }; document.head.append(s); });
let bereit = null; const da = new Set();
const lade = () => bereit ||= (async () => {
  const schriften = Promise.all(SCHRIFTEN.map((s) => document.fonts.load(s)));
  for (const n of DATEIEN) if (!da.has(n)) { await hole(n); da.add(n); }
  await schriften;
})().catch((e) => { bereit = null; throw e; });

/* Seiten als SVG: das Blatt, auf Wunsch die Tippkarten und das Lösungsblatt */
function seiten(f, { sw, loesung, tipps } = {}) {
  const baue = (platz, loes, mit) => {
    const doc = { s: { schrift: 'grundschrift', groesse: 15, titel: '', kopf: { name: true, datum: true }, kopfLinie: false, nummern: false },
      bs: [{ id: 'k', typ: 'krimi', ...AB.B.krimi.neu(), anw: AB.B.krimi.anw, fall: KrimiVorlagen.ausFertig(f), farbig: sw ? 'sw' : 'farbe', dinge: Krimi.bilder.stil, wortAn: !!f.woerter, tippsAn: mit, platz }], frei: [] }, L = AB.layout(doc, { loes });
    return L.seiten.map((p) => AB.seiteSvg(L, p, doc, { id: loes ? 'l' : 'a' }));
  };
  /* Das Rätsel steht immer auf einer Seite: so groß wie möglich, notfalls etwas enger */
  const platz = [242, 236, 230, 222].find((h) => baue(h, false, false).length == 1 && (!loesung || baue(h, true, false).length == 1)) || 214;
  return [...baue(platz, false, !!tipps), ...(loesung ? baue(platz, true, false) : [])];
}

/* Eigene Kennungen für die Ausschnitte: Die der Vorschau gelten nicht mehr, sobald sie beim Drucken verborgen ist */
function drucke(svgs, titel) {
  document.querySelector('#papier')?.remove(); const box = document.createElement('div'), alt = document.title; box.id = 'papier'; box.innerHTML = svgs.map((s) => `<div>${s.replace(/(id="|url\(#)(?=c\d)/g, '$1druck-')}</div>`).join(''); document.body.append(box);
  document.title = titel; document.body.classList.add('druckt');   // der Titel wird der Dateiname beim Speichern als PDF
  addEventListener('afterprint', () => { document.body.classList.remove('druckt'); box.remove(); document.title = alt; }, { once: true });
  print();
}

function oeffne(f, KREUZ) {
  const d = document.querySelector('#druck'), wahl = { sw: false, tipps: false, loesung: false }; let svgs = null;
  d.innerHTML = `<div class="dk"><h2>Arbeitsblatt drucken</h2><button data-d="zu" aria-label="Schließen">${KREUZ}</button></div><div class="dw">${[['sw', 'Schwarz-Weiß'], ['tipps', 'Mit Tippkarten'], ['loesung', 'Mit Lösungsblatt']].map(([k, t]) => `<label><input type="checkbox" data-d="${k}"> ${t}</label>`).join('')}<button class="los" data-d="los" disabled>Drucken</button></div><div class="seiten" aria-live="polite"></div>`;
  const S = d.querySelector('.seiten'), los = d.querySelector('.los');
  const zeig = async () => {
    if (!svgs) S.innerHTML = '<p>Das Blatt wird vorbereitet …</p>';
    try { await lade(); svgs = seiten(f, wahl); S.innerHTML = svgs.map((s) => `<div>${s}</div>`).join(''); los.disabled = false; }
    catch (e) { console.warn(e); svgs = null; los.disabled = true; S.innerHTML = '<p>Das Blatt konnte nicht geladen werden. Prüfe die Internetverbindung.</p><button class="los" data-d="nochmal">Erneut versuchen</button>'; }
  };
  d.onclick = (e) => { const t = e.target.closest('[data-d]')?.dataset.d; if (t == 'zu' || e.target == d) d.close(); if (t == 'nochmal') zeig(); if (t == 'los' && svgs) drucke(svgs, 'Krimi-Rätsel: ' + f.titel); };
  d.onchange = (e) => { wahl[e.target.dataset.d] = e.target.checked; zeig(); };
  d.showModal(); return zeig();
}
window.KrimiBlatt = { oeffne, lade, seiten };
})();
