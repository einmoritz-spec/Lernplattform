// Textaufgaben: Binomialverteilung im Sachkontext
import { zufall, wahl } from '../gemeinsam.js';
import { bin, kum, zt, gl, prz, wkt, zahl, teile, situationen } from '../binomial/hilfe.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const binTex = (n, p, k, P = zt(p), Q = zt(1 - p)) => `\\binom{${n}}{${k}} \\cdot ${P}^{${k}} \\cdot ${Q}^{${n - k}}`;
const cdf = (n, p) => `Kumulierte Binomialverteilung mit \\(n = ${n}\\), \\(p = ${p}\\).`;

// ---------- Bausteine ----------
const sMu = (titel, frage, n, p, P = zt(p)) => zahl({
  titel, frage: `${frage} (zwei Nachkommastellen)`, felder: [{ label: '\\mu =', soll: n * p }],
  tipps: ['Erwartungswert: \\(\\mu = n \\cdot p\\)', `Hier ist \\(n = ${n}\\) und \\(p = ${P}\\).`],
  falsch: [[n * (1 - p), 'Du hast mit der Gegenwahrscheinlichkeit gerechnet.'], [p, 'Das gilt nur für einen Versuch. Nimm noch mit \\(n\\) mal.']],
  loesung: `\\(\\mu = ${n} \\cdot ${P} ${gl(n * p, 2)}\\)`,
});
const sAlle = (titel, frage, n, p, P = zt(p)) => wkt({
  titel, frage: `${frage} (vier Nachkommastellen)`, soll: p ** n,
  tipps: ['Alle Versuche sind Treffer: Entlang eines Pfades wird multipliziert.', `\\(${P}^{${n}}\\)`],
  falsch: [[(1 - p) ** n, 'Das wäre „kein einziger Treffer“.'], [1 - p ** n, 'Das ist das Gegenereignis.']],
  loesung: `\\(${P}^{${n}} ${gl(p ** n)}\\)`,
});
const sKeiner = (titel, frage, n, p, Q = zt(1 - p)) => wkt({
  titel, frage: `${frage} (vier Nachkommastellen)`, soll: (1 - p) ** n,
  tipps: ['Kein Treffer heißt: jedes Mal eine Niete.', `\\(${Q}^{${n}}\\)`],
  falsch: [[p ** n, 'Das wäre „jedes Mal ein Treffer“.'], [1 - (1 - p) ** n, 'Das ist „mindestens ein Treffer“.']],
  loesung: `\\(${Q}^{${n}} ${gl((1 - p) ** n)}\\)`,
});
const sGenau = (titel, frage, n, p, k, P, Q) => wkt({
  titel, frage: `${frage} (vier Nachkommastellen)`, label: `P(X = ${k}) \\approx`, soll: bin(n, p, k),
  tipps: ['Bernoulli-Formel: \\(P(X = k) = \\binom{n}{k} \\cdot p^k \\cdot (1-p)^{n-k}\\)', `\\(${binTex(n, p, k, P, Q)}\\)`],
  falsch: [[p ** k * (1 - p) ** (n - k), `Es fehlt der Binomialkoeffizient \\(\\binom{${n}}{${k}}\\).`], [kum(n, p, k), 'Das ist „höchstens“. Gesucht ist genau diese Anzahl.'], [bin(n, 1 - p, k), 'Treffer und Niete sind vertauscht.'], [p ** k, 'Die übrigen Versuche fehlen noch: Faktor \\((1-p)^{n-k}\\) und der Binomialkoeffizient.']],
  loesung: `\\(P(X = ${k}) = ${binTex(n, p, k, P, Q)} ${gl(bin(n, p, k))}\\)`,
});
const sHoechstens = (titel, frage, n, p, k, P = zt(p)) => wkt({
  titel, frage: `${frage} (vier Nachkommastellen)`, label: `P(X \\le ${k}) \\approx`, soll: kum(n, p, k),
  tipps: [`„Höchstens ${k}“ heißt: \\(X = 0, 1, \\ldots, ${k}\\).`, cdf(n, P)],
  falsch: [[bin(n, p, k), 'Das ist nur genau diese Anzahl.'], [kum(n, p, k - 1), `\\(${k}\\) gehört noch dazu.`], [1 - kum(n, p, k), 'Das ist das Gegenereignis.']],
  loesung: `\\(P(X \\le ${k}) ${gl(kum(n, p, k))}\\)`,
});
const sMindestens = (titel, frage, n, p, k, P = zt(p)) => wkt({
  titel, frage: `${frage} (vier Nachkommastellen)`, label: `P(X \\ge ${k}) \\approx`, soll: 1 - kum(n, p, k - 1),
  tipps: [`Gegenereignis: höchstens ${k - 1}.`, `\\(1 - P(X \\le ${k - 1})\\) mit \\(n = ${n}\\), \\(p = ${P}\\)`],
  falsch: [[kum(n, p, k - 1), 'Noch von 1 abziehen.'], [1 - kum(n, p, k), `\\(${k}\\) gehört noch dazu.`], [bin(n, p, k), 'Das ist nur genau diese Anzahl.'], [1 - kum(n, p, k - 2), `Ziehe „höchstens ${k - 1}“ von 1 ab.`]],
  loesung: `\\(1 - P(X \\le ${k - 1}) ${gl(1 - kum(n, p, k - 1))}\\)`,
});
// kleinstes n mit P(mindestens k Treffer) ≥ ziel
function kleinstesN(p, k, ziel) { let n = k; while (1 - kum(n, p, k - 1) < ziel && n < 3000) n++; return n; }
const sMindestN = (titel, frage, p, k, ziel, P = zt(p), Q = zt(1 - p)) => {
  const n = kleinstesN(p, k, ziel);
  return zahl({
    titel, frage, felder: [{ label: 'n =', soll: n }], tol: 0,
    tipps: k === 1 ? [`\\(1 - ${Q}^n \\ge ${zt(ziel)}\\)`, `\\(${Q}^n \\le ${zt(1 - ziel)}\\), dann logarithmieren. Beim Teilen durch \\(\\ln ${Q}\\) dreht sich das Zeichen.`]
      : [`\\(P(X \\ge ${k}) = 1 - P(X \\le ${k - 1}) \\ge ${zt(ziel)}\\) mit \\(p = ${P}\\)`, 'Probiere am Taschenrechner verschiedene \\(n\\) aus.'],
    falsch: [[n - 1, 'Mit dieser Anzahl wird die Grenze noch nicht erreicht.'], [n + 1, 'Das reicht, aber es geht auch mit einem weniger.']],
    loesung: k === 1 ? `\\(n \\ge \\dfrac{\\ln ${zt(1 - ziel)}}{\\ln ${Q}} \\approx ${zt(Math.log(1 - ziel) / Math.log(1 - p), 2)}\\), also \\(n = ${n}\\)` : `\\(n = ${n}\\): \\(P(X \\ge ${k}) ${gl(1 - kum(n, p, k - 1))}\\), bei \\(n = ${n - 1}\\) nur \\(${zt(1 - kum(n - 1, p, k - 1))}\\).`,
  });
};

