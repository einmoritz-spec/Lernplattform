/* Kopfzeile, Menü und Suche für Physik, Biologie und Chemie. Steht als erstes Skript im <body>, ohne defer:
     <script src="../gemeinsam/nawi/rahmen.js" data-fach="physik" data-name="Physik"></script>
   Muss vor fachwahl.js und zettel.js im Dokument stehen (die suchen Logo und Menü). */
(() => {
  const { fach, name } = document.currentScript.dataset;
  document.documentElement.dataset.fach = fach;
  const ic = (d) => `<svg class="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  document.body.insertAdjacentHTML('afterbegin', `
  <header class="kopf" id="kopf"><div class="kopf-zeile">
    <a href="#/" class="logo" data-fachwahl aria-label="Startseite"><img src="icon.svg" width="32" height="32" alt=""><span>${name}</span></a>
    <nav class="reiter" id="reiter" aria-label="Klassen"></nav>
    <div class="kopf-knoepfe">
      <a href="#/lernstand" class="symbol" data-tip="Lernstand" aria-label="Lernstand">${ic('<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>')}</a>
      <button class="symbol" id="knopfSuche" data-tip="Suchen (F)" aria-label="Suchen">${ic('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>')}</button>
      <button class="symbol klasse-knopf" id="knopfKlasse" data-tip="Meine Klasse" aria-label="Meine Klasse">${ic('<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>')}<b id="klasseNr"></b></button>
      <button class="symbol" id="knopfMenue" data-tip="Menü" aria-label="Menü" aria-haspopup="true" aria-expanded="false">${ic('<path d="M4 6h16M4 12h16M4 18h16"/>')}</button>
    </div></div></header>
  <main id="ansicht" class="ansicht"></main>
  <div id="suche" class="overlay" hidden><div class="suche-box"><div class="suche-feld">${ic('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>')}<input id="sucheEingabe" type="search" placeholder="Thema suchen …" autocomplete="off" aria-label="Thema suchen"></div><div id="sucheErgebnis" class="suche-ergebnis"></div></div></div>
  <div id="klasseWahl" class="klasse-wahl" hidden></div>
  <nav id="werkzeugMenue" class="wz-menue" hidden aria-label="Menü">
    <div id="menueFach"></div>
    <a href="#/lernstand">${ic('<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>')}Lernstand</a>
    <button data-dunkel role="switch" aria-checked="false">${ic('<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/>')}Dunkles Design<i class="dk-schalter"></i></button>
    <div class="wz-zeile"><button data-zettel-liste>${ic('<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>')}Notizen<b class="zt-zahl" data-zettel-zahl></b></button><button class="wz-neben" data-zettel-neu data-tip="Notiz anheften" aria-label="Notiz anheften">${ic('<path d="M5 4h14v10l-6 6H5z"/><path d="M19 14h-6v6"/>')}</button></div>
    <button id="knopfSichern">${ic('<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/>')}Sichern &amp; Laden</button>
    <button id="knopfTeilen">${ic('<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>')}Teilen</button>
    <button id="knopfTastatur" hidden>${ic('<rect x="2.5" y="6" width="19" height="12" rx="2.2"/><path d="M6 9.600h.01M9 9.600h.01M12 9.600h.01M15 9.600h.01M18 9.600h.01M8.500 15h7"/>')}Eigene Tastatur<b class="wz-an"></b></button>
  </nav>
  <div id="flash" class="flash" role="status"></div>`);
})();
