// Trainer: Exponentielles Wachstum und exponentielle Abnahme

import { wahl, zufall, mischen, zahlGleich, zahlWert, termGleich, dezTex } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, reihenSchritt, termSchritt, stellen } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Wachstum';
export const stufen = ['leicht', 'mittel', 'schwer'];

const SZENEN = [
  { art: '+', text: (a, p) => `In einer Nährlösung leben zu Beginn ${a} Bakterien. Ihre Anzahl wächst pro Stunde um ${p} %.`, a: [200, 500, 800, 1000, 1500, 2000], p: [10, 15, 20, 25, 30, 40], einheit: ['Stunde', 'Stunden'], groesse: 'Bakterien', rund: 0 },
  { art: '+', text: (a, p) => `Auf ein Sparkonto werden ${a} € eingezahlt. Das Guthaben wird jährlich mit ${dezText(p)} % verzinst.`, a: [1000, 2000, 2500, 5000, 8000, 10000], p: [1.5, 2, 2.5, 3, 4, 5], einheit: ['Jahr', 'Jahren'], groesse: '€', rund: 2 },
  { art: '+', text: (a, p) => `Eine Stadt hat ${a} Einwohner. Die Einwohnerzahl wächst jährlich um ${dezText(p)} %.`, a: [12000, 25000, 40000, 80000], p: [1, 1.5, 2, 3], einheit: ['Jahr', 'Jahren'], groesse: 'Einwohner', rund: 0 },
  { art: '+', text: (a, p) => `Ein Video hat am ersten Tag ${a} Aufrufe. Die Aufrufe pro Tag steigen täglich um ${p} %.`, a: [300, 500, 1200, 2000], p: [20, 25, 30, 50], einheit: ['Tag', 'Tagen'], groesse: 'Aufrufe', rund: 0 },
  { art: '-', text: (a, p) => `Ein Patient nimmt ${a} mg eines Medikaments ein. Pro Stunde baut der Körper ${p} % des noch vorhandenen Wirkstoffs ab.`, a: [100, 200, 400, 500, 800], p: [10, 15, 20, 25, 30], einheit: ['Stunde', 'Stunden'], groesse: 'mg', rund: 2 },
  { art: '-', text: (a, p) => `Ein Auto kostet neu ${a} €. Sein Wert sinkt jedes Jahr um ${p} %.`, a: [15000, 20000, 28000, 36000], p: [10, 12, 15, 20], einheit: ['Jahr', 'Jahren'], groesse: '€', rund: 2 },
  { art: '-', text: (a, p) => `Ein Teich ist mit ${a} m² Algen bedeckt. Nach einer Behandlung nimmt die Fläche täglich um ${p} % ab.`, a: [120, 200, 300, 450], p: [8, 10, 15, 20], einheit: ['Tag', 'Tagen'], groesse: 'm²', rund: 2 },
];

function dezText(v) { return String(v).replace('.', ','); }
// TeX-Zahl mit Dezimalkomma und schmalem Abstand ab 5 Stellen
const zahlTex = (v, n = 2) => {
  const t = dezTex(v, n), [ganz, rest] = t.split('{,}');
  return ganz.replace('-', '').length >= 5 ? ganz.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (rest ? `{,}${rest}` : '') : t;
};

