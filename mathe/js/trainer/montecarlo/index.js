// Trainer: Monte-Carlo-Simulation – Zufallspunkte, Hochrechnung, Zufallsziffern
import { zufall, wahl, mischen } from '../gemeinsam.js';
import { folge, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { S, nz, gz, pz, gl } from '../diagramme/teile.js';

export const titel = 'Monte-Carlo-Simulation';
export const stufen = ['leicht', 'mittel', 'schwer'];
const anz = (label, soll) => ({ label, soll, typ: 'anzahl' });

// wer mit dem auf drei Stellen gerundeten Anteil weiterrechnet, liegt ebenfalls richtig
function auchGerundet(tol, soll, schritt) {
  const genau = schritt.pruefe;
  schritt.pruefe = (w) => (Math.abs(Number(String(w.v0).replace(/[\s.]/g, '')) - soll) <= tol + 1e-9 ? { ok: true } : genau(w));
  return schritt;
}

// ---------- Hochrechnen ----------
const SIMS = [
  ['Ein Programm simuliert', 'Würfe mit zwei Würfeln', 'Pasch'],
  ['Ein Computer simuliert', 'Elfmeterschüsse', 'Tor'],
  ['Eine Tabellenkalkulation simuliert', 'Ziehungen aus einer Urne', 'rote Kugel'],
  ['Ein Programm simuliert', 'Fahrten über eine Ampelkreuzung', 'freie Fahrt'],
];
function hochrechnen(stufe) {
  const [wer, was, e] = wahl(SIMS);
  if (stufe === 'leicht') {
    const n = wahl([50, 100, 200, 500]), k = zufall(Math.ceil(n * 0.15), Math.floor(n * 0.8));
    return folge({ text: `${wer} ${n} ${was}. Das Ereignis „${e}“ trat ${k}-mal ein.`, schritte: [
      S({ id: 'h', titel: 'Relative Häufigkeit', frage: `Wie groß ist die relative Häufigkeit von „${e}“ in Prozent?`, felder: [{ label: 'h =', soll: (100 * k) / n, typ: 'p', nach: '\\%' }], tipps: ['\\(h = \\frac{\\text{Treffer}}{\\text{Versuche}}\\)'], loesung: `\\(h = \\frac{${k}}{${n}} ${pz(k / n)}\\)` }),
      S({ id: 'e', titel: 'Hochrechnung', frage: `Wie oft erwartest du „${e}“ bei 1000 Versuchen?`, felder: [anz('\\text{Anzahl} \\approx', (1000 * k) / n)], tipps: ['Schätzwert für die Wahrscheinlichkeit mal Anzahl der Versuche.'], loesung: `\\(${nz(k / n)} \\cdot 1000 = ${(1000 * k) / n}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    // drei Teilsimulationen zusammenfassen
    const p = wahl([0.2, 0.3, 0.4, 0.6, 0.7]), ks = [0, 1, 2].map(() => Math.round(200 * p) + zufall(-12, 12)), K = ks[0] + ks[1] + ks[2], h = K / 600, f = wahl([10, 20, 50]);
    return folge({ text: `${wer} dreimal je 200 ${was}. „${e}“ trat ${ks[0]}-mal, ${ks[1]}-mal und ${ks[2]}-mal ein.`, schritte: [
      S({ id: 'h', titel: 'Zusammenfassen', frage: 'Wie groß ist die relative Häufigkeit über alle Versuche? Runde auf drei Nachkommastellen.', felder: [{ label: 'h \\approx', soll: h, typ: 'w' }], tipps: ['Addiere die Treffer und teile durch die Gesamtzahl der Versuche.', 'Es sind 600 Versuche.'], loesung: `\\(h = \\frac{${ks.join(' + ')}}{600} = \\frac{${K}}{600} ${gl(h)}\\)` }),
      auchGerundet(600 * f * 0.0005, K * f, S({ id: 'e', titel: 'Hochrechnung', frage: `Wie oft erwartest du „${e}“ bei \\(${gz(600 * f)}\\) Versuchen?`, felder: [anz('\\text{Anzahl} \\approx', K * f)], tipps: ['Die 600 Versuche passen mehrmals in die große Zahl.'], loesung: `\\(\\frac{${K}}{600} \\cdot ${gz(600 * f)} = ${gz(K * f)}\\)` })),
    ] });
  }
  const s = wahl([5, 6, 7, 9]), paare = 36, l = []; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === s) l.push(1);
  const exakt = l.length / paare, n = 600;
  let k; do k = Math.round(n * exakt) + zufall(-15, 15); while (Math.abs(k / n - exakt) < 0.008);
  const h = k / n;
  return folge({ text: `Ein Programm würfelt ${n}-mal mit zwei Würfeln. Die Augensumme ${s} erscheint ${k}-mal.`, schritte: [
    S({ id: 'h', titel: 'Schätzwert', frage: 'Welche Wahrscheinlichkeit schätzt die Simulation? In Prozent, eine Nachkommastelle.', felder: [{ label: 'h =', soll: 100 * h, typ: 'p', nach: '\\%' }], tipps: ['Treffer durch Versuche.'], loesung: `\\(\\frac{${k}}{${n}} ${pz(h)}\\)` }),
    S({ id: 'x', titel: 'Exakter Wert', frage: 'Berechne die exakte Laplace-Wahrscheinlichkeit in Prozent, eine Nachkommastelle.', felder: [{ label: 'P =', soll: 100 * exakt, typ: 'p', nach: '\\%' }], tipps: ['36 gleich wahrscheinliche Paare.', `Zähle die Paare mit Augensumme ${s}.`], loesung: `\\(\\frac{${l.length}}{36} ${pz(exakt)}\\)` }),
    S({ id: 'd', titel: 'Abweichung', frage: 'Um wie viele Treffer weicht die Simulation von der erwarteten Anzahl ab? Gib die Abweichung als positive Zahl an und runde auf eine ganze Zahl.', felder: [{ label: '\\text{Abweichung} \\approx', soll: Math.round(Math.abs(k - n * exakt)), typ: 'z' }], tipps: ['Erwartete Anzahl: \\(P \\cdot n\\).'], loesung: `\\(P \\cdot ${n} ${gl(n * exakt, 1)}\\), Abweichung von ${k} also rund ${Math.round(Math.abs(k - n * exakt))}` }),
  ] });
}

// ---------- Flächen schätzen ----------
// Punktebild: genau k der n Punkte liegen in der Figur
function punktbild(b, h, innen, figur, n, k, label) {
  const W = 320, H = (W * h) / b;
  let drin = 0, aus = 0, s = '';
  for (let v = 0; (drin < k || aus < n - k) && v < 40000; v++) {
    const x = Math.random(), y = Math.random(), i = innen(x, y);
    if (i ? drin >= k : aus >= n - k) continue;
    if (i) drin++; else aus++;
    s += `<circle cx="${(x * W).toFixed(1)}" cy="${(y * H).toFixed(1)}" r="1.9" fill="${i ? '#1d4ed8' : '#94a3b8'}"/>`;
  }
  return `<svg viewBox="-2 -2 ${W + 4} ${(H + 4).toFixed(0)}" width="100%" role="img" aria-label="${label}" style="display:block;max-width:360px;margin:10px auto 0;background:#fff;border-radius:8px"><rect x="0" y="0" width="${W}" height="${H.toFixed(1)}" fill="none" stroke="#475569" stroke-width="1.5"/>${figur(W, H)}${s}</svg>`;
}
// Teichumriss in Einheitskoordinaten
const teichR = (w) => 0.33 + 0.06 * Math.sin(2 * w + 1) + 0.04 * Math.sin(3 * w);
const imTeich = (x, y) => Math.hypot(x - 0.5, y - 0.5) < teichR(Math.atan2(y - 0.5, x - 0.5));
const teich = (W, H) => `<polygon fill="#bfdbfe" stroke="#2563eb" points="${Array.from({ length: 72 }, (_, i) => { const w = (i * Math.PI) / 36, r = teichR(w); return `${((0.5 + r * Math.cos(w)) * W).toFixed(1)},${((0.5 + r * Math.sin(w)) * H).toFixed(1)}`; }).join(' ')}"/>`;
const TEICH_ANTEIL = 0.35;

function flaeche(stufe) {
  if (stufe === 'schwer') {
    const a = wahl([2, 4, 10]), n = wahl([200, 400, 500, 1000]);
    const k = Math.round(n * Math.PI / 4) + zufall(-Math.round(n / 50), Math.round(n / 50)), pi = (4 * k) / n;
    return folge({ text: `In ein Quadrat mit der Seitenlänge ${a} cm ist ein Kreis eingezeichnet, der alle vier Seiten berührt. Von ${n} Zufallspunkten im Quadrat liegen ${k} im Kreis.${punktbild(1, 1, (x, y) => Math.hypot(x - 0.5, y - 0.5) < 0.5, (W) => `<circle cx="${W / 2}" cy="${W / 2}" r="${W / 2}" fill="#dbeafe" stroke="#2563eb"/>`, 200, Math.round((200 * k) / n), 'Quadrat mit eingezeichnetem Kreis und Zufallspunkten')}<span style="display:block;text-align:center;font-size:12px;color:#64748b">Das Bild zeigt 200 der Punkte im gleichen Verhältnis.</span>`, schritte: [
      S({ id: 'A', titel: 'Kreisfläche schätzen', frage: 'Schätze die Kreisfläche aus den Punkten. Runde auf zwei Nachkommastellen.', felder: [{ label: 'A \\approx', soll: (k / n) * a * a, typ: 'r', nach: '\\text{cm}^2' }], tipps: ['Anteil der Treffer mal Fläche des Quadrats.'], loesung: `\\(\\frac{${k}}{${n}} \\cdot ${a * a} ${gl((k / n) * a * a, 2)}\\ \\text{cm}^2\\)` }),
      S({ id: 'pi', titel: 'Zahl π schätzen', frage: `Der Kreis hat den Radius ${a / 2} cm und die Fläche \\(\\pi r^2\\). Welchen Näherungswert für \\(\\pi\\) liefert die Simulation? Runde auf zwei Nachkommastellen.`, felder: [{ label: '\\pi \\approx', soll: pi, typ: 'r' }], tipps: [`\\(\\pi \\approx \\dfrac{A}{r^2}\\) mit \\(r = ${a / 2}\\).`, 'Oder: \\(\\pi \\approx 4 \\cdot \\dfrac{\\text{Treffer}}{\\text{Punkte}}\\).'], loesung: `\\(\\pi \\approx 4 \\cdot \\frac{${k}}{${n}} ${gl(pi, 2)}\\)` }),
      auswahlSchritt({ id: 'g', titel: 'Genauigkeit', frage: 'Wie erhält man meist einen besseren Näherungswert?', optionen: mischen([{ id: 'a', text: 'Viel mehr Zufallspunkte verwenden' }, { id: 'b', text: 'Die Punkte in die Mitte setzen' }, { id: 'c', text: 'Ein größeres Quadrat mit gleich vielen Punkten nehmen' }]), soll: 'a', tipps: ['Gesetz der großen Zahlen.'], loesung: 'Mit mehr zufällig verteilten Punkten wird die Schätzung zuverlässiger.' }),
    ] });
  }
  const [a, b, wo, einheit] = stufe === 'leicht' ? [wahl([20, 30, 40]), 10, wahl(['Ein Teich liegt auf einer rechteckigen Wiese', 'Ein Blumenbeet liegt auf einer rechteckigen Fläche']), 'm'] : [zufall(8, 14), zufall(5, 8), 'Ein See liegt in einem rechteckigen Kartenausschnitt', 'km'];
  const n = stufe === 'leicht' ? 100 : wahl([200, 250, 400, 500]);
  const k = Math.round(n * (TEICH_ANTEIL + (Math.random() - 0.5) * 0.1));
  const A = (k / n) * a * b, bildN = stufe === 'leicht' ? n : 200;
  const bild = punktbild(a, b, imTeich, teich, bildN, Math.round((bildN * k) / n), 'Rechteck mit unregelmäßiger Fläche und Zufallspunkten');
  const hinweis = bildN === n ? '' : '<span style="display:block;text-align:center;font-size:12px;color:#64748b">Das Bild zeigt 200 der Punkte im gleichen Verhältnis.</span>';
  const sch = [
    S({ id: 'r', titel: 'Rechteckfläche', frage: `Wie groß ist das Rechteck in ${einheit}²?`, felder: [{ label: 'A_R =', soll: a * b, nach: `\\text{${einheit}}^2` }], tipps: ['Länge mal Breite.'], loesung: `\\(${a} \\cdot ${b} = ${a * b}\\ \\text{${einheit}}^2\\)` }),
  ];
  if (stufe !== 'leicht') sch.push(S({ id: 'h', titel: 'Trefferanteil', frage: 'Welcher Anteil der Punkte liegt in der blauen Fläche? Runde auf drei Nachkommastellen.', felder: [{ label: 'h \\approx', soll: k / n, typ: 'w' }], tipps: ['Treffer durch alle Punkte.'], loesung: `\\(\\frac{${k}}{${n}} ${gl(k / n)}\\)` }));
  sch.push(S({ id: 'a', titel: 'Fläche schätzen', frage: `Schätze die Größe der blauen Fläche in ${einheit}². Runde auf zwei Nachkommastellen, falls nötig.`, felder: [{ label: 'A \\approx', soll: A, typ: 'r', nach: `\\text{${einheit}}^2`, tol: 0.001 * a * b }], tipps: ['Anteil der Treffer mal Fläche des Rechtecks.'], loesung: `\\(\\frac{${k}}{${n}} \\cdot ${a * b} ${gl(A, 2)}\\ \\text{${einheit}}^2\\)` }));
  return folge({ text: `${wo}, ${a} ${einheit} lang und ${b} ${einheit} breit. Per Computer werden ${n} Zufallspunkte gesetzt, ${k} davon treffen die blaue Fläche.${bild}${hinweis}`, schritte: sch });
}

// ---------- Simulation auswerten ----------
const liste = (r) => `<span style="display:block;margin-top:8px;font-family:ui-monospace,monospace;font-size:15px;line-height:1.9;word-spacing:10px">${r.join(' ')}</span>`;
const besser = () => auswahlSchritt({ id: 'g', titel: 'Aussagekraft', frage: 'Wie wird die Schätzung zuverlässiger?', optionen: mischen([{ id: 'a', text: 'mehr Durchgänge simulieren' }, { id: 'b', text: 'weniger Durchgänge simulieren' }, { id: 'c', text: 'nur die Treffer aufschreiben' }]), soll: 'a', tipps: ['Gesetz der großen Zahlen.'], loesung: 'Je mehr Durchgänge, desto näher liegt die relative Häufigkeit meist an der Wahrscheinlichkeit.' });
const block = (l, f) => Array.from({ length: 10 }, () => Array.from({ length: l }, f).join(''));

function simulation(stufe) {
  if (stufe === 'leicht') {
    const r = block(2, () => zufall(1, 6)), treffer = r.filter((x) => x[0] === x[1]).length;
    return folge({ text: `Gesucht ist die Wahrscheinlichkeit für einen Pasch mit zwei Würfeln. Zehn simulierte Doppelwürfe:${liste(r)}`, schritte: [
      S({ id: 't', titel: 'Treffer zählen', frage: 'Wie oft kommt ein Pasch vor?', felder: [anz('\\text{Treffer} =', treffer)], tipps: ['Bei einem Pasch sind beide Ziffern gleich.'], loesung: `${treffer} Treffer` }),
      S({ id: 's', titel: 'Schätzung', frage: 'Welche Wahrscheinlichkeit in Prozent schätzt die Simulation?', felder: [{ label: 'P \\approx', soll: treffer * 10, typ: 'p', nach: '\\%' }], tipps: ['Treffer durch 10 Durchgänge.'], loesung: `\\(\\frac{${treffer}}{10} = ${treffer * 10}\\,\\%\\)` }),
      besser(),
    ] });
  }
  if (stufe === 'mittel') {
    const q = wahl([3, 4, 6, 7]), r = block(3, () => zufall(0, 9)), treffer = r.filter((x) => [...x].filter((c) => +c < q).length >= 2).length;
    return folge({ text: `Ein Basketballspieler trifft mit ${q * 10} % Wahrscheinlichkeit. Er wirft dreimal. Simulation mit Zufallsziffern: Die Ziffern 0 bis ${q - 1} bedeuten „Treffer“, die übrigen „daneben“. Zehn Durchgänge:${liste(r)}`, schritte: [
      S({ id: 'z', titel: 'Ziffern deuten', frage: `Wie viele Treffer zeigt der erste Durchgang (${r[0]})?`, felder: [anz('\\text{Treffer} =', [...r[0]].filter((c) => +c < q).length)], tipps: [`Zähle die Ziffern von 0 bis ${q - 1}.`], loesung: `${[...r[0]].filter((c) => +c < q).length}` }),
      S({ id: 't', titel: 'Erfolge zählen', frage: 'In wie vielen Durchgängen gibt es mindestens zwei Treffer?', felder: [anz('\\text{Anzahl} =', treffer)], tipps: ['Gehe jeden Dreierblock einzeln durch.', '„Mindestens zwei“ heißt zwei oder drei.'], loesung: `${treffer}` }),
      S({ id: 's', titel: 'Schätzung', frage: 'Schätze die Wahrscheinlichkeit für mindestens zwei Treffer in Prozent.', felder: [{ label: 'P \\approx', soll: treffer * 10, typ: 'p', nach: '\\%' }], tipps: ['Anzahl durch 10 Durchgänge.'], loesung: `\\(\\frac{${treffer}}{10} = ${treffer * 10}\\,\\%\\)` }),
      besser(),
    ] });
  }
  const w = wahl([3, 4]), r = block(w, () => zufall(1, 6));
  const treffer = r.filter((x) => x.includes('6')).length, exakt = 100 * (1 - (5 / 6) ** w);
  return folge({ text: `Es wird ${w}-mal gewürfelt. Gesucht ist die Wahrscheinlichkeit für mindestens eine 6. Zehn simulierte Durchgänge:${liste(r)}`, schritte: [
    S({ id: 't', titel: 'Treffer zählen', frage: 'In wie vielen Durchgängen kommt mindestens eine 6 vor?', felder: [anz('\\text{Treffer} =', treffer)], tipps: ['Jeder Block ist ein Durchgang.'], loesung: `Blöcke mit mindestens einer 6: ${treffer}` }),
    S({ id: 's', titel: 'Schätzung', frage: 'Welche Wahrscheinlichkeit in Prozent schätzt die Simulation?', felder: [{ label: 'P \\approx', soll: treffer * 10, typ: 'p', nach: '\\%' }], tipps: ['Treffer durch 10 Durchgänge.'], loesung: `\\(\\frac{${treffer}}{10} = ${treffer * 10}\\,\\%\\)` }),
    S({ id: 'x', titel: 'Exakter Wert', frage: 'Berechne die exakte Wahrscheinlichkeit über das Gegenereignis in Prozent, eine Nachkommastelle.', felder: [{ label: 'P =', soll: exakt, typ: 'p', nach: '\\%' }], tipps: [`Gegenereignis: bei allen ${w} Würfen keine 6.`, `\\(P = 1 - \\left(\\frac{5}{6}\\right)^{${w}}\\)`], loesung: `\\(1 - \\left(\\frac{5}{6}\\right)^{${w}} ${pz(exakt / 100)}\\)` }),
    besser(),
  ] });
}

const TYPEN = { hochrechnen, flaeche, simulation };
export const arten = [
  { id: 'hochrechnen', titel: 'Hochrechnen' },
  { id: 'flaeche', titel: 'Flächen schätzen' },
  { id: 'simulation', titel: 'Simulation auswerten' },
];
export function neueAufgabe(stufe, art) {
  return (TYPEN[art] || TYPEN[wahl(arten).id])(stufe);
}
