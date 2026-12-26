/* Rechnen für „Stellenwerte“: Zahlwort, Zerlegung, Liegeplätze des Würfelmaterials, Rätsel. Ohne 3D, geprüft in tools/test/modell_stellenwerte_test.js.
   n = Anzahl der Teile je Stelle, n[0] Einer … n[6] Million. An einer Stelle dürfen vorübergehend mehr als 9 liegen, dann lässt sich bündeln. */
export const STELLEN = [["E", "Einer"], ["Z", "Zehner"], ["H", "Hunderter"], ["T", "Tausender"], ["ZT", "Zehntausender"], ["HT", "Hunderttausender"], ["M", "Million"]];
export const RAEUME = [100, 1000, 1000000], HOECHST = 20;
export const wert = n => n.reduce((s, k, e) => s + k * 10 ** e, 0);
export const zerlege = z => Array.from({ length: 7 }, (_, e) => Math.floor(z / 10 ** e) % 10);
export const gebuendelt = n => n.every(k => k < 10);
export const fmt = z => String(z).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
/* Spalten, größte links. Tausender (bis 1000) und Million kommen erst dazu, wenn dort etwas liegt */
export function spalten(raum, n) { const hoch = { 100: 1, 1000: 2, 1000000: 5 }[raum]; return Array.from({ length: (n[hoch + 1] ? hoch + 1 : hoch) + 1 }, (_, i, a) => i).reverse(); }

const EINER = "null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn".split(" "), ZEHNER = "  zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig".split(" ");
const ein = x => x === 1 ? "ein" : EINER[x];
const bis99 = x => x < 20 ? EINER[x] : (x % 10 ? ein(x % 10) + "und" : "") + ZEHNER[Math.floor(x / 10)];
const bis999 = x => (x > 99 ? ein(Math.floor(x / 100)) + "hundert" : "") + (x % 100 ? bis99(x % 100) : "");
/* weich: mit unsichtbaren Trennstellen, damit lange Zahlwörter in schmalen Feldern umbrechen */
export function zahlwort(z, weich = false) {
  if (z === 1e6) return "eine Million"; if (!z) return "null"; const t = Math.floor(z / 1000), r = z % 1000;
  return (t ? bis999(t).replace(/eins$/, "ein") + "tausend" + (weich && r ? "\u00ad" : "") : "") + (r ? bis999(r) : "");
}
export const summe = n => n.map((k, e) => k * 10 ** e).reverse().filter(Boolean).map(fmt).join(" + ");

/* Liegeplätze. Form der Stelle e: 0 Würfel, 1 Stange (liegt nach hinten), 2 Platte (liegt flach). Maß = Größe eines Einers (bei den Tausendern: eines verkleinerten Tausenders) */
export const form = e => e % 3;
/* breit: Platten in zwei Stapeln nebeneinander (Querformat), sonst hintereinander, die ersten fünf hinten: So verdeckt der vordere, kleinere Stapel nichts */
export const spaltenbreite = (e, breit, gross) => form(e) === 0 ? gross ? 12 : 8.4 : form(e) === 1 ? 12.4 : breit ? 23 : 12.4;
const wackel = (i, k) => ((Math.sin(i * 12.9 + k * 78.2) * 43758.5) % 1) * .5;
export function platz(e, i, breit, gross) {
  const f = form(e);
  if (gross) return [0, 5, breit ? 2 : 8];
  if (f === 0) { const r = Math.floor(i / 5); return [(i % 5 - 2) * 1.55, .5, [-1.1, .9, 3.6, 5.6][r] - (i < 10 ? 0 : .3)]; }
  if (f === 1) { const j = i % 10; return [(j - 4.5) * 1.07 + (j < 5 ? -.22 : .22), .5 + Math.floor(i / 10) * 1.02, 0]; }
  const st = Math.floor(i / 5) % 2, y = (i % 5 + 5 * Math.floor(i / 10)) * 1.16 + .5, a = wackel(i, 1) * .5, b = wackel(i, 2) * .5; return breit ? [(st ? 5.6 : -5.6) + a, y, 1.9 + b] : [a, y, (st ? 9 : -6) + b];
}
/* Wo das k-te von zehn Teilen im nächstgrößeren Teil sitzt */
export const imVerbund = (e, k) => form(e) === 0 ? [0, 0, k - 4.5] : form(e) === 1 ? [k - 4.5, 0, 0] : [0, k - 4.5, 0];

/* ---------- Rätsel ---------- */
const zufall = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export function zufallszahl(raum) {
  const st = raum === 100 ? 2 : raum === 1000 ? 3 : zufall(4, 6), d = Array.from({ length: st }, (_, i) => zufall(i ? 0 : 1, 9));
  if (st > 2 && Math.random() < .4) d[zufall(1, st - 1)] = 0;   // Nullen in der Mitte sind die schwierigen
  return +d.join("");
}
/* dieselbe Zahl, aber an ein oder zwei Stellen liegen zehn oder mehr Teile */
export function ungebuendelt(z) {
  const n = zerlege(z), wo = [1, 2, 3, 4, 5].filter(e => n[e] > 0).sort(() => Math.random() - .5); let gut = 0;
  for (const e of wo) if (gut < 2 && n[e] > 0 && n[e - 1] < 10) { n[e]--; n[e - 1] += 10; gut++; }
  return n;
}
/* Vier Antworten; die falschen entstehen aus typischen Fehlern: Ziffern vertauscht, Null vergessen, eine Stelle verzählt, nicht gebündelt */
export function antworten(n, raum) {
  const z = wert(n), d = [...String(z)], falsch = new Set(), dazu = x => { if (x !== z && x > 0 && x < raum * 10) falsch.add(x); };
  if (!gebuendelt(n)) dazu(+[...n].reverse().join(""));
  if (d.includes("0")) dazu(+d.join("").replace("0", ""));
  const tausch = []; for (let i = 0; i + 1 < d.length; i++) if (d[i] !== d[i + 1] && (i || d[1] !== "0")) { const c = [...d]; [c[i], c[i + 1]] = [c[i + 1], c[i]]; tausch.push(+c.join("")); }
  tausch.sort(() => Math.random() - .5).slice(0, 2).forEach(dazu);
  for (let t = 0; falsch.size < 3 && t < 200; t++) { const e = zufall(0, d.length - 1); const x = z + (Math.random() < .5 ? 1 : -1) * 10 ** e; if (x <= raum) dazu(x); }
  return [z, ...[...falsch].slice(0, 3)].sort(() => Math.random() - .5);
}
