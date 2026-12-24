// Textaufgaben: Normalverteilung und Vertrauensintervalle
import { wahl, zufall } from '../gemeinsam.js';
import { zahl, auswahlSchritt, zt, zk, gl } from '../binomial/hilfe.js';
import { Phi, PhiInv, mitGlocke, sUnter, sUeber, sZwischen, sGrenze } from '../normalverteilung/index.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const BUCHST = 'abcd';
const aufgabe = ({ text, mu, s, schritte, name }) => {
  schritte.forEach((t, i) => { t.titel = `${BUCHST[i]}) ${t.titel}`; });
  return mitGlocke({ text, mu, s, schritte, name });
};
const anzahl = ({ id = 'anzahl', titel: t, frage, N, w }) => zahl({ id, titel: t, frage: `${frage} (auf eine ganze Zahl gerundet)`, felder: [{ label: '\\text{Anzahl} \\approx', soll: Math.round(N * w) }], tol: 0.51 + N * 1e-4,
  tipps: ['Erwartete Anzahl = Gesamtzahl mal Wahrscheinlichkeit.', `\\(${zt(N, 0)} \\cdot ${zt(w)}\\)`], falsch: [[Math.round(N * (1 - w)), 'Das ist die Anzahl der übrigen.']], loesung: `\\(${zt(N, 0)} \\cdot ${zt(w)} \\approx ${zt(Math.round(N * w), 0)}\\)` });

