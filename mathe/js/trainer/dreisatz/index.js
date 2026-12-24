// Trainer: Dreisatz – proportional, antiproportional, zusammengesetzt
import { d, dt, geld, teil, mehrTeil, wahlTeil, baue, wahl, zufall } from '../bruchrechnen/teile.js';

export const titel = 'Dreisatz';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'prop', titel: 'Proportionale Zuordnungen' },
  { id: 'anti', titel: 'Antiproportionale Zuordnungen' },
  { id: 'zweifach', titel: 'Zusammengesetzter Dreisatz' },
  { id: 'erkennen', titel: 'Zuordnungen erkennen' },
];

const r6 = (v) => +v.toFixed(6);
const andere = (liste, nicht) => wahl(liste.filter((x) => !nicht.includes(x)));
const NAME = () => wahl(['Mia', 'Yusuf', 'Clara', 'David', 'Hanna', 'Noah']);
const F = (titel_, frage, einheit, soll, tipps, loesung, extra = {}) => teil({ titel: titel_, frage, einheit, soll: r6(soll), form: 'zahl', tipps, loesung, ...extra });
const EINS = 'Rechne zuerst auf 1 Stück (oder 1 Einheit) um, dann auf die gesuchte Menge.';
const GEGEN = 'Das ist antiproportional: Je mehr von dem einen, desto weniger von dem anderen.';

// ---------- proportional ----------
const hefte = () => { const m = zufall(2, 8), p = wahl([0.5, 1, 1.5, 2, 3]), n = andere([3, 4, 5, 6, 7, 9, 10, 12], [m]), ding = wahl(['Hefte', 'Stifte', 'Brezeln', 'Sticker']);
  return F(ding, `${m} ${ding} kosten ${geld(m * p)} €. Wie viel kosten ${n} ${ding}?`, '\\text{ €}', n * p, [EINS, `Wie viel kostet 1 Stück? Rechne \\(${d(m * p)} : ${m}\\).`], `${d(m * p)} : ${m} = ${d(p)}, \\quad ${d(p)} \\cdot ${n} = ${d(n * p)}\\text{ €}`, { falsch: [{ wert: r6(m * p + (n - m)), hinweis: 'Addieren hilft hier nicht: Rechne über den Preis für 1 Stück.' }] }); };
const rezept = () => { const [was, g] = wahl([['Mehl', 200], ['Reis', 300], ['Nudeln', 500], ['Zucker', 120], ['Haferflocken', 240]]), n = andere([2, 6, 8, 10, 12], [4]);
  return F('Rezept', `Für 4 Personen braucht man ${g} g ${was}. Wie viel braucht man für ${n} Personen?`, '\\text{ g}', (g / 4) * n, ['Wie viel braucht eine Person?', `\\(${g} : 4 = ${g / 4}\\)`], `${g} : 4 \\cdot ${n} = ${d((g / 4) * n)}\\text{ g}`); };
const lohn = () => { const h = wahl([3, 4, 5, 6]), l = wahl([9.5, 11, 12.5, 13, 14.5]), h2 = h + zufall(2, 6), n = NAME();
  return F('Lohn', `Für ${h} Stunden Gartenarbeit bekommt ${n} ${geld(h * l)} €. Wie viel gibt es für ${h2} Stunden?`, '\\text{ €}', h2 * l, ['Berechne zuerst den Lohn für 1 Stunde.', `\\(${d(h * l)} : ${h}\\)`], `${d(h * l)} : ${h} \\cdot ${h2} = ${d(h2 * l)}\\text{ €}`); };
const verbrauch = () => { const km = zufall(2, 8) * 100, p100 = zufall(45, 85) / 10, l = r6(p100 * km / 100);
  return F('Verbrauch', `Ein Auto braucht für ${km} km ${dt(l)} l Benzin. Wie viel braucht es für 100 km?`, '\\text{ l}', p100, ['Wie viele Hunderter Kilometer sind es?', `Teile durch \\(${km / 100}\\).`], `${d(l)} : ${km / 100} = ${d(p100)}\\text{ l}`); };
