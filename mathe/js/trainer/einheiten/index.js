// Trainer: Einheiten umrechnen – auch gemischte Angaben, Zeitspannen und Fahrpläne
import { d, dt, teil, mehrTeil, wahlTeil, baue, wahl, zufall, tabelleHtml } from '../bruchrechnen/teile.js';

export const titel = 'Einheiten umrechnen';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'laenge', titel: 'Längen' },
  { id: 'masse', titel: 'Massen' },
  { id: 'zeit', titel: 'Zeit' },
  { id: 'flaeche', titel: 'Flächeninhalte' },
  { id: 'volumen', titel: 'Volumen' },
  { id: 'gemischt', titel: 'Gemischte Angaben (3 m 45 cm)' },
  { id: 'zeitspanne', titel: 'Zeitspannen und Fahrpläne' },
];

// Faktor = Größe in der kleinsten Einheit
const F = { mm: 1, cm: 10, dm: 100, m: 1000, km: 1e6, mg: 1, g: 1000, kg: 1e6, t: 1e9, s: 1, min: 60, h: 3600, d: 86400, 'mm^2': 1, 'cm^2': 100, 'dm^2': 1e4, 'm^2': 1e6, a: 1e8, ha: 1e10, 'km^2': 1e12, 'mm^3': 1, 'cm^3': 1e3, ml: 1e3, 'dm^3': 1e6, l: 1e6, hl: 1e8, 'm^3': 1e9 };
const NAME = { d: 'Tage' };
export const eTex = (e) => { const [b, p] = e.split('^'); return `\\text{${NAME[b] || b}}${p ? `^${p}` : ''}`; };
const umr = (w, von, nach) => +((w * F[von]) / F[nach]).toFixed(9);

// eine Umrechnung
function um(w, von, nach, extra = '') {
  const soll = umr(w, von, nach), f = F[von] / F[nach], gross = f >= 1;
  const faktor = gross ? f : F[nach] / F[von];
  const fz = d(+faktor.toFixed(6));
  return teil({ tex: `${d(w)}\\,${eTex(von)}`, einheit: `\\,${eTex(nach)}`, soll, form: 'zahl',
    tipps: [`Von ${klar(von)} nach ${klar(nach)} wird die Einheit ${gross ? 'kleiner, die Zahl also größer' : 'größer, die Zahl also kleiner'}.`, extra || `\\(1\\,${eTex(gross ? von : nach)} = ${fz}\\,${eTex(gross ? nach : von)}\\)`],
    loesung: `${d(w)}\\,${eTex(von)} = (${d(w)} ${gross ? '\\cdot' : ':'} ${fz})\\,${eTex(nach)} = ${d(soll)}\\,${eTex(nach)}`,
    falsch: [{ wert: umr(w, nach, von), hinweis: 'Falsche Richtung: Prüfe, ob die Zahl größer oder kleiner werden muss.' }] });
}
const klar = (e) => ({ d: 'Tagen', s: 'Sekunden', min: 'Minuten', h: 'Stunden' }[e] || `\\(${eTex(e)}\\)`);

// Zufallswert aus Paarliste [von, nach]
const ganz = (paare, a = 2, b = 30) => () => { const [v, n] = wahl(paare); return um(zufall(a, b), v, n); };
const komma = (paare) => () => { const [v, n] = wahl(paare); const w = F[v] > F[n] ? zufall(2, 99) / wahl([10, 100]) : zufall(2, 99) * wahl([10, 100]) / (F[n] / F[v] >= 1000 ? 1 : 10); return um(+w.toFixed(3), v, n); };

