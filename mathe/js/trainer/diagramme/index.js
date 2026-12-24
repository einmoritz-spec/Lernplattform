// Trainer: Daten darstellen und ablesen (Klasse 5/6): Strichliste, Säulen- und Liniendiagramm, irreführende Diagramme

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { auswahlSchritt as A, folge } from '../funktionsklassen/gemeinsam.js';
import { S, nz, dk, gl, pz } from './teile.js';
import { saeulen, linien } from './bild.js';

export const titel = 'Daten darstellen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const THEMEN = [
  { frage: 'Lieblingsobst der Klasse 6b', kat: ['Apfel', 'Banane', 'Erdbeere', 'Kiwi', 'Mango'] },
  { frage: 'Schulweg der Klasse 5a', kat: ['zu Fuß', 'Rad', 'Bus', 'Auto', 'Bahn'] },
  { frage: 'Haustiere in der Klasse 6c', kat: ['Hund', 'Katze', 'Fisch', 'Hase', 'keins'] },
  { frage: 'Lieblingssport der Klasse 5d', kat: ['Fußball', 'Schwimmen', 'Turnen', 'Tanzen', 'Reiten'] },
  { frage: 'Lieblingsfach der Klasse 6a', kat: ['Mathe', 'Kunst', 'Sport', 'Englisch', 'Musik'] },
];
const zahlF = (label, soll, nach) => ({ label, soll, typ: 'anzahl', nach });
const eindeutig = (w, f) => w.filter((x) => x === f(...w)).length === 1;
function werteMit(k, a, b) { let w; do w = Array.from({ length: k }, () => zufall(a, b)); while (!eindeutig(w, Math.max) || !eindeutig(w, Math.min)); return w; }
const summe = (l) => l.reduce((a, b) => a + b, 0);

// Strichliste als Bild: Fünferbündel mit Querstrich
function strichliste(kat, werte, fehlt = -1) {
  const B = 360, z = 34, H = kat.length * z + 8;
  let s = '';
  kat.forEach((k, i) => {
    const y = 8 + i * z;
    s += `<line x1="4" y1="${y + z - 6}" x2="${B - 4}" y2="${y + z - 6}" stroke="#e2e8f0"/><text x="8" y="${y + 17}" font-size="14" fill="#334155">${k}</text>`;
    if (i === fehlt) { s += `<text x="126" y="${y + 19}" font-size="18" font-weight="700" fill="#e11d48">?</text>`; return; }
    for (let j = 0; j < werte[i]; j++) {
      const x0 = 120 + Math.floor(j / 5) * 46;
      s += j % 5 === 4 ? `<line x1="${x0 - 3}" y1="${y + 20}" x2="${x0 + 27}" y2="${y + 5}" stroke="#0f172a" stroke-width="1.8"/>` : `<line x1="${x0 + (j % 5) * 8}" y1="${y + 3}" x2="${x0 + (j % 5) * 8}" y2="${y + 22}" stroke="#0f172a" stroke-width="1.8"/>`;
    }
  });
  return `<svg viewBox="0 0 ${B} ${H}" width="100%" role="img" aria-label="Strichliste" style="display:block;max-width:420px;margin:10px auto 0;background:#fff;border-radius:8px;font-family:Inter,system-ui,sans-serif">${s}</svg>`;
}

const modal = (kat, werte) => A({ id: 'max', titel: 'Häufigster Wert', frage: 'Welche Antwort wurde am häufigsten gegeben (Modalwert)?', optionen: kat.map((k, i) => ({ id: String(i), text: k })), soll: String(werte.indexOf(Math.max(...werte))),
  tipps: ['Suche die Antwort mit der größten Anzahl.'], loesung: `${kat[werte.indexOf(Math.max(...werte))]} (${Math.max(...werte)}-mal)` });

