// Trainer: Proportionale und antiproportionale Zuordnungen – Tabellen und Graphen
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { d, wahl, zufall, mischen, svg, exaktSchritt } from '../bruchrechnen/teile.js';

export const titel = 'Zuordnungen';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'proportional', titel: 'Proportional' },
  { id: 'antiproportional', titel: 'Antiproportional' },
  { id: 'erkennen', titel: 'Art erkennen' },
  { id: 'graph', titel: 'Tabelle und Graph' },
];

const schritt = exaktSchritt;
const r = (v) => +v.toFixed(6);
const tabelle = (xs, ys) => `\\begin{array}{c|${'c'.repeat(xs.length)}} x & ${xs.map((v) => (v === '?' ? v : d(v))).join(' & ')} \\\\ \\hline y & ${ys.map((v) => (v === '?' ? v : d(v))).join(' & ')} \\end{array}`;
const ART2 = [{ id: 'p', text: 'proportional' }, { id: 'a', text: 'antiproportional' }];
const ART3 = [...ART2, { id: 'n', text: 'keins von beiden' }];
const waehle = (l, n) => mischen(l).slice(0, n).sort((a, b) => a - b);
const KONST = [24, 36, 48, 60, 72, 120];
const teilerVon = (K) => Array.from({ length: 30 }, (_, i) => i + 1).filter((x) => K % x === 0 && K / x <= 60);

