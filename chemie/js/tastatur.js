// Tastaturen der Chemie für die gemeinsame Bildschirmtastatur (gemeinsam/tastatur.js, „belege“).
// formel: Handy mit häufigen Elementen und Ziffern, ab Tablet ist die Tastatur selbst das Periodensystem; die Lücke oben nimmt Ziffern und Ladungen auf.
// gleichung: dasselbe mit Pfeil und Plus. anzahl: nur Ziffern in zwei Reihen, damit die Gleichung sichtbar bleibt.
import { ELEMENTE, element } from './kern/elemente.js';
import { loeschLaenge } from './kern/schreiben.js';

const m = (n, w = 1) => (w > 1 ? `{m:${n}:${w}}` : `{m:${n}}`);
const leer = (w = 1) => `{halb:${w}}`;

// Langes Drücken: Elemente derselben Gruppe oder Reihe
const VERWANDT = { H: 'H He', C: 'C Si Sn Pb', N: 'N As', O: 'O Se', S: 'S Se', Na: 'Na Li K Rb Cs', K: 'K Rb Cs Li', Mg: 'Mg Be Ca Sr Ba', Ca: 'Ca Sr Ba Ra', Al: 'Al Ga B', P: 'P As Sb', Cl: 'Cl F Br I', Br: 'Br I F', Fe: 'Fe Mn Co Ni Cr', Cu: 'Cu Ag Au', Ag: 'Ag Au Hg Pt', Zn: 'Zn Cd Hg' };
const tasten = Object.fromEntries(ELEMENTE.map((e) => [e.symbol, { text: e.symbol, ein: e.symbol, art: 'e', klasse: `lpt-el lpt-el-${e.art}`, ecke: e.z, vorschau: true, ansage: e.name, v: VERWANDT[e.symbol] }]));
Object.assign(tasten, {
  plusI: { html: '□<sup>+</sup>', ein: '⁺', art: 'o', klasse: 'lpt-lad', v: 'plusI plusII plusIII plusIV', ansage: 'Ladung plus' },
  plusII: { html: '□<sup>2+</sup>', ein: '²⁺', art: 'o', klasse: 'lpt-lad', ansage: 'Ladung zwei plus' },
  plusIII: { html: '□<sup>3+</sup>', ein: '³⁺', art: 'o', klasse: 'lpt-lad', ansage: 'Ladung drei plus' },
  plusIV: { html: '□<sup>4+</sup>', ein: '⁴⁺', art: 'o', klasse: 'lpt-lad', ansage: 'Ladung vier plus' },
  minusI: { html: '□<sup>−</sup>', ein: '⁻', art: 'o', klasse: 'lpt-lad', v: 'minusI minusII minusIII', ansage: 'Ladung minus' },
  minusII: { html: '□<sup>2−</sup>', ein: '²⁻', art: 'o', klasse: 'lpt-lad', ansage: 'Ladung zwei minus' },
  minusIII: { html: '□<sup>3−</sup>', ein: '³⁻', art: 'o', klasse: 'lpt-lad', ansage: 'Ladung drei minus' },
  auf: { text: '(', ein: '(', art: 'o', v: 'auf eckauf' }, zu: { text: ')', ein: ')', art: 'o', v: 'zu eckzu malpunkt' },
  eckauf: { text: '[', ein: '[', art: 'o' }, eckzu: { text: ']', ein: ']', art: 'o' }, malpunkt: { text: '·', ein: '·', art: 'o', ansage: 'Malpunkt, etwa für Kristallwasser' },
  hydroxy: { text: 'OH', ein: 'OH', art: 'o' }, methyl: { html: 'CH<sub>3</sub>', ein: 'CH₃', art: 'o', ansage: 'CH3' }, methylen: { html: 'CH<sub>2</sub>', ein: 'CH₂', art: 'o', ansage: 'CH2' }, carboxy: { text: 'COOH', ein: 'COOH', art: 'o' },
  pfeil: { text: '→', ein: ' → ', art: 'v', v: 'pfeil umkehr', ansage: 'Reaktionspfeil' }, umkehr: { text: '⇌', ein: ' ⇌ ', art: 'v', ansage: 'Gleichgewichtspfeil' },
  und: { text: '+', ein: ' + ', art: 'v', ansage: 'plus, nächster Stoff' }, elektron: { html: 'e<sup>−</sup>', ein: 'e⁻', art: 'o', ansage: 'Elektron' },
});

