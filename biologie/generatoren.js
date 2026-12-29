// Rechenaufgaben der Biologie mit immer neuen Werten. Aufruf mit Stufe, zurück kommt ein Generator.
import { de, tz, mische, z } from '../gemeinsam/nawi/js/kern.js';

const zahl = (frage, wert, einheit, weg, tol = 0.02) => ({ art: 'zahl', frage, wert, einheit, tol, weg });
const rund = (x, n = 0) => Math.round(x * 10 ** n) / 10 ** n;

export const vergroesserung = (s) => () => {
  const ok = z.aus([5, 10, 15]), ob = z.aus([4, 10, 40]), v = ok * ob;
  if (s === 1) return zahl(`Auf dem Okular steht ${ok}x, auf dem Objektiv ${ob}x. Wie stark vergrößert das Mikroskop?`, v, '-fach', [`Gesamtvergrößerung = Okular · Objektiv`, `${ok} · ${ob} = ${v}`]);
  const echt = z.schritt(10, 100, 5), bild = echt * v / 1000;
  if (s === 2) return zahl(`Eine Zelle ist ${echt} µm lang. Wie viele Millimeter lang erscheint sie bei ${v}-facher Vergrößerung?`, bild, 'mm', [`${echt} µm · ${v} = ${tz(echt * v)} µm`, `${tz(echt * v)} µm : 1000 = ${de(bild)} mm`]);
  return zahl(`Auf einem Foto mit ${v}-facher Vergrößerung ist eine Zelle ${de(bild)} mm lang. Wie viele Mikrometer ist sie wirklich lang?`, echt, 'µm', [`${de(bild)} mm = ${tz(echt * v)} µm`, `${tz(echt * v)} µm : ${v} = ${echt} µm`]);
};
export const teilungen = (s) => () => {
  const n = z.ganz(3, 8), start = z.aus([1, 2, 3, 5]);
  if (s === 1) return zahl(`${start === 1 ? 'Eine Zelle teilt' : `${start} Zellen teilen`} sich ${n}-mal nacheinander. Wie viele Zellen sind es danach?`, start * 2 ** n, 'Zellen', ['Bei jeder Teilung verdoppelt sich die Zahl.', `${start} · 2${hoch(n)} = ${tz(start * 2 ** n)}`], 0.001);
  const h = z.aus([12, 18, 20, 24]);
  return zahl(`Aus ${start === 1 ? 'einer Zelle' : `${start} Zellen`} sind ${tz(start * 2 ** n)} Zellen geworden. Eine Teilungsrunde dauert ${h} Stunden. Wie viele Stunden hat das gedauert?`, n * h, 'h', [`${tz(start * 2 ** n)} : ${start} = ${2 ** n} = 2${hoch(n)}, also ${n} Teilungsrunden`, `${n} · ${h} h = ${n * h} h`], 0.001);
};
const hoch = (n) => String(n).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
export const bakterien = (s) => () => {
  const g = z.aus([20, 30, 40, 60]), n = z.ganz(3, s === 1 ? 6 : 9), start = z.aus([10, 50, 100, 200]), zeit = g * n, st = zeit % 60 ? `${zeit} Minuten` : `${zeit / 60} ${zeit === 60 ? 'Stunde' : 'Stunden'}`;
  if (s === 1) return zahl(`Bakterien verdoppeln sich alle ${g} Minuten. Am Anfang sind es ${start}. Wie viele sind es nach ${st}?`, start * 2 ** n, 'Bakterien', [`${zeit} min : ${g} min = ${n} Verdopplungen`, `${start} · 2${hoch(n)} = ${tz(start * 2 ** n)}`], 0.001);
  return zahl(`Aus ${start} Bakterien werden in ${st} ${tz(start * 2 ** n)}. Wie viele Minuten dauert eine Verdopplung?`, g, 'min', [`${tz(start * 2 ** n)} : ${start} = ${tz(2 ** n)} = 2${hoch(n)}, also ${n} Verdopplungen`, `${zeit} min : ${n} = ${g} min`], 0.001);
};
export const naehrwert = (s) => () => {
  const k = z.schritt(20, 70, 5), e = z.schritt(4, 16, 2), f = z.schritt(2, 20, 2), kj = 17 * k + 17 * e + 37 * f;
  if (s === 1) return zahl(`100 g eines Lebensmittels enthalten ${k} g Kohlenhydrate, ${e} g Eiweiß und ${f} g Fett. Berechne den Energiegehalt. (1 g Kohlenhydrate oder Eiweiß: 17 kJ, 1 g Fett: 37 kJ)`, kj, 'kJ', [`${k} · 17 kJ + ${e} · 17 kJ + ${f} · 37 kJ`, `${17 * k} kJ + ${17 * e} kJ + ${37 * f} kJ = ${tz(kj)} kJ`]);
  const p = z.schritt(40, 200, 20), b = z.schritt(8000, 11000, 500), a = kj * p / 100 / b * 100;
  return zahl(`Ein Snack hat ${tz(kj)} kJ je 100 g. Du isst ${p} g. Dein Tagesbedarf ist ${tz(b)} kJ. Wie viel Prozent davon deckt der Snack? Runde auf ganze Prozent.`, rund(a), '%', [`${tz(kj)} kJ · ${de(p / 100)} = ${tz(rund(kj * p / 100))} kJ`, `${tz(rund(kj * p / 100))} : ${tz(b)} ≈ ${de(rund(a / 100, 3))}, das sind rund ${rund(a)} %`], Math.max(0.03, 0.6 / a));
};
export const atmen = (s) => () => {
  const v = z.schritt(0.4, 0.7, 0.1), f = z.ganz(12, 20), m = rund(v * f, 2);
  if (s === 1) return zahl(`Du atmest in Ruhe ${f}-mal pro Minute und jedes Mal ${de(v)} Liter. Wie viel Liter Luft sind das pro Minute?`, m, 'l', [`${f} · ${de(v)} l = ${de(m)} l`]);
  const o = rund(m * 0.04, 3);
  return zahl(`Jemand atmet pro Minute ${de(m)} Liter Luft ein. Eingeatmete Luft enthält 21 % Sauerstoff, ausgeatmete 17 %. Wie viele Milliliter Sauerstoff nimmt der Körper pro Minute auf?`, o * 1000, 'ml', ['21 % − 17 % = 4 %', `${de(m)} l · 0,04 = ${de(o)} l = ${de(rund(o * 1000))} ml`]);
};
export const herz = (s) => () => {
  const p = z.schritt(60, 90, 5), v = z.schritt(60, 80, 10);
  if (s === 1) return zahl(`Das Herz schlägt ${p}-mal pro Minute und pumpt jedes Mal ${v} ml Blut. Wie viele Liter sind das pro Minute?`, p * v / 1000, 'l', [`${p} · ${v} ml = ${tz(p * v)} ml`, `${tz(p * v)} ml = ${de(p * v / 1000)} l`]);
  const p2 = z.schritt(150, 180, 10), v2 = z.schritt(100, 120, 10), q = p2 * v2 / (p * v);
  return zahl(`In Ruhe: ${p} Schläge pro Minute zu je ${v} ml. Beim Sport: ${p2} Schläge zu je ${v2} ml. Wievielmal so viel Blut pumpt das Herz beim Sport? Runde auf eine Stelle nach dem Komma.`, rund(q, 1), '-mal', [`Ruhe: ${de(p * v / 1000)} l pro Minute`, `Sport: ${de(p2 * v2 / 1000)} l pro Minute`, `${de(p2 * v2 / 1000)} : ${de(p * v / 1000)} ≈ ${de(rund(q, 1))}`], 0.03);
};
export const reaktion = (s) => () => {
  if (s === 1) { const m = z.schritt(0.4, 1.6, 0.1), v = z.aus([50, 80, 100]); return zahl(`Eine Erregung läuft mit ${v} Metern pro Sekunde durch einen ${de(m)} m langen Nerv. Wie viele Millisekunden braucht sie?`, rund(m / v * 1000, 1), 'ms', [`${de(m)} m : ${v} m/s = ${de(rund(m / v, 5))} s`, `${de(rund(m / v, 5))} s = ${de(rund(m / v * 1000, 1))} ms`], 0.03); }
  const kmh = z.aus([18, 36, 54, 72, 90, 108]), t = z.aus([0.8, 1, 1.2, 1.5]), w = rund(kmh / 3.6 * t, 1);
  return zahl(`Ein Auto fährt ${kmh} km/h. Die Reaktionszeit beträgt ${de(t)} s. Wie viele Meter fährt es, bevor die Bremse wirkt?`, w, 'm', [`${kmh} km/h : 3,6 = ${de(kmh / 3.6)} m/s`, `${de(kmh / 3.6)} m/s · ${de(t)} s = ${de(w)} m`]);
};
export const energie = (s) => () => {
  const start = z.aus([20000, 50000, 80000, 100000, 200000, 500000]), n = z.ganz(1, 3), ende = start / 10 ** n, wer = ['bei den Pflanzenfressern', 'bei den Fleischfressern der nächsten Stufe', 'beim Endkonsumenten der dritten Stufe'][n - 1];
  if (s === 1) return zahl(`Pflanzen speichern ${tz(start)} kJ. Je Stufe werden 10 % weitergegeben. Wie viel Energie kommt ${wer} an?`, ende, 'kJ', Array.from({ length: n }, (_, i) => `${tz(start / 10 ** i)} kJ · 0,1 = ${de(start / 10 ** (i + 1))} kJ`));
  const kg = z.ganz(2, 9), st = z.ganz(2, 3), ns = ['', '', 'Raubfisch (Pflanzen, Kleinkrebse, Raubfisch)', 'Greifvogel (Pflanzen, Raupen, Singvögel, Greifvogel)'][st];
  return zahl(`Faustregel: 10 % der Biomasse werden weitergegeben. Wie viel Kilogramm Pflanzen stecken in ${kg} kg ${ns}?`, kg * 10 ** st, 'kg', [`Es sind ${st} Stufen, also ${st}-mal mal 10.`, `${kg} kg · ${tz(10 ** st)} = ${tz(kg * 10 ** st)} kg`]);
};
