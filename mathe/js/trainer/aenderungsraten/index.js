// Trainer: Mittlere und lokale Änderungsrate

import { Polynom } from '../../core/polynom.js';
import { Bruch } from '../../core/bruch.js';
const P = (l) => new Polynom(l.map((v) => Bruch.ausDezimal(v)));
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, zahlWert, dezTex, T } from '../gemeinsam.js';
import { merke } from '../../core/diagnose.js';

export const titel = 'Änderungsraten';
export const stufen = ['leicht', 'mittel', 'schwer'];

const nahe = (e, s) => { const v = zahlWert(e); return Number.isFinite(v) && Math.abs(v - s) <= 0.006 + Math.abs(s) * 1e-4; };
const k = (v) => (v < 0 ? `(${v})` : `${v}`);

export const arten = [
  { id: 'funktion', titel: 'Am Funktionsterm' },
  { id: 'sachaufgabe', titel: 'Sachaufgabe: Geschwindigkeit' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  // ohne gewählte Art: schwer ist die Sachaufgabe, sonst der Funktionsterm
  const istSach = art ? art === 'sachaufgabe' : stufe === 'schwer';
  // funktion schwer: an welcher Stelle ist die lokale Rate so groß wie die mittlere?
  const umkehr = !istSach && stufe === 'schwer';
  let p, x1, x2, x0, text, einheit = '', name = 'f', vName = 'x', sach = null;
  if (istSach) {
    const v0 = wahl([15, 20, 25, 30]), h0 = wahl([0, 1, 2]);
    p = P([h0, v0, -5]); name = 'h'; vName = 't';
    x1 = stufe === 'schwer' ? 1 : 0; x2 = x1 + wahl([1, 2]); x0 = stufe === 'leicht' ? wahl([1, 2]) : wahl([1, 2, 3]);
    sach = { v0, h0, tS: v0 / 10 };
    sach.th = wahl([
      { satz: 'Ein Ball wird senkrecht nach oben geworfen. Seine', der: 'der Ball', sein: 'seine' },
      { satz: 'Ein Stein wird senkrecht nach oben geworfen. Seine', der: 'der Stein', sein: 'seine' },
      { satz: 'Eine Spielzeugrakete wird senkrecht nach oben abgeschossen. Ihre', der: 'die Spielzeugrakete', sein: 'ihre' },
      { satz: 'Ein Tennisball wird senkrecht nach oben geschlagen. Seine', der: 'der Tennisball', sein: 'seine' },
    ]);
    text = `${sach.th.satz} Höhe (in m) nach \\(t\\) Sekunden ist \\(h(t)\\).`;
    einheit = '\\tfrac{\\text{m}}{\\text{s}}';
  } else {
    p = stufe === 'leicht' ? P([zufall(-3, 3), zufall(-3, 3), wahl([1, -1, 2, 0.5])]) : umkehr ? P([zufall(-5, 5), zufall(-6, 6), wahl([1, -1, 2, -2, 0.5, -0.5])]) : P([zufall(-2, 2), zufall(-3, 3), 0, wahl([0.25, -0.25, 0.5, -0.5])]);
    x1 = stufe === 'leicht' ? zufall(0, 1) : zufall(-3, 0); x2 = x1 + (umkehr ? wahl([2, 3, 4, 5]) : zufall(2, 4)); x0 = zufall(-2, 3);
    text = `Gegeben ist die Funktion \\(f\\).`;
  }
  const f = (x) => p.wert(x), d = p.ableitung();
  const ms = (f(x2) - f(x1)) / (x2 - x1), mt = d.wert(x0);
  const fertig = [], gez = new Set();
  const S = {
    werte: () => ({
      id: 'werte', titel: 'Funktionswerte', _soll: [f(x1), f(x2)],
      frage: `Berechne \\(${name}(${x1})\\) und \\(${name}(${x2})\\).`,
      eingabe: { art: 'felder', felder: [{ name: 'a', label: `${name}(${x1}) =`, vorschau: false }, { name: 'b', label: `${name}(${x2}) =`, vorschau: false }] },
      pruefe: (w) => {
        if (nahe(w.a, f(x1)) && nahe(w.b, f(x2))) return { ok: true };
        if (nahe(w.a, f(x2)) && nahe(w.b, f(x1))) return { ok: false, hinweis: `Die beiden Werte sind vertauscht: \\(${name}(${x1})\\) gehört zu \\(${vName} = ${x1}\\).` };
        const a = zahlWert(w.a), b = zahlWert(w.b);
        if (!nahe(w.a, f(x1)) && Number.isFinite(a)) merke({ art: 'zahl', a, b: f(x1) });
        else if (Number.isFinite(b)) merke({ art: 'zahl', a: b, b: f(x2) });
        return { ok: false, hinweis: !nahe(w.a, f(x1)) ? `Prüfe \\(${name}(${x1})\\): Einsetzen – Klammern um negative Zahlen, Potenz vor Punkt vor Strich.` : `Prüfe \\(${name}(${x2})\\): Einsetzen – Klammern um negative Zahlen, Potenz vor Punkt vor Strich.` };
      },
      tipps: ['Die Stellen in den Funktionsterm einsetzen.', `Ersetze jedes \\(x\\) durch die Zahl: \\(${name}(${x1}) = ${p.tex().replace(/x/g, `(${x1})`)}\\) und \\(${name}(${x2}) = ${p.tex().replace(/x/g, `(${x2})`)}\\).`],
      loesung: `\\(${name}(${x1}) = ${dezTex(f(x1), 3)},\\ ${name}(${x2}) = ${dezTex(f(x2), 3)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(${name}(${x1}) = ${dezTex(f(x1), 3)},\\ ${name}(${x2}) = ${dezTex(f(x2), 3)}\\)`,
    }),
    ms: () => ({
      id: 'ms', titel: 'Mittlere Änderungsrate', _soll: [ms],
      frage: `Berechne die mittlere Änderungsrate im Intervall \\([${x1};\\ ${x2}]\\)${sach ? ' – die Durchschnittsgeschwindigkeit' : ''}.`,
      eingabe: { art: 'felder', felder: [{ name: 'm', label: 'm_s =', nach: einheit, vorschau: false }] },
      pruefe: (w) => {
        if (nahe(w.m, ms)) return { ok: true };
        if (nahe(w.m, f(x2) - f(x1))) return { ok: false, hinweis: 'Noch durch die Intervalllänge teilen.' };
        if (nahe(w.m, -ms)) return { ok: false, hinweis: 'Reihenfolge: oben und unten jeweils rechts minus links.' };
        if (nahe(w.m, mt)) return { ok: false, hinweis: `Das ist die Steigung der Tangente bei \\(${vName} = ${x0}\\) (lokale Änderungsrate). Hier ist die Sekante durch die beiden Intervallenden gefragt.` };
        if (nahe(w.m, (f(x1) + f(x2)) / 2)) return { ok: false, hinweis: 'Das ist der Mittelwert der beiden Funktionswerte. Die mittlere Änderungsrate ist ein Quotient: Änderung der Funktionswerte durch Änderung von \\(x\\).' };
        if (nahe(w.m, (x2 - x1) / (f(x2) - f(x1)))) return { ok: false, hinweis: 'Zähler und Nenner sind vertauscht: oben stehen die Funktionswerte.' };
        const v = zahlWert(w.m);
        if (Number.isFinite(v)) merke({ art: 'zahl', a: v, b: ms });
        return { ok: false, hinweis: '\\(m_s = \\frac{f(b) - f(a)}{b - a}\\)' };
      },
      tipps: ['Differenzenquotient \\(\\frac{f(b) - f(a)}{b - a}\\) – Steigung der Sekante.', `Setze \\(a = ${x1}\\) und \\(b = ${x2}\\) ein: \\(\\frac{${name}(${x2}) - ${name}(${x1})}{${x2} - ${k(x1)}}\\).${stufe === 'leicht' ? ' Die Funktionswerte hast du im ersten Schritt berechnet.' : ' Berechne zuerst die beiden Funktionswerte.'}`],
      loesung: `\\(m_s = \\frac{${dezTex(f(x2), 3)} - ${k(+f(x1).toFixed(3)).replace('.', '{,}')}}{${x2} - ${k(x1)}} ${Number.isInteger(+ms.toFixed(9)) ? '=' : '\\approx'} ${dezTex(ms, 3)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(m_s ${Number.isInteger(+ms.toFixed(9)) ? '=' : '\\approx'} ${dezTex(ms, 3)}\\)`,
    }),
    mt: () => ({
      id: 'mt', titel: 'Lokale Änderungsrate', _soll: [mt],
      frage: `Berechne die lokale Änderungsrate an der Stelle \\(${vName} = ${x0}\\)${sach ? ' – die Momentangeschwindigkeit' : ''}.`,
      eingabe: { art: 'felder', felder: [{ name: 'm', label: `${name}'(${x0}) =`, nach: einheit, vorschau: false }] },
      pruefe: (w) => {
        if (nahe(w.m, mt)) return { ok: true };
        if (nahe(w.m, f(x0))) return { ok: false, hinweis: 'Das ist der Funktionswert. Die lokale Änderungsrate ist die Ableitung an der Stelle.' };
        if (nahe(w.m, ms)) return { ok: false, hinweis: 'Das ist die mittlere Änderungsrate (Sekante durch zwei Punkte). Lokal heißt: Ableitung an der einen Stelle.' };
        if (nahe(w.m, d.wert(x1)) || nahe(w.m, d.wert(x2))) return { ok: false, hinweis: `Du hast an einer falschen Stelle eingesetzt: gefragt ist \\(${vName} = ${x0}\\).` };
        const v = zahlWert(w.m);
        if (Number.isFinite(v)) merke({ art: 'zahl', a: v, b: mt });
        return { ok: false, hinweis: `Ableitung bilden: \\(${name}'(${vName}) = ${d.tex().replace(/x/g, vName)}\\), dann einsetzen.` };
      },
      tipps: ['Die lokale Änderungsrate ist die Ableitung an der Stelle: erst die Ableitungsfunktion bilden, dann die Stelle einsetzen.', `\\(${name}'(${vName}) = ${d.tex().replace(/x/g, vName)}\\)`],
      loesung: `\\(${name}'(${x0}) = ${dezTex(mt, 3)}\\)`, loesungWert: true, zusammenfassung: () => `\\(${name}'(${x0}) = ${dezTex(mt, 3)}\\)`,
    }),
    hoch: () => ({
      id: 'hoch', titel: 'Höchster Punkt', _soll: [sach?.tS],
      frage: `Wann erreicht ${sach.th.der} ${sach.th.sein} größte Höhe? (Dort ist die Geschwindigkeit 0.)`,
      eingabe: { art: 'felder', felder: [{ name: 't', label: 't =', nach: '\\text{ s}', vorschau: false }] },
      pruefe: (w) => {
        if (nahe(w.t, sach.tS)) return { ok: true };
        if (nahe(w.t, f(sach.tS))) return { ok: false, hinweis: 'Das ist die größte Höhe in Metern. Gefragt ist der Zeitpunkt, an dem sie erreicht wird.' };
        if (nahe(w.t, 2 * sach.tS)) return { ok: false, hinweis: `Das ist der Zeitpunkt, an dem ${sach.th.der} wieder in der Ausgangshöhe ist. Am höchsten Punkt ist die Geschwindigkeit 0: \\(h'(t) = 0\\).` };
        if (nahe(w.t, sach.v0 / 5)) return { ok: false, hinweis: "Prüfe die Ableitung: \\(-5t^2\\) wird zu \\(-10t\\) (Exponent als Faktor nach vorne)." };
        const v = zahlWert(w.t);
        if (Number.isFinite(v)) merke({ art: 'zahl', a: v, b: sach.tS });
        return { ok: false, hinweis: "\\(h'(t) = 0\\) setzen." };
      },
      tipps: ["Am höchsten Punkt ändert sich die Höhe nicht mehr: Die Geschwindigkeit \\(h'(t)\\) ist dort 0.", `Setze \\(${d.tex().replace(/x/g, 't')} = 0\\) und löse nach \\(t\\) auf.`],
      loesung: `\\(${d.tex().replace(/x/g, 't')} = 0 \\Rightarrow t = ${dezTex(sach?.tS ?? 0, 2)}\\text{ s}\\)`, loesungWert: true, zusammenfassung: () => `\\(t = ${dezTex(sach?.tS ?? 0, 2)}\\text{ s}\\)`,
    }),
  };
  const xg = (x1 + x2) / 2; // bei Parabeln liegt die gesuchte Stelle in der Mitte
  S.xg = () => ({
    id: 'xg', titel: 'Gleiche Änderungsrate',
    frage: `An welcher Stelle \\(x\\) ist die lokale Änderungsrate so groß wie die mittlere Änderungsrate im Intervall \\([${x1};\\ ${x2}]\\)?`,
    _soll: [xg],
    eingabe: { art: 'felder', felder: [{ name: 'v0', label: 'x =', vorschau: false }] },
    pruefe: (w) => {
      if (nahe(w.v0, xg)) return { ok: true };
      if (nahe(w.v0, ms)) return { ok: false, hinweis: 'Das ist die mittlere Änderungsrate selbst. Gesucht ist die Stelle \\(x\\), an der \\(f\'(x)\\) diesen Wert hat.' };
      if (nahe(w.v0, d.wert(ms))) return { ok: false, hinweis: 'Du hast \\(m_s\\) in \\(f\'\\) eingesetzt. Setze stattdessen \\(f\'(x) = m_s\\) und löse nach \\(x\\).' };
      const v = zahlWert(w.v0);
      if (Number.isFinite(v)) merke({ art: 'zahl', a: v, b: xg });
      return { ok: false, hinweis: 'Setze \\(f\'(x) = m_s\\) und löse nach \\(x\\).' };
    },
    tipps: ['Lokale Änderungsrate heißt \\(f\'(x)\\). Setze sie gleich \\(m_s\\).', `\\(${d.tex()} = ${dezTex(ms, 3)}\\)`],
    loesung: `\\(f'(x) = m_s:\\ ${d.tex()} = ${dezTex(ms, 3)} \\Rightarrow x = ${dezTex(xg, 3)}\\)`, loesungWert: true, zusammenfassung: () => `\\(x = ${dezTex(xg, 3)}\\)`,
  });
  const reihe = umkehr ? ['ms', 'xg'] : sach ? (stufe === 'leicht' ? ['werte', 'ms'] : stufe === 'mittel' ? ['ms', 'mt'] : ['ms', 'mt', 'hoch'])
    : stufe === 'leicht' ? ['werte', 'ms', 'mt'] : ['ms', 'mt'];
  const bild = () => ({
    funktionen: [
      { f: (x) => (sach && (x < 0 || x > 2 * sach.tS + 0.3) ? NaN : f(x)), farbe: FARBEN[0] },
      ...(gez.has('ms') ? [{ f: (x) => f(x1) + ms * (x - x1), farbe: FARBEN[1], breite: 2, gestrichelt: true }] : []),
      ...(gez.has('xg') ? [{ f: (x) => f(xg) + ms * (x - xg), farbe: FARBEN[2], breite: 2 }] : []),
      ...(gez.has('mt') ? [{ f: (x) => f(x0) + mt * (x - x0), farbe: FARBEN[2], breite: 2 }] : []),
    ],
    // Stufe „leicht“ erfragt f(x1), f(x2) selbst: die Punkte erst nach diesem Schritt zeigen
    punkte: [...(gez.has('xg') ? [{ x: xg, y: f(xg), farbe: FARBEN[2] }] : []), ...(stufe !== 'leicht' || gez.has('werte') ? [{ x: x1, y: f(x1), farbe: FARBEN[1] }, { x: x2, y: f(x2), farbe: FARBEN[1] }] : []), ...(gez.has('ms') ? [{ x: x0, y: f(x0), farbe: FARBEN[2] }] : [])],
  });
  const ys = [f(x1), f(x2), f(x0)], my = (Math.min(...ys) + Math.max(...ys)) / 2;
  return {
    text, tex: `${name}(${vName}) = ${p.tex().replace(/x/g, vName)}`,
    grafik: { ...bild(), mitte: { x: sach ? sach.tS : (x1 + x2) / 2, y: sach ? (sach.h0 + 5 * sach.tS ** 2) / 2 : my }, einheiten: sach ? { x: 2 * sach.tS + 2, y: sach.h0 + 5 * sach.tS ** 2 + 6, frei: true } : { x: 14, y: 14 } },
    werte: { p, x1, x2, x0, ms, mt, sach },
    nachSchritt: (sid) => { gez.add(sid); return bild(); },
    naechster() { const id = reihe.find((x) => !fertig.includes(x)); if (!id) return null; fertig.push(id); return S[id](); },
  };
}

export { T };