function strichAufgabe(stufe) {
  const t = wahl(THEMEN);
  const kat = mischen(t.kat).slice(0, stufe === 'leicht' ? 4 : 5);
  if (stufe === 'schwer') {
    let w, f, lo;
    do { w = werteMit(5, 3, 13); lo = w.indexOf(Math.min(...w)); } while ((Math.max(...w) - w[lo]) % 2);
    const hi = w.indexOf(Math.max(...w));
    do f = zufall(0, 4); while (f === lo || f === hi);
    const n = summe(w), d = w[hi] - w[lo];
    return folge({ text: `Umfrage: ${t.frage}. Insgesamt haben ${n} Kinder geantwortet. Bei „${kat[f]}“ fehlen die Striche.${strichliste(kat, w, f)}`, schritte: [
      S({ id: 'fehlt', titel: 'Fehlende Anzahl', frage: `Wie viele Kinder haben „${kat[f]}“ gewählt?`, felder: [zahlF('\\text{Anzahl} =', w[f])], tipps: ['Zähle zuerst alle anderen Zeilen zusammen.', `Ziehe diese Summe von ${n} ab.`], loesung: `\\(${n} - (${w.filter((_, i) => i !== f).join(' + ')}) = ${w[f]}\\)` }),
      S({ id: 'anteil', titel: 'Anteil', frage: `Welcher Anteil hat „${kat[f]}“ gewählt? Gib einen Bruch an oder Prozent mit einer Nachkommastelle.`, felder: [{ label: '\\text{Anteil} =', soll: w[f] / n, typ: 'w' }], tipps: ['Anteil = Anzahl durch Gesamtzahl.'], loesung: `\\(\\dfrac{${w[f]}}{${n}} ${pz(w[f] / n)}\\)` }),
      S({ id: 'wechsel', titel: 'Ausgleichen', frage: `Wie viele Kinder müssten von „${kat[hi]}“ zu „${kat[lo]}“ wechseln, damit beide gleich oft vorkommen?`, felder: [zahlF('\\text{Kinder} =', d / 2)], tipps: ['Bestimme zuerst den Unterschied.', 'Jedes Kind, das wechselt, verkleinert den Unterschied um 2.'], loesung: `\\((${w[hi]} - ${w[lo]}) : 2 = ${d / 2}\\)`, falsch: [{ wert: d, hinweis: 'Wechselt ein Kind, wird die eine Zeile kleiner und zugleich die andere größer.' }] }),
    ] });
  }
  const w = werteMit(kat.length, stufe === 'leicht' ? 2 : 3, stufe === 'leicht' ? 9 : 14), n = summe(w);
  const [i1, i2] = mischen(kat.map((_, i) => i)).slice(0, 2).sort((a, b) => w[b] - w[a]);
  const sch = [
    S({ id: 'anz', titel: 'Ablesen', frage: `Wie viele Kinder haben „${kat[i1]}“ gewählt?`, felder: [zahlF('\\text{Anzahl} =', w[i1])], tipps: ['Ein Bündel mit Querstrich zählt 5.'], loesung: `${w[i1]}` }),
    S({ id: 'ges', titel: 'Gesamtzahl', frage: 'Wie viele Kinder wurden insgesamt befragt?', felder: [zahlF('n =', n)], tipps: ['Zähle alle Zeilen zusammen.'], loesung: `\\(n = ${w.join(' + ')} = ${n}\\)` }),
    modal(kat, w),
  ];
  if (stufe === 'mittel') sch.push(
    S({ id: 'diff', titel: 'Vergleichen', frage: `Wie viele Kinder mehr haben „${kat[i1]}“ als „${kat[i2]}“ gewählt?`, felder: [zahlF('\\text{Unterschied} =', w[i1] - w[i2])], tipps: ['Bilde die Differenz der beiden Anzahlen.'], loesung: `\\(${w[i1]} - ${w[i2]} = ${w[i1] - w[i2]}\\)` }),
    S({ id: 'anteil', titel: 'Anteil', frage: `Welcher Anteil der Befragten hat „${kat[i1]}“ gewählt? Gib einen Bruch an oder Prozent mit einer Nachkommastelle.`, felder: [{ label: '\\text{Anteil} =', soll: w[i1] / n, typ: 'w' }], tipps: ['Anteil = Anzahl durch Gesamtzahl.', `Die Gesamtzahl ist ${n}.`], loesung: `\\(\\dfrac{${w[i1]}}{${n}} ${pz(w[i1] / n)}\\)` }),
  );
  return folge({ text: `Umfrage: ${t.frage}. Die Strichliste zeigt das Ergebnis.${strichliste(kat, w)}`, schritte: sch });
}

