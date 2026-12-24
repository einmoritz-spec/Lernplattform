// Training-Übersicht (erster Unterpunkt „Wiederholen“): Tagesmix und Meine Fehler groß,
// darunter alle Trainer und die übrigen Übungsarten – so ist auch auf dem Tablet alles mit einem Blick zu finden.
import { el, esc, icon } from '../util.js';
import { entries, href } from '../data.js';
import { store } from '../store.js';
import { renderSidebar } from '../shell.js';
import { trainerList, trainerCard } from './trainer.js';
import { today, dayDone, streak, IDS } from './daily.js';

const ART = {
  saetze: { word: 'word order', text: 'Wörter ordnen, Sätze verbinden und umformen' },
  fehler: { word: '✗ → ✓', text: 'Fehler im Satz entdecken und verbessern' },
  sortieren: { word: 'A | B', text: 'Wörter und Sätze in Gruppen einordnen' },
  denken: { word: 'why?', text: 'Die richtige Form wählen und begründen' },
  blitz: { word: '60 s', text: 'Gegen die Uhr – so viele wie möglich' },
  pruefung: { word: 'A+', text: 'Klassenarbeit üben – mit Zeit und Note' },
  lerntechniken: { word: 'tips', text: 'Notizen, Lesetechniken, Umschreiben' }
};

export function trainingHome(tab, main){
  renderSidebar(null);
  const daily = entries.find(e => e.type === 'daily'), mist = entries.find(e => e.type === 'mistakes');
  const d = today(), teile = IDS(d).filter(id => store.isDone(id)).length, s = streak(), fertig = dayDone(d);
  const offen = store.mistakes().length;
  const status = fertig ? `${icon('check')} Heute geschafft` : teile ? `${teile} von 3 Teilen erledigt` : 'Grammatik · Multiple Choice · Vokabeln';
  const trainer = trainerList().filter(x => x.group !== 'Täglich');
  const arten = tab.areas.filter(a => ART[a.id]).map(a => {
    const list = entries.filter(e => e.tab === tab.id && e.area === a.id);
    const n = list.filter(e => e.n), done = n.filter(e => store.prefixDone(e.key)).length;
    const menge = `${list.length} ${list.length === 1 ? 'Eintrag' : 'Einträge'}${done ? ` · ${done} erledigt` : ''}`;
    return `<a class="tg-art" href="#/${tab.id}/${a.id}">
      <span class="tg-art-w">${esc(ART[a.id].word)}</span>
      <span class="tg-art-tx"><b>${esc(a.title)}</b><small>${esc(ART[a.id].text)}</small><em>${menge}</em></span></a>`;
  }).join('');

  main.innerHTML = '';
  main.append(el(`<div class="tg">
    <h1 class="tg-h">Training</h1>
    <div class="tg-top">
      <a class="tg-daily${fertig ? ' fertig' : ''}" href="${href(daily)}">
        <span class="tg-k">Jeden Tag</span><b>Tagesmix</b>
        <span class="tg-st">${status}</span>
        <span class="tg-foot"><span class="tg-dots">${IDS(d).map(id => `<i class="${fertig || store.isDone(id) ? 'on' : ''}"></i>`).join('')}</span>
          <span>${s ? `Serie: ${s} ${s === 1 ? 'Tag' : 'Tage'}` : 'Starte deine Serie'}</span><span class="tg-go">${fertig ? 'Ansehen' : teile ? 'Weiter' : 'Starten'}</span></span>
      </a>
      <a class="tg-mist${offen ? '' : ' leer'}" href="${href(mist)}">
        <span class="tg-k">Meine Fehler</span>
        <b class="tg-num">${offen}</b>
        <span class="tg-st">${offen ? (offen === 1 ? 'offener Fehler' : 'offene Fehler') + ' – richtig gelöst verschwinden sie' : 'Keine offenen Fehler'}</span>
        <span class="tg-foot"><span></span><span class="tg-go">${offen ? 'Wiederholen' : 'Ansehen'}</span></span>
      </a>
    </div>
    <section class="tr-sec"><h2>Trainer – immer neue Aufgaben</h2><div class="tr-grid tg-tr">${trainer.map(trainerCard).join('')}</div></section>
    <section class="tr-sec"><h2>Weitere Übungsarten</h2><div class="tg-arten">${arten}</div></section>
  </div>`));
}