// ---------- Ratetest ----------
const test = (kopf, n, m) => `${kopf} ${n} Fragen mit je ${m} Antworten, von denen genau eine richtig ist. Jemand rät bei allen Fragen.`;
function ratetest(kopf, n, m, stufe) {
  const p = 1 / m, P = m === 2 ? '0{,}5' : `\\tfrac{1}{${m}}`, Q = m === 2 ? '0{,}5' : `\\left(\\tfrac{${m - 1}}{${m}}\\right)`;
  const text = test(kopf, n, m);
  if (stufe === 'leicht') return teile(text, [sMu('Erwartung', 'Wie viele Antworten sind im Mittel richtig?', n, p, P), sKeiner('Alles falsch', 'Wie wahrscheinlich ist keine einzige richtige Antwort?', n, p, Q)]);
  const g = Math.floor(n / 2) + 1;
  if (stufe === 'mittel') {
    const k = Math.max(1, Math.round(n * p));
    return teile(text, [sGenau('Genau', `Wie wahrscheinlich sind genau ${k} richtige Antworten?`, n, p, k, P, m === 2 ? '0{,}5' : `\\left(\\tfrac{${m - 1}}{${m}}\\right)`), sMindestens('Bestanden', `Zum Bestehen braucht man mindestens ${g} richtige. Wie wahrscheinlich besteht man durch Raten?`, n, p, g, P)]);
  }
  const alpha = wahl([0.05, 0.01]);
  let k = 0;
  while (1 - kum(n, p, k - 1) > alpha) k++;
  return teile(text, [
    sMindestens('Bestanden', `Zum Bestehen braucht man mindestens ${g} richtige. Wie wahrscheinlich besteht man durch Raten?`, n, p, g, P),
    zahl({ titel: 'Bestehensgrenze festlegen', frage: `Durch Raten soll man höchstens mit der Wahrscheinlichkeit ${prz(alpha)} bestehen. Wie viele richtige Antworten muss man dann mindestens verlangen?`, felder: [{ label: 'k =', soll: k }], tol: 0,
      tipps: [`Gesucht ist das kleinste \\(k\\) mit \\(P(X \\ge k) \\le ${zt(alpha)}\\).`, `Probiere mit \\(P(X \\ge k) = 1 - P(X \\le k - 1)\\) Werte oberhalb von \\(${zt(n * p, 1)}\\) aus.`],
      falsch: [[k - 1, `Bei dieser Grenze besteht man noch zu oft (über ${prz(alpha)}).`], [k + 1, 'Diese Grenze reicht, ist aber nicht die kleinste.']],
      loesung: `\\(P(X \\ge ${k}) ${gl(1 - kum(n, p, k - 1))} \\le ${zt(alpha)}\\), aber \\(P(X \\ge ${k - 1}) ${gl(1 - kum(n, p, k - 2))}\\). Also mindestens ${k}.` }),
  ]);
}
const mcTest = (s) => ratetest(wahl(['Ein Vokabeltest hat', 'Der Theorietest eines Segelkurses hat']), wahl([10, 12, 15]), wahl([3, 4]), s);
const wahrFalsch = (s) => ratetest(wahl(['Ein Geschichtsquiz hat', 'Ein Wahr-oder-falsch-Test hat']), wahl(s === 'leicht' ? [8, 10] : [10, 12, 16, 20]), 2, s);