// ---------- proportional ----------
const PROP = {
  leicht: () => {
    const k = zufall(2, 9), [a, b, c] = waehle([2, 3, 4, 5, 6, 7, 8], 3), neu = zufall(10, 12);
    return folge({ text: 'Die Zuordnung ist proportional.', tex: tabelle([1, a, b, c], [k, k * a, '?', k * c]), schritte: [
      schritt({ id: 'k', titel: 'Faktor', frage: 'Mit welcher Zahl wird x malgenommen, um y zu erhalten?', felder: [{ label: 'k =', soll: k }], tipps: ['Schau auf die Spalte mit \\(x = 1\\).'], loesung: `\\(k = ${k}\\)` }),
      schritt({ id: 'f', titel: 'Fehlender Wert', frage: `Welcher y-Wert gehört zu \\(x = ${b}\\)?`, felder: [{ label: 'y =', soll: k * b }], tipps: ['\\(y = k \\cdot x\\)'], loesung: `\\(${k} \\cdot ${b} = ${k * b}\\)` }),
      schritt({ id: 'n', titel: 'Neuer Wert', frage: `Welcher y-Wert gehört zu \\(x = ${neu}\\)?`, felder: [{ label: 'y =', soll: k * neu }], tipps: ['Dieselbe Rechnung wie vorher.'], loesung: `\\(${k} \\cdot ${neu} = ${k * neu}\\)` }),
    ] });
  },
  mittel: () => {
    const [was, ex, ey, k] = wahl([['Äpfel an einem Marktstand', 'Gewicht in kg', 'Preis in €', wahl([2.4, 2.8, 3.2, 1.8])], ['Stoff im Stoffladen', 'Länge in m', 'Preis in €', wahl([6.5, 7.5, 8.4, 4.5])], ['ein Wasserhahn, der gleichmäßig läuft', 'Zeit in min', 'Wasser in l', wahl([7.5, 8.5, 12, 9])]]);
    const [a, b, c] = waehle([2, 3, 4, 5, 6, 8], 3), neu = wahl([10, 12, 15]);
    return folge({ text: `Proportionale Zuordnung für ${was} (x: ${ex}, y: ${ey}).`, tex: tabelle([a, b, c], [r(k * a), '?', r(k * c)]), schritte: [
      schritt({ id: 'k', titel: 'Wert für 1', frage: 'Welcher y-Wert gehört zu \\(x = 1\\)?', felder: [{ label: 'k =', soll: k }], tipps: ['Teile einen y-Wert durch den zugehörigen x-Wert.', `\\(${d(k * a)} : ${a}\\)`], loesung: `\\(${d(k * a)} : ${a} = ${d(k)}\\)` }),
      schritt({ id: 'f', titel: 'Fehlender Wert', frage: `Welcher y-Wert gehört zu \\(x = ${b}\\)?`, felder: [{ label: 'y =', soll: r(k * b) }], tipps: ['Wert für 1 mal \\(x\\).'], loesung: `\\(${d(k)} \\cdot ${b} = ${d(k * b)}\\)` }),
      schritt({ id: 'n', titel: 'Rückwärts', frage: `Zu welchem x-Wert gehört \\(y = ${d(k * neu)}\\)?`, felder: [{ label: 'x =', soll: neu }], tipps: ['Wie oft passt der Wert für 1 hinein?', `\\(${d(k * neu)} : ${d(k)}\\)`], loesung: `\\(${d(k * neu)} : ${d(k)} = ${neu}\\)` }),
    ] });
  },
  schwer: () => {
    const k = wahl([1.5, 2.5, 3.5, 0.75, 1.25, 4.5]), a = wahl([4, 8, 12]), b = a + wahl([8, 12, 16]), c = a + b, neu = wahl([2, 6, 10]) * 2;
    return folge({ text: 'Die Zuordnung ist proportional. Es gibt keine Spalte mit \\(x = 1\\).', tex: tabelle([a, b, '?'], [r(k * a), '?', r(k * c)]), schritte: [
      schritt({ id: 'y', titel: 'Zweite Spalte', frage: `Welcher y-Wert gehört zu \\(x = ${b}\\)?`, felder: [{ label: 'y =', soll: r(k * b) }], tipps: ['Bestimme zuerst \\(y : x\\) aus der ersten Spalte.', `\\(k = ${d(k * a)} : ${a}\\)`], loesung: `\\(k = ${d(k)}, \\quad ${d(k)} \\cdot ${b} = ${d(k * b)}\\)` }),
      schritt({ id: 'x', titel: 'Dritte Spalte', frage: `Welcher x-Wert gehört zu \\(y = ${d(k * c)}\\)?`, felder: [{ label: 'x =', soll: c }], tipps: ['Rückwärts: teile y durch k.', 'Oder: Die dritte Spalte ist die Summe der ersten beiden.'], loesung: `\\(${d(k * c)} : ${d(k)} = ${c}\\)` }),
      schritt({ id: 'g', titel: 'Gleichung', frage: `Schreibe die Zuordnung als \\(y = k \\cdot x\\) und berechne y für \\(x = ${neu}\\).`, felder: [{ label: 'y =', soll: r(k * neu) }], tipps: ['Setze k und den x-Wert ein.'], loesung: `\\(y = ${d(k)} \\cdot ${neu} = ${d(k * neu)}\\)` }),
    ] });
  },
};

