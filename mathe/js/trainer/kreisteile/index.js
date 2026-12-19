// Trainer: Kreisbogen und Kreisausschnitt – Umfang, Fläche, Bogenlänge, Ausschnittsfläche, Rückwärtsrechnen

import { wahl, zufall, dezTex, artZweig } from '../gemeinsam.js';
import { zahlSchritt, folge } from '../funktionsklassen/gemeinsam.js';
import { auf, strecke, kreisLinie, bogenLinie, winkel, winkelText, zahl, BLAU, ROT, GRUEN, DUNKEL, GRAU } from '../kreis/skizze.js';

export const titel = 'Kreisbogen und Kreisausschnitt';
export const stufen = ['leicht', 'mittel', 'schwer'];

const P = Math.PI, R = 4, M = [0, 0];
const WINKEL = [30, 36, 40, 45, 60, 72, 90, 120, 135, 144, 150];
const pi = (k) => (Math.abs(k - 1) < 1e-9 ? '\\pi' : `${dezTex(k, 3)}\\pi`);
const piText = (k) => (Math.abs(k - 1) < 1e-9 ? 'π' : `${zahl(k, 3)}π`);
const nae = (v) => dezTex(v, 2);
const cm = '\\text{ cm}', cm2 = '\\text{ cm}^2';
const RUND = 'Ergebnisse auf zwei Nachkommastellen (oder exakt mit \\(\\pi\\)).';

// Skizze: Ausschnitt oben, Beschriftung von r, α, b und A je nach Stand
function skizze(al, beschr) {
  const von = 90 - al / 2, bis = 90 + al / 2, E1 = auf(R, von), E2 = auf(R, bis);
  const bogenPkte = Array.from({ length: 41 }, (_, i) => auf(R, von + (al * i) / 40));
  return (gez) => {
    const t = (k) => beschr[k](gez);
    const texte = [{ ...winkelText(M, E1, E2, t('a').text, t('a').farbe, al < 50 ? 1.6 : 1.05) }];
    const bp = auf(R + 0.6, 90);
    texte.push({ x: bp[0], y: bp[1], text: t('b').text, farbe: t('b').farbe, size: 13 });
    const rm = auf(R / 2, von - 4);
    texte.push({ x: rm[0] + 0.35, y: rm[1] - 0.35, text: t('r').text, farbe: t('r').farbe, size: 13 });
    const am = auf(R * 0.68, 90);
    if (al >= 60) texte.push({ x: am[0], y: am[1], text: t('A').text, farbe: t('A').farbe, size: 13 });
    else { const aa = auf(R + 0.6, bis + 22); texte.push({ x: aa[0], y: aa[1], text: t('A').text, farbe: t('A').farbe, size: 13 }); }
    return {
      raster: false, funktionen: [],
      polygone: [kreisLinie(R, M, '#cbd5e1'), { punkte: [M, ...bogenPkte], farbe: BLAU, fuellen: true, breite: 2 }, ...bogenLinie(R, von, bis, M, t('b').farbe, 3.2), strecke(M, E1, DUNKEL), strecke(M, E2, DUNKEL)],
      boegen: [winkel(M, E1, E2, t('a').farbe, al === 90 && false, 22)],
      texte, punkte: [{ x: 0, y: 0, farbe: DUNKEL, r: 3.5 }],
    };
  };
}
// Beschriftung: gegeben (blau), gesucht (rot ?), gelöst (grün)
const lab = (txt, schritt) => (gez) => (!schritt ? { text: txt, farbe: BLAU } : gez.has(schritt) ? { text: txt, farbe: GRUEN } : { text: `${txt.split(' = ')[0]} = ?`, farbe: ROT });
const leer = (txt) => () => ({ text: txt, farbe: GRAU });

function aufgabe({ text, tex, al, beschr, schritte }) {
  const bild = skizze(al, beschr), gez = new Set();
  const a = folge({ text: `${text} ${RUND}`, tex, schritte, grafik: { ...bild(gez), mitte: { x: 0, y: 1.2 }, einheiten: { x: 11, y: 9.5 } } });
  a.nachSchritt = (sid) => { gez.add(sid); const b = bild(gez); return { polygone: b.polygone, boegen: b.boegen, texte: b.texte }; };
  return a;
}

const bSchritt = (r, al, id = 'b') => zahlSchritt({ id, titel: 'Bogenlänge', frage: 'Wie lang ist der Kreisbogen \\(b\\)?', felder: [{ label: 'b \\approx', soll: (al / 360) * 2 * P * r, nach: cm }],
  tipps: ['\\(b = \\frac{\\alpha}{360^\\circ} \\cdot 2\\pi r\\)'], loesung: `\\(b = \\frac{${al}}{360} \\cdot 2\\pi \\cdot ${r} = ${pi((al * r) / 180)} \\approx ${nae((al / 360) * 2 * P * r)}${cm}\\)`,
  falsch: [{ werte: [(al / 360) * P * r * r], hinweis: 'Das ist die Fläche des Ausschnitts. Bogen: Anteil vom Umfang \\(2\\pi r\\).' }, { werte: [2 * P * r], hinweis: 'Das ist der ganze Umfang – noch mit dem Anteil \\(\\frac{\\alpha}{360^\\circ}\\) multiplizieren.' }] });
