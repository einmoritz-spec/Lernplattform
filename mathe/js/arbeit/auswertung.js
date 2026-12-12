// Auswertung: Punkte, Profil, Rückmeldung, Empfehlungen

import { mitFormeln } from '../ui/formel.js';
import { icon } from '../ui/icons.js';
import { bewerte, empfehlungen } from './bewertung.js';
import { TYPEN } from './bausteine.js';
import { texZeilen } from './ansicht.js';

const balken = (titel, p, max) => `<div><span>${titel}</span><i style="--w:${max ? (100 * p) / max : 0}%"></i><small>${pText(p)} / ${pText(max)}</small></div>`;
function gruppen(aufgaben, schluessel, filter = () => true) {
  const m = new Map();
  for (const a of aufgaben.filter(filter)) { const k = schluessel(a); const g = m.get(k) || { p: 0, max: 0 }; g.p += a.p; g.max += a.max; m.set(k, g); }
  return [...m];
}
const BUCH = 'abcdefghijkl';
const pText = (p) => `${String(p).replace('.', ',')} P`;
const AFB = ['Wiedergeben', 'Zusammenhänge herstellen', 'Verallgemeinern und Reflektieren'];

function rueckmeldung(e) {
  const pr = e.prozent;
  const schwach = e.afb.map((a, i) => ({ i, q: a.max ? a.p / a.max : null })).filter((x) => x.q != null);
  const tief = schwach.sort((x, y) => x.q - y.q)[0];
  const kopf = pr >= 90 ? 'Sehr sicher – das Thema sitzt.' : pr >= 75 ? 'Solide Leistung mit kleinen Lücken.' : pr >= 50 ? 'Die Grundlagen sitzen, es gibt noch Lücken.' : 'Hier ist noch viel Luft nach oben – mit gezieltem Üben holst du schnell auf.';
  const nt = new Map(); for (const a of e.aufgaben) { const g = nt.get(a.typ) || [0, 0]; g[0] += a.p; g[1] += a.max; nt.set(a.typ, g); }
  const tt = [...nt].filter(([, g]) => g[1] >= 3).sort((x, y) => x[1][0] / x[1][1] - y[1][0] / y[1][1])[0];
  const typ = nt.size > 1 && tt && tt[1][0] / tt[1][1] < 0.5 ? ` Besonders schwach: ${TYPEN[tt[0]]}.` : '';
  const zusatz = tief && tief.q < 0.6 ? ` Am meisten Punkte fehlen bei „${AFB[tief.i]}“.` : '';
  return kopf + zusatz + typ;
}

const antwortText = (t, a) => {
  if (a == null) return '<i class="arb-leer">keine Antwort</i>';
  const e = t.step.eingabe;
  if (e.art === 'auswahl') return mitFormeln(e.optionen.find((o) => o.id === a)?.text || '');
  if (e.art === 'felder') return e.felder.map((f) => `${f.label ? mitFormeln(`\\(${f.label.replace(/\\\(|\\\)/g, '')}\\)`) + ' ' : ''}${(a[f.name] || '–').replace(/[<>&]/g, '')}`).join('<span class="arb-sep">·</span>');
  if (e.art === 'reihen') return e.reihen.map((r, i) => `<div>${mitFormeln(r.label)}: <b>${mitFormeln(r.optionen.find((o) => String(o.id) === String(a[i]))?.text || '–')}</b></div>`).join('');
  return '<i class="arb-leer">–</i>';
};

export function auswertung(host, b, eintrag, ktx) {
  const e = bewerte(b, eintrag.antworten);
  const min = Math.floor(eintrag.dauer / 60);
  const rest = empfehlungen(e);
  const R = 52, U = 2 * Math.PI * R;
  host.innerHTML = `<section class="arb arb-ergebnis">
    <header class="arb-leiste"><a class="zurueck" href="#/arbeit">${icon('zurueck')}Klassenarbeit</a><h1>Auswertung</h1></header>
    <div class="arb-kopfkarte">
      <svg viewBox="0 0 120 120" class="arb-ring"><circle cx="60" cy="60" r="${R}" class="bg"/><circle cx="60" cy="60" r="${R}" class="fg" stroke-dasharray="${(U * e.prozent) / 100} ${U}" transform="rotate(-90 60 60)"/><text x="60" y="66" text-anchor="middle">${e.prozent} %</text></svg>
      <div class="arb-kopftext"><b>${pText(e.p)} von ${pText(e.max)}</b><p>${rueckmeldung(e)}</p><small>${min} min gebraucht · ${b.d} min vorgesehen</small></div>
    </div>
    <div class="arb-profil">${e.afb.map((a, i) => `<div><span>${AFB[i]}</span><i style="--w:${a.max ? (100 * a.p) / a.max : 0}%"></i><small>${a.max ? `${pText(a.p)} / ${pText(a.max)}` : '–'}</small></div>`).join('')}</div>
    ${(() => {
      const nt = gruppen(e.aufgaben, (a) => TYPEN[a.typ] || a.typ), th = gruppen(e.aufgaben, (a) => ktx.themaTitel(a.thema), (a) => a.typ !== 'kurz');
      return `<div class="arb-profil2"><div class="arb-profil"><h2>Nach Aufgabentyp</h2>${nt.map(([k, g]) => balken(k, g.p, g.max)).join('')}</div>${th.length > 1 ? `<div class="arb-profil"><h2>Nach Thema</h2>${th.map(([k, g]) => balken(k, g.p, g.max)).join('')}</div>` : ''}</div>`;
    })()}
    ${rest.length ? `<div class="arb-empf"><h2>Üben empfohlen</h2>${rest.map((r) => `<a class="knopf" href="#/ueben/${r.trainer}/${r.stufe}">${icon('trainer')}${ktx.modulTitel(r.trainer)}</a>`).join('')}</div>` : ''}
    <div class="arb-details">${e.aufgaben.map((a, i) => `<details class="arb-karte ${a.p === a.max ? 'voll' : a.p === 0 ? 'null' : 'teils'}" ${a.p < a.max ? 'open' : ''}>
      <summary><b>Aufgabe ${i + 1}</b><span class="arb-typ">${TYPEN[a.typ] || ''}</span><span class="arb-p">${pText(a.p)} / ${pText(a.max)}</span></summary>
      <p class="arb-text">${mitFormeln(b.aufgaben[i].text || '')}</p>${texZeilen(b.aufgaben[i].tex)}
      ${a.teile.map((t, j) => { const T = b.aufgaben[i].teile[j]; return `<div class="arb-zeile ${t.voll ? 'richtig' : t.p > 0 ? 'teils' : 'falsch'}">
        <div class="arb-frage"><b>${a.typ === 'kurz' ? `${j + 1}.` : `${BUCH[j]})`}</b><span>${mitFormeln(T.step.frage)}</span><em>${pText(t.p)} / ${pText(t.max)}</em></div>
        <div class="arb-vergleich"><div><small>Deine Antwort</small>${antwortText(T, t.antwort)}</div>${t.voll ? '' : `<div><small>Lösung</small>${mitFormeln(T.step.loesung || '')}</div>`}</div></div>`; }).join('')}
    </details>`).join('')}</div>
    <div class="arb-aktionen"><a class="knopf haupt" href="#/arbeit/${eintrag.code}">${icon('reset')}Dieselbe Arbeit wiederholen</a><a class="knopf" href="#/arbeit">Neue Klassenarbeit</a></div>
  </section>`;
}