// Eine Periode des Periodensystems; zwischen Gruppe 2 und 13 stehen in den ersten drei Perioden die Werkzeuge
const periode = (p, von, bis) => { const r = []; for (let g = von; g <= bis; g++) { const e = ELEMENTE.find((x) => x.periode === p && x.gruppe === g) || (p === 6 && g === 3 ? element('La') : null); r.push(e ? m(e.symbol) : leer()); } return r.join(' '); };
const pse = (oben) => [
  `${m('H')} ${oben} ${m('He')}`,
  `${periode(2, 1, 2)} 1 2 3 4 5 6 7 8 9 0 ${periode(2, 13, 18)}`,
  `${periode(3, 1, 2)} ${['auf', 'zu', 'eckauf', 'eckzu', 'plusI', 'plusII', 'plusIII', 'minusI', 'minusII', 'minusIII'].map((x) => m(x)).join(' ')} ${periode(3, 13, 18)}`,
  ...[4, 5, 6].map((p) => periode(p, 1, 18)),
];
const handy = [
  'H C N O S'.split(' ').map((x) => m(x)).join(' ') + ' 1 2 3 {del}',
  'Na Mg Al P Cl'.split(' ').map((x) => m(x)).join(' ') + ` 4 5 6 ${m('auf')}`,
  'K Ca Fe Cu Zn'.split(' ').map((x) => m(x)).join(' ') + ` 7 8 9 ${m('zu')}`,
  `{zu:pse:3} ${m('Ag')} ${m('Br')} ${m('plusI')} 0 ${m('minusI')} {enter}`,
];
const PSE_BILD = '<svg viewBox="0 0 36 20" style="width:34px;height:19px;fill:currentColor;stroke:none" aria-hidden="true"><path d="M1 1h3v3H1zM32 1h3v3h-3zM1 5h7v3H1zM23 5h12v3H23zM1 9h7v3H1zM23 9h12v3H23zM1 13h34v3H1zM1 17h34v3H1z"/></svg>';

const ebenen = {
  formel: { name: 'Formel', taste: '123', raster: 9, reihen: handy, max: 640, loeschen: loeschLaenge,
    breit: { raster: 18, max: 1240, reihen: pse(`${m('hydroxy')} ${m('methylen')} ${m('methyl')} ${m('carboxy', 2)} ${m('malpunkt')} ${leer(2)} {pfeile:3} {del:2} {enter:3}`) } },
  gleichung: { name: 'Gleichung', raster: 9, max: 640, loeschen: loeschLaenge,
    reihen: [`${m('und', 2)} ${m('pfeil', 2)} ${m('umkehr')} ${m('elektron')} {pfeile:3}`, ...handy],
    breit: { raster: 18, max: 1240, reihen: pse(`${m('und', 3)} ${m('pfeil', 3)} ${m('umkehr')} ${m('elektron')} ${m('malpunkt')} {pfeile:3} {del:2} {enter:2}`) } },
  pse: { name: 'Periodensystem', taste: PSE_BILD, raster: 8, max: 640, zurueck: true,
    reihen: [`${m('H')} {zu:neben:3} {zu:zurueck:2} {del} ${m('He')}`, ...[2, 3, 4, 5, 6].map((p) => `${periode(p, 1, 2)} ${periode(p, 13, 18)}`)] },
  neben: { name: 'Nebengruppen', taste: 'Nebengruppen', raster: 10, max: 640, zurueck: true,
    reihen: [...[4, 5, 6].map((p) => periode(p, 3, 12)), '{zu:pse:4} {zu:zurueck:3} {del:3}'] },
  zurueck: { name: 'Zurück zu den Zahlen', taste: '123' , reihen: [] },
  anzahl: { name: 'Anzahl', raster: 6, max: 560, hoehe: 1.12, leiste: false, reihen: ['1 2 3 4 5 {del}', '6 7 8 9 0 {enter}'] },
};

export function anmelden() {
  window.Bildschirmtastatur?.belege?.({ ebenen, tasten });
  const a = document.getElementById('ansicht'); if (a) a.dataset.tastaturZeile = '₂ ₃ ₄ ⁺ ⁻ ²⁺ ²⁻ → ⇌'; // offene Antworten
}