// „Rechne zusammen“: zwei Größen verschiedener Einheit
const summe = (paare) => () => {
  const [gr, kl] = wahl(paare), f = F[gr] / F[kl], a = zufall(11, 45) / 10, b = zufall(1, 19) * (f >= 100 ? 5 : 1), minus = Math.random() < 0.5 && a * f > b;
  const soll = +(a * f + (minus ? -b : b)).toFixed(6), op = minus ? '-' : '+';
  return teil({ tex: `${d(a)}\\,${eTex(gr)} ${op} ${d(b)}\\,${eTex(kl)}`, einheit: `\\,${eTex(kl)}`, soll, form: 'zahl',
    tipps: ['Erst beide Angaben in dieselbe Einheit umrechnen, dann rechnen.', `\\(${d(a)}\\,${eTex(gr)} = ${d(a * f)}\\,${eTex(kl)}\\)`], loesung: `${d(a * f)}\\,${eTex(kl)} ${op} ${d(b)}\\,${eTex(kl)} = ${d(soll)}\\,${eTex(kl)}` });
};
const vergleich = (paare) => () => {
  const [gr, kl] = wahl(paare), f = F[gr] / F[kl], a = zufall(2, 60) / 10;
  const s = wahl(['<', '>', '=']);
  const b = +(a * f * (s === '=' ? 1 : wahl([10, 0.1]))).toFixed(6);
  const z = a * f < b ? '<' : a * f > b ? '>' : '=';
  return wahlTeil({ titel: 'Vergleichen', frage: `Welches Zeichen passt? \\(${d(a)}\\,${eTex(gr)} \\;\\square\\; ${d(b)}\\,${eTex(kl)}\\)`, optionen: [['<', '\\(<\\)'], ['=', '\\(=\\)'], ['>', '\\(>\\)']], soll: z,
    tipps: ['Rechne beide Angaben in dieselbe Einheit um.'], loesung: `\\(${d(a)}\\,${eTex(gr)} = ${d(a * f)}\\,${eTex(kl)} ${z} ${d(b)}\\,${eTex(kl)}\\)` });
};

// ---------- Zeit in Stunden und Minuten ----------
const hm = (min) => `${Math.floor(min / 60)} h ${min % 60} min`;
const uhr = (min) => `${Math.floor(min / 60) % 24}:${String(min % 60).padStart(2, '0')}`;
const uhrTeil = (titel_, frage, soll, tipps, loesung) => mehrTeil({ titel: titel_, frage, felder: [{ label: '\\text{Stunde} =', soll: Math.floor(soll / 60) % 24 }, { label: '\\text{Minute} =', soll: soll % 60 }], tipps, loesung });
const dauerTeil = (titel_, frage, min, tipps, loesung) => mehrTeil({ titel: titel_, frage, felder: [{ label: '', nach: '\\text{ h}', soll: Math.floor(min / 60) }, { label: '', nach: '\\text{ min}', soll: min % 60 }], tipps, loesung,
  pruefeAlle: (x) => (x[0] === Math.floor(min / 60) && x[1] === min % 60 ? true : x[0] * 60 + x[1] === min ? 'Die Dauer stimmt. Schreibe weniger als 60 Minuten in das Minutenfeld.' : null) });