export const arten = [
  { id: 'wert', titel: 'Funktionsterm und Wert' },
  { id: 'zeit', titel: 'Zeit berechnen (Logarithmus)' },
  { id: 'modell', titel: 'Linear oder exponentiell?' },
  { id: 'halbwert', titel: 'Verdopplungs- und Halbwertszeit' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (art === 'modell') return modell(stufe);
  if (art === 'halbwert') return halbwert(stufe);
  const sz = wahl(SZENEN);
  const a = wahl(sz.a), p = wahl(sz.p);
  const b = +(sz.art === '+' ? 1 + p / 100 : 1 - p / 100).toFixed(4);
  const t1 = stufe === 'leicht' ? zufall(2, 3) : stufe === 'mittel' ? zufall(4, 8) : zufall(6, 12);
  const wert = a * b ** t1;
  const ziel = sz.art === '+' ? wahl(stufe === 'leicht' ? [2] : stufe === 'mittel' ? [2, 3] : [3, 5, 10]) * a : wahl(stufe === 'leicht' ? [0.5] : stufe === 'mittel' ? [0.5, 0.25] : [0.2, 0.1]) * a;
  const tZiel = Math.log(ziel / a) / Math.log(b);
  const zielText = sz.art === '+' ? (ziel === 2 * a ? 'verdoppelt' : `auf ${ziel.toLocaleString('de-DE')} ${sz.groesse} gestiegen`) : (ziel === 0.5 * a ? 'halbiert' : `auf ${ziel.toLocaleString('de-DE')} ${sz.groesse} gesunken`);
  const [ein, mehr] = sz.einheit;
  const aufgaben = [];

  const S = {
    a: () => ({
      id: 'a', titel: 'Startwert',
      frage: 'Wie groß ist der Anfangswert \\(a\\) (zum Zeitpunkt \\(t = 0\\))?',
      eingabe: { art: 'felder', felder: [{ name: 'a', label: 'a =' }] },
      pruefe: (w) => (zahlGleich(w.a, a) ? { ok: true } : { ok: false, hinweis: 'Der Wert zu Beginn steht im Text.' }),
      tipps: ['„Zu Beginn“ bedeutet \\(t = 0\\).', 'Es ist die erste Zahl im Text – noch ohne Prozente.'],
      loesung: `\\(a = ${zahlTex(a)}\\)`, loesungWert: true, zusammenfassung: () => `\\(a = ${zahlTex(a)}\\)`,
    }),
    b: () => ({
      id: 'b', titel: 'Wachstumsfaktor',
      frage: `Mit welchem Faktor \\(b\\) wird der Bestand pro ${ein} multipliziert?`,
      eingabe: { art: 'felder', felder: [{ name: 'b', label: 'b =' }] },
      pruefe: (w) => {
        if (zahlGleich(w.b, b)) return { ok: true };
        const v = zahlWert(w.b);
        if (Math.abs(v - p) < 1e-9) return { ok: false, hinweis: `${dezText(p)} % sind \\(${zahlTex(p / 100, 4)}\\) – und das kommt zu den 100 % ${sz.art === '+' ? 'dazu' : 'weg'}.` };
        if (Math.abs(v - p / 100) < 1e-9) return { ok: false, hinweis: `Der Bestand bleibt ja erhalten (100 %) – ${sz.art === '+' ? 'plus' : 'minus'} ${dezText(p)} %.` };
        if (Math.abs(v - (2 - b)) < 1e-9) return { ok: false, hinweis: sz.art === '+' ? 'Es wird mehr – der Faktor ist größer als 1.' : 'Es wird weniger – der Faktor ist kleiner als 1.' };
        return { ok: false, hinweis: `\\(b = 1 ${sz.art === '+' ? '+' : '-'} \\frac{p}{100}\\)` };
      },
      tipps: [`${sz.art === '+' ? 'Zunahme' : 'Abnahme'} um ${dezText(p)} % heißt: Es bleiben \\(100\\,\\% ${sz.art} ${dezText(p)}\\,\\%\\).`, `\\(b = 1 ${sz.art} ${zahlTex(p / 100, 4)}\\)`],
      loesung: `\\(b = ${zahlTex(b, 4)}\\)`, loesungWert: true, zusammenfassung: () => `\\(b = ${zahlTex(b, 4)}\\)`,
    }),
    term: () => ({
      id: 'term', titel: 'Funktionsterm',
      frage: `Gib die Funktion \\(f(t)\\) an (\\(t\\) in ${mehr}).`,
      eingabe: { art: 'felder', felder: [{ name: 't', label: 'f(t) =', breit: true, platzhalter: 'Term mit t' }] },
      pruefe: (w) => {
        const t = w.t.replace(/x/g, 't');
        if (termGleich(t, `${a}*${b}^t`, ['t'])) return { ok: true };
        if (termGleich(t, `${a}*${b}*t`, ['t']) || termGleich(t, `${a}+${a * (b - 1)}*t`, ['t'])) return { ok: false, hinweis: 'Das wäre lineares Wachstum. Bei exponentiellem Wachstum steht \\(t\\) im Exponenten.' };
        if (termGleich(t, `${b}^t`, ['t'])) return { ok: false, hinweis: `Der Startwert fehlt: Vorne steht \\(a = ${a}\\) als Faktor.` };
        if (termGleich(t, `${a}*t^${b}`, ['t'])) return { ok: false, hinweis: '\\(t\\) gehört in den Exponenten, \\(b\\) ist die Basis: \\(a \\cdot b^t\\).' };
        if (termGleich(t, `${a}*${1 + p}^t`, ['t']) || termGleich(t, `${a}*${p}^t`, ['t']) || termGleich(t, `${a}*${p / 100}^t`, ['t'])) return { ok: false, hinweis: `Als Basis steht der Wachstumsfaktor \\(b = ${zahlTex(b, 4)}\\), nicht die Prozentzahl.` };
        return { ok: false, hinweis: 'Form: \\(f(t) = a \\cdot b^t\\)' };
      },
      tipps: ['\\(f(t) = a \\cdot b^t\\)', `Setze \\(a = ${zahlTex(a)}\\) und \\(b = ${zahlTex(b, 4)}\\) ein.`],
      loesung: `\\(f(t) = ${zahlTex(a)} \\cdot ${zahlTex(b, 4)}^t\\)`, loesungWert: true, zusammenfassung: () => `\\(f(t) = ${zahlTex(a)} \\cdot ${zahlTex(b, 4)}^t\\)`,
    }),
    wert: () => ({
      id: 'wert', titel: `Wert nach ${t1} ${mehr}`,
      frage: `Berechne den Bestand nach ${t1} ${mehr} (gerundet auf ${sz.rund ? '2 Nachkommastellen' : 'ganze Zahlen'}).`,
      eingabe: { art: 'felder', felder: [{ name: 'w', label: `f(${t1}) \\approx` }] },
      pruefe: (w) => {
        const v = zahlWert(w.w);
        if (Math.abs(v - wert) <= Math.max(0.51 * 10 ** -sz.rund, wert * 0.001)) return { ok: true };
        if (Math.abs(v - a * b * t1) < wert * 0.01) return { ok: false, hinweis: `Nicht mal ${t1}, sondern „hoch ${t1}“.` };
        if (Math.abs(v - a * b ** (t1 - 1)) < wert * 0.002) return { ok: false, hinweis: 'Ein Schritt zu wenig – setze genau \\(t = ' + t1 + '\\) ein.' };
        if (Math.abs(v - (a * b) ** t1) < Math.abs((a * b) ** t1) * 0.002) return { ok: false, hinweis: `Erst \\(${zahlTex(b, 4)}^{${t1}}\\) ausrechnen, dann mal \\(${zahlTex(a)}\\) – nicht \\((${zahlTex(a)} \\cdot ${zahlTex(b, 4)})^{${t1}}\\).` };
        if (Math.abs(v - a * (1 + (sz.art === '+' ? 1 : -1) * p / 100 * t1)) < wert * 0.002) return { ok: false, hinweis: `Die ${dezText(p)} % beziehen sich jedes Mal auf den neuen Bestand – das ist kein lineares Wachstum.` };
        return { ok: false, hinweis: `Setze \\(t = ${t1}\\) in \\(f(t)\\) ein.` };
      },
      tipps: [`\\(f(${t1}) = ${zahlTex(a)} \\cdot ${zahlTex(b, 4)}^{${t1}}\\)`, `Erst \\(${zahlTex(b, 4)}^{${t1}}\\) mit dem Taschenrechner, dann mal \\(${zahlTex(a)}\\). Runde erst ganz am Ende.`],
      loesung: `\\(f(${t1}) \\approx ${zahlTex(wert, sz.rund)}\\)`, loesungWert: true, zusammenfassung: () => `\\(f(${t1}) \\approx ${zahlTex(wert, sz.rund)}\\)`,
    }),
    zeit: () => ({
      id: 'zeit', titel: 'Zeit berechnen',
      frage: `Nach wie vielen ${mehr} hat sich der Bestand ${zielText}? (auf 2 Nachkommastellen)`,
      eingabe: { art: 'felder', felder: [{ name: 't', label: 't \\approx' }] },
      pruefe: (w) => {
        const v = zahlWert(w.t);
        if (Math.abs(v - tZiel) <= 0.011) return { ok: true };
        if (Math.abs(v - Math.ceil(tZiel)) < 1e-9 || Math.abs(v - Math.floor(tZiel)) < 1e-9) return { ok: false, hinweis: 'Nicht runden auf ganze Zahlen – auf 2 Nachkommastellen.' };
        if (Math.abs(v - (ziel / a) / b) < 0.05 || Math.abs(v - Math.log(ziel) / Math.log(b)) < 0.05) return { ok: false, hinweis: 'Erst durch \\(a\\) teilen, dann logarithmieren.' };
        return { ok: false, hinweis: 'Löse \\(a \\cdot b^t = \\text{Ziel}\\) mit dem Logarithmus.' };
      },
      tipps: [`\\(${zahlTex(a)} \\cdot ${zahlTex(b, 4)}^t = ${zahlTex(ziel)}\\;\\Rightarrow\\; ${zahlTex(b, 4)}^t = ${zahlTex(ziel / a, 4)}\\)`, `\\(t = \\frac{\\ln(${zahlTex(ziel / a, 4)})}{\\ln(${zahlTex(b, 4)})}\\)`],
      loesung: `\\(t = \\frac{\\ln(${zahlTex(ziel / a, 4)})}{\\ln(${zahlTex(b, 4)})} \\approx ${zahlTex(tZiel, 2)}\\) ${mehr}`, loesungWert: true,
      zusammenfassung: () => `\\(t \\approx ${zahlTex(tZiel, 2)}\\) ${mehr}`,
    }),
  };
  // leicht: wenige Schritte mit kleinen Zahlen; schwer: Gesamtänderung bzw. Zeit ohne Zwischenschritte
  const zeitArt = art === 'zeit' || (!art && stufe !== 'leicht');
  // schwer: statt des Prozentsatzes ist der Bestand nach zwei Zeiteinheiten gegeben (rückwärts zu b)
  const y2 = a * b * b;
  const rueck = stufe === 'schwer' && Math.abs(y2 * 100 - Math.round(y2 * 100)) < 1e-6;
  if (rueck) {
    S.b = () => ({
      id: 'b', titel: 'Wachstumsfaktor',
      frage: `Mit welchem Faktor \\(b\\) wird der Bestand pro ${ein} multipliziert? Rechne aus den beiden Angaben zurück.`,
      eingabe: { art: 'felder', felder: [{ name: 'b', label: 'b =' }] },
      pruefe: (w) => {
        if (zahlGleich(w.b, b)) return { ok: true };
        const v = zahlWert(w.b);
        if (Math.abs(v - y2 / a) < 1e-6) return { ok: false, hinweis: `Das ist der Faktor für zwei ${mehr}. Ziehe noch die Wurzel.` };
        if (Math.abs(v - y2 / a / 2) < 1e-6) return { ok: false, hinweis: 'Der Faktor für zwei Schritte ist \\(b^2\\). Halbieren hilft nicht, du brauchst die Wurzel.' };
        return { ok: false, hinweis: 'Nach zwei Schritten gilt \\(a \\cdot b^2\\).' };
      },
      tipps: [`\\(${zahlTex(a)} \\cdot b^2 = ${zahlTex(y2, 2)}\\)`, 'Teile durch den Anfangswert und ziehe dann die Wurzel.'],
      loesung: `\\(b = \\sqrt{\\dfrac{${zahlTex(y2, 2)}}{${zahlTex(a)}}} = ${zahlTex(b, 4)}\\)`, loesungWert: true, zusammenfassung: () => `\\(b = ${zahlTex(b, 4)}\\)`,
    });
  }
  const rueckText = () => `Ein Bestand ${sz.art === '+' ? 'wächst' : 'nimmt'} exponentiell${sz.art === '+' ? '' : ' ab'}. Zu Beginn sind es ${a.toLocaleString('de-DE')} ${sz.groesse}, nach 2 ${mehr} noch ${y2.toLocaleString('de-DE', { maximumFractionDigits: 2 })} ${sz.groesse}.`.replace(' noch ', sz.art === '+' ? ' ' : ' noch ');
  const reihe = zeitArt ? (stufe === 'mittel' ? ['a', 'b', 'term', 'zeit'] : ['a', 'b', 'zeit'])
    : (stufe === 'leicht' ? ['a', 'b', 'wert'] : ['a', 'b', 'term', 'wert']);
  return {
    text: rueck ? rueckText() : sz.text(a.toLocaleString('de-DE'), p),
    tex: null,
    grafik: null,
    werte: { a, b, t1, wert, tZiel, rund: sz.rund },
    naechster() {
      const n = reihe.find((x) => !aufgaben.includes(x));
      if (!n) return null;
      aufgaben.push(n);
      return S[n]();
    },
  };
}

// ---------- Linear oder exponentiell? ----------
const ARTEN_M = [
  { id: 'lin', text: 'linear' }, { id: 'exp', text: 'exponentiell' }, { id: 'kein', text: 'keines von beidem' },
];
const tabelle = (ts, ys) => `\\begin{array}{c|${'c'.repeat(ts.length)}} t & ${ts.join(' & ')} \\\\ \\hline f(t) & ${ys.map((y) => zahlTex(y, 3)).join(' & ')} \\end{array}`;
const artSchritt = (soll, tipps, loesung) => auswahlSchritt({ id: 'art', titel: 'Art des Wachstums', frage: 'Welches Modell passt?', optionen: ARTEN_M, soll, tipps, loesung,
  hinweise: { lin: 'Linear heißt: In gleichen Zeitabständen kommt immer derselbe Betrag dazu. Prüfe die Differenzen.', exp: 'Exponentiell heißt: In gleichen Zeitabständen wird immer mit demselben Faktor multipliziert. Prüfe die Quotienten.', kein: 'Prüfe noch einmal Differenzen und Quotienten aufeinanderfolgender Werte.' } });
const paarTipps = ['Berechne zuerst die Differenzen benachbarter Werte, dann die Quotienten.', 'Gleiche Differenzen: linear. Gleiche Quotienten: exponentiell. Weder noch: keines von beidem.'];

function tabellenAufgabe(schwer) {
  const typ = wahl(schwer ? ['lin', 'exp', 'exp', 'kein'] : ['lin', 'exp']);
  const dt = schwer ? wahl([2, 3]) : 1;
  const ts = [0, 1, 2, 3].map((i) => i * dt);
  let a, d = 0, q = 1, ys;
  if (typ === 'lin') { d = wahl([3, 5, 8, 12, -4, -6]); a = d < 0 ? wahl([60, 80, 100]) : wahl([4, 10, 20, 50]); ys = ts.map((_, i) => a + d * i); }
  else if (typ === 'exp') { q = wahl([2, 3, 0.5, 1.5]); a = q === 1.5 ? wahl([16, 32, 80]) : q === 0.5 ? wahl([80, 160, 400]) : wahl([2, 5, 10]); ys = ts.map((_, i) => +(a * q ** i).toFixed(6)); }
  else { a = wahl([2, 5, 10]); const s0 = wahl([1, 2, 3]); ys = ts.map((_, i) => a + s0 * i * (i + 1)); }
  // Faktor je Zeiteinheit (bei Schrittweite 2 bzw. 3 erst die Wurzel ziehen)
  if (typ === 'exp' && schwer) { const basis = wahl([1.2, 0.8, 2, 0.5, 1.5]); const dd = basis === 1.5 || basis === 2 ? 2 : dt; const tt = [0, 1, 2, 3].map((i) => i * dd); a = wahl([1000, 2000, 5000]); return fertig(tt, tt.map((t) => +(a * basis ** t).toFixed(6)), 'exp', a, basis, dd); }
  return fertig(ts, ys, typ, a, typ === 'lin' ? d / dt : q, dt);
}
function fertig(ts, ys, typ, a, par, dt) {
  const schritte = [artSchritt(typ, paarTipps, typ === 'lin' ? `Die Differenz ist immer \\(${zahlTex(ys[1] - ys[0], 3)}\\): linear.` : typ === 'exp' ? `Der Quotient ist immer \\(${zahlTex(ys[1] / ys[0], 4)}\\): exponentiell.` : 'Weder die Differenzen noch die Quotienten sind gleich.')];
  if (typ === 'kein') schritte.push(zahlSchritt({ id: 'diff', titel: 'Begründung', frage: 'Berechne zur Begründung die ersten beiden Differenzen.', felder: [{ label: 'f(t_2) - f(t_1) =', soll: ys[1] - ys[0] }, { label: 'f(t_3) - f(t_2) =', soll: ys[2] - ys[1] }], tipps: ['Zweiter Wert minus erster, dritter minus zweiter.', 'Gefragt sind die Unterschiede benachbarter Funktionswerte.'], loesung: `\\(${ys[1] - ys[0]}\\) und \\(${ys[2] - ys[1]}\\): nicht gleich` }));
  else {
    const lin = typ === 'lin';
    const f = lin ? (t) => a + par * t : (t) => a * par ** t;
    schritte.push(zahlSchritt({ id: 'par', titel: lin ? 'Änderung je Zeiteinheit' : 'Faktor je Zeiteinheit', frage: lin ? 'Um wie viel ändert sich \\(f(t)\\), wenn \\(t\\) um 1 größer wird?' : 'Mit welchem Faktor \\(b\\) wird \\(f(t)\\) multipliziert, wenn \\(t\\) um 1 größer wird?', felder: [{ label: lin ? 'm =' : 'b =', soll: par }], tol: 0.001,
      falsch: dt > 1 ? [{ werte: [lin ? par * dt : par ** dt], hinweis: `Die Zeiten liegen ${dt} auseinander. ${lin ? 'Teile die Differenz durch den Zeitabstand.' : `Ziehe die ${dt}. Wurzel aus dem Quotienten.`}` }] : [],
      tipps: [lin ? 'Differenz zweier Werte durch den zugehörigen Zeitabstand.' : 'Quotient zweier benachbarter Werte.', dt > 1 ? `Die Zeitschritte in der Tabelle sind ${dt} lang. Du suchst den Wert für die Länge 1.` : 'Der Zeitabstand in der Tabelle ist 1.'],
      loesung: lin ? `\\(m = ${zahlTex((ys[1] - ys[0]), 3)}${dt > 1 ? ` : ${dt}` : ''} = ${zahlTex(par, 3)}\\)` : `\\(b = ${dt > 1 ? `\\sqrt[${dt}]{${zahlTex(ys[1] / ys[0], 4)}}` : zahlTex(ys[1] / ys[0], 4)} ${dt > 1 ? `= ${zahlTex(par, 3)}` : ''}\\)` }));
    schritte.push(termSchritt({ id: 'term', titel: 'Funktionsterm', frage: 'Gib \\(f(t)\\) an.', label: 'f(t) =', v: 't', f, xs: stellen(0, 5), plain: lin ? `${a}+(${par})*t` : `${a}*${par}^t`,
      tipps: [lin ? 'Form: \\(f(t) = m \\cdot t + n\\)' : 'Form: \\(f(t) = a \\cdot b^t\\)', `Der Wert bei \\(t = 0\\) ist \\(${zahlTex(a)}\\).`], loesung: lin ? `\\(f(t) = ${zahlTex(a)} ${par < 0 ? '-' : '+'} ${zahlTex(Math.abs(par), 3)}t\\)` : `\\(f(t) = ${zahlTex(a)} \\cdot ${zahlTex(par, 3)}^t\\)` }));
  }
  return folge({ text: 'Die Tabelle beschreibt einen Vorgang.', tex: tabelle(ts, ys), schritte });
}
const SITUATIONEN = [
  { t: 'Ein Wassertank enthält 800 Liter. Jede Minute fließen 25 Liter ab.', s: 'lin' },
  { t: 'Ein Wassertank enthält 800 Liter. Jede Minute fließen 5 % der noch vorhandenen Menge ab.', s: 'exp' },
  { t: 'Lea spart. Sie hat 60 € und legt jeden Monat 15 € dazu.', s: 'lin' },
  { t: 'Ein Guthaben von 500 € wird jedes Jahr mit 3 % verzinst. Die Zinsen bleiben auf dem Konto.', s: 'exp' },
  { t: 'Eine Kerze ist 24 cm lang und brennt jede Stunde um 1,5 cm ab.', s: 'lin' },
  { t: 'Ein Bakterienstamm verdreifacht seine Anzahl jede Stunde.', s: 'exp' },
  { t: 'Ein Taxi kostet 4 € Grundgebühr und 2,20 € je Kilometer.', s: 'lin' },
  { t: 'Die Lichtstärke unter Wasser nimmt mit jedem Meter Tiefe um 20 % ab.', s: 'exp' },
  { t: 'Die Fläche eines Quadrats hängt von seiner Seitenlänge ab.', s: 'kein' },
  { t: 'Ein Ball wird nach oben geworfen. Betrachtet wird seine Höhe über der Zeit.', s: 'kein' },
  { t: 'Jedes Jahr werden in einem Wald 120 neue Bäume gepflanzt, keiner wird gefällt.', s: 'lin' },
  { t: 'Der Wert eines Fahrrads sinkt jedes Jahr um ein Fünftel seines jeweiligen Werts.', s: 'exp' },
];
function textModelle() {
  let l; do l = mischen(SITUATIONEN).slice(0, 4); while (new Set(l.map((x) => x.s)).size < 2);
  const namen = { lin: 'linear', exp: 'exponentiell', kein: 'keines von beidem' };
  return folge({ text: 'Entscheide für jede Situation, welches Modell passt.', tex: null, schritte: [
    reihenSchritt({ id: 'r', titel: 'Modelle zuordnen', frage: 'Linear, exponentiell oder keines von beidem?', reihen: l.map((x) => ({ label: x.t, soll: x.s, optionen: ARTEN_M, hinweis: `Prüfe noch einmal: „${x.t}“ Kommt in gleichen Abständen derselbe Betrag dazu, derselbe Faktor oder keins von beiden?` })),
      tipps: ['Fester Betrag je Schritt: linear. Fester Prozentsatz oder Faktor je Schritt: exponentiell.', 'Gibt es keinen der beiden festen Werte (zum Beispiel bei einem Quadrat), ist es keines von beidem.'], loesung: l.map((x) => `${x.t} <b>${namen[x.s]}</b>`).join('<br>') }),
  ] });
}
function modell(stufe) {
  if (stufe === 'leicht') return tabellenAufgabe(false);
  if (stufe === 'mittel') return textModelle();
  return tabellenAufgabe(true);
}

// ---------- Verdopplungs- und Halbwertszeit ----------
const HZ = [
  { wachs: true, text: (a, T) => `Eine Bakterienkultur beginnt mit ${a} Bakterien. Ihre Anzahl verdoppelt sich alle ${T} Stunden.`, a: [200, 500, 800, 1500], T: [2, 3, 4, 5], e: 'Stunden', was: 'Bakterien' },
  { wachs: true, text: (a, T) => `Auf einem Teich bedecken Wasserlinsen ${a} m². Die bedeckte Fläche verdoppelt sich alle ${T} Tage.`, a: [3, 5, 8, 12], T: [3, 4, 6], e: 'Tage', was: 'm²' },
  { wachs: false, text: (a, T) => `Von einem radioaktiven Stoff sind ${a} mg vorhanden. Seine Halbwertszeit beträgt ${T} Tage.`, a: [80, 160, 240, 400], T: [5, 8, 12, 30], e: 'Tage', was: 'mg' },
  { wachs: false, text: (a, T) => `Nach der Einnahme sind ${a} mg eines Wirkstoffs im Blut. Alle ${T} Stunden halbiert sich die Menge.`, a: [200, 400, 600], T: [3, 4, 6], e: 'Stunden', was: 'mg' },
];
function halbwert(stufe) {
  const sz = wahl(HZ), a = wahl(sz.a), T = wahl(sz.T), w = sz.wachs, fak2 = w ? 2 : 0.5;
  const wort = w ? 'Verdopplungen' : 'Halbierungen';
  const zeitWort = w ? 'Verdopplungszeit' : 'Halbwertszeit';
  if (stufe === 'leicht') {
    const n = zufall(2, 4), t = n * T, y = a * fak2 ** n;
    return folge({ text: sz.text(a, T), tex: null, schritte: [
      zahlSchritt({ id: 'n', titel: `Anzahl der ${wort}`, frage: `Wie viele ${wort} finden in ${t} ${sz.e} statt?`, felder: [{ label: 'n =', soll: n }], tipps: [`Eine dauert ${T} ${sz.e}.`, `Teile ${t} durch ${T}.`], loesung: `\\(${t} : ${T} = ${n}\\)` }),
      zahlSchritt({ id: 'y', titel: 'Bestand', frage: `Wie groß ist der Bestand (in ${sz.was}) nach ${t} ${sz.e}?`, felder: [{ label: `f(${t}) =`, soll: y }], tol: 0.001,
        falsch: [{ werte: [w ? a * 2 * n : a / (2 * n)], hinweis: `Es wird ${n}-mal nacheinander ${w ? 'verdoppelt' : 'halbiert'}, also mit \\(${w ? 2 : '0{,}5'}^{${n}}\\) gerechnet.` }].filter((f) => Math.abs(f.werte[0] - y) > 0.01),
        tipps: [`Der Bestand wird ${n}-mal ${w ? 'verdoppelt' : 'halbiert'}.`, `\\(${a} \\cdot ${w ? 2 : '0{,}5'}^{${n}}\\)`], loesung: `\\(f(${t}) = ${a} \\cdot ${w ? 2 : '0{,}5'}^{${n}} = ${zahlTex(y, 3)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    // umgekehrt: aus dem Prozentsatz pro Zeiteinheit auf die Verdopplungs-/Halbwertszeit
    const p = wahl(w ? [4, 6, 8, 12, 15] : [7, 10, 12, 20]), b = w ? 1 + p / 100 : 1 - p / 100;
    const th = Math.log(fak2) / Math.log(b);
    const einh = sz.e === 'Stunden' ? 'Stunde' : 'Tag';
    const txt = w ? `Eine Algenart vermehrt sich: Die bedeckte Fläche wächst pro ${einh} um ${p} %.` : `Ein Stoff wird abgebaut: Pro ${einh} nimmt die noch vorhandene Menge um ${p} % ab.`;
    return folge({ text: txt, tex: null, schritte: [
      zahlSchritt({ id: 'b', titel: 'Wachstumsfaktor', frage: `Mit welchem Faktor \\(b\\) wird der Bestand pro ${einh} multipliziert?`, felder: [{ label: 'b =', soll: b }], tol: 0.0001, tipps: [w ? 'Zu 100 % kommt der Zuwachs dazu.' : 'Von 100 % geht die Abnahme weg.', `\\(b = 1 ${w ? '+' : '-'} \\frac{${p}}{100}\\)`], loesung: `\\(b = ${zahlTex(b, 2)}\\)` }),
      zahlSchritt({ id: 't', titel: zeitWort, frage: `Berechne die ${zeitWort} (in ${sz.e}n, auf zwei Nachkommastellen).`.replace('Stundenn', 'Stunden'), felder: [{ label: 'T \\approx', soll: th }], tol: 0.006,
        falsch: [{ werte: [w ? 100 / p : 50 / p], hinweis: 'Das Wachstum ist nicht linear. Nutze \\(b^T\\) und den Logarithmus.' }],
        tipps: [`Gesucht ist \\(T\\) mit \\(b^T = ${w ? 2 : '0{,}5'}\\).`, `\\(T = \\dfrac{\\ln ${w ? 2 : '0{,}5'}}{\\ln ${zahlTex(b, 2)}}\\)`], loesung: `\\(T = \\dfrac{\\ln ${w ? 2 : '0{,}5'}}{\\ln ${zahlTex(b, 2)}} \\approx ${zahlTex(th, 2)}\\)` }),
    ] });
  }
  // schwer: Zeit aus zwei Messungen, dann Vorhersage
  const t1 = T * wahl([2, 3]) + (T > 4 ? wahl([1, 2]) : 1), echt = a * fak2 ** (t1 / T), y1 = +echt.toPrecision(3);
  const th = t1 * Math.log(fak2) / Math.log(y1 / a);
  const ziel = w ? wahl([10, 20, 50]) : wahl([10, 5, 1]);
  const tz = w ? th * Math.log2(ziel) : th * Math.log(ziel / 100) / Math.log(0.5);
  return folge({ text: `Ein Bestand ${w ? 'wächst' : 'zerfällt'} exponentiell. Zu Beginn sind es ${a} ${sz.was}, nach ${t1} ${sz.e}n noch ${String(y1).replace('.', ',')} ${sz.was}.`.replace('Stundenn', 'Stunden').replace(' noch ', w ? ' ' : ' noch '), tex: null, schritte: [
    zahlSchritt({ id: 't', titel: zeitWort, frage: `Berechne die ${zeitWort} (auf eine Nachkommastelle).`, felder: [{ label: 'T \\approx', soll: +th.toFixed(1) }], tol: 0.06,
      tipps: [`Setze an: \\(${a} \\cdot ${w ? 2 : '0{,}5'}^{t/T} = f(t)\\).`, `\\(${w ? 2 : '0{,}5'}^{${t1}/T} = \\dfrac{${zahlTex(y1)}}{${a}}\\). Logarithmiere.`], loesung: `\\(T = \\dfrac{${t1} \\cdot \\ln ${w ? 2 : '0{,}5'}}{\\ln\\left(${zahlTex(y1)}/${a}\\right)} \\approx ${zahlTex(th, 1)}\\)` }),
    zahlSchritt({ id: 'z', titel: 'Vorhersage', frage: w ? `Nach wie vielen ${sz.e}n hat sich der Anfangsbestand ver${ziel === 10 ? 'zehn' : ziel === 20 ? 'zwanzig' : 'fünfzig'}facht? (auf ganze ${sz.e} gerundet)`.replace('Stundenn', 'Stunden') : `Nach wie vielen ${sz.e}n sind nur noch ${ziel} % vorhanden? (auf ganze ${sz.e} gerundet)`.replace('Stundenn', 'Stunden'), felder: [{ label: 't \\approx', soll: Math.round(tz) }], tol: 1.01,
      tipps: [w ? `Gesucht: \\(2^{t/T} = ${ziel}\\).` : `Gesucht: \\(0{,}5^{t/T} = ${zahlTex(ziel / 100, 2)}\\).`, `\\(t = T \\cdot \\dfrac{\\ln ${w ? ziel : zahlTex(ziel / 100, 2)}}{\\ln ${w ? 2 : '0{,}5'}}\\)`], loesung: `\\(t \\approx ${zahlTex(tz, 1)}\\), also etwa \\(${Math.round(tz)}\\) ${sz.e}` }),
  ] });
}