// ---------- Abfüllmengen ----------
const FUELL = [
  { ding: 'Milchtüten', einz: 'eine Tüte', mz: 'Tüten', eine: 'Eine Molkerei füllt Milch ab.', soll: 1000, e: 'ml', s: [4, 5, 8] },
  { ding: 'Müslipackungen', einz: 'eine Packung', mz: 'Packungen', eine: 'Ein Betrieb füllt Müsli ab.', soll: 500, e: 'g', s: [4, 5, 6] },
  { ding: 'Marmeladengläser', einz: 'ein Glas', mz: 'Gläser', eine: 'Eine Hofküche füllt Marmelade ab.', soll: 250, e: 'g', s: [2, 3, 4] },
];
const abfuell = (stufe) => {
  const o = wahl(FUELL), s = wahl(o.s), mu = o.soll + wahl([1, 2, 3]) * Math.round(s / 2);
  const kopf = `${o.eine} Die Füllmenge \\(X\\) ist normalverteilt mit \\(\\mu = ${mu}\\) ${o.e} und \\(\\sigma = ${s}\\) ${o.e}. Auf dem Etikett stehen ${o.soll} ${o.e}.`;
  const unter = o.soll, w = Phi((unter - mu) / s);
  if (stufe === 'leicht') return aufgabe({ text: kopf, mu, s, schritte: [
    sUnter(mu, s, unter, { id: 'unter', titel: 'Zu wenig', frage: `Wie wahrscheinlich enthält ${o.einz} weniger als ${unter} ${o.e}? (vier Nachkommastellen)`, ereignis: `P(X < ${unter})` }),
    sZwischen(mu, s, mu - s, mu + s, { id: 'mitte', titel: 'Nah am Mittelwert', frage: `Wie wahrscheinlich liegt die Füllmenge zwischen ${mu - s} und ${mu + s} ${o.e}? (vier Nachkommastellen)` }),
  ] });
  if (stufe === 'mittel') {
    const N = wahl([2000, 5000, 8000]), g = mu + 2 * Math.round(s / 2) + 1;
    return aufgabe({ text: kopf, mu, s, schritte: [
      sUnter(mu, s, unter, { id: 'unter', titel: 'Zu wenig', frage: `Wie groß ist der Anteil der ${o.mz} mit weniger als ${unter} ${o.e}? (vier Nachkommastellen)`, ereignis: `P(X < ${unter})` }),
      anzahl({ titel: 'Pro Tag', frage: `An einem Tag werden ${zt(N, 0).replace('\\,', ' ')} ${o.ding} gefüllt. Wie viele davon enthalten voraussichtlich zu wenig?`, N, w }),
      sUeber(mu, s, g, { id: 'ueber', titel: 'Überfüllt', frage: `Wie wahrscheinlich enthält ${o.einz} mehr als ${g} ${o.e}? (vier Nachkommastellen)`, ereignis: `P(X > ${g})` }),
    ] });
  }
  // schwer: Mittelwert so einstellen, dass nur wenige Packungen zu leicht sind
  const anteil = wahl([0.01, 0.02, 0.05]), z = PhiInv(1 - anteil), muNeu = o.soll + z * s;
  const smax = (mu - o.soll) / z;
  const tab = [Math.round(z * 100) / 100, 1.645, 1.64, 1.65, 2.33].filter((v) => Math.abs(v - z) < 0.006);
  return aufgabe({ text: kopf, mu, s, schritte: [
    zahl({ id: 'mu', titel: 'Maschine einstellen', frage: `Höchstens ${zk(anteil * 100)} % der ${o.mz} sollen weniger als ${o.soll} ${o.e} enthalten. Auf welchen Mittelwert \\(\\mu\\) muss man die Maschine bei \\(\\sigma = ${s}\\) mindestens einstellen? (eine Nachkommastelle)`, felder: [{ label: '\\mu \\approx', soll: muNeu, auch: [...tab.map((v) => o.soll + v * s), Math.ceil(muNeu * 10 - 1e-9) / 10], nach: `\\text{ ${o.e}}` }], tol: 0.051,
      tipps: [`Es soll \\(P(X < ${o.soll}) = ${zt(anteil)}\\) gelten.`, `\\(\\frac{${o.soll} - \\mu}{${s}} = -${zt(z, 3)}\\) nach \\(\\mu\\) auflösen.`], falsch: [[o.soll - z * s, 'Der Mittelwert muss über der Angabe auf dem Etikett liegen.'], [o.soll + PhiInv(1 - anteil / 2) * s, 'Es zählt nur eine Seite: zu wenig.']], loesung: `\\(\\mu = ${o.soll} + ${zt(z, 3)} \\cdot ${s} ${gl(muNeu, 2)}\\), also mindestens \\(${zt(Math.ceil(muNeu * 10 - 1e-9) / 10, 1)}\\) ${o.e}` }),
    zahl({ id: 'sigma', titel: 'Genauer abfüllen', frage: `Stattdessen soll \\(\\mu = ${mu}\\) ${o.e} bleiben. Wie groß darf \\(\\sigma\\) dann höchstens sein? (zwei Nachkommastellen)`, felder: [{ label: '\\sigma \\approx', soll: smax, auch: tab.map((v) => (mu - o.soll) / v), nach: `\\text{ ${o.e}}` }], tol: 0.011,
      tipps: ['Der z-Wert bleibt derselbe, nun ist \\(\\sigma\\) unbekannt.', `\\(\\sigma = \\frac{${mu} - ${o.soll}}{${zt(z, 3)}}\\)`], falsch: [[(mu - o.soll) * z, 'Es muss geteilt werden.']], loesung: `\\(\\sigma \\le \\frac{${mu - o.soll}}{${zt(z, 3)}} \\approx ${zt(smax, 2)}\\)` }),
  ] });
};

