// Fliegenlabor: Taufliegen frei kreuzen, Nachkommen zählen, Erbgänge und Kopplung erkennen, unbekannte Fliegen entschlüsseln
import { labor, icon, $, $$, de, knopf, chips, setzeChip, vollKnopf, seg, setzeSeg, setze, aufgaben } from './rahmen.js';
import { fliege, phaeno, zahl, kreuze, genotyp, keimzellen, chiQuadrat, lebt, ORTE } from './fliegen-genetik.js';
import { DEFS, zeichne, symbolId } from './fliegen-bild.js';

const MERKMALE = {
  auge: { name: 'Augenfarbe', orte: ['w', 'v', 'st'], wild: 'rot', text: { rot: 'rote Augen', weiss: 'weiße Augen', hell: 'hellrote Augen' } },
  form: { name: 'Augenform', orte: ['B'], wild: 'rund', text: { rund: 'runde Augen', niere: 'nierenförmige Augen', band: 'Balkenaugen' } },
  fluegel: { name: 'Flügel', orte: ['Cy', 'vg'], wild: 'normal', text: { normal: 'normale Flügel', stummel: 'Stummelflügel', curly: 'gebogene Flügel' } },
  koerper: { name: 'Körperfarbe', orte: ['b', 'e'], wild: 'hell', text: { hell: 'heller Körper', schwarz: 'schwarzer Körper', ebenholz: 'dunkelbrauner Körper', tief: 'tiefschwarzer Körper' } },
  sex: { name: 'Geschlecht', orte: [], text: { w: 'Weibchen', m: 'Männchen' } },
};
const STAEMME = [
  ['Wildtyp', '', 'rote Augen, heller Körper'], ['white', 'w', 'weiße Augen'], ['vestigial', 'vg', 'Stummelflügel'], ['black', 'b', 'schwarzer Körper'], ['ebony', 'e', 'dunkelbrauner Körper'],
  ['black vestigial', 'b vg', 'schwarz, Stummelflügel'], ['Bar', 'B', 'Balkenaugen'], ['Curly', 'Cy', 'gebogene Flügel', ''],
];
const stamm = (s, name) => { const [, a, , b] = STAEMME.find((x) => x[0] === name); return { ...fliege(s, a, b ?? a), stamm: name, gen: 0 }; };
const VERH = { '1:1': [1, 1], '3:1': [3, 1], '2:1': [2, 1], '1:1:1:1': [1, 1, 1, 1], '9:3:3:1': [9, 3, 3, 1] };
const BEISPIELE = {
  eins: { name: 'Ein Merkmal', p: ['vestigial', 'Wildtyp'], satz: 'Alle F1-Fliegen haben normale Flügel. Kreuze Geschwister und schau dir die F2 an.' },
  zwei: { name: 'Zwei Merkmale', p: ['vestigial', 'ebony'], satz: 'Flügel und Körperfarbe liegen auf verschiedenen Chromosomen. Kreuze Geschwister der F1.' },
  sex: { name: 'Augenfarbe und Geschlecht', p: ['white', 'Wildtyp'], trenn: ['auge', 'sex'], satz: 'Söhne und Töchter sehen verschieden aus. Tausche die Eltern und kreuze erneut.' },
  kopp: { name: 'Gekoppelte Gene', p: ['black vestigial', 'Wildtyp'], test: 'black vestigial', satz: 'Eine F1-Tochter wurde mit einem doppelt rezessiven Männchen gekreuzt. Zwei Gruppen sind viel kleiner.' },
  raetsel: { name: 'Rätsel' },
};
const zufall = (l) => l[Math.floor(Math.random() * l.length)];
// Rätsel: Frage, Antworten, unbekannte Fliege, Hinweis nach falscher Antwort, Erklärung
const RAETSEL = [
  () => {
    const l = { rein: ['', 'Sie ist reinerbig.'], vg: ['vg', 'Sie trägt vestigial verdeckt.'], b: ['b', 'Sie trägt black verdeckt.'], e: ['e', 'Sie trägt ebony verdeckt.'] }, k = zufall(Object.keys(l)), s = zufall(['w', 'm']);
    return { f: fliege(s, l[k][0], ''), frage: 'Diese Fliege sieht normal aus. Was steckt in ihrem Erbgut?', antw: Object.fromEntries(Object.entries(l).map(([x, y]) => [x, y[1]])), k, tipp: 'Kreuze sie nacheinander mit vestigial, black und ebony.', weil: k === 'rein' ? 'Bei keiner Testkreuzung taucht ein rezessives Merkmal auf.' : 'In der Testkreuzung zeigt etwa die Hälfte der Nachkommen das rezessive Merkmal.' };
  },
  () => {
    const k = zufall(['x', 'a']), s = zufall(['w', 'm']);
    return { f: fliege(s, k === 'x' ? 'v' : 'st'), frage: 'Diese Fliege hat hellrote Augen. Wie wird das Merkmal vererbt?', antw: { x: 'X-chromosomal rezessiv', a: 'autosomal rezessiv', d: 'autosomal dominant' }, k, tipp: s === 'w' ? 'Kreuze sie mit einem Männchen vom Wildtyp und zähle nach Geschlecht getrennt.' : 'Kreuze sie mit einem Weibchen vom Wildtyp. Kreuze dann die Geschwister und zähle nach Geschlecht getrennt.', weil: k === 'x' ? 'Es ist die Mutante vermilion. Söhne bekommen ihr einziges X-Chromosom von der Mutter.' : 'Es ist die Mutante scarlet auf Chromosom 3. In der F2 tritt das Merkmal bei beiden Geschlechtern gleich oft auf.' };
  },
  () => {
    const k = zufall(['zus', 'gegen']);
    return { f: k === 'zus' ? fliege('w', 'b vg', '') : fliege('w', 'b', 'vg'), frage: 'Dieses Weibchen trägt black und vestigial verdeckt. Wie liegen die beiden Allele?', antw: { zus: 'Beide auf demselben Chromosom', gegen: 'Auf verschiedenen Homologen' }, k, tipp: 'Kreuze es mit einem Männchen black vestigial. Die großen Gruppen zeigen die ursprüngliche Lage.', weil: k === 'zus' ? 'Die großen Gruppen sind ganz normal oder tragen beide Merkmale. Die kleinen entstehen durch Crossing-over.' : 'Die großen Gruppen tragen genau ein Merkmal. Die kleinen entstehen durch Crossing-over.' };
  },
  () => {
    const k = zufall(['ja', 'nein']);
    return { f: fliege('w', k === 'ja' ? 'w' : '', ''), frage: 'Trägt dieses Weibchen das Allel für weiße Augen?', antw: { ja: 'Ja, auf einem X-Chromosom', nein: 'Nein, auf keinem' }, k, tipp: 'Schau dir die Augen seiner Söhne an.', weil: k === 'ja' ? 'Die Hälfte der Söhne hat weiße Augen. Söhne haben nur ein X-Chromosom, darum zeigt sich das Allel sofort.' : 'Alle Söhne haben rote Augen.' };
  },
];