const obst = () => { const g = wahl([300, 400, 500, 750]), p = wahl([1.2, 1.5, 2.1, 2.4, 3]), kg = wahl([1.5, 2, 3]), ges = r6(kg * 1000 / g * p), ware = wahl(['Erdbeeren', 'Trauben', 'Kirschen', 'Nüsse']);
  if (Math.abs(ges * 100 - Math.round(ges * 100)) > 1e-6) return obst();
  return F('Zwei Einheiten', `${g} g ${ware} kosten ${geld(p)} €. Wie viel kosten ${dt(kg)} kg?`, '\\text{ €}', ges, ['Achte auf die Einheiten: beide in Gramm.', `Rechne zum Beispiel über 50 g oder 100 g. \\(${d(kg)}\\) kg \\(= ${d(kg * 1000)}\\) g.`], `100\\text{ g}: ${d(r6(p / (g / 100)))}\\text{ €}, \\quad ${d(kg * 1000)}\\text{ g}: ${d(ges)}\\text{ €}`); };
const wieViele = () => { const m = zufall(3, 8), p = wahl([0.4, 0.6, 0.8, 1.5, 2.5]), n = zufall(9, 24), geldbetrag = r6(n * p);
  return F('Rückwärts', `${m} Eintrittskarten für das Schulfest kosten ${geld(m * p)} €. Wie viele Karten bekommt man für ${geld(geldbetrag)} €?`, '\\text{ Karten}', n, ['Was kostet eine Karte?', `Wie oft passt \\(${d(p)}\\) in \\(${d(geldbetrag)}\\)?`], `${d(m * p)} : ${m} = ${d(p)}, \\quad ${d(geldbetrag)} : ${d(p)} = ${n}`); };
const mehrAls = () => { const m = wahl([4, 5, 6, 8]), p = wahl([0.75, 1.2, 1.6, 2.25]), a = m + zufall(2, 5), b = a + zufall(3, 8);
  return F('Unterschied', `${m} kg Kartoffeln kosten ${geld(m * p)} €. Um wie viel Euro sind ${b} kg teurer als ${a} kg?`, '\\text{ €}', (b - a) * p, ['Berechne den Preis für 1 kg.', `Der Unterschied sind \\(${b - a}\\) kg.`], `${d(m * p)} : ${m} = ${d(p)}, \\quad (${b} - ${a}) \\cdot ${d(p)} = ${d((b - a) * p)}\\text{ €}`); };

// ---------- antiproportional ----------
const paarAnti = () => { let a, t, b; do { a = wahl([2, 3, 4, 6, 8]); t = wahl([6, 12, 18, 24, 36]); b = wahl([3, 4, 6, 8, 9, 12]); } while (a === b || (a * t) % b !== 0); return [a, t, b, (a * t) / b]; };
const antiTeil = (titel_, satz, einheit, a, t, b, x, was) => F(titel_, satz, einheit, x, [GEGEN, `${was} \\(${t} \\cdot ${a}\\).`], `${t} \\cdot ${a} : ${b} = ${d(x)}${einheit}`, { falsch: [{ wert: r6((t * b) / a), hinweis: GEGEN }] });
const personen = () => { const [a, t, b, x] = paarAnti(); return antiTeil('Arbeit teilen', `${a} Personen streichen eine Halle in ${t} Stunden. Wie lange brauchen ${b} Personen, wenn alle gleich schnell arbeiten?`, '\\text{ h}', a, t, b, x, 'Wie lange bräuchte 1 Person?'); };
const tuete = () => { const [a, t, b, x] = paarAnti(), was = wahl(['Gummibärchen', 'Kekse', 'Sammelkarten']); return antiTeil('Gerecht verteilen', `Wenn ${a} Kinder sich ${was} teilen, bekommt jedes ${t} Stück. Wie viele bekommt jedes, wenn es ${b} Kinder sind?`, '\\text{ Stück}', a, t, b, x, 'Wie viele Stück sind es insgesamt?'); };
const tempo = () => { const v = wahl([60, 80, 100, 120]), t = wahl([2, 3, 4]), v2 = wahl([40, 50, 80, 90, 120, 150, 160].filter((x) => x !== v && (v * t * 4) % x === 0));
  return antiTeil('Fahrzeit', `Bei durchschnittlich ${v} km/h dauert eine Fahrt ${t} Stunden. Wie lange dauert sie bei ${v2} km/h?`, '\\text{ h}', v, t, v2, (v * t) / v2, 'Wie lang ist die Strecke?'); };