function saeulenAufgabe(stufe) {
  const t = wahl(THEMEN);
  const kat = t.kat.slice(0, stufe === 'leicht' ? 4 : 5);
  if (stufe === 'leicht') {
    const w = werteMit(4, 1, 10), hi = w.indexOf(Math.max(...w)), lo = w.indexOf(Math.min(...w)), i = zufall(0, 3);
    return folge({ text: `Umfrage: ${t.frage}.${saeulen({ werte: w, labels: kat, max: 11 })}`, schritte: [
      S({ id: 'anz', titel: 'Ablesen', frage: `Wie viele Kinder haben „${kat[i]}“ gewählt?`, felder: [zahlF('\\text{Anzahl} =', w[i])], tipps: ['Gehe vom oberen Ende der Säule waagrecht zur Zahlenachse.'], loesung: `${w[i]}` }),
      modal(kat, w),
      S({ id: 'diff', titel: 'Vergleichen', frage: `Wie viele Kinder mehr haben „${kat[hi]}“ als „${kat[lo]}“ gewählt?`, felder: [zahlF('\\text{Unterschied} =', w[hi] - w[lo])], tipps: ['Lies beide Säulen ab und bilde die Differenz.'], loesung: `\\(${w[hi]} - ${w[lo]} = ${w[hi] - w[lo]}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const N = wahl([20, 40, 50]);
    let w;
    do { w = Array.from({ length: 4 }, () => 2 * zufall(1, Math.floor(N / 6))); w.push(N - summe(w)); } while (w[4] < 2 || w[4] > 24);
    const i = zufall(0, 4), j = (i + zufall(1, 4)) % 5;
    return folge({ text: `Umfrage: ${t.frage}.${saeulen({ werte: w, labels: kat, max: Math.max(...w) + 2, schritt: 2 })}`, schritte: [
      S({ id: 'ges', titel: 'Gesamtzahl', frage: 'Wie viele Kinder wurden befragt?', felder: [zahlF('n =', N)], tipps: ['Achte auf die Schritte an der Achse.', 'Lies jede Säule ab und addiere.'], loesung: `\\(${w.join(' + ')} = ${N}\\)` }),
      S({ id: 'anteil', titel: 'Anteil in Prozent', frage: `Wie viel Prozent haben „${kat[i]}“ gewählt?`, felder: [{ label: 'p =', soll: (100 * w[i]) / N, typ: 'p', nach: '\\%' }], tipps: ['Anteil = Anzahl durch Gesamtzahl.', `\\(\\frac{${w[i]}}{${N}}\\) auf Hundertstel erweitern.`], loesung: `\\(\\dfrac{${w[i]}}{${N}} = ${nz((100 * w[i]) / N)}\\,\\%\\)`, falsch: [{ wert: w[i], hinweis: 'Das ist die Anzahl. Teile noch durch die Gesamtzahl.' }] }),
      S({ id: 'zus', titel: 'Zusammen', frage: `Welcher Anteil hat „${kat[i]}“ oder „${kat[j]}“ gewählt? Gib einen Bruch oder Prozent an.`, felder: [{ label: '\\text{Anteil} =', soll: (w[i] + w[j]) / N, typ: 'w' }], tipps: ['Addiere zuerst die beiden Anzahlen.'], loesung: `\\(\\dfrac{${w[i]} + ${w[j]}}{${N}} = \\dfrac{${w[i] + w[j]}}{${N}} ${pz((w[i] + w[j]) / N)}\\)` }),
    ] });
  }
  let w;
  do w = Array.from({ length: 5 }, () => zufall(3, 13)); while (new Set(w).size < 3);
  const N = summe(w), f = zufall(0, 4);
  const rest = [0, 1, 2, 3, 4].filter((i) => i !== f);
  const [a, b] = mischen(rest).slice(0, 2).sort((x, y) => w[y] - w[x]);
  const mehr = (100 * (w[a] - w[b])) / w[b];
  return folge({ text: `Umfrage: ${t.frage}. Befragt wurden ${N} Kinder. Die Säule bei „${kat[f]}“ fehlt noch.${saeulen({ werte: w.map((x, i) => (i === f ? 0 : x)), labels: kat, max: 14, fehlt: f, label: 'Säulendiagramm mit einer fehlenden Säule' })}`, schritte: [
    S({ id: 'fehlt', titel: 'Fehlende Säule', frage: 'Wie hoch muss die fehlende Säule sein?', felder: [zahlF('h =', w[f])], tipps: ['Addiere die vier sichtbaren Säulen.', `Der Rest bis ${N} gehört zur fehlenden Säule.`], loesung: `\\(${N} - (${rest.map((i) => w[i]).join(' + ')}) = ${w[f]}\\)` }),
    S({ id: 'anteil', titel: 'Anteil', frage: `Wie viel Prozent haben „${kat[f]}“ gewählt? Runde auf eine Nachkommastelle.`, felder: [{ label: 'p \\approx', soll: (100 * w[f]) / N, typ: 'p', nach: '\\%' }], tipps: ['Anzahl durch Gesamtzahl, dann mal 100.'], loesung: `\\(\\dfrac{${w[f]}}{${N}} ${pz(w[f] / N)}\\)` }),
    S({ id: 'mehr', titel: 'Um wie viel Prozent?', frage: `Um wie viel Prozent ist die Säule „${kat[a]}“ höher als „${kat[b]}“? Runde auf eine Nachkommastelle.`, felder: [{ label: 'p \\approx', soll: mehr, typ: 'p', nach: '\\%' }], tipps: [`Der Grundwert ist die Säule „${kat[b]}“.`, 'Unterschied durch Grundwert.'], loesung: `\\(\\dfrac{${w[a]} - ${w[b]}}{${w[b]}} ${pz(mehr / 100)}\\)` }),
  ] });
}

const MONATE = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun'];
const REIHEN = [
  { text: (n) => `${n} notiert, wie viele Bücher die Klasse jeden Monat ausleiht.`, titel: 'Bücher', was: 'Bücher' },
  { text: (n) => `${n} zählt, an wie vielen Tagen im Monat sie oder er mit dem Rad zur Schule fährt.`, titel: 'Tage', was: 'Tage' },
  { text: (n) => `${n} führt die Torstatistik der Mannschaft.`, titel: 'Tore', was: 'Tore' },
];
const NAMEN = ['Ayla', 'Ben', 'Carla', 'David', 'Elif', 'Finn', 'Hanna', 'Jonas'];

function durchschnittAufgabe(stufe) {
  const r = wahl(REIHEN), name = wahl(NAMEN), k = stufe === 'leicht' ? 4 : stufe === 'mittel' ? 6 : 5;
  const x = MONATE.slice(0, k);
  let w;
  do w = Array.from({ length: k }, () => zufall(2, stufe === 'leicht' ? 10 : 16)); while (stufe === 'mittel' ? summe(w) % k === 0 : summe(w) % k !== 0 || new Set(w).size < 3);
  const n = summe(w), m = n / k, max = stufe === 'leicht' ? 11 : 18, schritt = stufe === 'leicht' ? 1 : 2;
  const grid = { max, schritt: stufe === 'leicht' ? 1 : 1, titel: r.titel, jede: stufe === 'leicht' ? 1 : schritt };
  if (stufe === 'schwer') {
    const f = zufall(0, 4), m2 = m + 1, neu = m2 * 6 - n;
    return folge({ text: `${r.text(name)} Von Januar bis Mai waren es im Durchschnitt ${m} ${r.was} pro Monat. Eine Säule fehlt.${saeulen({ werte: w.map((v, i) => (i === f ? 0 : v)), labels: x, fehlt: f, ...grid, label: 'Säulendiagramm mit einer fehlenden Säule' })}`, schritte: [
      S({ id: 'fehlt', titel: 'Fehlender Monat', frage: `Wie viele ${r.was} waren es im ${x[f]}?`, felder: [zahlF('h =', w[f])], tipps: ['Gesamtzahl = Durchschnitt · Anzahl der Monate.', `\\(${m} \\cdot 5 = ${n}\\). Ziehe die sichtbaren Säulen ab.`], loesung: `\\(${n} - (${w.filter((_, i) => i !== f).join(' + ')}) = ${w[f]}\\)` }),
      S({ id: 'neu', titel: 'Ziel für Juni', frage: `Wie viele ${r.was} müssten es im Juni sein, damit der Durchschnitt aller sechs Monate ${m2} ist?`, felder: [zahlF('x =', neu)], tipps: ['Berechne die nötige Gesamtzahl für 6 Monate.', `\\(${m2} \\cdot 6 - ${n}\\)`], loesung: `\\(${m2} \\cdot 6 - ${n} = ${neu}\\)`, falsch: [{ wert: m2, hinweis: 'Ein Monat mit genau dem neuen Durchschnitt hebt den Gesamtschnitt nur ein wenig. Rechne über die Gesamtzahl.' }] }),
    ] });
  }
  const sch = [
    S({ id: 'ges', titel: 'Gesamtzahl', frage: `Wie viele ${r.was} waren es in diesen ${k} Monaten zusammen?`, felder: [zahlF('s =', n)], tipps: ['Lies jede Säule ab und addiere.'], loesung: `\\(${w.join(' + ')} = ${n}\\)` }),
    S({ id: 'mittel', titel: 'Durchschnitt', frage: stufe === 'leicht' ? 'Wie viele waren es im Durchschnitt pro Monat?' : 'Berechne den Durchschnitt pro Monat. Runde auf eine Nachkommastelle.', felder: [{ label: stufe === 'leicht' ? '\\bar x =' : '\\bar x \\approx', soll: m, typ: stufe === 'leicht' ? 'z' : 'r', st: 1 }], tipps: ['Durchschnitt = Summe durch Anzahl der Werte.', `\\(${n} : ${k}\\)`], loesung: `\\(\\bar x = ${n} : ${k} ${gl(m, 1)}\\)` }),
  ];
  if (stufe === 'mittel') {
    const ueber = w.filter((v) => v > m).length;
    sch.push(S({ id: 'ueber', titel: 'Über dem Durchschnitt', frage: 'In wie vielen Monaten lag der Wert über dem Durchschnitt?', felder: [zahlF('\\text{Monate} =', ueber)], tipps: ['Vergleiche jede Säule mit dem Durchschnitt.'], loesung: `${ueber} Monate liegen über \\(${nz(m, 1)}\\).` }));
  }
  return folge({ text: `${r.text(name)}${saeulen({ werte: w, labels: x, ...grid })}`, schritte: sch });
}

const zweiStellen = (i) => String(i).padStart(2, '0');
function linienAufgabe(stufe) {
  if (stufe === 'schwer') {
    const x = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
    let a, b, d;
    do { a = x.map(() => zufall(12, 26)); b = x.map(() => zufall(10, 24)); d = a.map((v, i) => Math.abs(v - b[i])); } while (!eindeutig(d, Math.max) || a.every((v, i) => v <= b[i]) || a.every((v, i) => v > b[i]));
    const iMax = d.indexOf(Math.max(...d)), mehr = a.filter((v, i) => v > b[i]).length, mb = summe(b) / 7;
    return folge({ text: `Das Liniendiagramm zeigt die Mittagstemperaturen (in °C) in zwei Städten während einer Woche.${linien({ x, reihen: [{ name: 'Stadt A', werte: a }, { name: 'Stadt B', werte: b }], min: 8, max: 28, schritt: 1, jede: 2, titel: '°C' })}`, schritte: [
      A({ id: 'unterschied', titel: 'Größter Unterschied', frage: 'An welchem Tag war der Temperaturunterschied am größten?', optionen: x.map((t, i) => ({ id: String(i), text: t })), soll: String(iMax), tipps: ['Suche den größten senkrechten Abstand der beiden Linien.'], loesung: `${x[iMax]}: \\(${Math.max(a[iMax], b[iMax])} - ${Math.min(a[iMax], b[iMax])} = ${d[iMax]}\\) Grad` }),
      S({ id: 'mehr', titel: 'Wärmer', frage: 'An wie vielen Tagen war es in Stadt A wärmer als in Stadt B?', felder: [zahlF('\\text{Tage} =', mehr)], tipps: ['Zähle die Tage, an denen Linie A über Linie B liegt.'], loesung: `${mehr} Tage` }),
      S({ id: 'schnitt', titel: 'Wochenmittel', frage: 'Wie hoch war die Mittagstemperatur in Stadt B im Durchschnitt? Runde auf eine Nachkommastelle.', felder: [{ label: '\\bar x \\approx', soll: mb, typ: 'r', st: 1, nach: '°\\text{C}' }], tipps: ['Lies alle sieben Werte von B ab.', 'Summe durch 7.'], loesung: `\\((${b.join(' + ')}) : 7 = ${summe(b)} : 7 ${gl(mb, 1)}\\)` }),
    ] });
  }
  const art = wahl(['temp', 'pflanze', 'konto']);
  let x, w, o, text;
  if (art === 'temp') {
    x = [6, 9, 12, 15, 18, 21].map((h) => `${zweiStellen(h)}`);
    do { const t = zufall(4, 12); w = [t, t + zufall(2, 5)]; w.push(w[1] + zufall(3, 7)); w.push(w[2] + zufall(1, 4)); w.push(w[3] - zufall(2, 5)); w.push(w[4] - zufall(3, 6)); } while (!eindeutig(w, Math.max) || Math.min(...w) < 0);
    o = { min: 0, max: 28, schritt: 1, jede: 2, titel: '°C', xTitel: 'Uhrzeit' };
    text = 'Das Liniendiagramm zeigt, wie sich die Temperatur an einem Tag entwickelt hat.';
  } else if (art === 'pflanze') {
    x = ['0', '1', '2', '3', '4', '5'];
    do { w = [zufall(2, 4)]; for (let i = 1; i < 6; i++) w.push(w[i - 1] + zufall(1, 7)); } while (w[5] > 29);
    o = { min: 0, max: 30, schritt: 1, jede: 5, titel: 'cm', xTitel: 'Woche' };
    text = `${wahl(NAMEN)} misst jede Woche die Höhe einer Sonnenblume (in cm).`;
  } else {
    x = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun'];
    do { w = [zufall(8, 14)]; for (let i = 1; i < 6; i++) w.push(w[i - 1] + wahl([-5, -4, -2, -1, 1, 3, 4, 6])); } while (Math.min(...w) < 1 || Math.max(...w) > 27 || !eindeutig(w, Math.max));
    o = { min: 0, max: 28, schritt: 1, jede: 2, titel: '€', xTitel: 'Monatsende' };
    text = `Das Diagramm zeigt, wie viel Geld am Monatsende in ${wahl(NAMEN)}s Spardose ist (in €).`;
  }
  const einheit = art === 'temp' ? 'Grad' : art === 'pflanze' ? 'cm' : '€';
  const wann = (i) => (art === 'temp' ? `um ${x[i]} Uhr` : art === 'pflanze' ? (i === 0 ? 'zu Beginn' : `nach ${x[i]} ${x[i] === '1' ? 'Woche' : 'Wochen'}`) : `Ende ${x[i]}`);
  const zeitraum = (i, j) => (art === 'temp' ? `von ${x[i]} Uhr bis ${x[j]} Uhr` : art === 'pflanze' ? `von Woche ${x[i]} bis Woche ${x[j]}` : `von Ende ${x[i]} bis Ende ${x[j]}`);
  const bild = linien({ x, reihen: [{ werte: w }], ...o });
  const i = zufall(1, 4), iMax = w.indexOf(Math.max(...w));
  if (stufe === 'leicht') return folge({ text: `${text}${bild}`, schritte: [
    S({ id: 'wert', titel: 'Ablesen', frage: `Welchen Wert liest du ${wann(i)} ab?`, felder: [{ label: '\\text{Wert} =', soll: w[i] }], tipps: ['Suche den Punkt und gehe waagrecht zur Achse links.'], loesung: `${w[i]} ${einheit}` }),
    A({ id: 'max', titel: 'Höchster Wert', frage: 'Wann ist der Wert am höchsten?', optionen: x.map((t, j) => ({ id: String(j), text: wann(j) })), soll: String(iMax), tipps: ['Suche den höchsten Punkt.'], loesung: `${wann(iMax)} (${w[iMax]} ${einheit})` }),
  ] });
  // größter Anstieg muss eindeutig sein
  const diff = w.slice(1).map((v, j) => v - w[j]);
  const g = Math.max(...diff), anstieg = diff.indexOf(g), eind = diff.filter((v) => v === g).length === 1;
  const [p, q] = [zufall(0, 2), zufall(3, 5)];
  const sch = [
    S({ id: 'aend', titel: 'Veränderung', frage: `Um wie viel hat sich der Wert ${zeitraum(p, q)} verändert? Eine Abnahme schreibst du negativ.`, felder: [{ label: '\\text{Änderung} =', soll: w[q] - w[p] }], tipps: ['Lies beide Werte ab.', 'Späterer Wert minus früherer Wert.'], loesung: `\\(${w[q]} - ${w[p]} = ${w[q] - w[p]}\\) ${einheit}` }),
  ];
  if (eind) sch.push(A({ id: 'steil', titel: 'Stärkster Anstieg', frage: 'In welchem Abschnitt ist der Wert am stärksten gestiegen?', optionen: diff.map((_, j) => ({ id: String(j), text: zeitraum(j, j + 1) })), soll: String(anstieg), tipps: ['Je steiler die Linie nach oben geht, desto stärker der Anstieg.'], loesung: `${zeitraum(anstieg, anstieg + 1)}: plus ${g} ${einheit}` }));
  sch.push(S({ id: 'spanne', titel: 'Unterschied', frage: 'Wie groß ist der Unterschied zwischen dem höchsten und dem niedrigsten Wert?', felder: [{ label: '\\text{Unterschied} =', soll: Math.max(...w) - Math.min(...w) }], tipps: ['Suche den höchsten und den tiefsten Punkt.'], loesung: `\\(${Math.max(...w)} - ${Math.min(...w)} = ${Math.max(...w) - Math.min(...w)}\\) ${einheit}` }));
  return folge({ text: `${text}${bild}`, schritte: sch });
}

// Zwei Quadrate: Seitenlänge vervielfacht, obwohl sich nur der Wert vervielfacht
function quadrate(f) {
  const a = 40;
  return `<svg viewBox="0 0 360 ${a * f + 34}" width="100%" role="img" aria-label="Zwei unterschiedlich große Quadrate als Bildsymbole" style="display:block;max-width:420px;margin:10px auto 0;background:#fff;border-radius:8px;font-family:Inter,system-ui,sans-serif"><rect x="40" y="${a * f + 8 - a}" width="${a}" height="${a}" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/><rect x="160" y="8" width="${a * f}" height="${a * f}" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/><text x="60" y="${a * f + 26}" font-size="13" text-anchor="middle">2024</text><text x="${160 + (a * f) / 2}" y="${a * f + 26}" font-size="13" text-anchor="middle">2025</text></svg>`;
}

const FIRMEN = [
  { wer: 'Ein Eisladen', was: 'verkaufte Eisbecher', titel: 'Becher', spruch: 'Der Verkauf ist explodiert!' },
  { wer: 'Ein Sportverein', was: 'Mitglieder', titel: 'Mitglieder', spruch: 'Riesiger Zulauf!' },
  { wer: 'Eine Fahrradwerkstatt', was: 'reparierte Räder', titel: 'Räder', spruch: 'Die Aufträge schießen in die Höhe!' },
];

function irrefuehrendAufgabe(stufe) {
  const c = wahl(FIRMEN);
  if (stufe === 'schwer' && Math.random() < 0.5) {
    const f = wahl([2, 3]), wert = 10 * zufall(3, 12);
    return folge({ text: `${c.wer} zeigt zwei Jahreszahlen mit Bildern: 2024 waren es ${wert} ${c.was}, 2025 waren es ${f * wert}. Die Seitenlänge des rechten Quadrats ist ${f}-mal so groß wie die des linken.${quadrate(f)}`, schritte: [
      S({ id: 'wert', titel: 'Wirklicher Faktor', frage: 'Wie viel Mal so groß ist der Wert 2025 im Vergleich zu 2024?', felder: [{ label: '\\text{Faktor} =', soll: f }], tipps: ['Teile den neuen Wert durch den alten.'], loesung: `\\(${f * wert} : ${wert} = ${f}\\)` }),
      S({ id: 'flaeche', titel: 'Faktor im Bild', frage: 'Wie viel Mal so groß ist die Fläche des rechten Quadrats?', felder: [{ label: '\\text{Faktor} =', soll: f * f }], tipps: ['Fläche = Seite mal Seite.', `Beide Seiten sind ${f}-mal so lang.`], loesung: `\\(${f} \\cdot ${f} = ${f * f}\\)`, falsch: [{ wert: f, hinweis: 'Länge und Breite sind beide vergrößert. Denke an die Fläche.' }] }),
      A({ id: 'warum', titel: 'Beurteilen', frage: 'Warum täuscht das Bild?', optionen: mischen([{ id: 'r', text: 'Die Fläche wächst viel stärker als der Wert.' }, { id: 'a', text: 'Die Jahreszahlen stehen unter dem Bild.' }, { id: 'b', text: 'Quadrate dürfen nur Flächen darstellen, die gleich groß sind.' }]), soll: 'r', tipps: ['Das Auge vergleicht die Flächen.'], loesung: `Die Fläche ist ${f * f}-mal so groß, der Wert nur ${f}-mal.` }),
    ] });
  }
  const u = wahl([2, 5, 10]), s = u * wahl([20, 30, 40, 50]), F = wahl([2, 3, 4]), a = s + u, b = s + F * u;
  const bild = saeulen({ werte: [a, b], labels: ['2024', '2025'], min: s, max: b + u, schritt: u, titel: c.titel, label: 'Säulendiagramm mit zwei Säulen' });
  const text = `${c.wer} wirbt: „${c.spruch}“ Dazu gehört dieses Diagramm (${c.was}).${bild}`;
  const ablesen = S({ id: 'lesen', titel: 'Ablesen', frage: 'Lies beide Werte ab.', felder: [zahlF('2024:', a), zahlF('2025:', b)], tipps: ['Die Achse beginnt nicht bei 0. Lies die Zahlen genau.'], loesung: `2024: ${a}, 2025: ${b}` });
  const grund = A({ id: 'warum', titel: 'Beurteilen', frage: 'Was macht das Diagramm irreführend?', optionen: mischen([{ id: 'r', text: 'Die y-Achse beginnt nicht bei 0.' }, { id: 'f', text: 'Die Säulen sind gleich breit.' }, { id: 'j', text: 'Die Jahre stehen in der richtigen Reihenfolge.' }]), soll: 'r', tipps: ['Schau dir die unterste Zahl der Achse an.'], loesung: 'Die y-Achse ist abgeschnitten. Dadurch wirkt der Unterschied viel größer.' });
  if (stufe === 'leicht') return folge({ text, schritte: [
    S({ id: 'start', titel: 'Achse', frage: 'Bei welcher Zahl beginnt die y-Achse?', felder: [zahlF('\\text{Start} =', s)], tipps: ['Lies die unterste Zahl an der Achse.'], loesung: `bei ${s}` }),
    ablesen, grund,
  ] });
  const auge = S({ id: 'auge', titel: 'Eindruck', frage: 'Wie viel Mal so hoch ist die rechte Säule gezeichnet wie die linke?', felder: [{ label: '\\text{Faktor} =', soll: F }], tipps: ['Zähle für jede Säule die Kästchen über der untersten Linie.'], loesung: `\\(${F * u} : ${u} = ${F}\\)` });
  if (stufe === 'mittel') return folge({ text, schritte: [
    auge, ablesen,
    S({ id: 'echt', titel: 'Wirklicher Zuwachs', frage: 'Um wie viele ist der Wert wirklich gestiegen?', felder: [zahlF('\\text{Zuwachs} =', b - a)], tipps: ['Neuer Wert minus alter Wert.'], loesung: `\\(${b} - ${a} = ${b - a}\\)` }),
    grund,
  ] });
  const p = (b - a) / a;
  return folge({ text, schritte: [
    auge,
    S({ id: 'proz', titel: 'Wirklicher Zuwachs', frage: 'Um wie viel Prozent ist der Wert wirklich gestiegen? Runde auf eine Nachkommastelle.', felder: [{ label: 'p \\approx', soll: 100 * p, typ: 'p', nach: '\\%' }], tipps: ['Zuwachs durch alten Wert.', `\\(\\frac{${b} - ${a}}{${a}}\\)`], loesung: `\\(\\dfrac{${b - a}}{${a}} ${pz(p)}\\)`, falsch: [{ wert: 100 * (F - 1), hinweis: 'Das ist der Eindruck aus dem Bild. Rechne mit den abgelesenen Werten.' }] }),
    S({ id: 'fair', titel: 'Ehrlich zeichnen', frage: `Die Achse beginnt nun bei 0, ${u} ${c.titel} sind 1 mm hoch. Wie hoch sind die beiden Säulen in mm?`, felder: [{ label: '2024:', soll: a / u, nach: '\\text{ mm}' }, { label: '2025:', soll: b / u, nach: '\\text{ mm}' }], tipps: ['Teile jeden Wert durch den Wert für 1 mm.'], loesung: `\\(${a} : ${u} = ${a / u}\\) mm und \\(${b} : ${u} = ${b / u}\\) mm. So sind die Säulen fast gleich hoch.` }),
  ] });
}

const TYPEN = { strichliste: strichAufgabe, saeulen: saeulenAufgabe, durchschnitt: durchschnittAufgabe, linien: linienAufgabe, irrefuehrend: irrefuehrendAufgabe };
export const arten = [
  { id: 'strichliste', titel: 'Strichliste auswerten' },
  { id: 'saeulen', titel: 'Säulendiagramm und Anteile' },
  { id: 'durchschnitt', titel: 'Durchschnitt aus Diagrammen' },
  { id: 'linien', titel: 'Liniendiagramm lesen' },
  { id: 'irrefuehrend', titel: 'Irreführende Diagramme' },
];
export function neueAufgabe(stufe, art) {
  return (TYPEN[art] || TYPEN[wahl(arten).id])(stufe);
}
