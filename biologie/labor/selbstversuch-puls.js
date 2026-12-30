// Puls: im Takt des gefühlten Pulses tippen, in Ruhe und zwei Minuten nach 20 Kniebeugen
import { $, de, seg, setzeSeg, knopf } from './rahmen.js';
import { kurve, median, mittel, zeitpunkt } from './selbstversuch-ui.js';

const HERZ = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20.500S3 15.200 3 8.900A4.900 4.900 0 0 1 12 6.200a4.900 4.900 0 0 1 9 2.700c0 6.300-9 11.600-9 11.600z"/></svg>', N = 16, DAUER = 120, FACH = 10;
// Abstände zwischen Schlägen; verpasste oder doppelte Tipper fallen heraus
export function auswerten(zeiten) {
  const d = zeiten.slice(1).map((t, i) => t - zeiten[i]).filter((x) => x >= 250 && x <= 2000), m = median(d), g = d.filter((x) => Math.abs(x - m) < 0.4 * m);
  if (g.length < 3) return null; const a = mittel(g); return { f: 60000 / a, streu: mittel(g.map((x) => Math.abs(x - a))), abstaende: g };
}
const BSP = { ruhe: 72, punkte: Array.from({ length: 12 }, (_, i) => { const t = 5 + i * 10; return { t, f: 72 + 58 * Math.exp(-t / 42) + 2.2 * Math.sin(i * 2.3) }; }) };

