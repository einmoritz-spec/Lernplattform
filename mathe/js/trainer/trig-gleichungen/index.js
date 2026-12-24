// Trainer: Trigonometrische Gleichungen – alle Lösungen in einem Intervall

import { wahl, zahlWert } from '../gemeinsam.js';
import { z, folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Trigonometrische Gleichungen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const PI = Math.PI, TAU = 2 * PI;
const komma = (v, n = 2) => z(+(+v).toFixed(n));
// exakte Darstellung als Vielfaches von π, sonst gerundet
function piTex(v) {
  if (Math.abs(v) < 1e-9) return '0';
  for (const n of [1, 2, 3, 4, 6, 8, 9, 12, 18]) {
    const m = Math.round((v / PI) * n);
    if (Math.abs((v / PI) * n - m) < 1e-9) {
      const s = m < 0 ? '-' : '', am = Math.abs(m), o = am === 1 ? '\\pi' : `${am}\\pi`;
      return n === 1 ? `${s}${o}` : `${s}\\tfrac{${o}}{${n}}`;
    }
  }
  return null;
}
const bogen = (v) => piTex(v) ?? komma(v);
const listeTex = (l, f = bogen) => l.map((x, i) => `x_{${i + 1}} ${f === bogen && piTex(x) === null ? '\\approx' : '='} ${f(x)}`).join(',\\ ');

const SPEZ = { leicht: [[0.5, '\\tfrac{1}{2}'], [1, '1'], [Math.SQRT1_2, '\\tfrac{\\sqrt{2}}{2}'], [Math.sqrt(3) / 2, '\\tfrac{\\sqrt{3}}{2}']],
  alle: [[0.5, '\\tfrac{1}{2}'], [-0.5, '-\\tfrac{1}{2}'], [0, '0'], [-1, '-1'], [Math.SQRT1_2, '\\tfrac{\\sqrt{2}}{2}'], [-Math.SQRT1_2, '-\\tfrac{\\sqrt{2}}{2}'], [Math.sqrt(3) / 2, '\\tfrac{\\sqrt{3}}{2}'], [-Math.sqrt(3) / 2, '-\\tfrac{\\sqrt{3}}{2}']],
  dez: [[0.3, '0{,}3'], [0.8, '0{,}8'], [-0.4, '-0{,}4'], [-0.7, '-0{,}7'], [0.6, '0{,}6'], [-0.9, '-0{,}9'], [0.2, '0{,}2']] };

const FN = {
  sin: { f: Math.sin, t: '\\sin', a: Math.asin, basis: (c) => [Math.asin(c), PI - Math.asin(c)], zweite: 'Die zweite Lösung findest du mit \\(\\pi - x_1\\).' },
  cos: { f: Math.cos, t: '\\cos', a: Math.acos, basis: (c) => [Math.acos(c), -Math.acos(c)], zweite: 'Die zweite Lösung findest du mit \\(-x_1\\), dann \\(2\\pi\\) addieren.' },
};
// alle u in [von; bis] mit fn(u) = c
function loese(fn, c, von = 0, bis = TAU) {
  const l = [];
  for (const b of FN[fn].basis(c)) for (let k = -6; k <= 8; k++) {
    const x = b + k * TAU;
    if (x >= von - 1e-9 && x <= bis + 1e-9 && !l.some((y) => Math.abs(y - x) < 1e-7)) l.push(Math.abs(x) < 1e-9 ? 0 : x);
  }
  return l.sort((p, q) => p - q);
}

// Einheitskreis mit der Geraden y = c (Sinus) bzw. x = c (Kosinus)
function kreisBild(fn, c, grad = false) {
  const R = 100, m = 150, px = (x) => (m + x * R).toFixed(1), py = (y) => (m - y * R).toFixed(1);
  const marken = grad ? ['0°', '90°', '180°', '270°'] : ['0', 'π/2', 'π', '3π/2'];
  const txt = (x, y, t, anker = 'middle', farbe = '#475569') => `<text x="${x}" y="${y}" font-size="14" text-anchor="${anker}" fill="${farbe}">${t}</text>`;
  const linie = fn === 'sin'
    ? `<line x1="26" y1="${py(c)}" x2="274" y2="${py(c)}" stroke="#e11d48" stroke-width="2.5"/>${txt(274, +py(c) + (c > 0.9 ? 16 : -6), `y = ${String(+c.toFixed(2)).replace('.', ',')}`, 'end', '#e11d48')}`
    : `<line x1="${px(c)}" y1="30" x2="${px(c)}" y2="270" stroke="#e11d48" stroke-width="2.5"/>${txt(px(c), 289, `x = ${String(+c.toFixed(2)).replace('.', ',').replace('-', '−')}`, 'middle', '#e11d48')}`;
  return `<svg viewBox="0 0 300 300" width="100%" role="img" aria-label="Einheitskreis mit der Geraden ${fn === 'sin' ? 'y' : 'x'} = ${String(+c.toFixed(2)).replace('.', ',')}" style="display:block;max-width:300px;margin:10px auto 0;font-family:Inter,system-ui,sans-serif">`
    + `<line x1="20" y1="${m}" x2="280" y2="${m}" stroke="#475569" stroke-width="1.4"/><line x1="${m}" y1="280" x2="${m}" y2="20" stroke="#475569" stroke-width="1.4"/>`
    + `<circle cx="${m}" cy="${m}" r="${R}" fill="none" stroke="#2563eb" stroke-width="2.5"/>${linie}`
    + txt(m + R + 6, m + 17, marken[0], 'start') + txt(m + 7, 40, marken[1], 'start') + txt(m - R - 6, m + 17, marken[2], 'end') + txt(m + 7, m + R + 18, marken[3], 'start') + '</svg>';
}

// Schritt „alle Lösungen“: Reihenfolge der Eingaben ist egal
function alle({ id = 'alle', titel: t = 'Alle Lösungen', frage, soll, tipps, loesung, tol = 0.006, falsch = [], name = 'x' }) {
  const s = zahlSchritt({ id, titel: t, frage, felder: soll.map((v, i) => ({ label: `${name}_{${i + 1}} =`, soll: v })), tipps, loesung, tol, falsch });
  const pruefe = s.pruefe;
  s.pruefe = (w) => {
    const werte = soll.map((_, i) => ({ t: w[`v${i}`], v: zahlWert(w[`v${i}`]) }));
    if (werte.some((x) => !Number.isFinite(x.v))) return pruefe(w);
    werte.sort((p, q) => p.v - q.v);
    return pruefe(Object.fromEntries(werte.map((x, i) => [`v${i}`, x.t])));
  };
  return s;
}
const anzahl = (n, tipps, loesung) => zahlSchritt({ id: 'n', titel: 'Anzahl der Lösungen', frage: 'Wie viele Lösungen gibt es im Intervall?', felder: [{ label: 'Anzahl =', soll: n }], tipps, loesung });
const EINGABE = 'exakt mit π oder auf zwei Nachkommastellen';

// ---------- sin x = c bzw. cos x = c im Bogenmaß ----------
function grund(stufe) {
  const fn = wahl(['sin', 'cos']), F = FN[fn];
  if (stufe === 'schwer') {
    if (Math.random() < 0.5) {
      // Quadrat: vier Lösungen
      const [c, cT] = wahl([[0.25, '\\tfrac{1}{4}'], [0.5, '\\tfrac{1}{2}'], [0.75, '\\tfrac{3}{4}']]);
      const w = Math.sqrt(c), l = [...loese(fn, w), ...loese(fn, -w)].sort((p, q) => p - q);
      const wT = c === 0.25 ? '\\tfrac{1}{2}' : c === 0.5 ? '\\tfrac{\\sqrt{2}}{2}' : '\\tfrac{\\sqrt{3}}{2}';
      return folge({ text: 'Bestimme alle Lösungen im Intervall \\([0;\\ 2\\pi]\\).', tex: `${F.t}^2(x) = ${cT}`, schritte: [
        zahlSchritt({ id: 'w', titel: 'Wurzel ziehen', frage: `Welche Werte kann \\(${F.t}(x)\\) annehmen? Gib den positiven Wert an (exakt oder auf drei Nachkommastellen).`, felder: [{ label: `${F.t}(x) = \\pm`, soll: w }], tol: 0.0015, tipps: ['Ziehe auf beiden Seiten die Wurzel.', 'Vergiss nicht: Es gibt zwei Vorzeichen.'], loesung: `\\(${F.t}(x) = \\pm ${wT}\\)` }),
        alle({ frage: `Gib alle vier Lösungen an (${EINGABE}).`, soll: l, tipps: [`Löse \\(${F.t}(x) = ${wT}\\) und \\(${F.t}(x) = -${wT}\\) getrennt.`, F.zweite], loesung: `\\(${listeTex(l)}\\)`,
          falsch: [] }),
      ] });
    }
    const [c, cT] = wahl(SPEZ.alle.filter((v) => Math.abs(v[0]) === 0.5));
    const a = wahl([2, 4, -2, 6]), d = wahl([-3, -1, 1, 2, 5]), e = a * c + d, l = loese(fn, c);
    return folge({ text: `Bestimme alle Lösungen im Intervall \\([0;\\ 2\\pi]\\).${kreisBild(fn, c)}`, tex: `${a}${F.t}(x) ${d > 0 ? '+' : '-'} ${Math.abs(d)} = ${komma(e)}`, schritte: [
      zahlSchritt({ id: 'iso', titel: 'Freistellen', frage: `Stelle \\(${F.t}(x)\\) allein. Welcher Wert ergibt sich?`, felder: [{ label: `${F.t}(x) =`, soll: c }], tol: 0.001, falsch: [{ werte: [(e + d) / a], hinweis: 'Beim Umstellen die Gegenrechnung verwenden.' }].filter((f) => Math.abs(f.werte[0] - c) > 0.01), tipps: ['Erst die Zahl ohne Sinus bzw. Kosinus auf die andere Seite, dann teilen.', `\\(${a}${F.t}(x) = ${komma(e - d)}\\)`], loesung: `\\(${F.t}(x) = ${cT}\\)` }),
      alle({ frage: `Gib alle Lösungen an (${EINGABE}).`, soll: l, tipps: [`Eine Lösung liefert der Taschenrechner (Bogenmaß) mit \\(${F.t}^{-1}\\).`, F.zweite], loesung: `\\(${listeTex(l)}\\)` }),
    ] });
  }
  const [c, cT] = wahl(stufe === 'leicht' ? SPEZ.leicht : [...SPEZ.alle, ...SPEZ.dez]);
  const l = loese(fn, c), haupt = F.a(c);
  const andere = fn === 'sin' ? TAU - haupt : PI - haupt;
  return folge({ text: `Bestimme alle Lösungen im Intervall \\([0;\\ 2\\pi]\\) (Bogenmaß).${kreisBild(fn, c)}`, tex: `${F.t}(x) = ${cT}`, schritte: [
    anzahl(l.length, ['Wie oft trifft die rote Gerade den Kreis?', 'Achte darauf, ob \\(0\\) und \\(2\\pi\\) beide dazugehören: Sie sind derselbe Punkt, aber zwei Zahlen im Intervall.'], `\\(${l.length}\\)`),
    zahlSchritt({ id: 'tr', titel: 'Wert des Taschenrechners', frage: `Welchen Wert liefert \\(${F.t}^{-1}(${cT})\\) im Bogenmaß? (${EINGABE})`, felder: [{ label: `${F.t}^{-1}(c) =`, soll: haupt }], tol: 0.006,
      falsch: Math.abs(haupt) > 0.02 ? [{ werte: [(haupt * 180) / PI], hinweis: 'Das ist der Winkel in Grad. Stelle auf Bogenmaß (RAD) um.' }] : [], tipps: ['Taschenrechner auf RAD stellen.', 'Die Taste heißt meist \\(\\sin^{-1}\\) bzw. \\(\\cos^{-1}\\).'], loesung: `\\(${F.t}^{-1}(${cT}) ${piTex(haupt) === null ? '\\approx' : '='} ${bogen(haupt)}\\)` }),
    alle({ frage: `Gib alle Lösungen im Intervall an (${EINGABE}).`, soll: l, tipps: [F.zweite, haupt < -1e-9 ? 'Der Taschenrechnerwert ist negativ und liegt nicht im Intervall: Addiere \\(2\\pi\\).' : 'Zeichne die Lösungen am Einheitskreis ein.'], loesung: `\\(${listeTex(l)}\\)`,
      falsch: l.length === 2 && Math.abs(andere - haupt) > 0.02 ? [{ werte: [haupt, andere].sort((p, q) => p - q), hinweis: fn === 'sin' ? 'Beim Sinus gilt die Spiegelung \\(\\pi - x_1\\).' : 'Beim Kosinus gilt die Spiegelung \\(2\\pi - x_1\\).' }] : [] }),
  ] });
}

// ---------- Gradmaß und Bogenmaß ----------
function grad(stufe) {
  const fn = wahl(['sin', 'cos']), F = FN[fn];
  const [c, cT] = wahl(stufe === 'leicht' ? SPEZ.leicht.filter((v) => v[0] < 1) : stufe === 'mittel' ? SPEZ.dez : SPEZ.dez.filter((v) => v[0] < 0));
  const sym = stufe === 'schwer';
  const l = loese(fn, c, sym ? -PI : 0, sym ? PI : TAU).map((x) => (x * 180) / PI);
  const g = (v) => komma(v, 1);
  const intervall = sym ? '[-180^\\circ;\\ 180^\\circ]' : '[0^\\circ;\\ 360^\\circ]';
  const schritte = [alle({ frage: `Gib alle Lösungen in Grad an (auf eine Nachkommastelle).`, soll: l, tol: 0.06,
    tipps: [`Stelle den Taschenrechner auf Grad (DEG) und berechne \\(${F.t}^{-1}(${cT})\\).`, fn === 'sin' ? 'Zweite Lösung: \\(180^\\circ - x_1\\). Liegt ein Wert außerhalb, \\(\\pm 360^\\circ\\).' : 'Zweite Lösung: \\(-x_1\\). Liegt ein Wert außerhalb, \\(\\pm 360^\\circ\\).'], loesung: `\\(${l.map((v, i) => `x_{${i + 1}} ${Math.abs(v - Math.round(v)) < 1e-9 ? '=' : '\\approx'} ${g(v)}^\\circ`).join(',\\ ')}\\)` })];
  const x = l.find((v) => v > 0) ?? l[l.length - 1];
  const rad = (x * PI) / 180;
  if (stufe !== 'schwer') schritte.push(zahlSchritt({ id: 'bm', titel: 'Ins Bogenmaß umrechnen', frage: `Gib die kleinste positive Lösung im Bogenmaß an (${EINGABE}).`, felder: [{ label: 'x =', soll: rad }], tol: 0.006,
    falsch: [{ werte: [(x * 180) / PI], hinweis: 'Umgekehrt: Von Grad ins Bogenmaß mit \\(\\frac{\\pi}{180^\\circ}\\) multiplizieren.' }], tipps: ['\\(360^\\circ\\) entsprechen \\(2\\pi\\).', 'Rechne \\(x \\cdot \\dfrac{\\pi}{180^\\circ}\\).'], loesung: `\\(${g(x)}^\\circ \\cdot \\dfrac{\\pi}{180^\\circ} ${piTex(rad) === null ? '\\approx' : '='} ${bogen(rad)}\\)` }));
  return folge({ text: `Bestimme alle Lösungen im Intervall \\(${intervall}\\) (Gradmaß).${kreisBild(fn, c, true)}`, tex: `${F.t}(x) = ${cT}`, schritte });
}

// ---------- sin(bx) = c ----------
function innen(stufe) {
  const fn = stufe === 'leicht' ? 'sin' : wahl(['sin', 'cos']), F = FN[fn];
  const b = stufe === 'leicht' ? 2 : stufe === 'mittel' ? wahl([2, 3, 0.5]) : wahl([2, 3]);
  // c so wählen, dass es Lösungen gibt (bei b = 0,5 läuft u nur bis π)
  const [c, cT] = wahl(stufe === 'leicht' ? [[0.5, '\\tfrac{1}{2}'], [Math.sqrt(3) / 2, '\\tfrac{\\sqrt{3}}{2}'], [Math.SQRT1_2, '\\tfrac{\\sqrt{2}}{2}'], [1, '1']]
    : SPEZ.alle.filter((v) => v[0] !== 0 && (b !== 0.5 || v[0] > 0)));
  // schwer: zusätzlich Verschiebung
  const s = stufe === 'schwer' ? wahl([PI / 2, PI / 3, PI / 4, -PI / 4]) : 0;
  const u = loese(fn, c, -b * s, b * (TAU - s)), x = u.map((v) => v / b + s);
  const bT = b === 0.5 ? '\\tfrac{1}{2}' : String(b);
  const argT = s === 0 ? `${bT}x` : `${bT}\\left(x ${s > 0 ? '-' : '+'} ${piTex(Math.abs(s))}\\right)`;
  const bisU = b * (TAU - s), vonU = -b * s;
  return folge({ text: 'Bestimme alle Lösungen im Intervall \\([0;\\ 2\\pi]\\).', tex: `${F.t}\\left(${argT}\\right) = ${cT}`, schritte: [
    zahlSchritt({ id: 'u', titel: 'Substitution', frage: `Setze \\(u = ${argT}\\). In welchem Intervall liegt \\(u\\), wenn \\(x\\) von \\(0\\) bis \\(2\\pi\\) läuft? (${EINGABE})`, felder: [{ label: 'u_{\\min} =', soll: vonU }, { label: 'u_{\\max} =', soll: bisU }], tol: 0.006,
      falsch: Math.abs(b - 1) > 0.01 && s === 0 ? [{ werte: [0, TAU], hinweis: 'Das ist das Intervall für \\(x\\). Setze die Grenzen in \\(u\\) ein.' }] : [], tipps: ['Setze die Grenzen \\(x = 0\\) und \\(x = 2\\pi\\) in \\(u\\) ein.', `Rechne \\(u\\) für \\(x = 0\\) und für \\(x = 2\\pi\\) aus.`], loesung: `\\(u \\in [${bogen(vonU)};\\ ${bogen(bisU)}]\\)` }),
    anzahl(x.length, [`Wie oft wird \\(${F.t}(u) = ${cT}\\) in diesem Intervall erreicht?`, `Zähle am Einheitskreis: Wie viele Lösungen für \\(u\\) gibt es je Umlauf, und wie viele Umläufe passen ins Intervall?`], `\\(${x.length}\\) Lösungen`),
    alle({ frage: `Gib alle Lösungen für \\(x\\) an (${EINGABE}).`, soll: x, tipps: [`Löse zuerst \\(${F.t}(u) = ${cT}\\) im Intervall für \\(u\\).`, s === 0 ? `Teile jedes \\(u\\) durch \\(${bT}\\).` : `Aus \\(u = ${argT}\\) folgt \\(x\\): erst durch \\(${bT}\\) teilen, dann verschieben.`], loesung: `\\(u \\in \\{${u.map(bogen).join(';\\ ')}\\}\\), also \\(${listeTex(x)}\\)`,
      falsch: b !== 1 && s === 0 && loese(fn, c).length === x.length ? [{ werte: loese(fn, c), hinweis: 'Das sind die Werte für \\(u\\) im falschen Intervall. Teile durch den Faktor vor \\(x\\).' }] : [] }),
  ] });
}

// ---------- Sachkontext ----------
function sach(stufe) {
  if (stufe === 'leicht') {
    const R = wahl([20, 30, 40]), M = R + wahl([2, 4]), T = wahl([6, 12, 18]);
    const [k, kT] = wahl([[0.5, '\\tfrac{1}{2}'], [-0.5, '-\\tfrac{1}{2}']]), H = M + k * R;
    const l = loese('cos', -k).map((u) => (u * T) / TAU);
    return folge({ text: `Ein Riesenrad dreht sich in ${T} Minuten einmal. Die Höhe einer Gondel in Metern ist \\(h(t) = ${M} - ${R}\\cos\\left(\\tfrac{2\\pi}{${T}} t\\right)\\). Wann ist die Gondel während der ersten Umdrehung ${H} m hoch?`, tex: null, schritte: [
      zahlSchritt({ id: 'iso', titel: 'Gleichung umstellen', frage: 'Welchen Wert muss der Kosinus haben?', felder: [{ label: '\\cos(\\ldots) =', soll: -k }], tol: 0.001, falsch: [{ werte: [k], hinweis: 'Vorzeichen: Vor dem Kosinus steht ein Minus.' }], tipps: [`Setze \\(h(t) = ${H}\\).`, `\\(${R}\\cos(\\ldots) = ${M} - ${H}\\)`], loesung: `\\(\\cos\\left(\\tfrac{2\\pi}{${T}} t\\right) = ${k > 0 ? '-' : ''}\\tfrac{1}{2}\\)` }),
      alle({ frage: 'Gib beide Zeitpunkte in Minuten an.', soll: l, name: 't', tipps: ['Löse zuerst für \\(u = \\tfrac{2\\pi}{T} t\\) im Intervall \\([0; 2\\pi]\\).', `\\(t = u \\cdot \\dfrac{${T}}{2\\pi}\\)`], loesung: `\\(t_1 = ${komma(l[0])}\\), \\(t_2 = ${komma(l[1])}\\) Minuten` }),
    ] });
  }
  const tag = stufe === 'mittel' && Math.random() < 0.5;
  if (tag) {
    // Tageslänge im Jahresverlauf
    const A = wahl([3, 4, 5]), H = 12 + wahl([-2, -1, 1, 2]);
    const l = loese('sin', (H - 12) / A).map((u) => 80 + (u * 365) / TAU).map((t) => (((t % 365) + 365) % 365)).sort((p, q) => p - q);
    return folge({ text: `Die Tageslänge in Stunden an einem Ort ist näherungsweise \\(L(t) = 12 + ${A}\\sin\\left(\\tfrac{2\\pi}{365}(t - 80)\\right)\\), dabei ist \\(t\\) der Tag im Jahr (\\(0 \\le t < 365\\)). An welchen Tagen dauert der Tag ${H} Stunden?`, tex: null, schritte: [
      zahlSchritt({ id: 'iso', titel: 'Gleichung umstellen', frage: 'Welchen Wert muss der Sinus haben (Bruch oder drei Nachkommastellen)?', felder: [{ label: '\\sin(\\ldots) =', soll: (H - 12) / A }], tol: 0.001, tipps: [`Setze \\(L(t) = ${H}\\).`, `\\(${A}\\sin(\\ldots) = ${H - 12}\\)`], loesung: `\\(\\sin(\\ldots) = \\tfrac{${H - 12}}{${A}}\\)` }),
      alle({ frage: 'Gib beide Tage an (auf ganze Tage gerundet).', soll: l.map((t) => Math.round(t)), tol: 1.01, name: 't', tipps: ['Löse für \\(u\\) im Bogenmaß und rechne dann \\(t = 80 + u \\cdot \\dfrac{365}{2\\pi}\\).', 'Liegt ein Wert nicht zwischen 0 und 365, addiere oder subtrahiere 365.'], loesung: `\\(t_1 \\approx ${Math.round(l[0])}\\), \\(t_2 \\approx ${Math.round(l[1])}\\)` }),
    ] });
  }
  const A = wahl([1.5, 2, 2.5, 3]), d = wahl([4, 5, 6]), k = wahl(stufe === 'mittel' ? [0.6, -0.4, 0.8, -0.8] : [0.2, 0.4, 0.6, -0.2, -0.6]);
  const H = +(d + k * A).toFixed(2), c = (H - d) / A, l = loese('sin', c).map((u) => (u * 6) / PI);
  const txt = `Der Wasserstand in einem Hafen ist \\(W(t) = ${komma(A)}\\sin\\left(\\tfrac{\\pi}{6} t\\right) + ${d}\\) (\\(t\\) in Stunden ab Mitternacht, \\(W\\) in Metern).`;
  const iso = zahlSchritt({ id: 'iso', titel: 'Gleichung umstellen', frage: `Welchen Wert hat der Sinus, wenn das Wasser \\(${komma(H)}\\) m hoch steht?`, felder: [{ label: '\\sin(\\ldots) =', soll: c }], tol: 0.001, tipps: [`Setze \\(W(t) = ${komma(H)}\\).`, 'Erst den Mittelwert abziehen, dann durch die Amplitude teilen.'], loesung: `\\(\\sin\\left(\\tfrac{\\pi}{6} t\\right) = ${komma(c, 3)}\\)` });
  const zeiten = alle({ frage: 'Wann steht das Wasser in den ersten 12 Stunden so hoch? (in Stunden, auf zwei Nachkommastellen)', soll: l, name: 't', tipps: ['Taschenrechner im Bogenmaß. Die zweite Lösung für \\(u\\) ist \\(\\pi - u_1\\).', 'Teile \\(u\\) durch \\(\\tfrac{\\pi}{6}\\). Negative Zeiten um eine Periode (12 h) verschieben.'], loesung: `\\(t_1 \\approx ${komma(l[0])}\\), \\(t_2 \\approx ${komma(l[1])}\\)` });
  if (stufe === 'mittel') return folge({ text: txt, tex: null, schritte: [iso, zeiten] });
  // schwer: wie lange liegt der Stand über bzw. unter H
  const ueber = Math.random() < 0.5;
  const dauerUeber = 6 - (12 * Math.asin(c)) / PI, dauer = ueber ? dauerUeber : 12 - dauerUeber;
  return folge({ text: `${txt} Ein Schiff kann nur einfahren, wenn das Wasser ${ueber ? 'mindestens' : 'höchstens'} ${komma(H).replace('{,}', ',')} m hoch steht (${ueber ? 'sonst läuft es auf Grund' : 'sonst passt es nicht unter einer Brücke durch'}).`, tex: null, schritte: [
    iso, zeiten,
    zahlSchritt({ id: 'dauer', titel: 'Zeitfenster', frage: `Wie viele Stunden kann das Schiff je 12 Stunden einfahren? (auf zwei Nachkommastellen)`, felder: [{ label: '\\Delta t \\approx', soll: dauer }], tol: 0.011,
      falsch: [{ werte: [12 - dauer], hinweis: `Das ist die Zeit, in der das Wasser ${ueber ? 'unter' : 'über'} der Marke steht.` }].filter((f) => Math.abs(f.werte[0] - dauer) > 0.02), tipps: ['Überlege am Graphen: Zwischen welchen Zeitpunkten liegt die Kurve auf der richtigen Seite der Marke?', 'Bilde die Differenz der beiden Zeitpunkte. Liegt die gesuchte Zeit außen, ziehe sie von 12 ab.'], loesung: `\\(\\Delta t \\approx ${komma(dauer)}\\) Stunden` }),
  ] });
}

export const arten = [
  { id: 'grund', titel: 'sin x = c und cos x = c' },
  { id: 'grad', titel: 'Gradmaß und Bogenmaß' },
  { id: 'innen', titel: 'sin(bx) = c' },
  { id: 'sach', titel: 'Sachaufgaben' },
];
const BAU = { grund, grad, innen, sach };
export function neueAufgabe(stufe, art) {
  if (!BAU[art]) art = wahl(Object.keys(BAU));
  return BAU[art](stufe);
}
