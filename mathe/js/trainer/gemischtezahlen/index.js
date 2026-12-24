// Trainer: Gemischte Zahlen und unechte Brüche – umwandeln, vergleichen, rechnen
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { B, bt, gem, gemTex, mitGem, ggt, kgv, d, wahl, zufall, mischen, svg, bruchSchritt, exaktSchritt } from '../bruchrechnen/teile.js';

export const titel = 'Gemischte Zahlen';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'gemischt', titel: 'Als gemischte Zahl' },
  { id: 'unecht', titel: 'Als unechter Bruch' },
  { id: 'vergleichen', titel: 'Vergleichen' },
  { id: 'rechnen', titel: 'Mit gemischten Zahlen rechnen' },
];

const schritt = exaktSchritt;
const teilerfremd = (n) => { let z; do z = zufall(1, n - 1); while (ggt(z, n) > 1); return z; };

// g ganze Kreise und ein Kreis mit r von n Teilen
function kreise(g, r, n) {
  const R = 34, teile = g + 1, W = teile * (2 * R + 12);
  const p = (cx, w) => [(cx + R * Math.sin(w)).toFixed(1), (R + 4 - R * Math.cos(w)).toFixed(1)];
  let o = '';
  for (let k = 0; k < teile; k++) {
    const cx = R + 6 + k * (2 * R + 12);
    for (let i = 0; i < n; i++) {
      const a = p(cx, (2 * Math.PI * i) / n), b = p(cx, (2 * Math.PI * (i + 1)) / n);
      o += `<path d="M${cx} ${R + 4} L${a} A${R} ${R} 0 0 1 ${b} Z" fill="${k < g || i < r ? '#3b82f6' : '#ffffff'}" stroke="#334155" stroke-width="1.5"/>`;
    }
  }
  return svg(W, 2 * R + 8, o, 'Gleich große Kreise, in gleiche Stücke geteilt, teils ganz, teils nur zum Teil gefärbt', W);
}

const zerlegen = (z, n, text, extra = '') => {
  const g = Math.floor(z / n), r = z % n;
  return folge({ text: `${text}${extra}`, tex: bt(z, n), schritte: [
    schritt({ id: 'g', titel: 'Ganze', frage: `Wie oft passt \\(${n}\\) ganz in \\(${z}\\)?`, felder: [{ label: '\\text{Ganze} =', soll: g }], tipps: [`Teile \\(${z}\\) durch \\(${n}\\) mit Rest.`], loesung: `\\(${z} : ${n} = ${g}\\) Rest \\(${r}\\)` }),
    schritt({ id: 'r', titel: 'Bruchteil', frage: 'Welcher Zähler bleibt übrig?', felder: [{ label: '\\text{Zähler} =', soll: r }], tipps: ['Der Rest der Division ist der neue Zähler. Der Nenner bleibt.'], loesung: `\\(${bt(z, n)} = ${gem(g, r, n)}\\)` }),
  ] });
};