// ---------- gemischte Angaben ----------
const PAARE_G = [['m', 'cm', 100], ['kg', 'g', 1000], ['km', 'm', 1000], ['t', 'kg', 1000], ['cm', 'mm', 10], ['l', 'ml', 1000]];
const gem = (g, kl, a, b) => `${a}\\,${eTex(g)}\\;${b}\\,${eTex(kl)}`;
const zuKlein = () => { const [g, k, f] = wahl(PAARE_G), a = zufall(1, 9), b = zufall(1, f - 1); return teil({ tex: gem(g, k, a, b), einheit: `\\,${eTex(k)}`, soll: a * f + b, form: 'zahl', tipps: [`Rechne zuerst nur \\(${a}\\,${eTex(g)}\\) um.`, `\\(1\\,${eTex(g)} = ${d(f)}\\,${eTex(k)}\\)`], loesung: `${a * f}\\,${eTex(k)} + ${b}\\,${eTex(k)} = ${d(a * f + b)}\\,${eTex(k)}` }); };
const zuGemischt = () => { const [g, k, f] = wahl(PAARE_G), a = zufall(1, 9), b = zufall(1, f - 1); return mehrTeil({ titel: 'Gemischt schreiben', frage: `Schreibe \\(${d(a * f + b)}\\,${eTex(k)}\\) in zwei Einheiten.`, felder: [{ nach: `\\,${eTex(g)}`, soll: a }, { nach: `\\,${eTex(k)}`, soll: b }], tipps: [`Wie viele volle \\(${eTex(g)}\\) stecken darin?`, `\\(1\\,${eTex(g)} = ${d(f)}\\,${eTex(k)}\\)`], loesung: `${d(a * f + b)}\\,${eTex(k)} = ${gem(g, k, a, b)}` }); };
const alsKomma = () => { const [g, k, f] = wahl(PAARE_G.filter((p) => p[2] > 10)), a = zufall(1, 9), b = wahl([zufall(1, 9), zufall(10, 99)]); const soll = +(a + b / f).toFixed(3); return teil({ titel: 'Mit Komma', frage: `Schreibe mit Komma in \\(${eTex(g)}\\).`, tex: gem(g, k, a, b), einheit: `\\,${eTex(g)}`, soll, form: 'dez', tipps: [`\\(1\\,${eTex(g)} = ${d(f)}\\,${eTex(k)}\\)`, `Der kleinere Teil braucht ${String(f).length - 1} Stellen nach dem Komma.`], loesung: `${gem(g, k, a, b)} = ${d(soll)}\\,${eTex(g)}`, falsch: b < f / 10 ? [{ wert: +(`${a}.${b}`), hinweis: 'Achte auf die Nullen nach dem Komma.' }] : [] }); };
const gemRechnen = (art) => () => {
  const [g, k, f] = wahl(PAARE_G.filter((p) => p[2] >= 100)), a = zufall(4, 9), b = zufall(Math.floor(f / 4), f - 5), c = zufall(1, 2), e = zufall(Math.floor(f / 4), f - 5);
  const x = a * f + b, y = c * f + e;
  if (art === 'mal') {
    const m = zufall(3, 8), s = y * m;
    return mehrTeil({ titel: 'Vervielfachen', frage: `\\(${m} \\cdot \\left(${gem(g, k, c, e)}\\right)\\)`, felder: [{ nach: `\\,${eTex(g)}`, soll: Math.floor(s / f) }, { nach: `\\,${eTex(k)}`, soll: s % f }], tipps: ['Rechne zuerst alles in die kleine Einheit um.', `\\(${m} \\cdot ${d(y)}\\,${eTex(k)}\\)`], loesung: `${m} \\cdot ${d(y)}\\,${eTex(k)} = ${d(s)}\\,${eTex(k)} = ${gem(g, k, Math.floor(s / f), s % f)}` });
  }
  const s = art === 'plus' ? x + y : x - y, op = art === 'plus' ? '+' : '-';
  return mehrTeil({ titel: art === 'plus' ? 'Addieren' : 'Subtrahieren', frage: `\\(${gem(g, k, a, b)} ${op} ${gem(g, k, c, e)}\\)`, felder: [{ nach: `\\,${eTex(g)}`, soll: Math.floor(s / f) }, { nach: `\\,${eTex(k)}`, soll: s % f }], tipps: ['Rechne beide Angaben in die kleine Einheit um.', `\\(${d(x)}\\,${eTex(k)} ${op} ${d(y)}\\,${eTex(k)}\\)`], loesung: `${d(x)}\\,${eTex(k)} ${op} ${d(y)}\\,${eTex(k)} = ${d(s)}\\,${eTex(k)} = ${gem(g, k, Math.floor(s / f), s % f)}` });
};