const futter = () => { const [a, t, b, x] = (() => { let p; do p = [wahl([10, 12, 20, 24]), wahl([15, 18, 20, 30]), wahl([8, 15, 16, 30, 36, 40])]; while (p[0] === p[2] || (p[0] * p[1]) % p[2]); return [...p, p[0] * p[1] / p[2]]; })();
  return antiTeil('Futtervorrat', `Ein Heuvorrat reicht für ${a} Pferde ${t} Tage. Wie lange reicht er für ${b} Pferde?`, '\\text{ Tage}', a, t, b, x, 'Für wie viele Tage reicht er bei 1 Pferd?'); };
const pumpen = () => { const [a, t, b, x] = paarAnti(); return F('Wie viele Pumpen?', `${a} Pumpen leeren ein Becken in ${t} Stunden. Wie viele Pumpen braucht man, damit es in ${x} Stunden leer ist?`, '\\text{ Pumpen}', b, [GEGEN, 'Wie lange bräuchte eine Pumpe allein?'], `${t} \\cdot ${a} = ${a * t}\\text{ h}, \\quad ${a * t} : ${x} = ${b}`); };
const spaeterMehr = () => { let a, t, k, m; do { a = wahl([3, 4, 6, 8]); t = wahl([8, 10, 12, 15]); k = zufall(2, 4); m = wahl([2, 3, 4, 6]); } while ((a * (t - k)) % (a + m));
  const rest = (a * (t - k)) / (a + m);
  return F('Verstärkung', `${a} Arbeiter sollen einen Zaun in ${t} Tagen aufstellen. Nach ${k} Tagen kommen ${m} Arbeiter dazu. Wie viele Tage dauert es dann noch?`, '\\text{ Tage}', rest, ['Wie viel Arbeit ist nach den ersten Tagen noch übrig? Rechne in Arbeitstagen.', `Für die ${a} Arbeiter wären es noch \\(${t - k}\\) Tage.`], `${a} \\cdot ${t - k} = ${a * (t - k)}, \\quad ${a * (t - k)} : ${a + m} = ${rest}\\text{ Tage}`, { falsch: [{ wert: t - k, hinweis: 'Jetzt arbeiten mehr Leute, also geht es schneller.' }] }); };
const vorrat = () => { let a, t, k, m; do { a = wahl([12, 15, 20, 24, 30]); t = wahl([10, 12, 15, 18]); k = wahl([2, 3, 4, 6]); m = wahl([4, 6, 8, 10]); } while ((a * (t - k)) % (a - m) || a <= m);
  const rest = (a * (t - k)) / (a - m);
  return F('Weniger Gäste', `Der Proviant einer Hütte reicht für ${a} Gäste ${t} Tage. Nach ${k} Tagen reisen ${m} Gäste ab. Wie viele Tage reicht der Rest noch?`, '\\text{ Tage}', rest, ['Schau nur auf den Vorrat, der nach den ersten Tagen noch da ist.', `Er würde für ${a} Gäste noch \\(${t - k}\\) Tage reichen.`], `${a} \\cdot ${t - k} = ${a * (t - k)}, \\quad ${a * (t - k)} : ${a - m} = ${rest}\\text{ Tage}`); };

// ---------- zusammengesetzt ----------
const doppelt = () => { const m = wahl([2, 3, 4]), h = wahl([2, 3, 5]), je = wahl([10, 15, 20, 30]), m2 = andere([2, 3, 4, 5, 6], [m]);
  return mehrTeil({ titel: 'Schritt für Schritt', frage: `${m} Maschinen stellen in ${h} Stunden ${m * h * je} Teile her. Wie viele Teile schafft 1 Maschine in ${h} Stunden, und wie viele schaffen ${m2} Maschinen in ${h} Stunden?`, felder: [{ label: '1\\text{ Maschine}:', soll: h * je }, { label: `${m2}\\text{ Maschinen}:`, soll: m2 * h * je }], tipps: [`Teile zuerst durch \\(${m}\\).`, 'Die Zeit bleibt gleich. Ändere nur die Anzahl der Maschinen.'], loesung: `${m * h * je} : ${m} = ${h * je}, \\quad ${h * je} \\cdot ${m2} = ${m2 * h * je}` }); };