const GEMISCHT = {
  leicht: () => {
    const n = wahl([2, 3, 4, 5, 6, 8]), g = zufall(1, 3), r = zufall(1, n - 1);
    return zerlegen(g * n + r, n, 'Schreibe den unechten Bruch als gemischte Zahl. Das Bild zeigt ihn.', kreise(g, r, n));
  },
  mittel: () => {
    const n = wahl([4, 5, 6, 7, 8, 9, 11, 12]), g = zufall(3, 9), r = teilerfremd(n);
    return zerlegen(g * n + r, n, 'Schreibe den unechten Bruch als gemischte Zahl.');
  },
  schwer: () => {
    if (Math.random() < 0.5) {
      const n = wahl([3, 4, 5, 6, 8]), g = zufall(2, 8), r = teilerfremd(n), k = wahl([2, 3, 4]), z = (g * n + r) * k;
      return folge({ text: 'Schreibe als gemischte Zahl mit vollständig gekürztem Bruch.', tex: bt(z, n * k), schritte: [
        schritt({ id: 'g', titel: 'Ganze', frage: 'Wie viele Ganze stecken darin?', felder: [{ label: '\\text{Ganze} =', soll: g }], tipps: [`Teile \\(${z}\\) durch \\(${n * k}\\) mit Rest.`], loesung: `\\(${z} : ${n * k} = ${g}\\) Rest \\(${r * k}\\)` }),
        bruchSchritt({ id: 'b', titel: 'Gekürzter Rest', frage: 'Welcher Bruchteil bleibt übrig? Kürze vollständig.', soll: B(r, n), tipps: ['Der Rest steht über dem alten Nenner. Kürze dann.', `\\(${bt(r * k, n * k)}\\) lässt sich kürzen.`], loesung: `\\(${bt(r * k, n * k)} = ${bt(r, n)}\\), also \\(${bt(z, n * k)} = ${gem(g, r, n)}\\)` }),
      ] });
    }
    const [e, f, wort] = wahl([['h', 60, 'Minuten'], ['min', 60, 'Sekunden'], ['m', 100, 'Zentimeter'], ['kg', 1000, 'Gramm']]);
    const n = wahl(f === 60 ? [2, 3, 4, 5, 6] : [2, 4, 5, 8, 10]), g = zufall(1, 4), r = teilerfremd(n), wert = g * f + (f / n) * r;
    return folge({ text: `Schreibe ${d(wert).replace(/\\,/g, ' ')} ${wort} als gemischte Zahl in der Einheit ${e}.`, schritte: [
      schritt({ id: 'g', titel: 'Ganze', frage: `Wie viele ganze ${e} sind enthalten?`, felder: [{ label: '\\text{Ganze} =', soll: g }], tipps: [`\\(1\\) ${e} \\(= ${f}\\) ${wort}`], loesung: `\\(${wert} : ${f} = ${g}\\) Rest \\(${wert - g * f}\\)` }),
      bruchSchritt({ id: 'b', titel: 'Rest als Bruch', frage: `Welcher Bruchteil von 1 ${e} ist der Rest? Kürze vollständig.`, soll: B(r, n), tipps: [`Rest durch \\(${f}\\), dann kürzen.`], loesung: `\\(${bt(wert - g * f, f)} = ${bt(r, n)}\\), also ${d(wert)} ${wort} \\(= ${gem(g, r, n)}\\) ${e}` }),
    ] });
  },
};