// ---------- Zeitspannen ----------
const ANLASS = ['Das Training', 'Die Probe', 'Der Film', 'Die Führung', 'Das Turnier', 'Der Kurs'];
const kurzDauer = () => { const s = zufall(7, 18) * 60 + wahl([5, 10, 15, 20]), t = wahl([15, 20, 25, 30, 35]); return teil({ titel: 'Dauer', frage: `${wahl(ANLASS)} beginnt um ${uhr(s)} Uhr und endet um ${uhr(s + t)} Uhr. Wie viele Minuten sind das?`, einheit: '\\text{ min}', soll: t, form: 'zahl', tipps: ['Zähle die Minuten vom Beginn bis zum Ende.'], loesung: `${uhr(s + t).split(':')[1]} - ${uhr(s).split(':')[1]} = ${t}` }); };
const kurzEnde = () => { const s = zufall(7, 18) * 60 + wahl([0, 10, 15, 30]), t = wahl([20, 25, 35, 45]); return uhrTeil('Ende', `${wahl(ANLASS)} beginnt um ${uhr(s)} Uhr und dauert ${t} Minuten. Wann ist Schluss?`, s + t, ['Zähle die Minuten dazu.', 'Nach 59 Minuten beginnt die nächste Stunde.'], `\\text{${uhr(s)} Uhr} + ${t}\\text{ min} = \\text{${uhr(s + t)} Uhr}`); };
const zweiZeiten = () => { const s = zufall(7, 14) * 60 + wahl([25, 35, 40, 45, 50]), t = zufall(1, 3) * 60 + wahl([20, 25, 35, 40, 50]); const e = s + t, voll = Math.ceil(s / 60) * 60;
  return dauerTeil('Dauer über Stunden', `Ein Ausflug beginnt um ${uhr(s)} Uhr und endet um ${uhr(e)} Uhr. Wie lange dauert er?`, t, ['Gehe in Schritten: erst bis zur vollen Stunde.', `Von ${uhr(s)} bis ${uhr(voll)} Uhr sind es ${voll - s} Minuten.`], `${voll - s}\\text{ min} + \\text{${hm(e - voll)}} = \\text{${hm(t)}}`); };
const startGesucht = () => { const e = zufall(12, 19) * 60 + wahl([0, 5, 10, 15, 20]), t = zufall(1, 2) * 60 + wahl([25, 35, 45, 50]); return uhrTeil('Beginn', `${wahl(ANLASS)} dauert ${hm(t)} und ist um ${uhr(e)} Uhr zu Ende. Um wie viel Uhr war der Beginn?`, e - t, ['Rechne rückwärts.', 'Ziehe zuerst die Stunden ab, dann die Minuten.'], `\\text{${uhr(e)} Uhr} - \\text{${hm(t)}} = \\text{${uhr(e - t)} Uhr}`); };
const ueberNacht = () => { const s = zufall(19, 23) * 60 + wahl([10, 25, 40, 55]), t = zufall(6, 10) * 60 + wahl([5, 20, 35, 45]), e = (s + t) % 1440; return dauerTeil('Über Mitternacht', `Ein Nachtzug fährt um ${uhr(s)} Uhr ab und kommt am nächsten Morgen um ${uhr(e)} Uhr an. Wie lange ist er unterwegs?`, t, ['Teile die Fahrt in zwei Abschnitte: bis 24:00 Uhr und danach.', `Von ${uhr(s)} Uhr bis Mitternacht sind es ${hm(1440 - s)}.`], `\\text{${hm(1440 - s)}} + \\text{${hm(e)}} = \\text{${hm(t)}}`); };

