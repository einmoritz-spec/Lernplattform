// Nachbild: ein farbiges Bild fixieren und danach die Gegenfarben sehen
import { $, de, seg, setzeSeg, knopf } from './rahmen.js';
import { punkte } from './selbstversuch-ui.js';

const GRAU = '#e7e7e7';
export const gegen = (h) => `#${[1, 3, 5].map((i) => (255 - parseInt(h.slice(i, i + 2), 16)).toString(16).padStart(2, '0')).join('')}`;
// zart, so wie das Nachbild ungefähr wirkt
const zart = (h) => `#${[1, 3, 5].map((i) => Math.round(parseInt(gegen(h).slice(i, i + 2), 16) * 0.38 + 231 * 0.62).toString(16).padStart(2, '0')).join('')}`;
const PAARE = [['Rot', '#e0202b', 'Blaugrün'], ['Grün', '#0fae3c', 'Purpur'], ['Blau', '#1f3fe0', 'Gelb'], ['Gelb', '#f5e400', 'Blau']];
const BLATT = (x, y, w, f) => `<ellipse cx="${x}" cy="${y}" rx="34" ry="14" transform="rotate(${w} ${x} ${y})" fill="${f}"/>`;
const BILDER = {
  apfel: ['Apfel', (c) => `<path d="M200 92C168 66 104 82 104 158c0 62 44 112 76 112 12 0 14-6 20-6s8 6 20 6c32 0 76-50 76-112 0-76-64-92-96-66z" fill="${c('#17d3d8')}"/><path d="M198 94c-4-20-2-34 8-48" fill="none" stroke="${c('#8fb7e8')}" stroke-width="9" stroke-linecap="round"/><path d="M208 72c16-34 46-40 74-34-8 30-36 46-74 34z" fill="${c('#e23fd0')}"/>`],
  blume: ['Blume', (c) => `<path d="M200 170V296" stroke="${c('#e23fd0')}" stroke-width="13" stroke-linecap="round"/>${BLATT(232, 252, -28, c('#e23fd0'))}${BLATT(168, 268, 28, c('#e23fd0'))}${[0, 60, 120, 180, 240, 300].map((w) => `<ellipse cx="200" cy="76" rx="31" ry="46" transform="rotate(${w} 200 130)" fill="${c('#12c95a')}"/>`).join('')}<circle cx="200" cy="130" r="28" fill="${c('#2443e8')}"/>`],
  felder: ['Vier Farben', (c) => PAARE.map(([, f], i) => `<rect x="${70 + (i % 2) * 134}" y="${22 + (i > 1) * 134}" width="126" height="126" rx="22" fill="${c(f)}"/>`).join('')],
};
const PUNKT = { apfel: [200, 172], blume: [200, 130], felder: [200, 152] };

