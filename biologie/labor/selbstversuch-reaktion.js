// Reaktionszeit: Sehen, Hören und Wahlreaktion, je 5 gültige Durchgänge
import { $, de, seg, setzeSeg, knopf } from './rahmen.js';
import { median, punkte, stand, ton, zeitpunkt } from './selbstversuch-ui.js';

const ARTEN = { sehen: 'Sehen', hoeren: 'Hören', wahl: 'Wahl' }, FARBE = { sehen: '--z-orange', hoeren: '--z-violett', wahl: '--z-blau' }, N = 5;
const AUGE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" aria-hidden="true"><path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const OHR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" aria-hidden="true"><path d="M7 9a5.500 5.500 0 0 1 11 0c0 4-3.500 4.500-4 8a3.500 3.500 0 0 1-6 2"/><path d="M10 10a2.500 2.500 0 0 1 5 0c0 1.500-1.500 2-2 3"/></svg>';
const START = { sehen: 'Tippe, sobald der Kreis orange wird.', hoeren: 'Tippe, sobald du den Ton hörst.', wahl: 'Blauer Kreis: links. Oranges Quadrat: rechts.' };

export default {
  ziel: 'Wie lange dauert es vom Reiz bis zu deiner Bewegung?',
  erkl: `<p>Vom Reiz bis zum Tippen läuft ein ganzer Weg ab: Sinneszelle, Nerv, Gehirn, Rückenmark, Muskel. Jede Synapse und jede Zelle auf dem Weg braucht Zeit.</p>
    <p>Auf Töne reagieren die meisten etwas schneller als auf Licht. Haarzellen im Ohr wandeln den Reiz fast sofort um. In den Lichtsinneszellen läuft erst eine Kette chemischer Reaktionen ab.</p>
    <p>Bei der Wahlreaktion muss das Gehirn den Reiz unterscheiden und eine Bewegung auswählen. Das kostet zusätzliche Zeit.</p>
    <p>Der Median ist der mittlere Wert der geordneten Liste. Ein einzelner Ausreißer verändert ihn kaum.</p>
    <p class="lb-klein">Bildschirm und Eingabe verzögern jeden Wert um etwa 10 bis 50 ms, Funkkopfhörer den Ton oft um 100 ms und mehr. Darum passen Vergleiche am selben Gerät besser als einzelne Zahlen.</p>`,
  bau(S) {
    const D = S.daten.reaktion ??= { sehen: [], hoeren: [], wahl: [], frueh: 0, falsch: 0 }, T = ton();
    let art = 'sehen', phase = 'bereit', uhr = 0, bild = 0, t0 = 0, seite = '', lauf = 0;
    S.leiste.innerHTML = seg('Sinn', ARTEN, art) + '<span data-o="weiter"></span>';
    const halt = () => { clearTimeout(uhr); cancelAnimationFrame(bild); lauf++; };
    const zeig = (kl, innen, ruf, sag) => {
      const wahl = art === 'wahl';
      if (!$('.sv-feld', S.buehne) || S.buehne.dataset.art !== art) {
        S.buehne.dataset.art = art;
        S.buehne.innerHTML = `<div class="sv-feld" tabindex="0" ${wahl ? 'role="group" aria-label="Wahlreaktion. Pfeiltaste links oder rechts"' : `role="button" aria-label="${START[art]} Leertaste oder Tippen"`}><div class="sv-kreis"></div><div class="sv-ruf"></div>${wahl ? '<div class="sv-paar"><button type="button" data-sv-seite="links"><i></i>Links</button><button type="button" data-sv-seite="rechts">Rechts<i></i></button></div>' : ''}<div class="sv-stand" aria-hidden="true"></div></div>`;
      }
      const k = $('.sv-kreis', S.buehne); k.className = `sv-kreis ${kl}`; k.innerHTML = innen;
      $('.sv-ruf', S.buehne).textContent = ruf; $('.sv-stand', S.buehne).innerHTML = stand(D[art].length, N);
      if (sag) S.sag(sag);
    };
    const symbol = () => (art === 'hoeren' ? OHR : AUGE);
    const bereit = () => {
      halt(); phase = D[art].length >= N ? 'fertig' : 'bereit';
      const m = median(D[art]);
      if (phase === 'fertig') zeig('zahl', `<span><b>${de(m, 0)}</b><small>ms Median</small></span>`, `${ARTEN[art]}: fertig`, 'Alle Einzelwerte stehen unten im Diagramm.');
      else zeig('', symbol(), 'Tippe zum Starten', START[art]);
      const offen = Object.keys(ARTEN).find((k) => D[k].length < N);
      $('[data-o="weiter"]', S.leiste).innerHTML = phase !== 'fertig' ? '' : offen ? knopf('naechste', `Weiter mit ${ARTEN[offen]}`, 'haupt') : knopf('neu', 'Noch einmal messen');
    };
    async function warten() {
      halt(); const l = lauf; phase = 'warten'; $('[data-o="weiter"]', S.leiste).innerHTML = '';
      zeig('', symbol(), 'Warte …', START[art]);
      if (art === 'hoeren') { const ok = await T.auf(); if (l !== lauf) return; if (!ok) { bereit(); S.sag('Der Ton lässt sich hier nicht abspielen. Prüfe die Lautstärke oder nimm Sehen.'); return; } }
      uhr = setTimeout(reiz, 1500 + Math.random() * 2500);
    }
    function reiz() {
      if (art === 'hoeren') { t0 = T.piep(); phase = 'reiz'; return; }
      bild = requestAnimationFrame(() => {
        seite = Math.random() < 0.5 ? 'links' : 'rechts'; t0 = Infinity; phase = 'reiz';
        zeig(art === 'wahl' ? seite : 'an', '', art === 'wahl' ? 'Links oder rechts?' : 'Jetzt');
        bild = requestAnimationFrame((z) => { t0 = z; }); // ungefähr jetzt steht das Bild auf dem Schirm
      });
    }
    const pause = (kl, innen, ruf, sag, ms) => { halt(); phase = 'pause'; zeig(kl, innen, ruf, sag); uhr = setTimeout(() => (D[art].length >= N ? ende() : warten()), ms); };
    function ende() { bereit(); S.neu(); if (D.sehen.length >= N && D.hoeren.length >= N) S.geloest('reaktion'); }
    function druck(e, wo) {
      const t = zeitpunkt(e);
      if (phase === 'bereit') { if (!wo || art === 'wahl') warten(); return; }
      if (phase === 'warten' || (phase === 'reiz' && (wo || art !== 'wahl') && t - t0 < 100)) { D.frueh++; pause('', symbol(), 'Zu früh', 'Das war vor dem Reiz oder geraten. Dieser Durchgang zählt nicht.', 1500); return; }
      if (phase !== 'reiz') return;
      if (art === 'wahl') { if (!wo) return; if (wo !== seite) { D.falsch++; pause('', symbol(), 'Andere Seite', 'Blauer Kreis links, oranges Quadrat rechts. Dieser Durchgang zählt nicht.', 1500); return; } }
      D[art].push(t - t0); S.neu();
      pause('zahl', `<span><b>${de(t - t0, 0)}</b><small>ms</small></span>`, `Durchgang ${D[art].length} von ${N}`, 'Gleich geht es weiter.', 1200);
    }
    const unten = (e) => { if (e.button) return; const b = e.target.closest('[data-sv-seite]'); druck(e, b?.dataset.svSeite); };
    // Vorlesehilfen lösen nur einen Klick ohne Zeiger aus
    const klick = (e) => { if (e.detail === 0 && !e.pointerType) druck(e, e.target.closest('[data-sv-seite]')?.dataset.svSeite); };
    const versteckt = () => { if (document.hidden && phase !== 'fertig') bereit(); };
    S.buehne.addEventListener('pointerdown', unten); S.buehne.addEventListener('click', klick); document.addEventListener('visibilitychange', versteckt);
    const waehle = (k) => { art = k; setzeSeg(S.leiste, 'Sinn', k); bereit(); };
    bereit();
    return {
      seg(n, k) { waehle(k); },
      aktion(a) { if (a === 'naechste') { waehle(Object.keys(ARTEN).find((k) => D[k].length < N) || 'sehen'); warten(); } if (a === 'neu') { D.sehen = []; D.hoeren = []; D.wahl = []; D.frueh = D.falsch = 0; waehle('sehen'); S.neu(); } },
      taste(e) {
        if (e.key === ' ' || e.key === 'Enter') { if (!e.repeat) druck(e); return true; }
        if (art === 'wahl' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { if (!e.repeat) druck(e, e.key === 'ArrowLeft' ? 'links' : 'rechts'); return true; }
        return false;
      },
      ergebnis(diag, text) {
        if (!D.sehen.length && !D.hoeren.length && !D.wahl.length) return false;
        punkte(diag, Object.keys(ARTEN).map((k) => ({ name: ARTEN[k], werte: D[k], farbe: FARBE[k] })), { achse: 'Reaktionszeit' });
        const s = median(D.sehen), h = median(D.hoeren), w = median(D.wahl), voll = (k) => D[k].length >= N, z = [];
        if (voll('sehen') && voll('hoeren')) z.push(Math.abs(s - h) < 5 ? 'Sehen und Hören liegen fast gleichauf.' : `Beim ${h < s ? 'Hören' : 'Sehen'} war die Zeit im Median ${de(Math.abs(s - h), 0)} ms kürzer.`);
        if (voll('sehen') && voll('wahl')) z.push(w > s ? `Das Auswählen hat zusätzlich etwa ${de(w - s, 0)} ms gebraucht.` : 'Das Auswählen hat hier keine zusätzliche Zeit gebraucht. Bei 5 Durchgängen kommt das durch Zufall vor.');
        if (D.frueh) z.push(`Zu früh getippt: ${D.frueh}-mal.`); if (D.falsch) z.push(`Andere Seite: ${D.falsch}-mal.`);
        text.innerHTML = z.map((x) => `<p>${x}</p>`).join('') + '<p class="lb-klein">Jeder Punkt ist ein Durchgang, der Strich ist der Median.</p>'; return true;
      },
      weg() { halt(); T.zu(); delete S.buehne.dataset.art; S.buehne.removeEventListener('pointerdown', unten); S.buehne.removeEventListener('click', klick); document.removeEventListener('visibilitychange', versteckt); },
    };
  },
};