// ---------- Qualitätskontrolle ----------
function kontrolle(ding, dinge, maschine, stufe) {
  const p = wahl([0.02, 0.05, 0.1]), n = wahl([20, 25, 50]);
  const kopf = `${maschine} mit ${prz(p)} Wahrscheinlichkeit fehlerhaft.`;
  if (stufe === 'leicht') return teile(`${kopf} Es werden ${n} ${dinge} zufällig geprüft.`, [sMu('Erwartung', `Wie viele fehlerhafte ${dinge} sind zu erwarten?`, n, p), sKeiner('Alles in Ordnung', `Wie wahrscheinlich ist kein einziges ${ding} fehlerhaft?`, n, p)]);
  if (stufe === 'mittel') {
    const k = zufall(1, 2);
    return teile(`${kopf} Es werden ${n} ${dinge} zufällig geprüft.`, [
      sGenau('Genau', `Wie wahrscheinlich ${k === 1 ? 'ist' : 'sind'} genau ${k} ${k === 1 ? ding : dinge} fehlerhaft?`, n, p, k),
      sHoechstens('Höchstens', `Wie wahrscheinlich sind höchstens ${k + 1} ${dinge} fehlerhaft?`, n, p, k + 1),
      sMindestens('Mindestens eines', `Wie wahrscheinlich ist mindestens ein ${ding} fehlerhaft?`, n, p, 1),
    ]);
  }
  const m = wahl([20, 50]), c = m === 20 ? 1 : 2, gut = 0.02, schlecht = wahl([0.1, 0.15]);
  const lehnt = 1 - kum(m, gut, c);
  return teile(`Eine Firma prüft Lieferungen von ${dinge === 'Teile' ? 'Teilen' : dinge}: Aus jeder großen Lieferung werden ${m} Stück entnommen. Sind höchstens ${c} davon fehlerhaft, wird die Lieferung angenommen.`, [
    wkt({ titel: 'Gute Lieferung abgelehnt', frage: `Eine Lieferung hat nur ${prz(gut)} Ausschuss. Wie wahrscheinlich wird sie trotzdem abgelehnt? (vier Nachkommastellen)`, soll: lehnt, tipps: [`Abgelehnt wird bei mehr als ${c} fehlerhaften Stücken.`, `\\(P(X > ${c}) = 1 - P(X \\le ${c})\\) mit \\(n = ${m}\\), \\(p = ${zt(gut)}\\)`], falsch: [[kum(m, gut, c), 'Das ist die Wahrscheinlichkeit für die Annahme.'], [1 - kum(m, gut, c - 1), `Bei genau ${c} fehlerhaften Stücken wird noch angenommen.`]], loesung: `\\(1 - P(X \\le ${c}) ${gl(lehnt)}\\)` }),
    sHoechstens('Schlechte Lieferung angenommen', `Eine andere Lieferung hat ${prz(schlecht)} Ausschuss. Wie wahrscheinlich wird sie angenommen?`, m, schlecht, c),
    sMindestN('Größere Stichprobe', `Wie viele Stücke der zweiten Lieferung muss man mindestens prüfen, um mit mindestens 95 % Wahrscheinlichkeit mindestens ein fehlerhaftes zu finden?`, schlecht, 1, 0.95),
  ]);
}
const teileFabrik = (s) => kontrolle('Teil', 'Teile', `Jedes Teil, das eine Maschine herstellt, ist unabhängig von den anderen`, s);
const lampen = (s) => kontrolle('Lämpchen', 'Lämpchen', `In einem Werk ist jedes Lämpchen einer Lichterkette`, s);