// ---------- Körpergrößen und andere Körpermaße ----------
const KOERPER = [
  { wer: 'erwachsene Männer', was: 'Die Körpergröße', mu: [178, 180], s: [7, 8], e: 'cm', gross: 'Eine Tür ist', hoch: 'größer als', mz: 'Männer' },
  { wer: 'Mädchen im Alter von 16 Jahren', was: 'Die Körpergröße', mu: [165, 167], s: [6, 7], e: 'cm', hoch: 'größer als', mz: 'Mädchen' },
  { wer: 'Neugeborene', was: 'Die Körperlänge', mu: [51], s: [2.5], e: 'cm', hoch: 'länger als', mz: 'Neugeborene' },
];
const groesse = (stufe) => {
  const o = wahl(KOERPER), mu = wahl(o.mu), s = wahl(o.s);
  const kopf = `${o.was} \\(X\\) (in cm) für ${o.wer} ist näherungsweise normalverteilt mit \\(\\mu = ${mu}\\) und \\(\\sigma = ${zt(s)}\\).`;
  const d = (k) => Math.round(mu + k * s);
  if (stufe === 'leicht') { const a = d(-1), b = d(wahl([1, 2])); return aufgabe({ text: kopf, mu, s, schritte: [
    sZwischen(mu, s, a, b, { titel: 'Anteil dazwischen', frage: `Welcher Anteil liegt zwischen ${a} und ${b} cm? (vier Nachkommastellen oder Prozent mit zwei Stellen)` }),
    sUeber(mu, s, b, { titel: 'Anteil darüber', frage: `Welcher Anteil ist ${o.hoch} ${b} cm? (vier Nachkommastellen)`, ereignis: `P(X > ${b})` }),
  ] }); }
  if (stufe === 'mittel') {
    const a = d(-wahl([0.5, 1.5])), b = d(wahl([0.5, 1.5])), N = wahl([400, 600, 1500]);
    const w = 1 - Phi((b - mu) / s);
    return aufgabe({ text: kopf, mu, s, schritte: [
      sUnter(mu, s, a, { titel: 'Klein', frage: `Wie wahrscheinlich ist ein Wert von höchstens ${a} cm? (vier Nachkommastellen)` }),
      sUeber(mu, s, b, { titel: 'Groß', frage: `Wie wahrscheinlich ist ein Wert ${o.hoch.replace('größer', 'über').replace('länger', 'über').replace(' als', '')} ${b} cm? (vier Nachkommastellen)`, ereignis: `P(X > ${b})` }),
      anzahl({ titel: 'In einer Gruppe', frage: `Es werden ${N} ${o.mz} gemessen. Wie viele davon sind voraussichtlich ${o.hoch} ${b} cm?`, N, w }),
    ] });
  }
  const g = wahl([0.03, 0.05, 0.1]), m = 10, a = d(1);
  const w = 1 - Phi((a - mu) / s);
  return aufgabe({ text: kopf, mu, s, schritte: [
    sGrenze(mu, s, g, { oben: true, einheit: 'cm', titel: 'Die Größten', frage: `Ab welchem Wert gehört man zu den oberen ${zk(g * 100)} %?` }),
    sUeber(mu, s, a, { titel: 'Einzelner Fall', frage: `Wie wahrscheinlich ist ein Wert über ${a} cm? (vier Nachkommastellen)`, ereignis: `P(X > ${a})` }),
    zahl({ id: 'mindestens', titel: 'Unter zehn Personen', frage: `Es werden ${m} ${o.mz} zufällig ausgewählt. Wie wahrscheinlich ist mindestens ein Wert über ${a} cm dabei? (zwei Nachkommastellen)`, felder: [{ label: 'P \\approx', soll: 1 - (1 - w) ** m }], tol: 0.0051, prozent: true,
      tipps: ['Binomialverteilung: Jede Person ist ein Versuch.', `\\(1 - (1 - ${zt(w)})^{${m}}\\)`], falsch: [[m * w, 'Wahrscheinlichkeiten darf man hier nicht addieren. Rechne über das Gegenereignis.'], [w ** m, 'Das hieße, dass alle darüber liegen.']], loesung: `\\(1 - (1 - ${zt(w)})^{${m}} ${gl(1 - (1 - w) ** m, 2)}\\)` }),
  ] });
};