const UNECHT = {
  leicht: () => {
    const n = wahl([2, 3, 4, 5, 6]), g = zufall(1, 3), r = zufall(1, n - 1);
    return folge({ text: `Schreibe die gemischte Zahl als unechten Bruch.${kreise(g, r, n)}`, tex: gem(g, r, n), schritte: [
      schritt({ id: 'a', titel: 'Stücke in den Ganzen', frage: `In \\(${g}\\) Ganzen stecken wie viele Teile der Größe \\(${bt(1, n)}\\)?`, felder: [{ label: '\\text{Teile} =', soll: g * n }], tipps: [`Ein Ganzes hat \\(${n}\\) solche Teile.`], loesung: `\\(${g} \\cdot ${n} = ${g * n}\\)` }),
      schritt({ id: 'z', titel: 'Zähler', frage: 'Welchen Zähler hat der unechte Bruch?', felder: [{ label: '\\text{Zähler} =', soll: g * n + r }], tipps: ['Zähle die übrigen Teile dazu. Der Nenner bleibt.'], loesung: `\\(${g * n} + ${r} = ${g * n + r}\\), also \\(${gem(g, r, n)} = ${bt(g * n + r, n)}\\)` }),
    ] });
  },
  mittel: () => {
    const n = wahl([5, 6, 7, 8, 9, 10, 12]), g = zufall(3, 9), r = teilerfremd(n);
    return folge({ text: 'Schreibe die gemischte Zahl als unechten Bruch.', tex: gem(g, r, n), schritte: [
      schritt({ id: 'z', titel: 'Zähler', frage: 'Welcher Zähler entsteht? Der Nenner bleibt.', felder: [{ label: '\\text{Zähler} =', soll: g * n + r }], tipps: ['Ganze mal Nenner plus Zähler.'], loesung: `\\(${g} \\cdot ${n} + ${r} = ${g * n + r}\\), also \\(${bt(g * n + r, n)}\\)`, falsch: [{ werte: [g + r], hinweis: 'Die Ganzen zuerst in Teile umrechnen: mal Nenner.' }] }),
      schritt({ id: 'p', titel: 'Probe mit Nachbarn', frage: 'Zwischen welchen zwei ganzen Zahlen liegt die Zahl?', felder: [{ label: '\\text{von} =', soll: g }, { label: '\\text{bis} =', soll: g + 1 }], tipps: ['Schau auf die Ganzen der gemischten Zahl.'], loesung: `\\(${g} < ${gem(g, r, n)} < ${g + 1}\\)` }),
    ] });
  },
  schwer: () => {
    const n = wahl([4, 5, 6, 7, 8, 9]), g = zufall(3, 9), r = teilerfremd(n), z = g * n + r;
    return folge({ text: 'Eine Zahl in der gemischten Schreibweise ist unvollständig.', tex: `\\square\\,\\tfrac{\\triangle}{${n}} = ${bt(z, n)}`, schritte: [
      schritt({ id: 'u', titel: 'Kästchen und Dreieck', frage: 'Welche Zahlen gehören hinein?', felder: [{ label: '\\square =', soll: g }, { label: '\\triangle =', soll: r }], tipps: ['Wandle den unechten Bruch zurück.', `Teile \\(${z}\\) durch \\(${n}\\) mit Rest.`], loesung: `\\(${bt(z, n)} = ${gem(g, r, n)}\\)` }),
      schritt({ id: 'w', titel: 'Weiterdenken', frage: `Wie viele \\(${bt(1, n)}\\) fehlen noch bis zur nächsten ganzen Zahl?`, felder: [{ label: '\\text{Anzahl} =', soll: n - r }], tipps: [`Die nächste ganze Zahl ist \\(${g + 1} = ${bt((g + 1) * n, n)}\\).`], loesung: `\\(${(g + 1) * n} - ${z} = ${n - r}\\)` }),
    ] });
  },
};

const ZEICHEN = [{ id: '<', text: '\\(<\\)' }, { id: '=', text: '\\(=\\)' }, { id: '>', text: '\\(>\\)' }];
const vergleich = (a, b, id, tipps) => {
  const s = a.wert < b.wert ? '<' : a.wert > b.wert ? '>' : '=';
  return auswahlSchritt({ id, titel: 'Vergleichen', frage: `Welches Zeichen passt? \\(${a.t} \\;\\square\\; ${b.t}\\)`, optionen: ZEICHEN, soll: s, tipps, loesung: `\\(${a.t} ${s} ${b.t}\\)` });
};
const gm = (g, z, n) => ({ t: gem(g, z, n), wert: g + z / n });
const un = (z, n) => ({ t: bt(z, n), wert: z / n });