// ---------- Sportliche Versuche ----------
function sport(wer, pron, tat, wurf, stufe) {
  const p = wahl([0.7, 0.75, 0.8]), n = wahl([5, 8, 10]);
  const text = `${wer} ${tat} mit ${prz(p)} Wahrscheinlichkeit. Die Versuche sind voneinander unabhängig.`;
  if (stufe === 'leicht') return teile(text, [sMu('Erwartung', `Wie viele Treffer sind bei ${n * 4} ${wurf} zu erwarten?`, n * 4, p), sAlle('Alle Treffer', `Wie wahrscheinlich trifft ${pron} bei ${n} Versuchen jedes Mal?`, n, p)]);
  if (stufe === 'mittel') {
    const k = n - zufall(1, 2);
    return teile(`${text} Es folgen ${n} ${wurf.replace(/n$/, '')}.`, [sGenau('Genau', `Wie wahrscheinlich sind genau ${k} Treffer?`, n, p, k), sMindestens('Mindestens', `Wie wahrscheinlich sind mindestens ${k} Treffer?`, n, p, k)]);
  }
  const ziel = wahl([0.95, 0.99]), k = zufall(3, 5);
  return teile(text, [
    sMindestN('Mindestanzahl', `Wie viele Versuche braucht es mindestens, damit mit mindestens ${prz(ziel)} Wahrscheinlichkeit mindestens ein Fehlversuch dabei ist?`, 1 - p, 1, ziel),
    wkt({ titel: 'Erster Fehlversuch', frage: `Wie wahrscheinlich kommt der erste Fehlversuch genau beim ${k}. Versuch? (vier Nachkommastellen)`, soll: p ** (k - 1) * (1 - p), tipps: [`Davor muss ${k - 1}-mal ein Treffer gelingen.`, `Ein einziger Pfad: \\(${zt(p)}^{${k - 1}} \\cdot ${zt(1 - p)}\\). Hier gibt es keinen Binomialkoeffizienten.`], falsch: [[bin(k, p, k - 1), 'Die Reihenfolge ist festgelegt. Deshalb gibt es nur einen Pfad.'], [p ** k, 'Das wären nur Treffer. Der letzte Versuch geht daneben.']], loesung: `\\(${zt(p)}^{${k - 1}} \\cdot ${zt(1 - p)} ${gl(p ** (k - 1) * (1 - p))}\\)` }),
  ]);
}
const handball = (s) => sport(wahl(['Die Handballerin Mira', 'Die Fußballerin Aylin']), 'sie', 'verwandelt Strafwürfe oder Elfmeter', 'Strafversuchen', s);
const freiwurf = (s) => sport(wahl(['Der Basketballer Jonas', 'Der Basketballer Emre']), 'er', 'trifft Freiwürfe', 'Freiwürfen', s);