const aSchritt = (r, al, id = 'A') => zahlSchritt({ id, titel: 'Fläche des Ausschnitts', frage: 'Wie groß ist die Fläche \\(A\\) des Kreisausschnitts?', felder: [{ label: 'A \\approx', soll: (al / 360) * P * r * r, nach: cm2 }],
  tipps: ['\\(A = \\frac{\\alpha}{360^\\circ} \\cdot \\pi r^2\\)'], loesung: `\\(A = \\frac{${al}}{360} \\cdot \\pi \\cdot ${r}^2 = ${pi((al * r * r) / 360)} \\approx ${nae((al / 360) * P * r * r)}${cm2}\\)`,
  falsch: [{ werte: [P * r * r], hinweis: 'Das ist die ganze Kreisfläche – noch mit dem Anteil \\(\\frac{\\alpha}{360^\\circ}\\) multiplizieren.' }, { werte: [(al / 360) * 2 * P * r], hinweis: 'Das ist der Bogen. Fläche: Anteil von \\(\\pi r^2\\).' }] });

function leicht() {
  const r = zufall(2, 12), al = wahl(WINKEL), b = (al / 360) * 2 * P * r, A = (al / 360) * P * r * r;
  return aufgabe({
    text: 'Gegeben ist ein Kreisausschnitt.', tex: [`r = ${r}\\,\\text{cm}`, `\\alpha = ${al}^\\circ`], al,
    beschr: { r: lab(`r = ${r} cm`), a: lab(`α = ${al}°`), b: lab(`b = ${zahl(b)} cm`, 'b'), A: lab(`A = ${zahl(A)} cm²`, 'A') },
    schritte: [
      zahlSchritt({ id: 'q', titel: 'Anteil am Vollkreis', frage: 'Welcher Anteil des ganzen Kreises ist der Ausschnitt? (als Bruch, z. B. 1/6)', felder: [{ label: '\\frac{\\alpha}{360^\\circ} =', soll: al / 360 }], tol: 0.001, tipps: ['Der Vollkreis hat \\(360^\\circ\\).'], loesung: `\\(\\frac{${al}^\\circ}{360^\\circ} = ${(() => { let z = al, n = 360; const gg = (a, b) => (b ? gg(b, a % b) : a); const k = gg(z, n); z /= k; n /= k; return `\\frac{${z}}{${n}}`; })()}\\)`, falsch: [{ werte: [360 / al], hinweis: 'Umgekehrt: Winkel durch \\(360^\\circ\\).' }] }),
      bSchritt(r, al), aSchritt(r, al),
    ],
  });
}

function mittel() {
  const r = zufall(2, 12), al = wahl(WINKEL), b = (al / 360) * 2 * P * r, A = (al / 360) * P * r * r, mitD = Math.random() < 0.5;
  return aufgabe({
    text: mitD ? `Ein Kreisausschnitt stammt aus einem Kreis mit dem Durchmesser ${2 * r} cm.` : 'Gegeben ist ein Kreisausschnitt.', tex: [mitD ? `d = ${2 * r}\\,\\text{cm}` : `r = ${r}\\,\\text{cm}`, `\\alpha = ${al}^\\circ`], al,
    beschr: { r: mitD ? lab(`r = ${r} cm`, 'b') : lab(`r = ${r} cm`), a: lab(`α = ${al}°`), b: lab(`b = ${zahl(b)} cm`, 'b'), A: lab(`A = ${zahl(A)} cm²`, 'A') },
    schritte: [
      { ...bSchritt(r, al), tipps: [...(mitD ? ['Erst den Radius: \\(r = \\frac{d}{2}\\).'] : []), '\\(b = \\frac{\\alpha}{360^\\circ} \\cdot 2\\pi r\\)'] },
      aSchritt(r, al),
      zahlSchritt({ id: 'u', titel: 'Umfang des Ausschnitts', frage: 'Wie lang ist der Rand des Kreisausschnitts (Bogen und zwei Radien)?', felder: [{ label: 'u \\approx', soll: b + 2 * r, nach: cm }], tipps: ['\\(u = b + 2r\\)'], loesung: `\\(u = ${nae(b)} + 2 \\cdot ${r} \\approx ${nae(b + 2 * r)}${cm}\\)`, falsch: [{ werte: [b + r], hinweis: 'Der Rand hat zwei Radien.' }, { werte: [b], hinweis: 'Die beiden Radien gehören auch zum Rand.' }] }),
    ],
  });
}