const beides = () => { const n = wahl([2, 3, 4]), t = wahl([2, 3]), je = wahl([3, 4, 5]), n2 = andere([4, 5, 6, 8], [n]), t2 = andere([4, 5, 6], [t]);
  return mehrTeil({ titel: 'Zwei Änderungen', frage: `${n} Kinder falten in ${t} Stunden ${n * t * je} Papiersterne. Wie viele schafft 1 Kind in 1 Stunde, und wie viele schaffen ${n2} Kinder in ${t2} Stunden?`, felder: [{ label: '1\\text{ Kind, }1\\text{ h}:', soll: je }, { label: `${n2}\\text{ Kinder, }${t2}\\text{ h}:`, soll: n2 * t2 * je }], tipps: ['Teile nacheinander durch die Kinder und durch die Stunden.', 'Dann nacheinander wieder malnehmen.'], loesung: `${n * t * je} : ${n} : ${t} = ${je}, \\quad ${je} \\cdot ${n2} \\cdot ${t2} = ${n2 * t2 * je}` }); };
const maschinen = () => { const m = wahl([2, 3, 4]), st = wahl([120, 180, 240, 360]), h = wahl([2, 3]), m2 = wahl([5, 6]), h2 = wahl([4, 5]), pro = st / (m * h);
  return F('Maschinen', `${m} Maschinen stellen in ${h} Stunden ${st} Teile her. Wie viele Teile stellen ${m2} Maschinen in ${h2} Stunden her?`, '\\text{ Teile}', pro * m2 * h2, ['Wie viele Teile schafft 1 Maschine in 1 Stunde?', `\\(${st} : ${m} : ${h} = ${d(pro)}\\)`], `${st} : ${m} : ${h} \\cdot ${m2} \\cdot ${h2} = ${d(pro * m2 * h2)}`); };
const kuehe = () => { const n = wahl([4, 5, 6]), t = wahl([3, 4, 5]), l = wahl([18, 20, 24]), n2 = andere([8, 9, 10, 12], [n]), t2 = andere([6, 7, 10], [t]);
  return F('Milch', `${n} Kühe geben in ${t} Tagen ${d(n * t * l).replace('\\,', ' ')} l Milch. Wie viel Liter geben ${n2} Kühe in ${t2} Tagen?`, '\\text{ l}', n2 * t2 * l, ['Wie viel Milch gibt 1 Kuh an 1 Tag?', 'Teile durch die Kühe und durch die Tage.'], `${d(n * t * l)} : ${n} : ${t} = ${l}, \\quad ${l} \\cdot ${n2} \\cdot ${t2} = ${d(n2 * t2 * l)}\\text{ l}`); };
const halbesBecken = () => { const k = wahl([4, 5, 6]), w = wahl([12, 18, 24]), z = wahl([2, 3]);
  return F('Kleineres Becken', `${k} gleiche Pumpen füllen ein Becken in ${w} Stunden. Wie lange brauchen ${k * z} solche Pumpen für ein halb so großes Becken?`, '\\text{ h}', w / z / 2, ['Ändere erst die Pumpenzahl, danach die Beckengröße.', `${z}-mal so viele Pumpen brauchen nur den ${z}. Teil der Zeit.`], `${w} : ${z} : 2 = ${d(w / z / 2)}\\text{ h}`); };
const pflastern = () => { let a, t, f, a2, fk, tage; do { a = wahl([4, 6]); t = wahl([3, 4, 5]); f = a * t * wahl([10, 12]); a2 = andere([3, 5, 8, 12], [a]); fk = wahl([2, 1.5, 3]); tage = (fk * a * t) / a2; } while (Math.abs(tage * 4 - Math.round(tage * 4)) > 1e-9);
  return F('Pflastern', `${a} Arbeiter pflastern in ${t} Tagen ${f} m². Wie viele Tage brauchen ${a2} Arbeiter für ${d(f * fk)} m²?`, '\\text{ Tage}', tage, ['Wie viel Fläche schafft 1 Arbeiter an 1 Tag?', `\\(${f} : ${a} : ${t} = ${d(f / a / t)}\\) m² je Arbeiter und Tag`], `${d(f * fk)} : (${a2} \\cdot ${d(f / a / t)}) = ${d(tage)}\\text{ Tage}`); };