const VERGLEICHEN = {
  leicht: () => {
    const n = wahl([3, 4, 5, 6, 8]), g = zufall(1, 5), r = zufall(1, n - 1), z = g * n + r + wahl([-2, -1, 0, 1, 2]);
    return folge({ text: 'Vergleiche eine gemischte Zahl mit einem unechten Bruch.', schritte: [
      schritt({ id: 'u', titel: 'Umwandeln', frage: `Schreibe \\(${gem(g, r, n)}\\) als unechten Bruch. Welcher Zähler steht über \\(${n}\\)?`, felder: [{ label: '\\text{Zähler} =', soll: g * n + r }], tipps: ['Ganze mal Nenner plus Zähler.'], loesung: `\\(${gem(g, r, n)} = ${bt(g * n + r, n)}\\)` }),
      vergleich(gm(g, r, n), un(z, n), 'v', ['Vergleiche jetzt die Zähler. Die Nenner sind gleich.']),
    ] });
  },
  mittel: () => {
    let n, m, g, r, z;
    do { n = wahl([3, 4, 5, 6]); m = wahl([4, 5, 6, 8, 10]); g = zufall(1, 4); r = teilerfremd(n); z = Math.round((g + r / n) * m) + wahl([-1, 0, 1]); } while (n === m || z <= m || z % m === 0);
    const h = kgv(n, m);
    return folge({ text: 'Vergleiche eine gemischte Zahl mit einem Bruch.', schritte: [
      schritt({ id: 'u', titel: 'Gleiche Nenner', frage: `Schreibe beide Zahlen mit dem Nenner \\(${h}\\). Welche Zähler entstehen?`, felder: [{ label: `${gem(g, r, n)}:`, soll: (g * n + r) * (h / n) }, { label: `${bt(z, m)}:`, soll: z * (h / m) }], tipps: ['Erst die gemischte Zahl in einen unechten Bruch umwandeln.', `Erweitere dann beide auf den Nenner \\(${h}\\).`], loesung: `\\(${gem(g, r, n)} = ${bt((g * n + r) * (h / n), h)}\\) und \\(${bt(z, m)} = ${bt(z * (h / m), h)}\\)` }),
      vergleich(gm(g, r, n), un(z, m), 'v', ['Vergleiche die Zähler.']),
    ] });
  },
  schwer: () => {
    let a, b, c;
    do {
      const g = zufall(1, 3), [z, n] = wahl([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5]]);
      a = gm(g, z, n);
      const [bz, bn] = wahl([[7, 4], [9, 5], [5, 2], [11, 4], [13, 5], [7, 2], [17, 5]]);
      b = un(bz, bn);
      const cw = wahl([1.6, 1.7, 2.2, 2.3, 2.4, 2.6, 2.7, 2.9, 3.1, 3.3]);
      c = { t: d(cw), wert: cw };
    } while (Math.abs(a.wert - b.wert) < 0.01 || Math.abs(a.wert - c.wert) < 0.01 || Math.abs(b.wert - c.wert) < 0.01 || Math.max(a.wert, b.wert, c.wert) - Math.min(a.wert, b.wert, c.wert) > 1.2);
    const alle = mischen([a, b, c]), sort = [...alle].sort((x, y) => x.wert - y.wert);
    const kette = (l) => `\\(${l.map((x) => x.t).join(' < ')}\\)`;
    const [p, q, s] = sort;
    const opts = mischen([[p, q, s], [p, s, q], [q, p, s], [s, q, p]].map((l, i) => ({ id: String(i), text: kette(l) })));
    return folge({ text: 'Ordne die drei Zahlen der Größe nach.', tex: alle.map((x) => x.t).join(',\\quad '), schritte: [
      schritt({ id: 'd', titel: 'Als Dezimalzahlen', frage: 'Gib alle drei Zahlen als Dezimalzahl an, in der Reihenfolge oben.', felder: alle.map((x, i) => ({ label: `${i + 1}.\\ \\text{Zahl} =`, soll: x.wert })), tipps: ['Bei einer gemischten Zahl bleiben die Ganzen vor dem Komma.', 'Bei einem Bruch: Zähler durch Nenner.'], loesung: alle.map((x) => `\\(${x.t}${x.t === d(x.wert) ? '' : ` = ${d(x.wert)}`}\\)`).join(', ') }),
      auswahlSchritt({ id: 'o', titel: 'Ordnen', frage: 'Welche Reihenfolge stimmt?', optionen: opts, soll: '0', tipps: ['Vergleiche die Dezimalzahlen.'], loesung: kette(sort) }),
    ] });
  },
};