const ORTE = [['Schule', 'Marktplatz', 'Bahnhof', 'Schwimmbad'], ['Rathaus', 'Kino', 'Zoo', 'Stadion'], ['Waldweg', 'Kirche', 'Museum', 'Hafen']];
function fahrplan() {
  const orte = wahl(ORTE), start = zufall(7, 15) * 60 + wahl([2, 4, 7, 9]), takt = wahl([20, 30]);
  const ab = [0, zufall(4, 9), zufall(11, 17), zufall(20, 28)];
  const zeilen = [['Haltestelle', 'Bus 1', 'Bus 2', 'Bus 3'], ...orte.map((o, i) => [o, ...[0, 1, 2].map((k) => uhr(start + k * takt + ab[i]))])];
  return { orte, start, takt, ab, html: tabelleHtml(zeilen) };
}
const fahrtDauer = () => { const p = fahrplan(), i = zufall(0, 1), j = zufall(i + 2, 3), k = zufall(1, 3); return teil({ titel: 'Fahrzeit ablesen', frage: `${p.html}Wie lange braucht Bus ${k} von „${p.orte[i]}“ bis „${p.orte[j]}“?`, einheit: '\\text{ min}', soll: p.ab[j] - p.ab[i], form: 'zahl', tipps: [`Lies beide Zeiten in der Spalte von Bus ${k} ab.`], loesung: `\\text{${uhr(p.start + (k - 1) * p.takt + p.ab[i])}} \\to \\text{${uhr(p.start + (k - 1) * p.takt + p.ab[j])}}: ${p.ab[j] - p.ab[i]}\\text{ min}` }); };
const spaetester = () => {
  const p = fahrplan(), j = 3, i = zufall(0, 1), k = zufall(2, 3), an = p.start + (k - 1) * p.takt + p.ab[j], bis = an + zufall(2, p.takt - 2);
  return uhrTeil('Welcher Bus?', `${p.html}Du willst spätestens um ${uhr(bis)} Uhr an der Haltestelle „${p.orte[j]}“ sein. Wann fährt der späteste passende Bus an „${p.orte[i]}“ ab?`, p.start + (k - 1) * p.takt + p.ab[i], [`Suche in der Zeile „${p.orte[j]}“ die letzte Ankunft, die noch passt.`, 'Gehe in derselben Spalte nach oben.'], `\\text{Bus ${k}: an ${uhr(an)} Uhr, ab ${uhr(p.start + (k - 1) * p.takt + p.ab[i])} Uhr}`);
};
const naechsteFahrt = () => {
  const p = fahrplan(), i = zufall(0, 2), k = zufall(1, 2), da = p.start + (k - 1) * p.takt + p.ab[i] + zufall(3, p.takt - 3), ab = p.start + k * p.takt + p.ab[i];
  return teil({ titel: 'Wartezeit', frage: `${p.html}Du kommst um ${uhr(da)} Uhr an die Haltestelle „${p.orte[i]}“. Wie lange musst du auf den nächsten Bus warten?`, einheit: '\\text{ min}', soll: ab - da, form: 'zahl', tipps: ['Welcher Bus fährt als Nächstes nach deiner Ankunft?'], loesung: `\\text{Abfahrt ${uhr(ab)} Uhr: } ${ab - da}\\text{ min}` });
};

const P = {
  laenge: { l: [['cm', 'mm'], ['dm', 'cm'], ['m', 'dm'], ['m', 'cm'], ['km', 'm']], m: [['m', 'cm'], ['cm', 'm'], ['km', 'm'], ['m', 'km'], ['mm', 'cm'], ['dm', 'm'], ['m', 'mm']], s: [['m', 'cm'], ['km', 'm'], ['m', 'dm'], ['cm', 'mm']] },
  masse: { l: [['kg', 'g'], ['t', 'kg'], ['g', 'mg']], m: [['kg', 'g'], ['g', 'kg'], ['t', 'kg'], ['kg', 't'], ['mg', 'g']], s: [['kg', 'g'], ['t', 'kg'], ['g', 'mg']] },
  flaeche: { l: [['cm^2', 'mm^2'], ['dm^2', 'cm^2'], ['m^2', 'dm^2']], m: [['cm^2', 'dm^2'], ['dm^2', 'm^2'], ['mm^2', 'cm^2'], ['m^2', 'cm^2'], ['dm^2', 'cm^2'], ['m^2', 'dm^2']], s: [['a', 'm^2'], ['ha', 'a'], ['km^2', 'ha'], ['ha', 'm^2']] },
  volumen: { l: [['cm^3', 'mm^3'], ['dm^3', 'cm^3'], ['m^3', 'dm^3'], ['l', 'ml']], m: [['cm^3', 'dm^3'], ['l', 'cm^3'], ['ml', 'l'], ['dm^3', 'm^3'], ['m^3', 'l']], s: [['hl', 'l'], ['m^3', 'l'], ['l', 'ml'], ['hl', 'dm^3']] },
};
const groesse = (a, kleinS) => ({
  leicht: [ganz(P[a].l), ganz(P[a].l)],
  mittel: [komma(P[a].m), komma(P[a].m), ganz(P[a].m.filter(([v, n]) => F[v] > F[n]), 11, 250)],
  schwer: [summe(kleinS), vergleich(kleinS), a === 'flaeche' || a === 'volumen' ? komma(P[a].s) : summe(kleinS)],
});

