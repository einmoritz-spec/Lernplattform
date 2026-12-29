// Abschlussprüfung Realschulabschluss, Klasse 10: Probeprüfung, einzelne Teile und Checkliste
import { icon } from '../ui/icons.js';
import { zuCode } from '../arbeit/zusammenstellen.js';
import { TRAINER, BEREICHE } from '../daten.js';
import { kurzVon } from '../trainer/real-texte.js';
import { PFLICHT, WAHL } from './teil2.js';
import { neuePruefung, nurTeil1, einzelne, TITEL } from './form.js';

const ORIGINAL = 'https://www.bildung-lsa.de/files/216b1e276e2a4350a9302f936e647dde/rsa';
const ORIGINALE = [2024, 2023].flatMap((j) => [1, 2].map((t) => [`${j}, Teil ${t}`, `${ORIGINAL}${j % 100}_mat_aufgaben_teil${t}.pdf`]));

// Das kommt in den Prüfungen vor: [Können, Übung]
export const KOENNEN = {
  zahlen: [['Brüche, Dezimalzahlen und negative Zahlen im Kopf rechnen', 'rationale'], ['Größen umrechnen', 'einheiten'], ['Prozentwert, Grundwert, Prozentsatz', 'prozent'], ['Preise, Zinsen, Zinseszins', 'text-prozent'], ['Terme vereinfachen und ausmultiplizieren', 'terme'], ['Lineare Gleichungen lösen', 'gleichungen'], ['Formeln umstellen', 'formeln']],
  raum: [['Flächen von Vierecken', 'vierecke'], ['Prisma und Zylinder', 'koerper78'], ['Pyramide, Kegel, Kugel', 'koerper'], ['Schrägbild und Zweitafelbild', 'koerperdarstellung'], ['Satz des Pythagoras', 'pythagoras'], ['Ähnliche Dreiecke', 'aehnliche-dreiecke'], ['Sinus, Kosinus, Tangens und Dreieckssätze', 'trigonometrie']],
  funktionen: [['Proportional und umgekehrt proportional', 'dreisatz'], ['Lineare Funktionen', 'lineare-eigenschaften'], ['Gleichungssysteme', 'einsetzungsverfahren'], ['Quadratische Gleichungen', 'quadratische-gleichungen'], ['Parabeln, Scheitelpunkt, Nullstellen', 'normalparabeln'], ['Exponentielles Wachstum', 'wachstum']],
  daten: [['Mittelwert, Median, Spannweite', 'abweichung'], ['Diagramme lesen', 'diagramme'], ['Tabellenkalkulation', 'tabellenkalkulation'], ['Zweistufige Zufallsversuche', 'baumdiagramm']],
};
const SICHER = 3; // so viele Aufgaben ohne Hilfe, dann gilt etwas als sicher