// ---------- erkennen ----------
const ZUORD = [['p', 'proportional'], ['a', 'antiproportional'], ['n', 'keins von beiden']];
const GRUND = { p: 'Doppelt so viel gehört zu doppelt so viel.', a: 'Doppelt so viel gehört zur Hälfte.', n: 'Es gibt kein festes Verhältnis und kein festes Produkt.' };
const erkTeil = (frage, soll, loesung) => wahlTeil({ titel: 'Welche Zuordnung?', frage, optionen: ZUORD, soll, tipps: ['Frage dich: Was passiert, wenn sich die erste Größe verdoppelt?', 'Verdoppelt sich die zweite: proportional. Halbiert sie sich: antiproportional.'], loesung });
const alltag = (liste) => () => { const [txt, s] = wahl(liste); return erkTeil(txt, s, `${ZUORD.find((z) => z[0] === s)[1]}. ${GRUND[s]}`); };
const ALLTAG = [
  ['Anzahl der Brötchen → Gesamtpreis (jedes kostet gleich viel)', 'p'], ['Anzahl der Maler → benötigte Zeit (gleiche Wand)', 'a'], ['Alter eines Kindes → Körpergröße', 'n'], ['Geschwindigkeit → Fahrzeit für dieselbe Strecke', 'a'], ['getankte Liter → Preis an der Zapfsäule', 'p'], ['Seitenlänge eines Quadrats → Flächeninhalt', 'n'], ['Anzahl der Kinder → Stücke Kuchen für jedes (ein Kuchen)', 'a'], ['Anzahl gleicher Kisten → Gesamtgewicht der Kisten', 'p'],
];
const KNIFFLIG = [
  ['Gefahrene Kilometer → Preis im Taxi (Grundgebühr plus Preis je km)', 'n'], ['Seitenlänge eines Quadrats → Umfang', 'p'], ['Breite eines Rechtecks → Länge bei immer 24 cm² Fläche', 'a'], ['Breite eines Rechtecks → Länge bei immer 24 cm Umfang', 'n'], ['Brenndauer einer Kerze → Länge der Kerze', 'n'], ['Anzahl gleicher Gläser → Füllmenge je Glas (aus einer Flasche)', 'a'],
];
const tabelle = (art) => () => {
  const xs = wahl([[2, 4, 6], [3, 6, 12], [1, 3, 4], [2, 5, 10]]);
  const s = art ?? wahl(['p', 'a', 'n']), k = zufall(2, 9), K = wahl([60, 120]);
  const c = zufall(1, 6);
  const ys = xs.map((x) => (s === 'p' ? k * x : s === 'a' ? K / x : k * x + c));
  const tab = `\\(\\begin{array}{c|ccc} x & ${xs.join(' & ')} \\\\ \\hline y & ${ys.join(' & ')} \\end{array}\\)`;
  return erkTeil(`Welche Zuordnung zeigt die Tabelle? ${tab}`, s, s === 'p' ? `proportional: \\(y : x = ${k}\\) in jeder Spalte.` : s === 'a' ? `antiproportional: \\(x \\cdot y = ${K}\\) in jeder Spalte.` : `keins von beiden: Weder \\(y : x\\) noch \\(x \\cdot y\\) bleibt gleich.`);
};

const V = {
  prop: { leicht: [hefte, rezept], mittel: [lohn, verbrauch, obst], schwer: [wieViele, mehrAls, obst] },
  anti: { leicht: [personen, tuete], mittel: [tempo, futter, pumpen], schwer: [spaeterMehr, vorrat] },
  zweifach: { leicht: [doppelt, beides], mittel: [maschinen, kuehe], schwer: [halbesBecken, pflastern] },
  erkennen: { leicht: [alltag(ALLTAG), alltag(ALLTAG)], mittel: [tabelle(), alltag(ALLTAG), tabelle()], schwer: [alltag(KNIFFLIG), tabelle('n'), tabelle(), alltag(KNIFFLIG)] },
};

export function neueAufgabe(stufe, art) {
  return baue(V, stufe, art, { n: 3, text: (a) => (a === 'erkennen' ? 'Proportional, antiproportional oder keins von beiden?' : 'Löse mit dem Dreisatz.') });
}
export const dreisatz = Object.assign(neueAufgabe, { arten });