export default {
  ziel: 'Welche Farben siehst du, wenn das Bild schon weg ist?',
  erkl: `<p>In deiner Netzhaut gibt es drei Arten von Zapfen. Sie sprechen vor allem auf langwelliges, mittelwelliges und kurzwelliges Licht an. Schaust du lange auf dieselbe Farbe, werden die stark gereizten Zapfen und die Nervenzellen dahinter unempfindlicher.</p>
    <p>Danach trifft graues Licht auf alle Zapfen gleich stark. Die ermüdeten antworten schwächer, die ausgeruhten überwiegen. Du siehst die Gegenfarbe.</p>
    <p>Schon die Netzhaut verrechnet Farben paarweise: Rot gegen Grün und Blau gegen Gelb. Das Nachbild liegt fest auf der Netzhaut. Darum wandert es mit, wenn du den Blick bewegst.</p>`,
  bau(S) {
    const D = S.daten.nachbild ??= { 10: [], 20: [], 30: [] };
    let bild = 'apfel', dauer = '20', phase = 'bereit', t0 = 0, sek = -1;
    S.leiste.innerHTML = seg('Bild', Object.fromEntries(Object.entries(BILDER).map(([k, v]) => [k, v[0]])), bild) + seg('Dauer', { 10: '10 s', 20: '20 s', 30: '30 s' }, dauer) + '<span data-o="k"></span>';
    S.buehne.innerHTML = '<div class="sv-nb"><svg viewBox="0 0 400 310" role="img"></svg><i class="sv-zeit"></i></div>';
    const svg = $('svg', S.buehne), balken = $('.sv-zeit', S.buehne);
    const male = (f) => { const [x, y] = PUNKT[bild]; svg.innerHTML = `${f ? BILDER[bild][1](f) : ''}<circle cx="${x}" cy="${y}" r="7" fill="#fff"/><circle cx="${x}" cy="${y}" r="4" fill="#111"/>`; };
    function zeig(p) {
      phase = p; t0 = performance.now(); sek = -1; balken.style.width = '0';
      male(p === 'nach' ? null : p === 'fertig' ? zart : (c) => c);
      svg.setAttribute('aria-label', p === 'nach' ? 'Graue Fläche mit einem Punkt' : p === 'fertig' ? 'So ungefähr sieht das Nachbild aus: zarte Gegenfarben' : `${BILDER[bild][0]} in kräftigen Farben mit einem Punkt in der Mitte`);
      S.sag({ bereit: 'Starte und schau die ganze Zeit nur auf den Punkt.', fix: `Schau nur auf den Punkt, ${dauer} Sekunden lang.`, nach: 'Schau weiter auf den Punkt und blinzle. Tippe, wenn das Nachbild verschwunden ist.', fertig: 'So ungefähr sieht das Nachbild aus. Hast du diese Farben gesehen?' }[p]);
      $('[data-o="k"]', S.leiste).innerHTML = p === 'fix' ? knopf('ab', 'Abbrechen') : p === 'nach' ? knopf('weg', 'Nachbild ist weg', 'haupt') : knopf('los', p === 'fertig' ? 'Noch einmal' : 'Starten', 'haupt');
    }
    const aktion = (a) => { if (a === 'los') zeig('fix'); if (a === 'ab') zeig('bereit'); if (a === 'weg') { D[dauer].push((performance.now() - t0) / 1000); zeig('fertig'); S.neu(); } };
    const versteckt = () => { if (document.hidden && (phase === 'fix' || phase === 'nach')) zeig('bereit'); };
    document.addEventListener('visibilitychange', versteckt); zeig('bereit');
    return {
      aktion,
      seg(n, k) { if (n === 'Bild') bild = k; else dauer = k; setzeSeg(S.leiste, n, k); zeig('bereit'); },
      takt() { if (phase !== 'fix') return; const t = (performance.now() - t0) / 1000; if (t >= +dauer) { zeig('nach'); return; } const s = Math.floor(t * (S.ruhig ? 1 : 10)); if (s !== sek) { sek = s; balken.style.width = `${(t / dauer) * 100}%`; } },
      taste(e) { if (e.key !== ' ' && e.key !== 'Enter') return false; if (!e.repeat && phase !== 'fix') aktion(phase === 'nach' ? 'weg' : 'los'); return true; },
      ergebnis(diag, text) {
        if (!Object.values(D).some((l) => l.length)) return false;
        punkte(diag, ['10', '20', '30'].map((k) => ({ name: `${k} s Blick`, werte: D[k], farbe: '--z-violett' })), { einheit: 's', achse: 'Dauer des Nachbilds', stellen: 1, mind: 15 });
        text.innerHTML = `<p>Schaust du länger auf das Bild, hält das Nachbild meist auch länger an.</p><ul class="sv-farbpaare">${PAARE.map(([n, , g]) => `<li><i></i><i></i><span>${n} wird ${g}</span></li>`).join('')}</ul>`;
        text.querySelectorAll('li').forEach((li, i) => { li.children[0].style.background = PAARE[i][1]; li.children[1].style.background = gegen(PAARE[i][1]); }); return true;
      },
      weg() { document.removeEventListener('visibilitychange', versteckt); },
    };
  },
};
