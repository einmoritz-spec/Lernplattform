// Farben und Wörter: Stroop-Test mit 20 Wörtern, passend und unpassend gemischt
import { $, $$, de, knopf } from './rahmen.js';
import { median, punkte, zeitpunkt } from './selbstversuch-ui.js';

// kräftige Farben auf dunklem Grund, auch bei einer Rotgrünschwäche gut zu trennen
export const FARBEN = { r: ['Rot', '#ff5a52'], b: ['Blau', '#4d9dff'], g: ['Gelb', '#ffd43b'], w: ['Weiß', '#ffffff'] };
const K = Object.keys(FARBEN), N = 20;
const misch = (l) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
function reihe() {
  const l = misch(Array.from({ length: N }, (_, i) => i % 2 === 0)); let vor = '';
  return l.map((passt) => { const f = misch(K.filter((k) => k !== vor))[0]; vor = f; return { f, wort: passt ? f : misch(K.filter((k) => k !== f))[0], passt }; });
}

export default {
  ziel: 'Stört dich ein Wort, wenn du nur seine Farbe nennen sollst?',
  erkl: `<p>Lesen hast du so oft geübt, dass es von selbst abläuft. Dein Gehirn liest das Wort, auch wenn du nur auf die Farbe achten willst.</p>
    <p>Passen Wort und Farbe nicht zusammen, stehen zwei Antworten bereit. Das Gehirn muss die falsche unterdrücken. Daran sind Bereiche im Stirnhirn beteiligt. Das dauert meist einige Hundertstel bis Zehntel Sekunden länger.</p>
    <p>Beschrieben hat das John Ridley Stroop 1935. Der Effekt tritt bei fast allen Menschen auf, die flüssig lesen.</p>
    <p class="lb-klein">Zufällige Reihenfolge und gleich viele Wörter beider Arten machen den Vergleich fair. Antworten mit falscher Farbe zählen nicht in die Zeiten.</p>`,
  bau(S) {
    const D = S.daten.stroop ??= { ja: [], nein: [], falsch: 0, fertig: false };
    let l = [], i = -1, t0 = 0, uhr = 0, bild = 0, phase = 'bereit';
    S.buehne.innerHTML = `<div class="sv-feld sv-stroop"><div class="sv-stand"></div><div class="sv-wort" lang="de"></div><div class="sv-ruf"></div><div class="sv-farben" role="group" aria-label="Schriftfarbe wählen">${K.map((k) => `<button type="button" data-f="${k}" aria-label="${FARBEN[k][0]}, Taste ${k.toUpperCase()}" style="--f:${FARBEN[k][1]}">${k.toUpperCase()}</button>`).join('')}</div></div>`;
    for (const b of $$('[data-f]', S.buehne)) b.style.background = FARBEN[b.dataset.f][1];
    const wort = $('.sv-wort', S.buehne), ruf = $('.sv-ruf', S.buehne), st = $('.sv-stand', S.buehne);
    const halt = () => { clearTimeout(uhr); cancelAnimationFrame(bild); };
    const schreib = (w, f) => { wort.textContent = w; wort.style.color = f; };
    function ruhe() {
      halt(); phase = 'bereit'; st.textContent = `${N} Wörter`; schreib('BLAU', FARBEN.r[1]); ruf.textContent = 'Beispiel: Hier ist Rot richtig.';
      S.sag('Wähle die Farbe der Schrift, nicht das Wort. Tippe oder nimm die Tasten R, B, G und W.');
      S.leiste.innerHTML = knopf('los', D.fertig ? 'Noch einmal' : 'Starten', 'haupt');
    }
    function los() { halt(); D.ja = []; D.nein = []; D.falsch = 0; D.fertig = false; l = reihe(); i = -1; S.leiste.innerHTML = knopf('ab', 'Abbrechen'); S.sag('Welche Farbe hat die Schrift?'); S.neu(); naechstes(900); }
    function naechstes(ms) {
      phase = 'pause'; i++; if (i >= N) { ende(); return; }
      st.textContent = `Wort ${i + 1} von ${N}`; uhr = setTimeout(() => { ruf.textContent = ''; bild = requestAnimationFrame(() => { schreib(FARBEN[l[i].wort][0].toUpperCase(), FARBEN[l[i].f][1]); t0 = Infinity; phase = 'reiz'; bild = requestAnimationFrame((z) => { t0 = z; }); }); }, ms);
      if (i === 0) { schreib('+', '#a9b4c8'); ruf.textContent = 'Gleich geht es los.'; }
    }
    function ende() { D.fertig = true; ruhe(); phase = 'fertig'; schreib('Fertig', '#dfe5f0'); st.textContent = ''; ruf.textContent = 'Das Diagramm steht unten.'; S.sag(satz()); S.neu(); S.geloest('stroop'); }
    const satz = () => { const d = median(D.nein) - median(D.ja); return !(Math.abs(d) >= 0) ? 'Zu wenige gültige Antworten für einen Vergleich.' : Math.abs(d) < 10 ? 'Beide Zeiten liegen fast gleichauf.' : `Unpassende Wörter haben im Median ${de(Math.abs(d), 0)} ms ${d > 0 ? 'mehr' : 'weniger'} gebraucht.`; };
    function antwort(e, f) {
      if (phase !== 'reiz') return; const t = zeitpunkt(e) - t0; if (t < 100) return;
      const a = l[i]; if (f === a.f) (a.passt ? D.ja : D.nein).push(t); else D.falsch++;
      schreib('+', '#a9b4c8'); ruf.textContent = f === a.f ? '' : `Die Schrift war ${FARBEN[a.f][0].toLowerCase()}.`; naechstes(f === a.f ? 420 : 1100);
    }
    const unten = (e) => { const b = e.target.closest('[data-f]'); if (b) e.preventDefault(); if (b && !e.button) antwort(e, b.dataset.f); };
    const klick = (e) => { const b = e.target.closest('[data-f]'); if (b && e.detail === 0 && !e.pointerType) antwort(e, b.dataset.f); };
    const versteckt = () => { if (document.hidden && (phase === 'reiz' || phase === 'pause')) { D.ja = []; D.nein = []; ruhe(); S.neu(); } };
    S.buehne.addEventListener('pointerdown', unten); S.buehne.addEventListener('click', klick); document.addEventListener('visibilitychange', versteckt); ruhe();
    return {
      aktion(a) { if (a === 'los') los(); if (a === 'ab') { D.ja = []; D.nein = []; ruhe(); S.neu(); } },
      taste(e) { const k = e.key.toLowerCase(); if (FARBEN[k]) { if (!e.repeat) antwort(e, k); return true; } if ((k === ' ' || k === 'enter') && (phase === 'bereit' || phase === 'fertig')) { if (!e.repeat) los(); return true; } return k === ' '; },
      ergebnis(diag, text) {
        if (!D.fertig) return false;
        punkte(diag, [{ name: 'Passend', werte: D.ja, farbe: '--z-tuerkis' }, { name: 'Unpassend', werte: D.nein, farbe: '--z-orange' }], { achse: 'Antwortzeit', mind: 800 });
        text.innerHTML = `<p>${satz()}</p>${D.falsch ? `<p>Andere Farbe gewählt: ${D.falsch}-mal.</p>` : ''}<p class="lb-klein">Jeder Punkt ist ein Wort, der Strich ist der Median.</p>`; return true;
      },
      weg() { halt(); S.buehne.removeEventListener('pointerdown', unten); S.buehne.removeEventListener('click', klick); document.removeEventListener('visibilitychange', versteckt); },
    };
  },
};