// ---------- antiproportional ----------
const antiTab = (text) => {
  const K = wahl(KONST), t = teilerVon(K), [a, b, c, e] = waehle(t.filter((x) => x > 1), 4), neu = wahl(t.filter((x) => ![a, b, c, e].includes(x)));
  return { K, a, b, c, e, neu, text };
};
const ANTI = {
  leicht: () => {
    const { K, a, b, c, e, neu } = antiTab();
    return folge({ text: 'Die Zuordnung ist antiproportional.', tex: tabelle([a, b, c, e], [K / a, K / b, '?', K / e]), schritte: [
      schritt({ id: 'k', titel: 'Produkt', frage: 'Wie groß ist das Produkt \\(x \\cdot y\\)?', felder: [{ label: 'k =', soll: K }], tipps: ['Nimm einen x-Wert mit seinem y-Wert mal.'], loesung: `\\(${a} \\cdot ${K / a} = ${K}\\)` }),
      schritt({ id: 'f', titel: 'Fehlender Wert', frage: `Welcher y-Wert gehört zu \\(x = ${c}\\)?`, felder: [{ label: 'y =', soll: K / c }], tipps: ['\\(y = k : x\\)'], loesung: `\\(${K} : ${c} = ${K / c}\\)` }),
      schritt({ id: 'n', titel: 'Neuer Wert', frage: `Welcher y-Wert gehört zu \\(x = ${neu}\\)?`, felder: [{ label: 'y =', soll: K / neu }], tipps: ['Dieselbe Rechnung.'], loesung: `\\(${K} : ${neu} = ${K / neu}\\)` }),
    ] });
  },
  mittel: () => {
    const [satz, ex, ey, K] = wahl([['Eine Strecke wird mit verschiedenen Geschwindigkeiten gefahren.', 'Geschwindigkeit in km/h', 'Zeit in h', 240], ['Ein Gewinn wird gleichmäßig verteilt.', 'Personen', 'Euro pro Person', 360], ['Ein Buch wird gelesen.', 'Seiten pro Tag', 'Tage', 180]]);
    const xs = ex.startsWith('Gesch') ? waehle([30, 40, 48, 60, 80, 120], 3) : waehle(teilerVon(K).filter((x) => x >= 3), 3);
    const [a, b, c] = xs, neu = ex.startsWith('Gesch') ? wahl([20, 24, 16].filter((x) => !xs.includes(x))) : wahl(teilerVon(K).filter((x) => x >= 3 && !xs.includes(x)));
    return folge({ text: `${satz} Die Zuordnung ist antiproportional (x: ${ex}, y: ${ey}).`, tex: tabelle([a, b, c], [K / a, '?', K / c]), schritte: [
      schritt({ id: 'f', titel: 'Fehlender Wert', frage: `Welcher y-Wert gehört zu \\(x = ${b}\\)?`, felder: [{ label: 'y =', soll: K / b }], tipps: ['Berechne zuerst \\(x \\cdot y\\) aus einer vollen Spalte.', `\\(${a} \\cdot ${K / a} = ${K}\\)`], loesung: `\\(${K} : ${b} = ${d(K / b)}\\)` }),
      schritt({ id: 'x', titel: 'Rückwärts', frage: `Zu welchem x-Wert gehört \\(y = ${d(K / neu)}\\)?`, felder: [{ label: 'x =', soll: neu }], tipps: ['Das Produkt bleibt gleich.', `\\(${K} : ${d(K / neu)}\\)`], loesung: `\\(${K} : ${d(K / neu)} = ${neu}\\)` }),
    ] });
  },
  schwer: () => {
    // die drei neuen x-Werte (mal f, plus mehr, mal g) sind immer verschieden
    const K = wahl([48, 72, 96, 120]), a = wahl([3, 4, 6, 8]), f = wahl([2, 3].filter((x) => Number.isInteger((K * 2) / (a * x))));
    const mehr = wahl([1, 2, 3, 4, 5, 6].filter((m) => K % (a + m) === 0 && a + m !== a * f)), g = wahl([2, 3, 4].filter((x) => x !== f && a * x !== a + mehr));
    const teil = { 2: 'halb so groß', 3: 'nur noch ein Drittel so groß', 4: 'nur noch ein Viertel so groß' }[g];
    return folge({ text: 'Die Zuordnung ist antiproportional.', tex: tabelle([a], [K / a]), schritte: [
      schritt({ id: 'v', titel: 'x vervielfachen', frage: `x wird ${f}-mal so groß. Welcher y-Wert gehört dann dazu?`, felder: [{ label: 'y =', soll: r(K / (a * f)) }], tipps: ['Was passiert mit y, wenn x größer wird?', `y wird durch \\(${f}\\) geteilt.`], loesung: `\\(${K / a} : ${f} = ${d(K / a / f)}\\)` }),
      schritt({ id: 'p', titel: 'x vergrößern um', frage: `x wird (vom Anfang aus) um ${mehr} größer. Welcher y-Wert gehört dann dazu?`, felder: [{ label: 'y =', soll: r(K / (a + mehr)) }], tipps: ['„Um“ heißt addieren, nicht vervielfachen. Nutze das Produkt \\(x \\cdot y\\).', `Neuer x-Wert: \\(${a + mehr}\\)`], loesung: `\\(${K} : ${a + mehr} = ${d(K / (a + mehr))}\\)` }),
      schritt({ id: 'h', titel: 'y vorgegeben', frage: `Wie groß muss x sein, damit y ${teil} wie am Anfang ist?`, felder: [{ label: 'x =', soll: g * a }], tipps: ['Wird y durch eine Zahl geteilt, wird x mit derselben Zahl malgenommen.'], loesung: `\\(${g} \\cdot ${a} = ${g * a}\\)` }),
    ] });
  },
};