export default {
  ziel: 'Wie schnell schlägt dein Herz, und wie schnell beruhigt es sich?',
  erkl: `<p>Jeder Herzschlag schickt eine Druckwelle durch die Arterien. Die fühlst du als Puls.</p>
    <p>Bei Kniebeugen brauchen die Muskeln mehr Sauerstoff und Traubenzucker und geben mehr Kohlenstoffdioxid ab. Der Sympathikus und das Hormon Adrenalin lassen das Herz schneller und kräftiger schlagen.</p>
    <p>Danach bremst der Parasympathikus den Sinusknoten, den Taktgeber des Herzens. Die Kurve fällt erst schnell und dann langsamer.</p>
    <p>Auch in Ruhe sind die Abstände nicht ganz gleich. Beim Einatmen schlägt das Herz etwas schneller, beim Ausatmen langsamer.</p>
    <p class="lb-klein">Die Schwankung hier enthält auch die Ungenauigkeit deiner Finger. Sie ist kein medizinischer Messwert. Der Puls hängt von Alter, Training, Aufregung und Tageszeit ab.</p>`,
  bau(S) {
    const D = S.daten.puls ??= { ruhe: null, nach: null, bsp: false };
    let modus = 'ruhe', phase = 'bereit', taps = [], start = 0, uhr = 0, gesagt = '';
    S.leiste.innerHTML = seg('Messung', { ruhe: 'In Ruhe', nach: 'Nach Kniebeugen' }, modus) + '<span data-o="k"></span>';
    const k = (h) => { $('[data-o="k"]', S.leiste).innerHTML = h; }, sag = (t) => { if (t !== gesagt) { gesagt = t; S.sag(t); } };
    const herz = (text) => { S.buehne.innerHTML = `<div class="sv-feld"><div class="sv-freq"></div><div class="sv-puls" role="button" tabindex="0" aria-label="Bei jedem Pulsschlag tippen, auch mit der Leertaste">${HERZ}<span>${text}</span></div><div class="sv-balken" aria-hidden="true"></div><i class="sv-zeit" hidden></i></div>`; };
    function zeig() {
      clearTimeout(uhr); taps = []; gesagt = '';
      if (modus === 'ruhe') {
        phase = 'bereit'; herz('Tippen'); freq(D.ruhe); balken(D.ruhe?.abstaende);
        sag(D.ruhe ? 'Gemessen. Tippe weiter, um neu zu messen, oder wechsle zu den Kniebeugen.' : 'Lege zwei Finger unter dem Daumen auf dein Handgelenk. Tippe bei jedem Schlag.');
        k(D.ruhe ? knopf('nach', 'Weiter zu den Kniebeugen', 'haupt') : '');
      } else {
        phase = 'vorher'; S.buehne.innerHTML = `<div class="sv-feld"><p class="sv-frage"><b>Mach 20 ruhige Kniebeugen.</b><br>Suche danach gleich deinen Puls und tippe 2 Minuten lang mit.<small>Mach nur mit, wenn du dich fit fühlst. Hör auf, wenn dir unwohl wird.</small></p></div>`;
        sag('Pausen beim Tippen sind in Ordnung.'); k(knopf('los', 'Geschafft, Uhr starten', 'haupt'));
      }
    }
    const freq = (r) => { $('.sv-freq', S.buehne).innerHTML = r ? `<b>${Math.round(r.f)}</b>Schläge pro Minute` : 'Schläge pro Minute'; };
    const balken = (l = []) => { const b = $('.sv-balken', S.buehne), z = l.slice(-24), m = Math.max(600, ...z); b.innerHTML = z.map(() => '<i></i>').join(''); [...b.children].forEach((e, i) => { e.style.height = `${(z[i] / m) * 100}%`; }); };
    function los() { D.nach = null; D.bsp = false; phase = 'lauf'; taps = []; herz('Tippen'); freq(); start = performance.now(); $('.sv-zeit', S.buehne).hidden = false; sag('Tippe bei jedem Pulsschlag. Die Uhr läuft.'); k(knopf('ende', 'Beenden')); S.neu(); }
    function sammeln() { D.nach = []; for (let t = 0; t < DAUER; t += FACH) { const r = auswerten(taps.filter((x) => x - start >= t * 1000 && x - start < (t + FACH) * 1000)); if (r) D.nach.push({ t: t + FACH / 2, f: r.f }); } }
    function ende() { sammeln(); phase = 'fertig'; const n = D.nach.length; $('.sv-zeit', S.buehne).hidden = true; $('.sv-puls span', S.buehne).textContent = 'Fertig'; balken(); if (!n) D.nach = null; else freq(D.nach.at(-1)); sag(n ? 'Fertig. Die Kurve steht unten.' : 'Zu wenige Schläge getippt. Probier es noch einmal.'); k(knopf('zurueck', 'Noch einmal')); S.neu(); if (D.ruhe && n >= 4) S.geloest('puls'); }
    function tipp(e) {
      if (phase === 'vorher' || phase === 'fertig') return;
      const t = zeitpunkt(e); if (taps.length && t - taps.at(-1) < 250) return;
      if (modus === 'ruhe') {
        if (taps.length && t - taps.at(-1) > 2000) taps = [];
        taps.push(t); if (taps.length === 1) { k(''); }
        const r = auswerten(taps); freq(r); balken(taps.slice(1).map((x, i) => x - taps[i]));
        if (taps.length >= N && r) { D.ruhe = r; zeig(); S.neu(); if (D.nach?.length >= 4) S.geloest('puls'); return; }
        sag(`Weiter im Takt. Noch ${Math.max(1, N - taps.length)} Schläge.`);
      } else { taps.push(t); const l = taps.filter((x) => t - x < 9000), r = auswerten(l); freq(r); balken(r?.abstaende); }
      const h = $('.sv-puls', S.buehne); h.classList.add('schlag'); clearTimeout(uhr); uhr = setTimeout(() => h.classList.remove('schlag'), 130);
    }
    const unten = (e) => { if (!e.button && e.target.closest('.sv-puls')) tipp(e); }, klick = (e) => { if (e.detail === 0 && !e.pointerType && e.target.closest('.sv-puls')) tipp(e); };
    S.buehne.addEventListener('pointerdown', unten); S.buehne.addEventListener('click', klick); zeig();
    let sek = -1;
    return {
      seg(n, w) { modus = w; setzeSeg(S.leiste, n, w); zeig(); },
      aktion(a) { if (a === 'nach') { modus = 'nach'; setzeSeg(S.leiste, 'Messung', modus); zeig(); } if (a === 'los') los(); if (a === 'ende') ende(); if (a === 'zurueck') zeig(); if (a === 'bsp') { D.bsp = !D.bsp; S.neu(); } },
      taste(e) { if (e.key !== ' ' && e.key !== 'Enter') return false; if (!e.repeat) { if (phase === 'vorher') los(); else if (phase === 'fertig') zeig(); else tipp(e); } return true; },
      takt() {
        if (phase !== 'lauf') return; const t = (performance.now() - start) / 1000; if (t >= DAUER) { ende(); return; }
        const s = Math.floor(t); if (s === sek) return; sek = s; $('.sv-zeit', S.buehne).style.width = `${(t / DAUER) * 100}%`;
        $('.sv-puls span', S.buehne).textContent = `noch ${Math.floor((DAUER - s) / 60)}:${String((DAUER - s) % 60).padStart(2, '0')}`; if (s && s % FACH === 0) { sammeln(); S.neu(); }
      },
      ergebnis(diag, text) {
        const da = D.nach?.length, bsp = D.bsp && !da;
        if (da || bsp) kurve(diag, bsp ? { ...BSP, bsp } : { punkte: D.nach, ruhe: D.ruhe?.f }); else diag.innerHTML = '';
        const r = D.ruhe, z = [];
        if (r) z.push(`<p>In Ruhe: <b>${Math.round(r.f)}</b> Schläge pro Minute. Die Abstände schwankten im Mittel um ${de(r.streu, 0)} ms.</p>`);
        if (da) z.push(`<p>Nach ${D.nach[0].t} s: <b>${Math.round(D.nach[0].f)}</b>, nach ${D.nach.at(-1).t} s: <b>${Math.round(D.nach.at(-1).f)}</b> Schläge pro Minute.</p><p class="lb-klein">Jeder Punkt fasst 10 Sekunden zusammen.</p>`);
        if (!da && !r && !bsp) z.push('<p class="sv-leer">Hier erscheinen dein Puls und deine Erholungskurve.</p>');
        if (!da) z.push(`<p>${knopf('bsp', bsp ? 'Beispiel ausblenden' : 'Beispielkurve zeigen')}</p>`);
        text.innerHTML = z.join(''); return true;
      },
      weg() { clearTimeout(uhr); S.buehne.removeEventListener('pointerdown', unten); S.buehne.removeEventListener('click', klick); },
    };
  },
};