const CSS = `
.fl { --fl-platte: color-mix(in srgb, var(--hell) 70%, var(--flaeche)); --fl-glas: color-mix(in srgb, var(--z-blau) 9%, var(--flaeche)); }
.gs-dunkel .fl { --fl-platte: color-mix(in srgb, var(--text) 52%, var(--flaeche)); --fl-glas: color-mix(in srgb, var(--text) 54%, var(--flaeche)); }
.fl-defs { position: absolute; width: 0; height: 0; overflow: hidden; }
.fl svg.fl-f { display: block; width: 100%; height: 100%; overflow: visible; }
.fl .lb-chips button, .fl .lb-schalter { min-height: 44px; } .fl-stapel { display: grid; gap: 12px; min-width: 0; }
.fl-verlauf { display: flex; align-items: center; gap: 6px; flex: 1; min-width: 0; overflow-x: auto; scrollbar-width: none; }
.fl-verlauf button { flex: none; min-width: 44px; min-height: 44px; padding: 0 12px; border: 0; border-radius: 11px; background: none; color: var(--grau); font-size: 14px; font-weight: 650; white-space: nowrap; }
.fl-verlauf button[aria-current] { background: var(--hell); color: var(--text); }
.fl-verlauf .ic { flex: none; width: 13px; height: 13px; color: var(--grau); }
.fl-raum { display: grid; grid-template-columns: 340px minmax(0, 1fr); min-height: 470px; }
.lb-voll .fl-raum { flex: 1; }
.fl-eltern { padding: 14px; border-right: 1px solid var(--linie); }
.fl-paar { display: grid; grid-template-columns: minmax(0, 1fr) 20px minmax(0, 1fr); align-items: start; gap: 4px; }
.fl-mal { align-self: center; margin-top: -40px; text-align: center; font-size: 22px; color: var(--grau); }
.fl .fl-glas { display: block; width: 100%; padding: 0; border: 0; border-radius: 16px; background: none; color: var(--text); text-align: center; font-size: 14px; line-height: 1.3; }
.fl-gefaess { position: relative; display: block; width: 136px; max-width: 100%; height: 178px; margin: 0 auto 6px; }
.fl-gefaess > svg.fl-g { position: absolute; inset: 0; width: 100%; height: 100%; }
.fl-gefaess > span { position: absolute; left: 50%; top: 34px; width: 98px; height: 118px; transform: translateX(-50%); }
.fl-glas:hover .fl-g .rand, .fl-glas[aria-expanded="true"] .fl-g .rand { stroke: var(--fach); }
.fl-glas b { display: block; font-size: 15px; } .fl-glas small { display: block; color: var(--grau); font-size: 13px; }
.fl-gt { display: block; margin-top: 3px; font: italic 600 14px/1.45 Georgia, 'Times New Roman', serif; color: var(--text); }
.fl-gt span { white-space: nowrap; }
.fl-tun { display: grid; gap: 10px; margin-top: 14px; }
.fl-tun .knopf { width: 100%; justify-content: center; }
.fl-tun .lb-seg { display: grid; grid-template-columns: repeat(3, 1fr); } .fl .lb-seg button { min-height: 44px; }
.fl-tun .lb-klein { margin: 0; }
.fl-wahl { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; margin-top: 12px; padding: 6px; border-radius: 14px; background: var(--hell); }
.fl-wahl button { min-height: 88px; padding: 6px 2px; border: 0; border-radius: 10px; background: none; color: var(--text); font-size: 12.5px; font-weight: 600; line-height: 1.2; }
.fl-wahl button:hover { background: var(--flaeche); } .fl-wahl i { display: block; width: 46px; height: 55px; margin: 0 auto 3px; }
.gs-dunkel .fl-wahl i { border-radius: 10px; background: var(--fl-platte); }
.fl-platte { padding: 12px 14px 14px; min-width: 0; }
.fl-oben { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 12px; min-height: 44px; }
.fl-oben h3 { margin: 0; font-size: 16.5px; } .fl-oben span { font-size: 13.5px; color: var(--grau); }
.fl-trenn { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 10px; }
.fl-trenn button { min-height: 44px; padding: 0 13px; border: 1.5px solid var(--linie-stark); border-radius: 22px; background: none; color: var(--grau); font-size: 13.5px; font-weight: 600; }
.fl-trenn button[aria-pressed="true"] { border-color: var(--fach); color: var(--text); background: color-mix(in srgb, var(--fach) 12%, var(--flaeche)); }
.fl-gruppen { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr)); gap: 10px; align-items: start; }
.fl-gruppe { min-width: 0; }
.fl-gruppe h4 { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; margin: 0 2px 5px; font-size: 14px; line-height: 1.25; }
.fl-gruppe h4 b { font-size: 19px; font-variant-numeric: tabular-nums; }
.fl-tiere { display: flex; flex-wrap: wrap; justify-content: center; gap: 0; padding: 6px 4px; border-radius: 14px; background: var(--fl-platte); }
.fl-tiere button { width: 46px; height: 54px; padding: 2px; border: 0; border-radius: 12px; background: none; }
.fl-tiere button:hover { background: color-mix(in srgb, var(--flaeche) 55%, transparent); }
.fl-tiere button[aria-pressed="true"] { background: var(--flaeche); box-shadow: inset 0 0 0 2.5px var(--fach); }
.fl-gruppe small { display: block; margin: 4px 3px 0; font-size: 12.5px; color: var(--grau); }
.fl-neu .fl-tiere button { animation: fl-rein .32s both cubic-bezier(.2, .9, .3, 1.2); }
@keyframes fl-rein { from { opacity: 0; transform: translateY(8px) scale(.6); } }
.fl-raetsel { padding: 14px; border-bottom: 1px solid var(--linie); }
.fl-raetsel p { margin: 0 0 10px; font-size: 16px; font-weight: 650; }
.fl-antw { display: flex; flex-wrap: wrap; gap: 8px; }
.fl-antw button { min-height: 44px; padding: 8px 14px; border: 1.5px solid var(--linie-stark); border-radius: 12px; background: var(--flaeche); color: var(--text); font-size: 14px; font-weight: 600; text-align: left; }
.fl-antw button.ja { border-color: var(--z-gruen); background: color-mix(in srgb, var(--z-gruen) 16%, var(--flaeche)); } .fl-antw button.nein { border-color: var(--z-rot); color: var(--grau); }
.fl-raetsel .fl-echo { margin: 10px 0 0; font-size: 14.5px; font-weight: 400; }
.fl-ausw { display: grid; gap: 9px; margin: 12px 0; }
.fl-zeile > span { display: flex; justify-content: space-between; gap: 10px; font-size: 13.5px; } .fl-zeile b { font-variant-numeric: tabular-nums; white-space: nowrap; }
.fl-balken { position: relative; height: 12px; margin-top: 3px; border-radius: 4px; background: var(--hell); }
.fl-balken i { position: absolute; inset: 0 auto 0 0; border-radius: 4px; background: var(--fach); } .fl-balken em { position: absolute; top: -3px; bottom: -3px; width: 3px; margin-left: -1.5px; border-radius: 2px; background: var(--text); box-shadow: 0 0 0 1.5px var(--flaeche); }
.fl-verh .lb-seg { display: grid; grid-template-columns: repeat(auto-fit, minmax(84px, 1fr)); }
.fl-urteil { display: flex; gap: 10px; margin: 10px 0 0; padding: 11px 13px; border-radius: 12px; background: var(--hell); font-size: 14.5px; } .fl-urteil .ic { flex: none; width: 20px; height: 20px; margin-top: 1px; color: var(--z-gruen); } .fl-urteil.nein .ic { color: var(--z-rot); }
.fl-schema { width: 100%; border-collapse: separate; border-spacing: 3px; table-layout: fixed; }
.fl-schema th, .fl-schema td { padding: 5px 2px; border-radius: 9px; text-align: center; vertical-align: middle; font: italic 600 13px/1.35 Georgia, 'Times New Roman', serif; }
.fl-schema th { background: var(--hell); } .fl-schema th small { display: block; font: 500 11.5px/1.3 Inter, system-ui, sans-serif; color: var(--grau); }
.fl-schema td { background: var(--fl-platte); color: var(--text); } .gs-dunkel .fl-schema td { color: var(--flaeche); } .fl-schema td i { display: block; width: 36px; height: 43px; margin: 0 auto; }
.fl-schema td.tot { background: none; border: 1.5px dashed var(--linie-stark); color: var(--grau); }
.fl-schema td > span, .fl-schema th > span { display: block; }
@media (max-width: 900px) { .fl-raum { grid-template-columns: minmax(0, 1fr); } .fl-eltern { border-right: 0; border-bottom: 1px solid var(--linie); } .fl-tun { max-width: 420px; margin-inline: auto; } .fl-paar { max-width: 420px; margin-inline: auto; } }
@media (max-width: 480px) { .fl-platte { padding-inline: 10px; } .fl-schema th, .fl-schema td { font-size: 12px; } .fl-schema td i { width: 29px; height: 35px; } .fl .lb-karte { padding: 14px; } }
@media (prefers-reduced-motion: reduce) { .fl-neu .fl-tiere button { animation: none; } }
`;