// ---------- erkennen ----------
const untersuche = (art, xs, ys, optionen, k) => auswahlSchritt({ id: 'a', titel: 'Art der Zuordnung', frage: 'Welche Art liegt vor?', optionen, soll: art, tipps: ['Verdoppelt sich x: Verdoppelt sich y, halbiert es sich, oder weder noch?', 'Prüfe für jede Spalte \\(y : x\\) und \\(x \\cdot y\\).'], loesung: art === 'p' ? `proportional: \\(y : x = ${d(k)}\\) in jeder Spalte.` : art === 'a' ? `antiproportional: \\(x \\cdot y = ${d(k)}\\) in jeder Spalte.` : 'keins von beiden: Weder der Quotient noch das Produkt bleibt gleich.' });
const erk = (arten3, gebrochen) => {
  const art = wahl(arten3 ? ['p', 'a', 'n'] : ['p', 'a']);
  const K = wahl([48, 60, 72, 120]), k = gebrochen ? wahl([1.5, 2.5, 3.5]) : zufall(2, 9), c = zufall(2, 9);
  const xs = art === 'a' ? waehle(teilerVon(K).filter((x) => x > 1), 4) : waehle([2, 3, 4, 5, 6, 8, 10, 12], 4);
  const ys = xs.map((x) => r(art === 'p' ? k * x : art === 'a' ? K / x : k * x + c));
  const konst = art === 'p' ? k : K;
  const neu = art === 'a' ? wahl(teilerVon(K).filter((x) => !xs.includes(x))) : wahl([7, 9, 14, 20]);
  const soll = r(art === 'p' ? k * neu : art === 'a' ? K / neu : k * neu + c);
  const tipps = art === 'n' ? ['Von Spalte zu Spalte: Um wie viel wächst y, wenn x um 1 wächst?', `Pro 1 bei x kommen bei y \\(${d(k)}\\) dazu, aber bei \\(x = 0\\) ist y nicht 0.`] : [art === 'p' ? '\\(y = k \\cdot x\\)' : '\\(y = k : x\\)'];
  const schritte = [untersuche(art, xs, ys, arten3 ? ART3 : ART2, konst)];
  schritte.push(schritt({ id: 'y', titel: art === 'n' ? 'Trotzdem ein Muster' : 'Neuer Wert', frage: art === 'n' ? `Die Werte folgen trotzdem einer Regel. Welcher y-Wert gehört zu \\(x = ${neu}\\)?` : `Welcher y-Wert gehört zu \\(x = ${neu}\\)?`, felder: [{ label: 'y =', soll }], tipps, loesung: art === 'n' ? `\\(y = ${d(k)} \\cdot x + ${c}\\), also \\(${d(soll)}\\)` : `\\(${art === 'p' ? `${d(k)} \\cdot ${neu}` : `${K} : ${neu}`} = ${d(soll)}\\)` }));
  return folge({ text: 'Untersuche die Zuordnung.', tex: tabelle(xs, ys), schritte });
};
const ERKENNEN = { leicht: () => erk(false, false), mittel: () => erk(true, false), schwer: () => erk(true, true) };