// Rechnen: Ergebnis als gemischte Zahl oder gekürzter Bruch
const wertVon = (x) => B(x[0] * x[2] + x[1], x[2]);
const gt = (x) => gem(x[0], x[1], x[2]);
const gu = (x) => bt(x[0] * x[2] + x[1], x[2]);
const ergebnis = (r, extra = {}) => bruchSchritt({ id: 'e', titel: 'Ergebnis', frage: 'Wie lautet das Ergebnis? Gib es gekürzt an, zum Beispiel als 2 3/4.', soll: r, ...extra });

const RECHNEN = {
  leicht: () => {
    const n = wahl([5, 7, 8, 9, 10, 11]);
    let r1, r2; do { r1 = zufall(1, n - 2); r2 = zufall(1, n - 1 - r1); } while (ggt(r1 + r2, n) > 1);
    const a = [zufall(1, 5), r1, n], b = [zufall(1, 4), r2, n], r = wertVon(a).add(wertVon(b));
    return folge({ text: 'Addiere die gemischten Zahlen.', tex: `${gt(a)} + ${gt(b)}`, schritte: [
      schritt({ id: 'g', titel: 'Ganze', frage: 'Addiere zuerst die Ganzen.', felder: [{ label: '\\text{Ganze} =', soll: a[0] + b[0] }], tipps: ['Nur die großen Zahlen vor den Brüchen.'], loesung: `\\(${a[0]} + ${b[0]} = ${a[0] + b[0]}\\)` }),
      ergebnis(r, { tipps: ['Addiere jetzt die Brüche und setze die Ganzen davor.', `\\(${bt(r1, n)} + ${bt(r2, n)} = ${bt(r1 + r2, n)}\\)`], loesung: `\\(${gt(a)} + ${gt(b)} = ${gem(a[0] + b[0], r1 + r2, n)}\\)` }),
    ] });
  },
  mittel: () => {
    const n = wahl([2, 3, 4, 6]), m = wahl([4, 5, 6, 8].filter((x) => x !== n)), h = kgv(n, m), minus = Math.random() < 0.5;
    let a, b, za, zb;
    do {
      a = [zufall(3, 7), teilerfremd(n), n]; b = [zufall(1, 2), teilerfremd(m), m];
      za = a[1] * (h / n); zb = b[1] * (h / m);
    } while (minus ? za >= zb : za + zb < h);
    const r = minus ? wertVon(a).sub(wertVon(b)) : wertVon(a).add(wertVon(b)), op = minus ? '-' : '+';
    return folge({ text: `${minus ? 'Subtrahiere' : 'Addiere'} die gemischten Zahlen.`, tex: `${gt(a)} ${op} ${gt(b)}`, schritte: [
      schritt({ id: 'h', titel: 'Gleichnamig', frage: `Erweitere die beiden Brüche auf den Nenner \\(${h}\\). Welche Zähler entstehen?`, felder: [{ label: `${bt(a[1], n)}:`, soll: za }, { label: `${bt(b[1], m)}:`, soll: zb }], tipps: ['Womit muss jeder Nenner malgenommen werden?'], loesung: `\\(${bt(a[1], n)} = ${bt(za, h)}\\), \\(${bt(b[1], m)} = ${bt(zb, h)}\\)` }),
      ergebnis(r, {
        tipps: minus ? [`\\(${bt(za, h)}\\) ist kleiner als \\(${bt(zb, h)}\\). Wandle ein Ganzes in \\(${bt(h, h)}\\) um.`, `\\(${gem(a[0], za, h)} = ${gem(a[0] - 1, za + h, h)}\\)`] : [`\\(${bt(za, h)} + ${bt(zb, h)}\\) ergibt mindestens 1. Daraus wird ein weiteres Ganzes.`],
        loesung: minus ? `\\(${gem(a[0] - 1, za + h, h)} - ${gem(b[0], zb, h)} = ${gemTex(r)}\\)` : `\\(${a[0] + b[0]} + ${bt(za + zb, h)} = ${gemTex(r)}\\)`,
      }),
    ] });
  },
  schwer: () => {
    if (Math.random() < 0.5) {
      const teilen = Math.random() < 0.5;
      const n = wahl([2, 3, 4, 5]), m = wahl([2, 3, 4, 5, 6]);
      const a = [zufall(2, 4), teilerfremd(n), n], b = [zufall(1, 2), teilerfremd(m), m];
      const r = teilen ? wertVon(a).div(wertVon(b)) : wertVon(a).mul(wertVon(b));
      return folge({ text: `${teilen ? 'Dividiere' : 'Multipliziere'} die gemischten Zahlen.`, tex: `${gt(a)} ${teilen ? ':' : '\\cdot'} ${gt(b)}`, schritte: [
        schritt({ id: 'u', titel: 'Umwandeln', frage: 'Schreibe beide als unechte Brüche. Welche Zähler entstehen?', felder: [{ label: `${gt(a)}:`, soll: a[0] * n + a[1] }, { label: `${gt(b)}:`, soll: b[0] * m + b[1] }], tipps: ['Ganze mal Nenner plus Zähler.'], loesung: `\\(${gt(a)} = ${gu(a)}\\), \\(${gt(b)} = ${gu(b)}\\)` }),
        ergebnis(r, { tipps: [teilen ? 'Nimm mit dem Kehrwert des zweiten Bruchs mal.' : 'Zähler mal Zähler, Nenner mal Nenner. Kürze.'], loesung: `\\(${gu(a)} ${teilen ? `\\cdot ${bt(m, b[0] * m + b[1])}` : `\\cdot ${gu(b)}`} = ${mitGem(r)}\\)` }),
      ] });
    }
    const [was, e, satz] = wahl([
      ['Saft', 'l', (a, b) => `Für eine Feier stehen ${a} l Saft bereit. Getrunken werden ${b} l.`],
      ['Holz', 'm', (a, b) => `Von einer ${a} m langen Latte wird ein Stück von ${b} m abgesägt.`],
      ['Wolle', 'kg', (a, b) => `Im Korb liegen ${a} kg Wolle. Verstrickt werden ${b} kg.`],
    ]);
    const n = wahl([2, 4]), m = wahl([4, 8].filter((x) => x !== n)), h = kgv(n, m);
    let a, b;
    do { a = [zufall(3, 6), teilerfremd(n), n]; b = [zufall(1, 2), teilerfremd(m), m]; } while (a[1] * (h / n) >= b[1] * (h / m));
    const r = wertVon(a).sub(wertVon(b)), portion = wahl([2, 3]), q = r.div(portion);
    return folge({ text: `${satz(`\\(${gt(a)}\\)`, `\\(${gt(b)}\\)`)} Der Rest wird auf ${portion} gleiche Teile verteilt.`, schritte: [
      bruchSchritt({ id: 'r', titel: 'Rest', frage: `Wie viel ${was} bleibt übrig?`, einheit: `\\text{ ${e}}`, soll: r, tipps: ['Subtrahiere. Wandle dazu in unechte Brüche um.', `\\(${gt(a)} = ${gu(a)}\\), \\(${gt(b)} = ${gu(b)}\\)`], loesung: `\\(${gu(a)} - ${gu(b)} = ${mitGem(r)}\\)` }),
      bruchSchritt({ id: 't', titel: 'Ein Teil', frage: 'Wie groß ist ein Teil?', einheit: `\\text{ ${e}}`, soll: q, tipps: [`Teile den Rest durch \\(${portion}\\).`], loesung: `\\(${r.tex()} : ${portion} = ${mitGem(q)}\\)` }),
    ] });
  },
};

const BAU = { gemischt: GEMISCHT, unecht: UNECHT, vergleichen: VERGLEICHEN, rechnen: RECHNEN };
export function neueAufgabe(stufe, art) {
  if (!BAU[art]) art = wahl(arten).id;
  return BAU[art][stufe]();
}