// ---------- Bauteiltoleranzen ----------
const TEILE = [
  { ding: 'Schrauben', mass: 'Die Länge', mu: 40, s: [0.2, 0.25], tol: [0.3, 0.4, 0.5], e: 'mm' },
  { ding: 'Bolzen', mass: 'Der Durchmesser', mu: 12, s: [0.02, 0.04], tol: [0.03, 0.05, 0.08], e: 'mm' },
  { ding: 'Holzleisten', mass: 'Die Länge', mu: 200, s: [0.5, 0.8], tol: [1, 1.2, 1.5], e: 'cm' },
];
const toleranz = (stufe) => {
  let o, s, t;
  do { o = wahl(TEILE); s = wahl(o.s); t = wahl(o.tol); } while (t / s > 2.3); // sonst praktisch kein Ausschuss
  const a = +(o.mu - t).toFixed(2), b = +(o.mu + t).toFixed(2);
  const kopf = `${o.mass} der ${o.ding} aus einer Fertigung ist normalverteilt mit \\(\\mu = ${o.mu}\\) ${o.e} und \\(\\sigma = ${zt(s)}\\) ${o.e}. Brauchbar ist ein Stück, wenn das Maß zwischen ${zk(a)} und ${zk(b)} ${o.e} liegt.`;
  const gut = Phi((b - o.mu) / s) - Phi((a - o.mu) / s), aus = 1 - gut;
  const sGut = () => sZwischen(o.mu, s, a, b, { titel: 'Brauchbar', frage: 'Welcher Anteil ist brauchbar? (vier Nachkommastellen)' });
  const sAus = () => zahl({ id: 'aus', titel: 'Ausschuss', frage: 'Wie groß ist der Ausschussanteil? (vier Nachkommastellen)', felder: [{ label: 'P \\approx', soll: aus, auch: [2 * (1 - Phi(Math.round((t / s) * 100) / 100))] }], tol: 1.01e-4, prozent: true, tipps: ['Gegenereignis zu „brauchbar“.', `\\(1 - ${zt(gut)}\\)`], falsch: [[aus / 2, 'Es gibt zu kleine und zu große Stücke.'], [gut, 'Das ist der brauchbare Anteil.']], loesung: `\\(1 - ${zt(gut)} ${gl(aus)}\\)` });
  if (stufe === 'leicht') return aufgabe({ text: kopf, mu: o.mu, s, schritte: [sGut(), sAus()] });
  if (stufe === 'mittel') {
    const N = wahl([1000, 5000, 10000]);
    return aufgabe({ text: kopf, mu: o.mu, s, schritte: [sGut(), sAus(), anzahl({ titel: 'Tagesproduktion', frage: `Wie viele von ${zt(N, 0).replace('\\,', ' ')} Stück sind voraussichtlich Ausschuss?`, N, w: aus })] });
  }
  const ziel = wahl([0.99, 0.95, 0.98]), z = PhiInv((1 + ziel) / 2), smax = t / z;
  const tab = [Math.round(z * 100) / 100, 2.576, 2.58, 1.96, 2.33].filter((v) => Math.abs(v - z) < 0.006);
  const falschMu = +(o.mu + t / 2).toFixed(3);
  return aufgabe({ text: kopf, mu: o.mu, s, schritte: [
    zahl({ id: 'sigma', titel: 'Nötige Genauigkeit', frage: `Mindestens ${zk(ziel * 100)} % sollen brauchbar sein (\\(\\mu\\) bleibt). Wie groß darf \\(\\sigma\\) höchstens sein? (vier Nachkommastellen)`, felder: [{ label: '\\sigma \\approx', soll: smax, auch: tab.map((v) => t / v), nach: `\\text{ ${o.e}}` }], tol: 1.01e-4,
      tipps: [`Das Toleranzfeld ist symmetrisch: \\(2\\Phi\\left(\\frac{${zt(t)}}{\\sigma}\\right) - 1 \\ge ${zt(ziel)}\\)`, `\\(\\Phi(z) = ${zt((1 + ziel) / 2)} \\Rightarrow z \\approx ${zt(z, 3)}\\), dann \\(\\sigma = \\frac{${zt(t)}}{z}\\).`], falsch: [[t / PhiInv(ziel), 'Auf jeder Seite darf nur die Hälfte des Ausschusses liegen.'], [t * z, 'Es muss geteilt werden.']], loesung: `\\(\\sigma \\le \\frac{${zt(t)}}{${zt(z, 3)}} \\approx ${zt(smax)}\\)` }),
    sZwischen(falschMu, s, a, b, { id: 'verstellt', titel: 'Maschine verstellt', frage: `Die Maschine hat sich auf \\(\\mu = ${zt(falschMu)}\\) verstellt (\\(\\sigma = ${zt(s)}\\)). Welcher Anteil ist jetzt noch brauchbar? (vier Nachkommastellen)` }),
  ].map((st, i) => (i === 1 ? { ...st, flaeche: null } : st)) });
};

