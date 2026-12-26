/* Rechnen für „Würfelgebäude“: Bauplan, Ansichten, Rätsel. Ohne 3D, geprüft in tools/test/modell_wuerfelgebaeude_test.js.
   h[r][s] = Würfel übereinander. Zeile 0 liegt hinten, Spalte 0 links (von vorne gesehen), wie beim Baustein „Würfelgebäude“. */
export const HOCH = 4, SEITEN = ["vorne", "rechts", "hinten", "links"];
export const leer = n => Array.from({ length: n }, () => Array(n).fill(0));
export const kopie = h => h.map(z => [...z]);
export const summe = h => h.flat().reduce((a, b) => a + b, 0);
export const gleich = (a, b) => a.length === b.length && a.join("|") === b.join("|");
export const text = h => h.map(z => z.join("")).join("-");
export function lies(t) { if (typeof t !== "string" || !/^[0-4]{2,4}(-[0-4]{2,4}){1,3}$/.test(t)) return null; const h = t.split("-").map(z => [...z].map(Number)); return h.every(z => z.length === h.length) ? h : null; }
/* andere Grundfläche: vorne links bleibt stehen */
export const groesse = (h, n) => leer(n).map((z, r) => z.map((_, s) => h[h.length - n + r]?.[s] || 0));

/* Höhen von links nach rechts, so wie man sie von dieser Seite sieht */
export function ansicht(h, seite) {
  const spalten = h.map((_, s) => Math.max(...h.map(z => z[s]))), zeilen = h.map(z => Math.max(...z));
  return { vorne: spalten, hinten: [...spalten].reverse(), links: zeilen, rechts: [...zeilen].reverse() }[seite];
}
/* Alle Würfel berühren sich mit ganzen Flächen (Bauregel) */
export function haengtZusammen(h) {
  const n = h.length, voll = h.flatMap((z, r) => z.map((v, s) => v ? r * n + s : -1)).filter(i => i >= 0); if (!voll.length) return false;
  const da = new Set([voll[0]]), offen = [voll[0]];
  while (offen.length) { const i = offen.pop(), r = Math.floor(i / n), s = i % n; for (const [a, b] of [[r - 1, s], [r + 1, s], [r, s - 1], [r, s + 1]]) if (h[a]?.[b] && !da.has(a * n + b)) { da.add(a * n + b); offen.push(a * n + b); } }
  return da.size === voll.length;
}
/* Würfel, von denen man schräg von vorne rechts eine Fläche sieht */
export const sichtbar = h => h.reduce((sum, z, r) => sum + z.reduce((a, v, s) => { let k = 0; for (let y = 0; y < v; y++) if (y === v - 1 || (h[r + 1]?.[s] || 0) <= y || (z[s + 1] || 0) <= y) k++; return a + k; }, 0), 0);

/* ---------- Rätsel ---------- */
const zufall = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), mische = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = zufall(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export function zufallsbau(n = 3, { von = 5, bis = 12, hoch = 3, gut = () => true } = {}) {
  for (let t = 0; t < 4000; t++) { const h = leer(n).map(z => z.map(() => Math.random() < .28 ? 0 : Math.min(hoch, 1 + Math.floor(Math.random() ** 1.6 * hoch)))), k = summe(h); if (k >= von && k <= bis && h.flat().some(v => v > 1) && haengtZusammen(h) && gut(h)) return h; }
  return [[2, 1, 1], [1, 0, 0], [1, 0, 0]];
}
const vierSeiten = h => new Set(SEITEN.map(s => ansicht(h, s).join())).size === 4;
/* Baupläne zur Auswahl; die falschen: gespiegelt, gedreht oder an einer Stelle verzählt */
export function plaene(h, anzahl = 3) {
  const n = h.length, falsch = [], dazu = p => { if (!gleich(p, h) && !falsch.some(q => gleich(p, q))) falsch.push(p); };
  mische([h.map(z => [...z].reverse()), [...h].reverse().map(z => [...z]), h.map((z, r) => z.map((_, s) => h[s][r])), h.map((z, r) => z.map((_, s) => h[n - 1 - s][r]))]).slice(0, 1).forEach(dazu);
  for (let t = 0; falsch.length < anzahl - 1 && t < 300; t++) { const p = kopie(h), r = zufall(0, n - 1), s = zufall(0, n - 1); p[r][s] += Math.random() < .5 ? 1 : -1; if (p[r][s] >= 0 && p[r][s] <= HOCH && haengtZusammen(p)) dazu(p); }
  return mische([h, ...falsch.slice(0, anzahl - 1)]);
}
export function anzahlen(h) { const k = summe(h), falsch = new Set([sichtbar(h), h.flat().filter(Boolean).length, k - 1, k + 1, k + 2, k - 2].filter(x => x > 0 && x !== k)); return [k, ...[...falsch].slice(0, 3)].sort((a, b) => a - b); }
/* art → { h: das gezeigte oder gesuchte Gebäude, wahl, seite } */
export function aufgabe(art) {
  if (art === "zaehlen") { const h = zufallsbau(3, { von: 7, bis: 15, gut: h => sichtbar(h) < summe(h) }); return { h, wahl: anzahlen(h) }; }
  if (art === "ansicht") return { h: zufallsbau(3, { gut: vierSeiten }), seite: SEITEN[zufall(0, 3)] };
  if (art === "plan") { const h = zufallsbau(3); return { h, wahl: plaene(h) }; }
  return { h: zufallsbau(3, { bis: 10 }) };
}
/* Was am gebauten Gebäude noch nicht stimmt, leer = richtig */
export function pruefe(art, soll, ist) {
  if (art === "bauen") { const k = soll.flat().filter((v, i) => v !== ist.flat()[i]).length; return !k ? "" : k === 1 ? "Ein Feld stimmt noch nicht." : `${k} Felder stimmen noch nicht.`; }
  const falsch = ["vorne", "rechts"].filter(s => ansicht(soll, s).join() !== ansicht(ist, s).join()); return falsch.length ? `Von ${falsch.join(" und von ")} passt es noch nicht.` : "";
}