// ---------- Überbuchung ----------
function ueberbuchung(o, stufe) {
  const p = wahl([0.85, 0.9, 0.95]), s = wahl(o.plaetze), n = s + wahl([2, 3]);
  const kopf = `${o.wer} hat ${s} ${o.platz} und vergibt ${n} ${o.karten}. Jede gebuchte Person erscheint unabhängig von den anderen mit der Wahrscheinlichkeit ${prz(p)}.`;
  if (stufe === 'leicht') return teile(kopf, [sMu('Erwartung', 'Wie viele Personen erscheinen im Mittel?', n, p), sAlle('Alle kommen', `Wie wahrscheinlich erscheinen alle ${n} Personen?`, n, p)]);
  if (stufe === 'mittel') return teile(kopf, [
    sMindestens('Überbucht', `Wie wahrscheinlich erscheinen mehr Personen, als es ${o.platz} gibt?`, n, p, s + 1),
    sHoechstens('Platz frei', `Wie wahrscheinlich bleibt mindestens ein Platz leer?`, n, p, s - 1),
  ]);
  const pp = 0.8;
  const grenze = wahl([0.1, 0.2].filter((g) => pp ** (s + 1) <= g)); // mindestens eine Überbuchung muss erlaubt sein
  let m = s;
  while (1 - kum(m + 1, pp, s) <= grenze) m++;
  return teile(`${o.wer} hat ${s} ${o.platz}. Erfahrungsgemäß erscheint jede gebuchte Person mit der Wahrscheinlichkeit ${prz(pp)}. Es sollen mehr ${o.karten} vergeben werden, als Plätze da sind.`, [
    sMindestens('Ein Versuch', `Wie wahrscheinlich reicht der Platz nicht, wenn ${s + 3} ${o.karten} vergeben werden?`, s + 3, pp, s + 1),
    zahl({ titel: 'Höchstzahl der Buchungen', frage: `Wie viele ${o.karten} darf man höchstens vergeben, damit der Platz höchstens mit der Wahrscheinlichkeit ${prz(grenze)} nicht reicht?`, felder: [{ label: 'n =', soll: m }], tol: 0,
      tipps: [`Gesucht ist das größte \\(n\\) mit \\(P(X > ${s}) \\le ${zt(grenze)}\\), wobei \\(X \\sim B(n;\\ ${zt(pp)})\\).`, `Probiere \\(n = ${s + 1}, ${s + 2}, \\ldots\\) am Taschenrechner.`],
      falsch: [[m + 1, `Dann reicht der Platz schon zu oft nicht (über ${prz(grenze)}).`], [m - 1, 'Eine Buchung mehr ist noch erlaubt.'], [Math.floor(s / pp) + 4, 'Rechne die Wahrscheinlichkeit nach, ein Überschlag mit dem Mittelwert reicht nicht.']],
      loesung: `\\(n = ${m}\\): \\(P(X > ${s}) ${gl(1 - kum(m, pp, s))}\\), bei \\(n = ${m + 1}\\) schon \\(${zt(1 - kum(m + 1, pp, s))}\\).` }),
  ]);
}
const shuttle = (s) => ueberbuchung({ wer: wahl(['Ein Shuttlebus zum Flughafen', 'Ein Fährboot auf einer Hallig']), platz: 'Plätze', karten: 'Tickets', plaetze: [8, 12, 18] }, s);
const kurs = (s) => ueberbuchung({ wer: wahl(['Ein Kletterkurs', 'Ein Töpferkurs']), platz: 'Plätze', karten: 'Anmeldebestätigungen', plaetze: [10, 12, 15] }, s);