const GLAS = `<svg class="fl-g" viewBox="0 0 136 178" aria-hidden="true"><path class="rand" d="M34 20V32C34 40 10 42 10 58V160Q10 173 23 173H113Q126 173 126 160V58C126 42 102 40 102 32V20z" fill="var(--fl-glas)" stroke="var(--linie-stark)" stroke-width="2.500"/><path d="M12.500 152Q68 145 123.500 152V160Q123.500 170.500 113 170.500H23Q12.500 170.500 12.500 160z" fill="#dcb566"/><path d="M12.500 152Q68 145 123.500 152" fill="none" stroke="#f1d797" stroke-width="2.500"/><path d="M36 24C28 16 34 5 44 8C48 1 60 1 65 5C73 0 85 1 89 8C100 4 109 15 100 24V33Q68 38 36 33z" fill="#f4f1ea" stroke="#cfc8ba" stroke-width="1.500"/><path d="M46 14q4 6 1 12M66 11q-4 7 1 14M87 13q-5 5-1 12" fill="none" stroke="#d8d1c3" stroke-width="1.500" stroke-linecap="round"/><path d="M19 62V138" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/></svg>`;
const kursiv = (f, orte) => `<span class="fl-gt">${genotyp(f, orte).map((t) => `<span>${t}</span>`).join('; ')}</span>`;