// ---------- Grenze zu gegebener Wahrscheinlichkeit ----------
const GRENZEN = [
  { kopf: 'Die Lebensdauer einer LED-Lampe', mu: [20000, 25000], s: [1500, 2000], e: 'Stunden', schlecht: 'vorher ausfallen', garantie: 'Garantiedauer' },
  { kopf: 'Die Laufstrecke eines Fahrradreifens', mu: [6000, 7500], s: [500, 800], e: 'km', schlecht: 'vorher verschlissen sein', garantie: 'zugesagte Strecke' },
  { kopf: 'Die Punktzahl in einem Aufnahmetest', mu: [60, 70], s: [8, 10, 12], e: 'Punkte', test: true },
  { kopf: 'Die Punktzahl in einem Sporttest', mu: [50, 55], s: [6, 9], e: 'Punkte', test: true },
];
const grenze = (stufe) => {
  const o = wahl(GRENZEN), mu = wahl(o.mu), s = wahl(o.s);
  const kopf = `${o.kopf} ist näherungsweise normalverteilt mit \\(\\mu = ${zt(mu, 0)}\\) ${o.e} und \\(\\sigma = ${zt(s, 0)}\\) ${o.e}.`;
  const a = wahl([0.05, 0.1, 0.2]);
  const inE = o.e === 'Punkte' ? 'Punkten' : o.e;
  const oben = (anteil, id, t) => sGrenze(mu, s, anteil, { oben: true, id, titel: t, einheit: o.e, frage: o.test ? `Die besten ${zk(anteil * 100)} % werden ausgezeichnet. Ab welcher Punktzahl \\(c\\) ist das so?` : `Welchen Wert \\(c\\) überschreiten nur ${zk(anteil * 100)} % der Stücke?` });
  const unten = (anteil, id, t) => sGrenze(mu, s, anteil, { id, titel: t, einheit: o.e, frage: o.test ? `Die schwächsten ${zk(anteil * 100)} % müssen den Test wiederholen. Unter welcher Punktzahl \\(c\\) liegen sie?` : `Die ${o.garantie} \\(c\\) soll so gewählt werden, dass nur ${zk(anteil * 100)} % der Stücke ${o.schlecht}. Wie groß ist \\(c\\)?` });
  if (stufe === 'leicht') {
    const x = mu - s;
    return aufgabe({ text: kopf, mu, s, schritte: [
      sUnter(mu, s, x, { titel: 'Erst einmal vorwärts', frage: `Wie wahrscheinlich ist ein Wert unter ${zt(x, 0).replace('\\,', ' ')} ${inE}? (vier Nachkommastellen)`, ereignis: `P(X < ${zt(x, 0)})` }),
      oben(0.1, 'c', 'Die Spitze'),
    ] });
  }
  if (stufe === 'mittel') return aufgabe({ text: kopf, mu, s, schritte: [unten(a, 'unten', 'Untere Grenze'), oben(wahl([0.05, 0.1]), 'oben', 'Obere Grenze')] });
  const a2 = wahl([0.02, 0.05]), z = PhiInv(1 - a2), c = mu - 2 * s, muNeu = c + z * s;
  const tab = [Math.round(z * 100) / 100, 1.645, 1.64, 1.65].filter((v) => Math.abs(v - z) < 0.006);
  return aufgabe({ text: kopf, mu, s, schritte: [
    unten(a, 'unten', 'Grenze zum Anteil'),
    zahl({ id: 'muneu', titel: 'Mittelwert anheben', frage: `Durch Verbesserungen soll nur noch ein Anteil von ${zk(a2 * 100)} % unter ${zt(c, 0).replace('\\,', ' ')} ${inE} liegen (\\(\\sigma\\) bleibt). Wie groß muss \\(\\mu\\) dann mindestens sein? (ganze Zahl)`, felder: [{ label: '\\mu \\approx', soll: Math.ceil(muNeu), auch: [muNeu, ...tab.map((v) => Math.ceil(c + v * s))] }], tol: 0.02,
      tipps: [`Gesucht: \\(P(X < ${zt(c, 0)}) = ${zt(a2)}\\).`, `\\(\\mu = ${zt(c, 0)} + ${zt(z, 3)} \\cdot ${zt(s, 0)}\\)`], falsch: [[c - z * s, 'Der neue Mittelwert liegt über der Grenze.']], loesung: `\\(\\mu = ${zt(c, 0)} + ${zt(z, 3)} \\cdot ${zt(s, 0)} ${gl(muNeu, 2)}\\), also mindestens \\(${zt(Math.ceil(muNeu), 0)}\\)` }),
  ] });
};