// ---------- Keimrate und Schlupf ----------
function keimen(o, stufe) {
  const p = wahl(o.p), n = wahl([10, 12, 15, 20]);
  const kopf = o.kopf(prz(p));
  const setz = `${o.setzt} ${n} ${o.dinge}${o.tut || ''}.`;
  if (stufe === 'leicht') return teile(`${kopf} ${setz}`, [sMu('Erwartung', `Wie viele ${o.erfolg} sind zu erwarten?`, n, p), sAlle('Alle', `Wie wahrscheinlich ${o.alle}?`, n, p)]);
  const k = Math.max(1, Math.floor(n * p) - 1);
  if (stufe === 'mittel') return teile(`${kopf} ${setz}`, [
    sMindestens('Mindestens', `Wie wahrscheinlich erhält man mindestens ${k} ${o.erfolg}?`, n, p, k),
    sGenau('Einmal Pech', `Wie wahrscheinlich erhält man genau ${n - 1} ${o.erfolg}?`, n, p, n - 1),
  ]);
  const will = wahl([5, 8, 10]), ziel = 0.95;
  return teile(`${kopf} Man möchte am Ende mindestens ${will} ${o.erfolg} haben.`, [
    sMindestens('Knapp kalkuliert', `${o.setzt} genau ${will + 2} ${o.dinge}${o.tut || ''}. Wie wahrscheinlich reicht das?`, will + 2, p, will),
    sMindestN('Sicher genug', `Wie viele ${o.dinge} braucht man mindestens, damit es mit mindestens 95 % Wahrscheinlichkeit reicht?`, p, will, ziel),
  ]);
}
const saat = (s) => keimen({ kopf: (p) => `${wahl(['Tomatensamen', 'Kürbissamen'])} einer Sorte keimen mit der Wahrscheinlichkeit ${p}.`, setzt: 'Es werden', tut: ' ausgesät', dinge: 'Samen', erfolg: 'Pflanzen', alle: 'keimen alle Samen', p: [0.8, 0.85, 0.9] }, s);
const eier = (s) => keimen({ kopf: (p) => `Auf einem Hof schlüpft aus jedem Ei im Brutkasten mit der Wahrscheinlichkeit ${p} ein Küken.`, setzt: 'In den Brutkasten kommen', dinge: 'Eier', erfolg: 'Küken', alle: 'schlüpft aus jedem Ei ein Küken', p: [0.75, 0.8, 0.85] }, s);