const V = {
  laenge: groesse('laenge', P.laenge.s),
  masse: groesse('masse', P.masse.s),
  flaeche: groesse('flaeche', [['dm^2', 'cm^2'], ['m^2', 'dm^2'], ['cm^2', 'mm^2']]),
  volumen: groesse('volumen', [['l', 'ml'], ['dm^3', 'cm^3'], ['m^3', 'l']]),
  zeit: {
    leicht: [ganz([['min', 's']], 2, 12), ganz([['h', 'min']], 2, 9), ganz([['d', 'h']], 2, 5), () => { const k = zufall(2, 9); return um(k * 60, 's', 'min'); }],
    mittel: [
      () => um(wahl([0.5, 1.5, 2.5, 0.25, 1.25, 0.75, 2.75]), 'h', 'min', 'Ein Viertel einer Stunde sind 15 Minuten.'),
      () => um(zufall(3, 15) * 60, 's', 'min'),
      () => um(zufall(5, 11) * 60, 'min', 'h'),
      () => um(wahl([1.5, 2.5, 3.5, 4.5]), 'min', 's'),
      () => { const t = zufall(2, 4) * 60 + zufall(5, 55); return dauerTeil('Stunden und Minuten', `Schreibe \\(${t}\\,\\text{min}\\) in Stunden und Minuten.`, t, ['Wie oft passen 60 Minuten hinein?'], `${t}\\text{ min} = \\text{${hm(t)}}`); },
    ],
    schwer: [
      () => { const a = zufall(1, 3) * 60 + zufall(25, 55), b = zufall(1, 2) * 60 + zufall(25, 55); return dauerTeil('Zeiten addieren', `\\(${Math.floor(a / 60)}\\,\\text{h}\\;${a % 60}\\,\\text{min} + ${Math.floor(b / 60)}\\,\\text{h}\\;${b % 60}\\,\\text{min}\\)`, a + b, ['Addiere Stunden und Minuten getrennt.', '60 Minuten sind eine weitere Stunde.'], `\\text{${hm(a + b)}}`); },
      () => { const h = wahl([2, 3, 5]), m = zufall(5, 55), s = h * 3600 + m * 60; return teil({ tex: `${h}\\,\\text{h}\\;${m}\\,\\text{min}`, einheit: '\\,\\text{s}', soll: s, form: 'zahl', tipps: ['Erst alles in Minuten, dann in Sekunden.', `\\(${h} \\cdot 60 + ${m} = ${h * 60 + m}\\) Minuten`], loesung: `${h * 60 + m} \\cdot 60 = ${d(s)}\\,\\text{s}` }); },
      () => { const [z, n] = wahl([[3, 4], [2, 3], [5, 6], [3, 5], [7, 12]]), m = zufall(5, 25), soll = (60 / n) * z + m; return teil({ tex: `\\tfrac{${z}}{${n}}\\,\\text{h} + ${m}\\,\\text{min}`, einheit: '\\,\\text{min}', soll, form: 'zahl', tipps: ['Rechne den Bruchteil der Stunde zuerst in Minuten um.', `\\(60 : ${n} \\cdot ${z}\\)`], loesung: `${(60 / n) * z}\\,\\text{min} + ${m}\\,\\text{min} = ${soll}\\,\\text{min}` }); },
    ],
  },
  gemischt: {
    leicht: [zuKlein, zuKlein, zuGemischt],
    mittel: [zuGemischt, alsKomma, alsKomma],
    schwer: [gemRechnen('plus'), gemRechnen('minus'), gemRechnen('mal')],
  },
  zeitspanne: {
    leicht: [kurzDauer, kurzEnde, fahrtDauer],
    mittel: [zweiZeiten, startGesucht, naechsteFahrt],
    schwer: [ueberNacht, spaetester, startGesucht],
  },
};

export function neueAufgabe(stufe, art) {
  return baue(V, stufe, art, { n: art === 'zeitspanne' ? 3 : 4, text: (a) => (a === 'zeitspanne' ? 'Uhrzeiten und Zeitspannen.' : a === 'gemischt' ? 'Rechne mit gemischten Angaben.' : 'Rechne in die angegebene Einheit um.') });
}
export const einheiten = Object.assign(neueAufgabe, { arten });