function schwer() {
  const art = wahl(['winkel', 'radius', 'beides']);
  let r, al;
  do { r = zufall(2, 12); al = wahl(WINKEL); } while (!Number.isInteger((al * r * 10) / 180));
  const kb = (al * r) / 180, kA = (al * r * r) / 360, b = kb * P, A = kA * P;
  if (art === 'winkel') {
    return aufgabe({
      text: `Ein Kreisbogen ist \\(${pi(kb)}\\) cm lang, der Radius beträgt ${r} cm.`, tex: [`r = ${r}\\,\\text{cm}`, `b = ${pi(kb)}\\,\\text{cm}`], al,
      beschr: { r: lab(`r = ${r} cm`), a: lab(`α = ${al}°`, 'a'), b: lab(`b = ${piText(kb)} cm`), A: lab(`A = ${zahl(A)} cm²`, 'A') },
      schritte: [
        zahlSchritt({ id: 'a', titel: 'Mittelpunktswinkel', frage: 'Wie groß ist der Mittelpunktswinkel \\(\\alpha\\)?', felder: [{ label: '\\alpha =', soll: al, nach: '^\\circ' }], tipps: ['\\(b = \\frac{\\alpha}{360^\\circ} \\cdot 2\\pi r\\) nach \\(\\alpha\\) umstellen.', '\\(\\alpha = \\frac{b}{2\\pi r} \\cdot 360^\\circ\\)'], loesung: `\\(\\alpha = \\frac{${pi(kb)}}{2\\pi \\cdot ${r}} \\cdot 360^\\circ = ${al}^\\circ\\)` }),
        aSchritt(r, al),
      ],
    });
  }
  if (art === 'radius') {
    return aufgabe({
      text: `Ein Kreisausschnitt mit dem Winkel ${al}° hat die Fläche \\(${pi(kA)}\\) cm².`, tex: [`\\alpha = ${al}^\\circ`, `A = ${pi(kA)}\\,\\text{cm}^2`], al,
      beschr: { r: lab(`r = ${r} cm`, 'r'), a: lab(`α = ${al}°`), b: lab(`b = ${zahl(b)} cm`, 'b'), A: lab(`A = ${piText(kA)} cm²`) },
      schritte: [
        zahlSchritt({ id: 'r', titel: 'Radius', frage: 'Wie groß ist der Radius \\(r\\)?', felder: [{ label: 'r =', soll: r, nach: cm }], tipps: ['\\(A = \\frac{\\alpha}{360^\\circ} \\cdot \\pi r^2\\) nach \\(r^2\\) umstellen, dann die Wurzel.'], loesung: `\\(r^2 = \\frac{${pi(kA)} \\cdot 360}{${al} \\cdot \\pi} = ${r * r} \\Rightarrow r = ${r}${cm}\\)`, falsch: [{ werte: [r * r], hinweis: 'Das ist \\(r^2\\) – noch die Wurzel ziehen.' }] }),
        bSchritt(r, al),
      ],
    });
  }
  return aufgabe({
    text: `Ein Kreisausschnitt hat die Fläche \\(${pi(kA)}\\) cm² und die Bogenlänge \\(${pi(kb)}\\) cm.`, tex: [`A = ${pi(kA)}\\,\\text{cm}^2`, `b = ${pi(kb)}\\,\\text{cm}`], al,
    beschr: { r: lab(`r = ${r} cm`, 'r'), a: lab(`α = ${al}°`, 'a'), b: lab(`b = ${piText(kb)} cm`), A: lab(`A = ${piText(kA)} cm²`) },
    schritte: [
      zahlSchritt({ id: 'r', titel: 'Radius', frage: 'Wie groß ist der Radius \\(r\\)?', felder: [{ label: 'r =', soll: r, nach: cm }], tipps: ['Teile \\(A\\) durch \\(b\\): \\(\\frac{A}{b} = \\frac{r}{2}\\).', '\\(r = \\frac{2A}{b}\\)'], loesung: `\\(r = \\frac{2 \\cdot ${pi(kA)}}{${pi(kb)}} = ${r}${cm}\\)`, falsch: [{ werte: [r / 2], hinweis: '\\(\\frac{A}{b} = \\frac{r}{2}\\) – noch mal 2.' }] }),
      zahlSchritt({ id: 'a', titel: 'Mittelpunktswinkel', frage: 'Wie groß ist der Mittelpunktswinkel \\(\\alpha\\)?', felder: [{ label: '\\alpha =', soll: al, nach: '^\\circ' }], tipps: ['\\(\\alpha = \\frac{b}{2\\pi r} \\cdot 360^\\circ\\)'], loesung: `\\(\\alpha = \\frac{${pi(kb)}}{2\\pi \\cdot ${r}} \\cdot 360^\\circ = ${al}^\\circ\\)` }),
    ],
  });
}

const neueAufgabeStufe = (stufe) => (stufe === 'leicht' ? leicht() : stufe === 'schwer' ? schwer() : mittel());
void leer;

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'vorwaerts', titel: 'Bogen und Ausschnitt' },
  { id: 'umfang', titel: 'Mit Umfang des Ausschnitts' },
  { id: 'rueckwaerts', titel: 'Radius oder Winkel gesucht' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { vorwaerts: 'leicht', umfang: 'mittel', rueckwaerts: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