export async function pruefungSeite(host, teile, ktx) {
  const { speicher, sichern } = ktx;
  const l = speicher.arbeiten?.laufend;
  const frueher = speicher.verlauf.filter((e) => e.art === 'arbeit' && e.x === 'pr').slice(0, 4);
  const stand = (id) => speicher.fortschritt[id]?.ohneHilfe || 0;
  const alle = Object.values(KOENNEN).flat(), sicher = alle.filter(([, id]) => stand(id) >= SICHER).length;
  const zahl = (x) => String(x).replace('.', ',');
  const wann = (ms) => new Date(ms).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' });
  host.innerHTML = `<section class="pruef">
    <header class="pruef-kopf"><h1>Abschlussprüfung</h1><p>Realschulabschluss, Klasse 10</p></header>
    ${l && l.pruefung ? `<div class="arb-laufend"><span><b>Du hast eine angefangene ${TITEL[l.pruefung] || 'Prüfung'}.</b></span><a class="knopf haupt" href="#/arbeit/${l.code}/start">${icon('play')}Weiterschreiben</a></div>` : ''}
    <div class="pruef-raster">
      <div class="pruef-spalte"><div class="pruef-karte gross">
        <h2>Probeprüfung</h2>
        <ol class="pruef-ablauf">
          <li><b>Teil 1</b><span>20 min, 8 Punkte, ohne Taschenrechner und Tafelwerk</span></li>
          <li><b>Teil 2</b><span>160 min, 24 Punkte, drei Pflichtaufgaben</span></li>
          <li><b>Wahlaufgabe</b><span>8 Punkte, eine von drei</span></li>
        </ol>
        <button class="knopf haupt gross" data-neu="pr">${icon('play')}Neue Probeprüfung</button>
        ${frueher.length ? `<div class="pruef-frueher">${frueher.map((e) => `<a href="#/arbeit/ergebnis/${e.eid}"><span>${wann(e.zeit)}</span><i style="--w:${e.prozent}%"></i><b>${zahl(e.p)} von ${zahl(e.max)}</b></a>`).join('')}</div>` : ''}
      </div>
      <div class="pruef-karte"><h2>Originalprüfungen</h2>
        <div class="pruef-chips">${ORIGINALE.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}</div>
        <p class="pruef-quelle">PDF vom Bildungsserver Sachsen-Anhalt. Die Aufgaben hier sind nach diesem Vorbild selbst geschrieben.</p></div></div>
      <div class="pruef-karte">
        <h2>Einzeln üben</h2>
        <button class="pruef-zeile" data-neu="pr1"><b>Teil 1</b><small>Zwölf kurze Aufgaben ohne Rechner, 20 min</small>${icon('pfeil')}</button>
        <h3>Pflichtaufgaben</h3>
        <div class="pruef-chips"><button data-neu="pr:a1">Gemischte Aufgaben</button>${PFLICHT.map(([id, n]) => `<button data-neu="pr:p-${id}">${n}</button>`).join('')}</div>
        <h3>Wahlaufgaben</h3>
        <div class="pruef-chips">${WAHL.map(([id, n]) => `<button data-neu="pr:w-${id}">${n}</button>`).join('')}</div>
      </div>
    </div>
    <h2 class="pruef-h">Das musst du können<span>${sicher} von ${alle.length} sicher</span></h2>
    <div class="pruef-koennen">${BEREICHE.map((b) => `<div class="pruef-karte" style="--farbe:${b.farbe}"><h3><i></i>${b.kurz}</h3>${KOENNEN[b.id].filter(([, id]) => TRAINER[id]).map(([t, id]) => { const n = Math.min(SICHER, stand(id)); return `<a href="#/ueben/${id}" title="${kurzVon(id)}"><span>${t}</span><em class="${n >= SICHER ? 'da' : ''}" aria-label="${n} von ${SICHER} ohne Hilfe gelöst">${n >= SICHER ? icon('check') : [0, 1, 2].map((k) => `<i class="${k < n ? 'an' : ''}"></i>`).join('')}</em></a>`; }).join('')}</div>`).join('')}</div>
  </section>`;
  host.querySelector('.pruef').addEventListener('click', (e) => {
    const k = e.target.closest('[data-neu]'); if (!k) return;
    const n = k.dataset.neu;
    const code = zuCode(n === 'pr' ? neuePruefung() : n === 'pr1' ? nurTeil1() : einzelne(n));
    (speicher.arbeiten ||= {}); sichern();
    // einzelne Aufgaben starten sofort, eine Prüfung erst nach der Übersicht
    const offen = Object.keys(speicher.arbeiten.laufend?.antworten || {}).length;
    location.hash = `#/arbeit/${code}${n.startsWith('pr:') && !offen ? '/start' : ''}`;
  });
  return null;
}

// Übersicht vor dem Start: zeigt keine Aufgaben, damit nichts verraten wird
export function pruefungStart(host, b, code, { speicher, sichern, flash }, laufendHTML, laufendKnoepfe) {
  const l = speicher.arbeiten.laufend, diese = l?.code === code;
  const zeilen = b.x === 'pr' ? [['Teil 1', '20 min', '8 Punkte', 'ohne Taschenrechner'], ['Teil 2', '160 min', '32 Punkte', 'mit Taschenrechner und Tafelwerk']]
    : b.x === 'pr1' ? [['Teil 1', '20 min', '8 Punkte', 'ohne Taschenrechner']] : [[b.aufgaben[0].titel, 'ohne Zeitlimit', `${b.pt} Punkte`, 'mit Taschenrechner und Tafelwerk']];
  host.innerHTML = `<section class="pruef pruef-start">
    <header class="arb-leiste"><a class="zurueck" href="#/pruefung">${icon('zurueck')}Abschlussprüfung</a><h1>${TITEL[b.x]}</h1></header>
    ${l && !diese ? laufendHTML(l) : ''}
    <div class="pruef-karte">
      ${zeilen.map((z) => `<div class="pruef-teil"><b>${z[0]}</b><span>${z[3]}</span><em>${z[1]}</em><em>${z[2]}</em></div>`).join('')}
      <p>${b.x === 'pra' ? 'Du kannst jede Antwort sofort prüfen.' : 'Lege Papier, Stift und Geodreieck bereit. Die Zeit läuft ab dem Start.'}${b.x === 'pr' ? ' Teil 1 gibst du zuerst ab, danach geht es mit Teil 2 weiter.' : ''}</p>
      <div class="arb-aktionen">
        <a class="knopf haupt gross" id="arbStart" href="#/arbeit/${code}/start">${icon('play')}${diese ? 'Weiterschreiben' : 'Starten'}</a>
        <a class="knopf" href="#/arbeit/${code}/druck">${icon('tabelle')}Drucken</a>
        <button class="knopf" id="arbTeilen">${icon('share')}Link kopieren</button>
      </div>
    </div>
  </section>`;
  laufendKnoepfe(host, { speicher, sichern });
  host.querySelector('#arbTeilen').onclick = async () => {
    try { await navigator.clipboard.writeText(location.href); flash('Link kopiert'); } catch { prompt('Link kopieren:', location.href); }
  };
}