export default (el) => labor(el, CSS, (box, ctx) => {
  let bsp = 'eins', zahlN = 100, zeigGen = false, soll = '', offen = '', raetsel = null, geloest;
  let w = null, m = null, verlauf = [], jetzt = -1, neu = false, trenn = [], zeitNeu = 0;
  box.innerHTML = `<div class="fl"><svg class="fl-defs" aria-hidden="true"><defs>${DEFS}</defs><g data-o="symbole"></g></svg>
    ${chips(BEISPIELE, bsp)}
    <div class="lb-haupt">
      <div class="lb-kopf"><div class="fl-verlauf" data-o="verlauf" role="group" aria-label="Verlauf der Kreuzungen"></div><label class="lb-schalter"><input type="checkbox" data-r="gen"> Genotyp zeigen</label>${vollKnopf()}</div>
      <div class="fl-raetsel" data-o="raetsel" hidden></div>
      <div class="fl-raum">
        <div class="fl-eltern"><div class="fl-paar" data-o="paar"></div>
          <div class="fl-tun">${seg('Zahl der Nachkommen', { 20: '20', 100: '100', 1000: '1000' }, '100')}${knopf('kreuzen', 'Kreuzen', 'haupt', 'aria-keyshortcuts="K"')}${knopf('geschwister', 'Geschwister kreuzen')}${knopf('tauschen', 'Merkmale der Eltern tauschen')}<p class="lb-klein" data-o="satz"></p></div>
        </div>
        <div class="fl-platte"><div class="fl-oben"><h3 data-o="titel"></h3><span data-o="summe"></span></div><div class="fl-trenn" data-o="trenn" role="group" aria-label="Zählen nach"></div><div class="fl-gruppen" data-o="gruppen"></div></div>
      </div>
    </div>
    <p class="fl-defs" data-o="ansage" aria-live="polite"></p>
    <div class="lb-zwei"><div class="fl-stapel"><section class="lb-karte"><h3>Zahlenverhältnis</h3><div data-o="verhaeltnis"></div><div class="fl-ausw" data-o="ausw"></div><p class="lb-klein">Welche Verteilung erwartest du?</p><div class="fl-verh">${seg('Erwartete Verteilung', Object.fromEntries(Object.keys(VERH).map((k) => [k, k])), '')}</div><div data-o="urteil" aria-live="polite"></div></section><section data-o="aufg"></section></div>
      <section class="lb-karte"><h3>Kreuzungsschema</h3><div data-o="schema"></div></section></div>
    <p class="lb-quelle">Modell mit den Orten der klassischen Genkarte: white 1,5 und Bar 57,0 (X), black 48,5 und vestigial 67,0 (Chromosom 2), ebony 70,7 (Chromosom 3). Curly liegt auf einem Balancer-Chromosom und verhindert dort das Crossing-over.</p></div>`;
  const O = Object.fromEntries($$('[data-o]', box).map((x) => [x.dataset.o, x]));
  geloest = aufgaben(O.aufg, [
    { id: 'fl-31', text: 'Züchte eine F2, die zu 3:1 passt. Zähle mindestens 100 Fliegen.', nach: 'Beide Eltern sind mischerbig. Nur ein Viertel der Nachkommen erhält zwei rezessive Allele.' },
    { id: 'fl-sohn', text: 'Finde Eltern, bei denen alle Söhne weiße und alle Töchter rote Augen haben.', nach: 'Söhne bekommen ihr X-Chromosom nur von der Mutter.' },
    { id: 'fl-co', text: 'Kreuze ein Männchen aus der F1 von „Gekoppelte Gene“ mit einem Weibchen black vestigial. Was fehlt?', nach: 'Es gibt nur zwei Gruppen. Beim Männchen der Taufliege findet kein Crossing-over statt.' },
    { id: 'fl-raetsel', text: 'Löse ein Rätsel nach mindestens einer Testkreuzung.', nach: 'Mit reinerbig rezessiven Partnern wird jedes Allel der unbekannten Fliege sichtbar.' },
  ]);

  // Jedes Aussehen kommt nur einmal als Symbol ins Dokument
  const da = new Set();
  const bild = (f) => {
    const p = phaeno(f), id = symbolId(p);
    if (!da.has(id)) { da.add(id); O.symbole.insertAdjacentHTML('beforeend', `<symbol id="${id}" viewBox="-2 0 104 120">${zeichne(p)}</symbol>`); }
    return `<svg class="fl-f" viewBox="-2 0 104 120" aria-hidden="true"><use href="#${id}"/></svg>`;
  };
  const aussehen = (p, nach = Object.keys(MERKMALE)) => {
    const t = nach.filter((k) => k !== 'sex' && p[k] !== MERKMALE[k].wild).map((k) => MERKMALE[k].text[p[k]]);
    return t.length ? t.join(', ') : nach.filter((k) => k !== 'sex').length === 1 ? MERKMALE[nach.find((k) => k !== 'sex')].text[p[nach.find((k) => k !== 'sex')]] : 'alles wie beim Wildtyp';
  };
  const gross1 = (t) => t[0].toUpperCase() + t.slice(1);
  const verdeckt = () => !!raetsel && !raetsel.fertig;
  const lage = () => verlauf[jetzt];

  function name(f) {
    if (raetsel && f === raetsel.f) return 'Unbekannte Fliege';
    return f.stamm || `Fliege aus ${f.aus}`;
  }
  function eltern() {
    const glas = (f, s) => {
      const sex = s === 'w' ? 'Weibchen' : 'Männchen', p = phaeno(f);
      return `<button type="button" class="fl-glas" data-glas="${s}" aria-expanded="${offen === s}" aria-label="${sex}: ${name(f)}, ${aussehen(p)}. Andere Fliege wählen"><span class="fl-gefaess">${GLAS}<span>${bild(f)}</span></span><small>${sex}</small><b>${name(f)}</b><small>${gross1(aussehen(p))}</small>${zeigGen && !verdeckt() ? kursiv(f) : ''}</button>`;
    };
    const wahl = offen ? `<div class="fl-wahl" role="group" aria-label="${offen === 'w' ? 'Weibchen' : 'Männchen'} aus der Zucht wählen">${raetsel && raetsel.f.s === offen ? `<button type="button" data-stamm="?"><i>${bild(raetsel.f)}</i>Unbekannt</button>` : ''}${STAEMME.map(([n, , t]) => `<button type="button" data-stamm="${n}" aria-label="${n}, ${t}"><i>${bild(stamm(offen, n))}</i>${n}</button>`).join('')}</div>` : '';
    setze(O.paar, `${glas(w, 'w')}<span class="fl-mal" aria-hidden="true">×</span>${glas(m, 'm')}${wahl}`);
    $('[data-a="geschwister"]', box).disabled = !lage();
    $('[data-a="tauschen"]', box).hidden = !(w.stamm && m.stamm && w.stamm !== m.stamm) || !!raetsel;
  }
  function verlaufZeigen() {
    setze(O.verlauf, verlauf.length ? verlauf.map((v, i) => `${i ? icon('<path d="m9 6 6 6-6 6"/>') : ''}<button type="button" data-v="${i}" ${i === jetzt ? 'aria-current="step"' : ''} aria-label="${v.name}, ${name(v.w)} mal ${name(v.m)}">${v.name}</button>`).join('') : '<button type="button" disabled>P</button>');
    const akt = $('[aria-current]', O.verlauf); if (akt) O.verlauf.scrollLeft = akt.offsetLeft - 60;
  }
  // Merkmale, in denen sich Eltern oder Nachkommen unterscheiden
  const verschieden = (l) => Object.keys(MERKMALE).filter((k) => k === 'sex' || new Set(l.kinder.map((f) => f.p[k])).size > 1);
  function gruppen(l) {
    const g = new Map();
    for (const f of l.kinder) { const k = trenn.map((t) => f.p[t]).join('|'); if (!g.has(k)) g.set(k, []); g.get(k).push(f); }
    const wild = (p) => trenn.reduce((a, t) => a + (t === 'sex' ? (p.sex === 'm' ? 0.1 : 0) : p[t] === MERKMALE[t].wild ? 0 : 1), 0);
    return [...g.values()].sort((a, b) => wild(a[0].p) - wild(b[0].p) || b.length - a.length).map((x) => ({ f: x, name: (() => { const p = x[0].p, o = trenn.filter((t) => t !== 'sex'), s = trenn.includes('sex') ? MERKMALE.sex.text[p.sex] : ''; const a = o.length ? aussehen(p, o) : ''; return s && a ? `${s}, ${a}` : s || (a ? gross1(a) : `Alle Fliegen: ${aussehen(p)}`); })() }));
  }
  function platte() {
    const l = lage();
    if (!l) { O.titel.textContent = 'Nachkommen'; O.summe.textContent = 'Noch keine Kreuzung'; setze(O.trenn, ''); setze(O.gruppen, '<p class="lb-klein">Wähle den Partner und kreuze. Hier erscheinen die Nachkommen.</p>'); return; }
    const alle = verschieden(l), g = gruppen(l), nW = l.kinder.filter((f) => f.s === 'w').length;
    O.titel.textContent = `Nachkommen: ${l.name}`;
    O.summe.textContent = `${de(nW)} Weibchen, ${de(l.kinder.length - nW)} Männchen${l.tot ? `, ${de(l.tot)} ${l.tot === 1 ? 'Embryo' : 'Embryonen'} abgestorben` : ''}`;
    setze(O.trenn, alle.map((k) => `<button type="button" data-trenn="${k}" aria-pressed="${trenn.includes(k)}">${MERKMALE[k].name}</button>`).join(''));
    let nr = 0;
    setze(O.gruppen, g.map((x, i) => {
      const n = x.f.length, platz = Math.min(n, Math.max(g.length > 6 ? 5 : 10, Math.round((n / l.kinder.length) * (g.length > 2 ? 46 : 48))));
      // Auswahl mit beiden Geschlechtern im echten Anteil, Weibchen zuerst
      const wb = x.f.filter((f) => f.s === 'w'), mn = x.f.filter((f) => f.s === 'm'), a = Math.min(wb.length, Math.max(wb.length ? 1 : 0, platz - mn.length, Math.round((platz * wb.length) / n))), zeig = [...wb.slice(0, a), ...mn.slice(0, platz - a)];
      return `<section class="fl-gruppe" aria-label="${x.name}, ${n}"><h4><span>${x.name}</span><b>${de(n)}</b></h4><div class="fl-tiere" data-g="${i}">${zeig.map((f, j) => `<button type="button" data-kind="${f.nr}" tabindex="${j ? -1 : 0}" aria-pressed="${f === w || f === m}" aria-label="${MERKMALE.sex.text[f.s]}, ${aussehen(f.p)}${zeigGen && !verdeckt() ? ', ' + genotyp(f).join('; ') : ''}" ${zeigGen && !verdeckt() ? `title="${genotyp(f).join('; ')}"` : ''} style="animation-delay:${Math.min(600, nr++ * 9)}ms">${bild(f)}</button>`).join('')}</div>${platz < n ? `<small>${de(platz)} von ${de(n)} gezeichnet</small>` : ''}${zeigGen && !verdeckt() ? genListe(x.f) : ''}</section>`;
    }).join(''));
    O.gruppen.classList.toggle('fl-neu', neu && !ctx.ruhig);
  }
  function genListe(l) {
    const z = new Map(); for (const f of l) { const k = genotyp(f).join('; '); z.set(k, (z.get(k) || 0) + 1); }
    const s = [...z].sort((a, b) => b[1] - a[1]), rest = s.slice(4).reduce((a, x) => a + x[1], 0);
    return `<small>${s.slice(0, 4).map(([k, n]) => `<span class="fl-gt">${k.split('; ').map((t) => `<span>${t}</span>`).join('; ')} <span style="font-style:normal">(${de(n)})</span></span>`).join('')}${rest ? `und ${de(rest)} mit anderen Genotypen` : ''}</small>`;
  }
  function auswertung() {
    const l = lage(); setzeSeg(box, 'Erwartete Verteilung', soll);
    if (!l) { setze(O.verhaeltnis, '<p class="lb-klein">Erst kreuzen, dann zählen.</p>'); setze(O.ausw, ''); setze(O.urteil, ''); return; }
    const g = gruppen(l), n = l.kinder.length, z = g.map((x) => x.f.length), klein = Math.min(...z);
    const teile = soll ? VERH[soll] : null, chi = teile && chiQuadrat(z, teile);
    const sort = [...z].sort((a, b) => b - a), rang = new Map(); g.forEach((x, i) => { let r = sort.indexOf(z[i]); while ([...rang.values()].includes(r)) r++; rang.set(i, r); });
    setze(O.verhaeltnis, g.length > 1 ? `<p style="margin:0"><b>${z.map((x) => de(x)).join(' : ')}</b><br>Das ist etwa ${z.map((x) => de(Math.round((x / klein) * 10) / 10)).join(' : ')}.${g.length === 4 ? ` Die zwei kleinsten Gruppen machen zusammen ${de(Math.round(((sort[2] + sort[3]) / n) * 1000) / 10)} % aus.` : ''}</p>` : '<p style="margin:0">Alle Nachkommen gehören zur selben Gruppe.</p>');
    setze(O.ausw, g.map((x, i) => `<div class="fl-zeile"><span><span>${x.name}</span><b>${de(z[i])}${chi ? ` <span style="font-weight:400;color:var(--grau)">erwartet ${de(Math.round(chi.soll[rang.get(i)]))}</span>` : ''}</b></span><div class="fl-balken"><i style="width:${(z[i] / n) * 100}%"></i>${chi ? `<em style="left:${(chi.soll[rang.get(i)] / n) * 100}%"></em>` : ''}</div></div>`).join(''));
    let u = '';
    if (teile && !chi) u = `<p class="fl-urteil nein">${icon('warnung')}<span>Du zählst ${g.length} Gruppen, ${soll} hat aber nur ${teile.length}. Wähle oben bei den Nachkommen weniger Merkmale.</span></p>`;
    else if (chi) {
      const fehlt = teile.length - g.length, c = `Chi-Quadrat ist ${de(Math.round(chi.chi * 100) / 100)}, die Grenze liegt bei ${de(Math.round(chi.grenze * 100) / 100)}.`;
      u = `<p class="fl-urteil ${chi.passt ? '' : 'nein'}">${icon(chi.passt ? 'ok' : 'zu')}<span><b>${soll} ${chi.passt ? 'passt' : 'passt nicht'}.</b> ${fehlt > 0 ? `${fehlt === 1 ? 'Eine Gruppe fehlt' : fehlt === 2 ? 'Zwei Gruppen fehlen' : 'Drei Gruppen fehlen'}. ` : ''}${chi.passt ? 'Die Abweichung ist gut durch Zufall erklärbar.' : `Eine so große Abweichung entsteht durch Zufall in weniger als ${chi.klar ? '1' : '5'} % der Fälle.`} ${c}${chi.wenig ? ' Es sind aber zu wenige Fliegen für ein sicheres Urteil.' : ''}</span></p>`;
      if (soll === '3:1' && chi.passt && n >= 100 && g.length === 2 && !raetsel) geloest('fl-31');
    }
    setze(O.urteil, u);
  }
  function schema() {
    const l = lage();
    if (verdeckt()) return setze(O.schema, '<p class="lb-klein">Das Schema erscheint, sobald du das Rätsel gelöst hast.</p>');
    if (!l) return setze(O.schema, '');
    const an = trenn.length ? trenn : ['auge'], orte = ORTE.flat().map((o) => o.id).filter((id) => an.some((k) => MERKMALE[k].orte.includes(id)) && (zahl(l.w, id) || zahl(l.m, id)));
    const x = an.includes('sex') || orte.some((o) => ORTE[0].some((y) => y.id === o));
    if (!orte.length && !x) return setze(O.schema, '<p class="lb-klein">Bei diesen Eltern gibt es kein Merkmal, das sich unterscheidet.</p>');
    const a = keimzellen(l.w, orte, x), b = keimzellen(l.m, orte, x);
    if (a.length > 4 || b.length > 4) return setze(O.schema, '<p class="lb-klein">Wähle bei den Nachkommen weniger Merkmale, dann passt das Schema auf die Seite.</p>');
    const id = (h, c) => (h === null ? 'Y' : ORTE[c].map((o, i) => (orte.includes(o.id) ? (h[i] ? o.id : '+') : '')).filter(Boolean).join(' ') || 'X');
    const zelle = (g) => g.c.map((h, c) => (h === undefined ? '' : `<span>${id(h, c)}</span>`)).join(''), leer = (c) => ORTE[c].map(() => 0);
    const teil = (y) => `<small>${de(Math.round(y.p * 1000) / 10)} %</small>`;
    const kopf = (y, s) => `<th scope="${s}">${zelle(y)}${teil(y)}</th>`;
    const kindVon = (p, q) => { const c = p.c.map((h, i) => [h || leer(i), q.c[i] === undefined ? leer(i) : q.c[i]]); return { s: c[0][1] ? 'w' : 'm', c }; };
    setze(O.schema, `<table class="fl-schema"><caption class="lb-klein" style="caption-side:bottom;text-align:left">Links stehen die Eizellen, oben die Spermien. Das Pluszeichen steht für das Wildtyp-Allel.</caption><thead><tr><th scope="col"><small>Ei / Spermium</small></th>${b.map((q) => kopf(q, 'col')).join('')}</tr></thead><tbody>${a.map((p) => `<tr>${kopf(p, 'row')}${b.map((q) => { const k = kindVon(p, q), t = !lebt(k), gt = p.c.map((h, c) => (h === undefined && q.c[c] === undefined ? '' : `<span>${id(h, c)}/${id(q.c[c], c)}</span>`)).join(''); return `<td class="${t ? 'tot' : ''}">${t ? '<small>stirbt früh ab</small>' : `<i>${bild(k)}</i>`}${gt}</td>`; }).join('')}</tr>`).join('')}</tbody></table>`);
  }
  function raetselZeigen() {
    O.raetsel.hidden = !raetsel; if (!raetsel) return;
    const r = raetsel;
    setze(O.raetsel, `<p>${r.frage}</p><div class="fl-antw">${Object.entries(r.antw).map(([k, t]) => `<button type="button" data-antw="${k}" class="${r.fertig && k === r.k ? 'ja' : r.falsch.has(k) ? 'nein' : ''}" ${r.fertig || r.falsch.has(k) ? 'disabled' : ''}>${t}</button>`).join('')}</div><p class="fl-echo" role="status" ${r.echo ? '' : 'hidden'}>${r.echo || ''}</p>${r.fertig ? `<div style="margin-top:10px">${knopf('neuraetsel', 'Neues Rätsel', 'haupt')}</div>` : ''}`);
  }
  function alles() {
    const a = document.activeElement, merk = box.contains(a) && ['glas', 'v', 'trenn', 'antw'].map((k) => (a.dataset[k] !== undefined ? `[data-${k}="${a.dataset[k]}"]` : '')).find(Boolean);
    $('[data-r="gen"]', box).disabled = verdeckt(); $('[data-r="gen"]', box).checked = zeigGen && !verdeckt();
    raetselZeigen(); eltern(); verlaufZeigen(); platte(); auswertung(); schema();
    if (merk && !box.contains(document.activeElement)) $(merk, box)?.focus({ preventScroll: true });
    neu = false;
  }

  function benenne() {
    if (w.gen === m.gen) return `F${w.gen + 1}`;
    const p = w.gen < m.gen ? w : m, k = w.gen < m.gen ? m : w;
    return p.gen === 0 && k.aus === 'F1' && genotyp(p).length ? 'Rückkreuzung' : 'Kreuzung';
  }
  function kreuzen() {
    const { kinder, tot } = kreuze(w, m, zahlN); let nm = benenne();
    const n = verlauf.filter((v, i) => i <= jetzt && v.basis === nm).length, basis = nm; if (n) nm += ` (${n + 1})`;
    const gen = Math.max(w.gen, m.gen) + 1;
    kinder.forEach((f, i) => { f.p = phaeno(f); f.nr = i; f.gen = gen; f.aus = nm; });
    verlauf = [...verlauf.slice(0, jetzt + 1), { w, m, kinder, tot, name: nm, basis }].slice(-12); jetzt = verlauf.length - 1; neu = true; offen = '';
    const alt = trenn, v = verschieden(lage()).filter((k) => k !== 'sex');
    trenn = bsp === 'sex' || (raetsel && alt.includes('sex')) || (alt.length && alt.includes('sex')) ? [...v, 'sex'] : v;
    if (raetsel) raetsel.versuche++;
    alles(); clearTimeout(zeitNeu); zeitNeu = setTimeout(() => O.gruppen.classList.remove('fl-neu'), 1100);
    O.ansage.textContent = `${nm}: ${gruppen(lage()).map((x) => `${x.f.length} ${x.name}`).join(', ')}`;
    if (raetsel) return;
    const s = kinder.filter((f) => f.s === 'm'), t = kinder.filter((f) => f.s === 'w');
    if (s.length && t.length && s.every((f) => f.p.auge === 'weiss') && t.every((f) => f.p.auge === 'rot') && !(bsp === 'sex' && verlauf.length === 1 && erste)) geloest('fl-sohn');
    if (zahl(m, 'b') === 1 && zahl(m, 'vg') === 1 && genotyp(m, ['b', 'vg'])[0] === 'b vg/+ +' && zahl(w, 'b') === 2 && zahl(w, 'vg') === 2) geloest('fl-co');
  }
  let erste = true;
  function geschwister() {
    const l = lage(); if (!l) return;
    const a = l.kinder.filter((f) => f.s === 'w'), b = l.kinder.filter((f) => f.s === 'm');
    if (!a.length || !b.length) return;
    w = zufall(a); m = zufall(b); kreuzen();
  }
  function neuesRaetsel() {
    let r; do r = RAETSEL[Math.floor(Math.random() * RAETSEL.length)]; while (r === raetsel?.quelle);
    raetsel = { ...r(), quelle: r, falsch: new Set(), versuche: 0 }; raetsel.f.gen = 0; trenn = [];
    w = raetsel.f.s === 'w' ? raetsel.f : stamm('w', 'Wildtyp'); m = raetsel.f.s === 'm' ? raetsel.f : stamm('m', 'Wildtyp');
    verlauf = []; jetzt = -1; offen = ''; zeigGen = false; soll = ''; O.satz.textContent = 'Tippe auf das andere Glas und wähle einen Partner.'; alles();
  }
  function lade(k) {
    const b = BEISPIELE[k]; bsp = k; setzeChip(box, k); trenn = []; soll = ''; offen = '';
    if (k === 'raetsel') return neuesRaetsel();
    raetsel = null; verlauf = []; jetzt = -1; erste = true; w = stamm('w', b.p[0]); m = stamm('m', b.p[1]); O.satz.textContent = b.satz; kreuzen(); erste = false;
    if (b.test) { w = lage().kinder.find((f) => f.s === 'w') || w; m = stamm('m', b.test); kreuzen(); }
  }
  function antwort(k) {
    const r = raetsel; if (!r || r.fertig) return;
    if (!r.versuche) r.echo = `Kreuze die Fliege zuerst. ${r.tipp}`;
    else if (k === r.k) { r.fertig = true; r.echo = `<b>Richtig.</b> ${r.weil} Genotyp: ${kursiv(r.f).replace('fl-gt"', 'fl-gt" style="display:inline"')}`; geloest('fl-raetsel'); }
    else { r.falsch.add(k); r.echo = `<b>Das stimmt nicht.</b> ${r.tipp}`; }
    alles();
  }

  const klick = (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
    if (d.bsp) return lade(d.bsp);
    if (d.glas) { offen = offen === d.glas ? '' : d.glas; return eltern(), $(`[data-glas="${d.glas}"]`, box)?.focus({ preventScroll: true }); }
    if (d.stamm) { const s = offen, f = d.stamm === '?' ? raetsel.f : stamm(s, d.stamm); if (s === 'w') w = f; else m = f; offen = ''; markiere(); return $(`[data-glas="${s}"]`, box).focus({ preventScroll: true }); }
    if (d.kind) {
      const f = lage().kinder[+d.kind]; if (f.s === 'w') w = f; else m = f; markiere();
      O.ansage.textContent = `${MERKMALE.sex.text[f.s]} gewählt: ${aussehen(f.p)}`; return;
    }
    if (d.v) { jetzt = +d.v; const l = lage(); w = l.w; m = l.m; offen = ''; const v = verschieden(l), sx = trenn.includes('sex'); trenn = v.filter((k) => k !== 'sex' || sx); return alles(); }
    if (d.trenn) { trenn = Object.keys(MERKMALE).filter((k) => (k === d.trenn ? !trenn.includes(k) : trenn.includes(k))); return alles(); }
    if (d.antw) return antwort(d.antw);
    if (d.a === 'kreuzen') return kreuzen();
    if (d.a === 'geschwister') return geschwister();
    if (d.a === 'tauschen') { const a = w.stamm; w = stamm('w', m.stamm); m = stamm('m', a); return markiere(); }
    if (d.a === 'neuraetsel') return neuesRaetsel();
    const s = b.closest('[data-seg]'); if (!s) return;
    if (s.dataset.seg === 'Zahl der Nachkommen') { zahlN = +d.k; setzeSeg(box, 'Zahl der Nachkommen', d.k); } else { soll = soll === d.k ? '' : d.k; auswertung(); }
  };
  function markiere() { eltern(); for (const b of $$('[data-kind]', O.gruppen)) { const f = lage().kinder[+b.dataset.kind]; b.setAttribute('aria-pressed', f === w || f === m); } }
  // Pfeiltasten wandern durch die Fliegen einer Gruppe und durch Auswahlleisten
  const pfeil = (e) => {
    if (e.key === 'Escape' && offen) { const g = offen; e.preventDefault(); e.stopPropagation(); offen = ''; eltern(); $(`[data-glas="${g}"]`, box).focus({ preventScroll: true }); return; }
    const r = e.target.closest?.('.fl-tiere, .lb-seg'), dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!r || !dir) return;
    const l = $$('button', r), z = l[(l.indexOf(e.target.closest('button')) + dir + l.length) % l.length]; e.preventDefault(); e.stopPropagation();
    if (r.matches('.fl-tiere')) { for (const b of l) b.tabIndex = b === z ? 0 : -1; z.focus(); } else { z.focus(); z.click(); }
  };
  const schalter = (e) => { if (e.target.dataset.r === 'gen') { zeigGen = e.target.checked; alles(); } };
  box.addEventListener('click', klick); box.addEventListener('keydown', pfeil); box.addEventListener('change', schalter);
  lade('eins');
  return { taste: (e) => (e.key === 'k' || e.key === 'K' ? (kreuzen(), true) : false), weg: () => { clearTimeout(zeitNeu); verlauf = []; box.removeEventListener('click', klick); box.removeEventListener('keydown', pfeil); box.removeEventListener('change', schalter); } };
});