// ---------- Graph ----------
// Koordinatensystem mit Gitter; linien: [{ f, von, bis, farbe, name }]
function graph({ xmax, xs, ymax, ys, xName, yName, linien, punkte = [] }) {
  const W = 340, H = 260, l = 44, u = 40, o = 22, re = 14;
  const X = (x) => l + (x / xmax) * (W - l - re), Y = (y) => H - u - (y / ymax) * (H - u - o);
  const n = (v) => Math.round(v * 10) / 10;
  let s = '';
  for (let x = 0; x <= xmax + 1e-9; x += xs) s += `<line x1="${n(X(x))}" y1="${n(Y(0))}" x2="${n(X(x))}" y2="${n(Y(ymax))}" stroke="#e2e8f0"/><text x="${n(X(x))}" y="${H - u + 15}" text-anchor="middle" font-size="11" fill="#475569">${x}</text>`;
  for (let y = 0; y <= ymax + 1e-9; y += ys) s += `<line x1="${l}" y1="${n(Y(y))}" x2="${W - re}" y2="${n(Y(y))}" stroke="#e2e8f0"/>${y ? `<text x="${l - 6}" y="${n(Y(y) + 4)}" text-anchor="end" font-size="11" fill="#475569">${y}</text>` : ''}`;
  s += `<path d="M${l} ${o - 8} V${H - u} H${W - 4}" fill="none" stroke="#0f172a" stroke-width="1.8"/>`;
  s += `<text x="${W - re}" y="${H - 8}" text-anchor="end" font-size="12" font-weight="700" fill="#0f172a">${xName}</text><text x="6" y="11" font-size="12" font-weight="700" fill="#0f172a">${yName}</text>`;
  for (const g of linien) {
    const pts = [];
    for (let i = 0; i <= 80; i++) { const x = g.von + ((g.bis - g.von) * i) / 80, y = g.f(x); if (y <= ymax + 1e-9) pts.push(`${n(X(x))},${n(Y(y))}`); }
    s += `<polyline points="${pts.join(' ')}" fill="none" stroke="${g.farbe || '#2563eb'}" stroke-width="2.5"/>`;
  }
  s += punkte.map(([x, y, farbe]) => `<circle cx="${n(X(x))}" cy="${n(Y(y))}" r="4" fill="${farbe || '#2563eb'}"/>`).join('');
  return svg(W, H, s, `Koordinatensystem: ${yName} in Abhängigkeit von ${xName}`, 440);
}
const PREISE = [['Eis', 'Kugeln', 'Preis in €'], ['Brezeln', 'Anzahl', 'Preis in €'], ['Kopien', 'Blätter', 'Preis in ct'], ['Kirschen', 'Gewicht in kg', 'Preis in €']];
const GRAPH = {
  leicht: () => {
    const [was, xn, yn] = wahl(PREISE), k = was === 'Kopien' ? wahl([5, 10]) : wahl([2, 3, 4]), x1 = zufall(2, 4), x2 = zufall(5, 8);
    const bild = graph({ xmax: 8, xs: 1, ymax: 8 * k, ys: k, xName: xn, yName: yn, linien: [{ f: (x) => k * x, von: 0, bis: 8 }], punkte: [[x1, k * x1], [x2, k * x2]] });
    return folge({ text: `${was}: Lies die Werte aus dem Graphen ab.${bild}`, schritte: [
      schritt({ id: 'a', titel: 'Ablesen', frage: `Welcher y-Wert gehört zu \\(x = ${x2}\\)?`, felder: [{ label: 'y =', soll: k * x2 }], tipps: [`Gehe von ${x2} auf der x-Achse senkrecht nach oben bis zur Linie.`, 'Dann waagerecht zur y-Achse.'], loesung: `\\(y = ${k * x2}\\)` }),
      schritt({ id: 'u', titel: 'Umgekehrt', frage: `Zu welchem x-Wert gehört \\(y = ${k * x1}\\)?`, felder: [{ label: 'x =', soll: x1 }], tipps: ['Starte jetzt auf der y-Achse.'], loesung: `\\(x = ${x1}\\)` }),
      schritt({ id: 'k', titel: 'Wert für 1', frage: 'Welcher y-Wert gehört zu \\(x = 1\\)?', felder: [{ label: 'k =', soll: k }], tipps: ['Lies bei 1 ab oder teile ein Wertepaar.'], loesung: `\\(${k * x2} : ${x2} = ${k}\\)` }),
    ] });
  },
  mittel: () => {
    if (Math.random() < 0.5) {
      const art = wahl(['p', 'a', 'n']), k = wahl([2, 3]), K = wahl([12, 24]), c = wahl([4, 6]);
      const f = art === 'p' ? (x) => k * x : art === 'a' ? (x) => K / x : (x) => k * x + c;
      const ymax = art === 'a' ? K : 8 * k + (art === 'n' ? c : 0);
      const xp = art === 'a' ? [2, 4, 6] : [2, 4, 6];
      const bild = graph({ xmax: 8, xs: 1, ymax, ys: art === 'a' ? K / 12 : 2, xName: 'x', yName: 'y', linien: [{ f, von: art === 'a' ? 1 : 0, bis: 8 }], punkte: xp.map((x) => [x, f(x)]) });
      return folge({ text: `Untersuche den Graphen.${bild}`, schritte: [
        auswahlSchritt({ id: 'a', titel: 'Art', frage: 'Welche Zuordnung zeigt der Graph?', optionen: ART3, soll: art, tipps: ['Proportional: eine Gerade durch den Ursprung.', 'Antiproportional: eine fallende Kurve, bei der \\(x \\cdot y\\) gleich bleibt. Lies zwei Punkte ab.'], loesung: art === 'p' ? 'proportional: Gerade durch den Ursprung' : art === 'a' ? `antiproportional: \\(x \\cdot y = ${K}\\)` : 'keins von beiden: Die Gerade geht nicht durch den Ursprung.' }),
        schritt({ id: 'w', titel: 'Weiterrechnen', frage: 'Welcher y-Wert gehört zu \\(x = 12\\)?', felder: [{ label: 'y =', soll: r(f(12)) }], tipps: ['Lies Punkte ab und finde die Rechenregel.', art === 'p' ? '\\(y : x\\) bleibt gleich.' : art === 'a' ? '\\(x \\cdot y\\) bleibt gleich.' : 'Um wie viel steigt y, wenn x um 1 steigt? Wo startet die Gerade?'], loesung: art === 'p' ? `\\(${k} \\cdot 12 = ${12 * k}\\)` : art === 'a' ? `\\(${K} : 12 = ${d(K / 12)}\\)` : `\\(${k} \\cdot 12 + ${c} = ${12 * k + c}\\)` }),
      ] });
    }
    const k = wahl([15, 20, 30]), [a, b] = waehle([1, 2, 3, 4, 5, 6], 2), t = wahl([8, 10, 12]);
    const bild = graph({ xmax: 6, xs: 1, ymax: 6 * k, ys: k, xName: 'Zeit in h', yName: 'Weg in km', linien: [{ f: (x) => k * x, von: 0, bis: 6 }], punkte: [[a, k * a]] });
    return folge({ text: `Eine Radtour mit gleichbleibendem Tempo.${bild}`, schritte: [
      schritt({ id: 'a', titel: 'Ablesen', frage: `Wie weit ist man nach ${b} Stunden?`, felder: [{ label: '\\text{Weg} =', soll: k * b, nach: '\\text{ km}' }], tipps: ['Von der Zeit nach oben zur Linie, dann nach links.'], loesung: `\\(${k * b}\\) km` }),
      schritt({ id: 'e', titel: 'Über das Bild hinaus', frage: `Wie weit wäre man nach ${t} Stunden bei gleichem Tempo?`, felder: [{ label: '\\text{Weg} =', soll: k * t, nach: '\\text{ km}' }], tipps: ['Wie viele km sind es in 1 Stunde?', `\\(${k}\\) km je Stunde`], loesung: `\\(${k} \\cdot ${t} = ${k * t}\\) km` }),
    ] });
  },
  schwer: () => {
    if (Math.random() < 0.5) {
      const grund = wahl([4, 6, 8]), bp = 1, ap = wahl([2, 3]), gleich = grund / (ap - bp);
      const xmax = 10, ymax = Math.ceil(Math.max(ap * xmax, grund + bp * xmax) / 4) * 4;
      const bild = graph({ xmax, xs: 1, ymax, ys: ymax > 24 ? 4 : 2, xName: 'Fahrten', yName: 'Kosten in €', linien: [{ f: (x) => ap * x, von: 0, bis: xmax, farbe: '#2563eb' }, { f: (x) => grund + bp * x, von: 0, bis: xmax, farbe: '#ea580c' }] });
      const n = wahl([20, 25, 30]);
      return folge({ text: `Zwei Tarife für eine Seilbahn: <b style="color:#2563eb">Tarif A (blau)</b> ohne Karte, <b style="color:#ea580c">Tarif B (orange)</b> mit Saisonkarte.${bild}`, schritte: [
        auswahlSchritt({ id: 'p', titel: 'Welcher ist proportional?', frage: 'Bei welchem Tarif sind Fahrten und Kosten proportional?', optionen: [{ id: 'A', text: 'Tarif A' }, { id: 'B', text: 'Tarif B' }], soll: 'A', tipps: ['Welche Gerade beginnt im Ursprung?'], loesung: 'Tarif A: Die Gerade geht durch den Ursprung.' }),
        schritt({ id: 'g', titel: 'Gleich teuer', frage: 'Bei wie vielen Fahrten kosten beide Tarife gleich viel?', felder: [{ label: '\\text{Fahrten} =', soll: gleich }], tipps: ['Suche den Schnittpunkt der Geraden.'], loesung: `Bei ${gleich} Fahrten, beide kosten ${ap * gleich} €.` }),
        schritt({ id: 's', titel: 'Viele Fahrten', frage: `Wie viel Euro spart man mit Tarif B bei ${n} Fahrten?`, felder: [{ label: '\\text{Ersparnis} =', soll: ap * n - (grund + bp * n), nach: '\\text{ €}' }], tipps: ['Lies bei beiden Tarifen den Preis je Fahrt und den Startwert ab.', `B kostet \\(${grund}\\) € einmal und dann ${bp} € je Fahrt.`], loesung: `\\(${ap} \\cdot ${n} - (${grund} + ${n}) = ${ap * n - grund - bp * n}\\) €` }),
      ] });
    }
    const K = 24, a = wahl([2, 3, 4]), neu = wahl([12, 16, 24]);
    const bild = graph({ xmax: 12, xs: 1, ymax: 24, ys: 2, xName: 'Pumpen', yName: 'Zeit in h', linien: [{ f: (x) => K / x, von: 1, bis: 12 }], punkte: [[a, K / a]] });
    return folge({ text: `Ein Becken wird mit gleichen Pumpen geleert.${bild}`, schritte: [
      schritt({ id: 'k', titel: 'Konstante', frage: 'Wie lange bräuchte eine einzige Pumpe?', felder: [{ label: '\\text{Zeit} =', soll: K, nach: '\\text{ h}' }], tipps: ['Lies den markierten Punkt ab.', 'Eine Pumpe allein braucht entsprechend länger.'], loesung: `\\(${a} \\cdot ${K / a} = ${K}\\) h` }),
      schritt({ id: 'w', titel: 'Außerhalb des Bildes', frage: `Wie lange brauchen ${neu} Pumpen?`, felder: [{ label: '\\text{Zeit} =', soll: r(K / neu), nach: '\\text{ h}' }], tipps: ['Pumpen mal Zeit bleibt gleich.'], loesung: `\\(${K} : ${neu} = ${d(K / neu)}\\) h` }),
      schritt({ id: 'z', titel: 'Zeit vorgegeben', frage: 'Wie viele Pumpen braucht man, damit das Becken in 3 Stunden leer ist?', felder: [{ label: '\\text{Pumpen} =', soll: K / 3 }], tipps: ['Teile die Konstante durch die Zeit.'], loesung: `\\(${K} : 3 = ${K / 3}\\)` }),
    ] });
  },
};

const BAU = { proportional: PROP, antiproportional: ANTI, erkennen: ERKENNEN, graph: GRAPH };
export function neueAufgabe(stufe, art) {
  if (!BAU[art]) art = wahl(arten).id;
  return BAU[art][stufe]();
}