// ---------- Merkmale in der Bevölkerung ----------
function merkmal(o, stufe) {
  const { p } = o;
  if (stufe === 'leicht') {
    const n = wahl([50, 100, 200]);
    return teile(`${o.kopf} ${o.gruppe(n)}`, [sMu('Erwartung', `Wie viele davon ${o.frage} im Mittel?`, n, p), sKeiner('Niemand', `Wie wahrscheinlich ${o.keiner}?`, 10, p)].map((s, i) => { if (i === 1) s.frage = `Nun sind es nur 10 ${o.wort || 'Personen'}. ${s.frage}`; return s; }));
  }
  const n = wahl([20, 25, 30, 50]);
  if (stufe === 'mittel') {
    const k = Math.max(2, Math.round(n * p));
    return teile(`${o.kopf} ${o.gruppe(n)}`, [sMindestens('Mindestens eine', `Wie wahrscheinlich ${o.eine}?`, n, p, 1), sMindestens('Mehrere', `Wie wahrscheinlich sind es mindestens ${k} ${o.wort || 'Personen'}?`, n, p, k)]);
  }
  const ziel = wahl([0.9, 0.95, 0.99]);
  const nMin = kleinstesN(p, 1, ziel);
  return teile(o.kopf, [
    sMindestN(`Wie viele ${o.wort || 'Personen'}?`, `Wie viele ${o.wort || 'Personen'} braucht man mindestens, damit mit mindestens ${prz(ziel)} Wahrscheinlichkeit mindestens ${o.wort ? 'einer dabei ist, der' : 'eine dabei ist, die'} ${o.relativ}?`, p, 1, ziel),
    sMindestens('Noch eine zweite', `Es kommen genau ${nMin} ${o.wort || 'Personen'}. Wie wahrscheinlich sind dann mindestens zwei dabei, die ${o.mehrere}?`, nMin, p, 2),
  ]);
}
const blut = (s) => {
  const [g, p] = wahl([['0 negativ', 0.06], ['B positiv', 0.09], ['A negativ', 0.06]]);
  return merkmal({ p, kopf: `Etwa ${prz(p)} der Menschen in Deutschland haben die Blutgruppe ${g}.`, gruppe: (n) => `Zu einer Blutspende kommen ${n} zufällig ausgewählte Personen.`, frage: `haben ${g}`, keiner: `hat niemand ${g}`, eine: `hat mindestens eine Person ${g}`, relativ: `${g} hat`, mehrere: `${g} haben` }, s);
};
const farbsehen = (s) => {
  const links = Math.random() < 0.5;
  const verb = links ? 'sind linkshändig' : 'haben eine Rot-Grün-Sehschwäche', p = links ? 0.1 : 0.08;
  return merkmal({ p, kopf: links ? 'Etwa 10 % aller Menschen sind linkshändig.' : 'Etwa 8 % aller Männer haben eine Rot-Grün-Sehschwäche.', gruppe: (n) => `Es werden ${n} ${links ? 'Personen' : 'Männer'} zufällig ausgewählt.`, frage: verb, keiner: links ? 'ist niemand linkshändig' : 'hat keiner die Sehschwäche', eine: links ? 'ist mindestens eine Person linkshändig' : 'hat mindestens einer die Sehschwäche', relativ: links ? 'linkshändig ist' : 'die Sehschwäche hat', mehrere: links ? 'linkshändig sind' : 'die Sehschwäche haben', wort: links ? undefined : 'Männer' }, s);
};

const KARTE = situationen([
  { id: 'mc', titel: 'Ratetest', kontexte: [mcTest, wahrFalsch] },
  { id: 'qualitaet', titel: 'Qualitätskontrolle', kontexte: [teileFabrik, lampen] },
  { id: 'strafstoss', titel: 'Strafwürfe und Freiwürfe', kontexte: [handball, freiwurf] },
  { id: 'ueberbuchung', titel: 'Überbuchung', kontexte: [shuttle, kurs] },
  { id: 'keimrate', titel: 'Keimen und Schlüpfen', kontexte: [saat, eier] },
  { id: 'blutgruppen', titel: 'Blutgruppen und Merkmale', kontexte: [blut, farbsehen] },
]);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;