// ---------- Umfragen: Vertrauensintervall (Näherung h ± z·√(h(1−h)/n)) ----------
const UMFRAGE = [
  { kopf: (n, k) => `In einer Umfrage unter ${n} zufällig ausgewählten Wahlberechtigten geben ${k} an, Partei A wählen zu wollen.`, anteil: [0.2, 0.25, 0.3, 0.35], was: 'der Anteil der Partei in der Bevölkerung' },
  { kopf: (n, k) => `Eine Schule befragt ${n} zufällig ausgewählte Jugendliche einer Großstadt. ${k} von ihnen frühstücken vor der Schule.`, anteil: [0.55, 0.6, 0.7], was: 'der Anteil aller Jugendlichen, die frühstücken' },
  { kopf: (n, k) => `Von ${n} zufällig kontrollierten Fahrrädern haben ${k} eine funktionierende Beleuchtung.`, anteil: [0.75, 0.8, 0.85], was: 'der Anteil aller Räder mit funktionierendem Licht' },
];
const umfrage = (stufe) => {
  const o = wahl(UMFRAGE), n = wahl([200, 400, 500, 800, 1000]), h0 = wahl(o.anteil);
  const k = Math.round(n * h0) + zufall(-5, 5), h = k / n, se = Math.sqrt(h * (1 - h) / n);
  const vi = (z, id = 'vi') => ({ ...zahl({ id, titel: 'Vertrauensintervall', frage: `Bestimme das ${z === 1.96 ? '95' : '99'} %-Vertrauensintervall mit der Näherung \\(h \\pm ${zt(z)} \\cdot \\sqrt{\\frac{h(1-h)}{n}}\\) (vier Nachkommastellen).`, felder: [{ label: 'p_u \\approx', soll: h - z * se }, { label: 'p_o \\approx', soll: h + z * se }], tol: 1.01e-4, prozent: true,
    tipps: [`Erst \\(h = \\frac{${k}}{${n}} = ${zt(h)}\\), dann die Wurzel.`, `\\(${zt(h)} \\pm ${zt(z)} \\cdot \\sqrt{\\frac{${zt(h)} \\cdot ${zt(1 - h)}}{${n}}}\\)`], falsch: [[[h - se, h + se], 'Der Faktor vor der Wurzel fehlt.'], [[h - z * Math.sqrt(h * (1 - h)), h + z * Math.sqrt(h * (1 - h))], 'Unter der Wurzel fehlt die Division durch \\(n\\).']], loesung: `\\([${zt(h - z * se)};\\ ${zt(h + z * se)}]\\)` }), flaeche: [h - z * se, h + z * se] });
  const s = +se.toFixed(6);
  const kopf = o.kopf(n, k);
  const sh = () => zahl({ id: 'h', titel: 'Stichprobenanteil', frage: 'Berechne die relative Häufigkeit \\(h\\) (vier Nachkommastellen, falls nötig).', felder: [{ label: 'h =', soll: h }], tol: 1.01e-4, prozent: true, tipps: ['Anzahl geteilt durch Stichprobenumfang.', `\\(\\frac{${k}}{${n}}\\)`], loesung: `\\(h = \\frac{${k}}{${n}} ${gl(h)}\\)` });
  const bild = (schritte) => aufgabe({ text: `${kopf} Untersucht wird, wie groß ${o.was} ist.`, mu: +h.toFixed(4), s: +s.toFixed(4), schritte, name: 'h' });
  if (stufe === 'leicht') return bild([sh(), vi(1.96)]);
  if (stufe === 'mittel') {
    const drin = Math.random() < 0.5;
    const p0 = +(h + (drin ? wahl([-1, 1]) * se : wahl([-1, 1]) * 3 * se)).toFixed(2);
    const ok = p0 >= h - 1.96 * se && p0 <= h + 1.96 * se;
    return bild([vi(1.96), auswahlSchritt({ id: 'urteil', titel: 'Behauptung prüfen', frage: `Jemand behauptet, der Anteil sei ${zk(p0 * 100)} %. Passt das zum Vertrauensintervall?`, optionen: [{ id: 'ja', text: 'ja, der Wert liegt im Intervall' }, { id: 'nein', text: 'nein, der Wert liegt außerhalb' }], soll: ok ? 'ja' : 'nein', tipps: ['Vergleiche den behaupteten Anteil mit beiden Grenzen.', 'Prozentangabe als Dezimalzahl schreiben.'], loesung: `\\(${zt(p0)}\\) liegt ${ok ? 'im' : 'außerhalb des'} Intervall${ok ? '' : 's'}.` })]);
  }
  const d = wahl([0.02, 0.03, 0.04]), nMin = Math.ceil((1.96 / d) ** 2 * 0.25 - 1e-9);
  return bild([vi(2.58), zahl({ id: 'n', titel: 'Stichprobe planen', frage: `Die nächste Umfrage soll ein 95 %-Vertrauensintervall liefern, dessen Grenzen höchstens ${zt(d * 100, 0)} Prozentpunkte von \\(h\\) abweichen, egal wie \\(h\\) ausfällt. Wie viele Personen muss man mindestens befragen?`, felder: [{ label: 'n =', soll: nMin }], tol: 0,
    tipps: ['Am größten ist \\(h(1-h)\\) für \\(h = 0{,}5\\).', `\\(1{,}96 \\cdot \\sqrt{\\frac{0{,}25}{n}} \\le ${zt(d)}\\) nach \\(n\\) auflösen.`], falsch: [[nMin - 1, 'Aufrunden: Mit einer Person weniger ist das Intervall noch etwas zu breit.'], [Math.ceil((1.96 / (2 * d)) ** 2 * 0.25), 'Die Abweichung gilt für jede Seite einzeln, nicht für die ganze Breite.']], loesung: `\\(n \\ge \\left(\\frac{1{,}96}{${zt(d)}}\\right)^2 \\cdot 0{,}25\\), also \\(n = ${zt(nMin, 0)}\\)` })]);
};

const KARTE = [
  { id: 'abfuell', titel: 'Abfüllmengen', g: abfuell },
  { id: 'groesse', titel: 'Körpergrößen', g: groesse },
  { id: 'toleranz', titel: 'Bauteiltoleranzen', g: toleranz },
  { id: 'grenze', titel: 'Grenze zu gegebenem Anteil', g: grenze },
  { id: 'umfrage', titel: 'Umfragen und Vertrauensintervall', g: umfrage },
];
export const arten = KARTE.map(({ id, titel: t }) => ({ id, titel: t }));
export function neueAufgabe(stufe, art) {
  return (KARTE.find((k) => k.id === art) || wahl(KARTE)).g(stufe);
}
