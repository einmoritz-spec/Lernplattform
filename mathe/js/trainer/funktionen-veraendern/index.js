// Trainer: Funktionen verschieben, strecken, spiegeln – h(x) = a · f(b·(x − c)) + d

import { FARBEN } from '../../ui/grafik.js';
import { wahl, mischen } from '../gemeinsam.js';
import { z, folge, zahlSchritt, auswahlSchritt, reihenSchritt, termSchritt, stellen } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Verschieben, Strecken, Spiegeln';
export const stufen = ['leicht', 'mittel', 'schwer'];

const PI = Math.PI;
const piTex = (v) => {
  if (Math.abs(v) < 1e-12) return '0';
  for (const n of [1, 2, 4]) {
    const m = Math.round((v / PI) * n);
    if (Math.abs((v / PI) * n - m) < 1e-9) {
      const s = m < 0 ? '-' : '', am = Math.abs(m), o = am === 1 ? '\\pi' : `${am}\\pi`;
      return n === 1 ? `${s}${o}` : `${s}\\tfrac{${o}}{${n}}`;
    }
  }
  return z(v);
};
const zahlT = (v) => (v === 0.5 ? '\\tfrac{1}{2}' : v === -0.5 ? '-\\tfrac{1}{2}' : v === 1 / 3 ? '\\tfrac{1}{3}' : z(v));

// Grundfunktionen: f, TeX und Eingabeform mit eingesetztem Argument, gut ablesbare Punkte
const G = {
  quad: { f: (u) => u * u, tex: (u) => (u === 'x' ? 'x^2' : `\\left(${u}\\right)^2`), plain: (u) => `(${u})^2`, name: 'x^2', punkte: [[2, 4], [1, 1], [-2, 4], [3, 9]] },
  kub: { f: (u) => u ** 3, tex: (u) => (u === 'x' ? 'x^3' : `\\left(${u}\\right)^3`), plain: (u) => `(${u})^3`, name: 'x^3', punkte: [[2, 8], [1, 1], [-1, -1]] },
  wurzel: { f: (u) => (u >= 0 ? Math.sqrt(u) : NaN), tex: (u) => `\\sqrt{${u}}`, plain: (u) => `sqrt(${u})`, name: '\\sqrt{x}', punkte: [[4, 2], [1, 1], [9, 3]] },
  hyp: { f: (u) => (u === 0 ? NaN : 1 / u), tex: (u) => `\\dfrac{1}{${u}}`, plain: (u) => `1/(${u})`, name: '\\dfrac{1}{x}', punkte: [[2, 0.5], [1, 1], [-1, -1], [4, 0.25]] },
  exp: { f: (u) => 2 ** u, tex: (u) => `2^{${u}}`, plain: (u) => `2^(${u})`, name: '2^x', punkte: [[0, 1], [1, 2], [2, 4], [3, 8]] },
  sin: { f: (u) => Math.sin(u), tex: (u) => `\\sin\\left(${u}\\right)`, plain: (u) => `sin(${u})`, name: '\\sin(x)', punkte: [[PI / 2, 1], [PI, 0], [0, 0]] },
};
const KLASSEN = Object.keys(G);

const ohne0 = (k, c) => (k === 'sin' ? c * (PI / 2) : c);
const verschTex = (k, c) => (k === 'sin' ? piTex(Math.abs(c)) : z(Math.abs(c)));
// Argument b·(x − c) als TeX, ausmultipliziert oder ausgeklammert
function arg(k, b, c, aus = false) {
  const klam = c === 0 ? 'x' : `x ${c > 0 ? '-' : '+'} ${verschTex(k, c)}`;
  if (b === 1) return klam;
  const bT = b === -1 ? '-' : zahlT(b);
  if (c === 0) return `${bT}x`;
  if (aus) {
    const bc = b * c, rest = k === 'sin' ? piTex(Math.abs(bc)) : zahlT(Math.abs(bc));
    return `${bT}x ${bc > 0 ? '-' : '+'} ${rest}`;
  }
  return `${bT}\\left(${klam}\\right)`;
}
const plusD = (d) => (d === 0 ? '' : ` ${d > 0 ? '+' : '-'} ${z(Math.abs(d))}`);
function termTex(k, a, b, c, d, aus = false) {
  const u = arg(k, b, c, aus);
  const kern = G[k].tex(u);
  // Malpunkt nur, wenn hinter dem Faktor eine Zahl oder ein Bruch steht (2 · 2^x, 2 · 1/x)
  const mal = k === 'exp' || k === 'hyp' ? '\\cdot ' : '';
  const vorne = a === 1 ? kern : a === -1 ? `-${kern}` : `${zahlT(a)}${mal}${kern}`;
  return `${vorne}${plusD(d)}`;
}
const funktion = (k, a, b, c, d) => (x) => a * G[k].f(b * (x - c)) + d;
const plainTerm = (k, a, b, c, d) => `(${a})*${G[k].plain(`(${b})*(x-(${c}))`)}+(${d})`;
const XS = stellen(-8.1, 8.3, 48);
const gleich = (f, g) => XS.every((x) => { const p = f(x), q = g(x); return (!Number.isFinite(p) && !Number.isFinite(q)) || Math.abs(p - q) < 1e-6; });

// Zufällige Parameter je Stufe; bei „sin“ ist c in Vielfachen von π/2
function werte(k, stufe) {
  const c = ohne0(k, wahl(k === 'sin' ? [-1, 1, 2] : [-4, -3, -2, 2, 3, 4]));
  const d = wahl([-4, -3, -2, 2, 3, 4]);
  if (stufe === 'leicht') return { a: 1, b: 1, c, d };
  const a = wahl([-1, 2, 3, -2, 0.5]);
  if (stufe === 'mittel') return { a, b: 1, c, d };
  // schwer: zusätzlich in x-Richtung strecken bzw. spiegeln
  const b = wahl(k === 'quad' ? [2, 0.5, 3] : k === 'kub' ? [2, 0.5] : k === 'sin' ? [2, 0.5] : [2, -1, 0.5]);
  return { a, b, c: k !== 'sin' && b === 0.5 ? 2 * Math.sign(c) : c, d };
}

const wegX = (k, c) => `um \\(${verschTex(k, c)}\\) nach ${c > 0 ? 'rechts' : 'links'}`;
const wegY = (d) => `um \\(${z(Math.abs(d))}\\) nach ${d > 0 ? 'oben' : 'unten'}`;
const optionen = (liste) => mischen([...new Set(liste)]).map((t) => ({ id: t, text: t }));
const grafikLeer = (mx = 0, my = 0) => ({ funktionen: [], punkte: [], einheiten: { x: 14, y: 12 }, mitte: { x: mx, y: my } });
const beide = (k, h) => ({ funktionen: [{ f: G[k].f, farbe: '#94a3b8', gestrichelt: true }, { f: h, farbe: FARBEN[0] }] });

// ---------- Wirkung der Parameter ----------
function wirkung(stufe) {
  const k = wahl(KLASSEN), { a, b, c, d } = werte(k, stufe);
  const h = funktion(k, a, b, c, d);
  const reihen = [];
  const reihe = (label, soll, liste, hinweis) => reihen.push({ label, soll, optionen: optionen([soll, ...liste]).slice(0), hinweis });
  if (stufe !== 'leicht') {
    const aa = Math.abs(a);
    reihe('Streckung in \\(y\\)-Richtung', aa === 1 ? 'keine' : `Faktor \\(${zahlT(aa)}\\)`, ['keine', `Faktor \\(${zahlT(aa === 1 ? 2 : 1 / aa)}\\)`, `Faktor \\(${z(aa === 3 ? 2 : 3)}\\)`], 'Der Betrag des Faktors vor der Funktion streckt in y-Richtung.');
    reihe('Spiegelung an der \\(x\\)-Achse', a < 0 ? 'ja' : 'nein', ['ja', 'nein'], 'Ein Minus vor der Funktion spiegelt an der x-Achse.');
  }
  if (stufe === 'schwer') {
    const bb = Math.abs(b);
    reihe('Streckung in \\(x\\)-Richtung', bb === 1 ? 'keine' : `Faktor \\(${zahlT(1 / bb)}\\)`, ['keine', `Faktor \\(${zahlT(bb === 1 ? 2 : bb)}\\)`, 'Faktor \\(4\\)'], 'Der Faktor vor \\(x\\) wirkt umgekehrt: Gestreckt wird mit seinem Kehrwert.');
    if (b < 0) reihe('Spiegelung an der \\(y\\)-Achse', 'ja', ['nein'], 'Steht ein Minus vor \\(x\\) im Argument, wird an der y-Achse gespiegelt.');
  }
  const bc = c * b;
  reihe('Verschiebung in \\(x\\)-Richtung', wegX(k, c), [wegX(k, -c), ...(stufe === 'schwer' && Math.abs(b) !== 1 ? [wegX(k, bc)] : []), 'keine'], stufe === 'schwer' ? 'Klammere den Faktor vor \\(x\\) aus, erst dann liest du die Verschiebung ab.' : '\\((x - 2)\\) verschiebt nach rechts, \\((x + 2)\\) nach links.');
  reihe('Verschiebung in \\(y\\)-Richtung', wegY(d), [wegY(-d), 'keine'], 'Die Zahl hinter der Funktion verschiebt nach oben (+) oder unten (−).');
  const aus = stufe === 'schwer' && Math.abs(b) !== 1;
  return folge({
    text: `Wie entsteht der Graph von \\(h\\) aus dem Graphen von \\(f(x) = ${G[k].name}\\)?`, tex: `h(x) = ${termTex(k, a, b, c, d, aus)}`,
    grafik: grafikLeer(k === 'sin' ? c : c / 2, d / 2),
    schritte: [reihenSchritt({ id: 'wirk', titel: 'Wirkung der Parameter', frage: 'Lies die Wirkungen aus der Form \\(h(x) = a \\cdot f(b \\cdot (x - c)) + d\\) ab.', reihen,
      tipps: ['Form: \\(h(x) = a \\cdot f(b \\cdot (x - c)) + d\\).', aus ? `Klammere zuerst aus: \\(${arg(k, b, c, true)} = ${arg(k, b, c)}\\).` : 'Was außen steht, wirkt in y-Richtung. Was beim \\(x\\) steht, wirkt in x-Richtung, und zwar „umgekehrt“.'],
      loesung: `\\(h(x) = ${termTex(k, a, b, c, d)}\\): ${reihen.map((r) => `${r.label}: ${r.soll}`).join('; ')}` })],
    grafikNach: () => beide(k, h),
  });
}

// ---------- Term nach Abbildungen angeben ----------
function term(stufe) {
  const k = wahl(KLASSEN);
  const { a: a0, b: b0, c: c0, d } = werte(k, stufe);
  let a = 1, b = 1, c = 0, e = 0, saetze, tipp;
  if (stufe === 'leicht') {
    const nurY = Math.random() < 0.35, nurX = !nurY && Math.random() < 0.5;
    c = nurY ? 0 : c0; e = nurX ? 0 : d;
    saetze = [c && `${wegX(k, c)} verschoben`, e && `${wegY(e)} verschoben`].filter(Boolean);
    tipp = 'Verschieben nach rechts: \\(x\\) durch \\((x - c)\\) ersetzen. Nach oben: \\(+ d\\) anhängen.';
  } else if (stufe === 'mittel') {
    a = a0; c = c0; e = d;
    saetze = [a < 0 && 'an der \\(x\\)-Achse gespiegelt', Math.abs(a) !== 1 && `mit dem Faktor \\(${zahlT(Math.abs(a))}\\) in \\(y\\)-Richtung gestreckt`, `${wegX(k, c)} verschoben`, `${wegY(e)} verschoben`].filter(Boolean);
    tipp = 'Strecken und Spiegeln: Faktor vor den Funktionsterm. Verschieben nach oben kommt zuletzt dazu.';
  } else {
    // schwer: erst verschieben, dann spiegeln/strecken – die Verschiebung wird mit verändert
    const vy = d, f = a0, stauch = k === 'sin' || k === 'kub' || k === 'quad' ? 2 : wahl([2, -1]);
    a = f; b = stauch; c = c0 / stauch; e = f * vy;
    saetze = [`${wegX(k, c0)} verschoben`, stauch === -1 ? 'an der \\(y\\)-Achse gespiegelt' : `in \\(x\\)-Richtung mit dem Faktor \\(\\tfrac{1}{${stauch}}\\) gestaucht`, `${wegY(vy)} verschoben`, `in \\(y\\)-Richtung mit dem Faktor \\(${zahlT(Math.abs(f))}\\) gestreckt${f < 0 ? ' und an der \\(x\\)-Achse gespiegelt' : ''}`];
    tipp = 'Führe die Schritte nacheinander aus und schreibe nach jedem Schritt den Zwischenterm auf. Der letzte Schritt wirkt auch auf die frühere Verschiebung.';
  }
  const h = funktion(k, a, b, c, e);
  const falsch = [
    { f: funktion(k, a, b, -c, e), hinweis: 'Die Verschiebung in x-Richtung hat das falsche Vorzeichen: Nach rechts heißt \\(x - c\\).' },
    ...(stufe === 'schwer' ? [{ f: funktion(k, a, b, c, d), hinweis: 'Zuletzt wird der ganze Term gestreckt, also auch die Verschiebung nach oben.' }, { f: funktion(k, a, b, c * b, e), hinweis: 'Wird nach dem Verschieben in x-Richtung gestaucht, wird nur das \\(x\\) ersetzt, nicht die Zahl daneben. Die Verschiebung ändert sich dadurch.' }] : []),
  ].filter((x) => !gleich(x.f, h));
  const liste = saetze.map((s, i) => (stufe === 'schwer' ? `${i + 1}. ${s}` : s)).join(stufe === 'schwer' ? ', ' : ' und ');
  return folge({
    text: `Der Graph von \\(f(x) = ${G[k].name}\\) wird ${stufe === 'schwer' ? 'nacheinander so verändert: ' : ''}${liste}. Gib den neuen Term an.`, tex: null,
    grafik: { ...grafikLeer(c / 2, e / 2), funktionen: [{ f: G[k].f, farbe: '#94a3b8', gestrichelt: true }] },
    schritte: [termSchritt({ id: 'term', titel: 'Neuer Funktionsterm', frage: 'Wie lautet \\(h(x)\\)?', label: 'h(x) =', f: h, xs: XS, plain: plainTerm(k, a, b, c, e), falsch,
      tipps: [tipp, stufe === 'schwer' ? `Nach dem ersten Schritt steht da \\(${G[k].tex(arg(k, 1, c0))}\\).` : `Beginne mit \\(f(x) = ${G[k].name}\\) und ändere Schritt für Schritt.`],
      loesung: stufe === 'schwer'
        ? `\\(${G[k].tex(arg(k, 1, c0))} \\;\\to\\; ${G[k].tex(arg(k, b, c))} \\;\\to\\; ${termTex(k, 1, b, c, d)} \\;\\to\\; h(x) = ${termTex(k, a, b, c, e)}\\)`
        : `\\(h(x) = ${termTex(k, a, b, c, e)}\\)` })],
    grafikNach: () => beide(k, h),
  });
}

// ---------- Bildpunkt eines Punktes ----------
function punkt(stufe) {
  const k = wahl(KLASSEN), { a, b, c, d } = werte(k, stufe);
  const [p, q] = wahl(G[k].punkte);
  const x1 = p / b + c, y1 = a * q + d;
  const xt = (v) => (k === 'sin' ? piTex(v) : z(v)), h = funktion(k, a, b, c, d);
  const P = `P(${xt(p)} \\mid ${z(q)})`;
  const exakt = k === 'sin' ? ' (π darfst du eintippen)' : '';
  const felder = [{ label: 'x =', soll: x1 }, { label: 'y =', soll: y1 }];
  const falsch = [
    { werte: [p - c, q + d], hinweis: '\\((x - c)\\) verschiebt nach rechts: Die x-Koordinate wird um \\(c\\) größer.' },
    ...(a !== 1 ? [{ werte: [x1, a * (q + d)], hinweis: 'Erst mit dem Faktor strecken, dann nach oben verschieben.' }, { werte: [x1, q + d], hinweis: 'Der Faktor vor \\(f\\) verändert die y-Koordinate.' }] : []),
    ...(b !== 1 ? [{ werte: [p * b + c, y1], hinweis: 'Der Faktor beim \\(x\\) wirkt umgekehrt: Die x-Koordinate wird durch ihn geteilt.' }, { werte: [(p + c) / b, y1], hinweis: 'Erst durch den Faktor teilen, dann verschieben (bei ausgeklammertem Argument).' }] : []),
  ].filter((f) => f.werte.some((v, i) => Math.abs(v - felder[i].soll) > 0.02));
  const schritte = [zahlSchritt({ id: 'bild', titel: 'Bildpunkt', frage: `Auf welchen Punkt \\(P'\\) von \\(h\\) wird \\(${P}\\) abgebildet?${exakt}`, felder, tol: 0.006, falsch,
    tipps: ['Frage dich: Für welches \\(x\\) steht im Argument von \\(h\\) genau die x-Koordinate von \\(P\\)?', `Löse \\(${arg(k, b, c)} = ${xt(p)}\\). Der y-Wert wird: Faktor mal \\(${z(q)}\\), dann die Zahl am Ende.`],
    loesung: `\\(${arg(k, b, c)} = ${xt(p)} \\Rightarrow x = ${xt(x1)}\\), \\(y = ${a === 1 ? '' : a === -1 ? '-' : `${zahlT(a)} \\cdot `}${q < 0 ? `(${z(q)})` : z(q)}${plusD(d)} = ${z(y1)}\\), also \\(P'(${xt(x1)} \\mid ${z(y1)})\\)` })];
  if (stufe === 'schwer') {
    const [r, s] = wahl(G[k].punkte.filter((v) => v[0] !== p));
    const x2 = r / b + c, y2 = a * s + d;
    schritte.push(zahlSchritt({ id: 'urbild', titel: 'Rückwärts', frage: `Der Punkt \\(Q'(${xt(x2)} \\mid ${z(y2)})\\) liegt auf \\(h\\). Aus welchem Punkt \\(Q\\) von \\(f\\) ist er entstanden?${exakt}`, felder: [{ label: 'x =', soll: r }, { label: 'y =', soll: s }], tol: 0.006,
      tipps: ['Kehre alle Schritte um.', `x: Setze \\(x = ${xt(x2)}\\) in das Argument ein. y: erst die Zahl am Ende abziehen, dann durch den Faktor teilen.`],
      loesung: `\\(x = ${xt(r)}\\) (das Argument bei \\(${xt(x2)}\\)), \\(y = ${z(s)}\\), also \\(Q(${xt(r)} \\mid ${z(s)})\\)` }));
  }
  return folge({
    text: `Der Punkt \\(${P}\\) liegt auf dem Graphen von \\(f(x) = ${G[k].name}\\).`, tex: `h(x) = ${termTex(k, a, b, c, d)}`,
    grafik: { ...grafikLeer(c / 2, d / 2), funktionen: [{ f: G[k].f, farbe: '#94a3b8', gestrichelt: true }], punkte: [{ x: p, y: q, farbe: '#64748b', label: 'P' }] },
    schritte,
    grafikNach: (sid) => (sid === 'bild' ? { funktionen: beide(k, h).funktionen, punkte: [{ x: p, y: q, farbe: '#64748b', label: 'P' }, { x: x1, y: y1, farbe: '#0f172a', label: "P'" }] } : null),
  });
}

// ---------- Reihenfolge der Schritte ----------
function reihenfolge(stufe) {
  const k = wahl(['quad', 'wurzel', 'hyp', 'exp', 'kub']), g = G[k];
  const T = (u) => g.tex(u);
  const opt = (liste) => mischen(liste.map(([id, t]) => ({ id, text: `\\(h(x) = ${t}\\)` })));
  if (stufe !== 'schwer') {
    const s = wahl([2, 3]), v = wahl([1, 3, 4, 5]), spiegel = stufe === 'mittel';
    const c = spiegel ? wahl([-3, -2, 2, 3]) : 0;
    const vorT = spiegel ? `-` : `${s} \\cdot `;
    const kern = T(arg(k, 1, c));
    const erstStrecken = Math.random() < 0.5;
    const tun = spiegel ? 'an der \\(x\\)-Achse gespiegelt' : `in \\(y\\)-Richtung mit dem Faktor \\(${s}\\) gestreckt`;
    const hoch = `um \\(${v}\\) nach oben verschoben`;
    const reihe = [...(c ? [`${wegX(k, c)} verschoben`] : []), ...(erstStrecken ? [tun, hoch] : [hoch, tun])];
    const richtig = erstStrecken ? `${vorT}${kern} + ${v}` : `${vorT}\\left(${kern} + ${v}\\right)`;
    const andere = erstStrecken ? `${vorT}\\left(${kern} + ${v}\\right)` : `${vorT}${kern} + ${v}`;
    // beim Spiegeln wäre „-kern - v“ dasselbe wie „-(kern + v)“, darum dort: Spiegelung vergessen
    const opts = [['r', richtig], ['f', andere], ['g', spiegel ? `${kern} + ${v}` : `${vorT}${kern} - ${v}`], ['i', c ? `${vorT}${T(arg(k, 1, -c))} + ${v}` : `${vorT}${T(`x + ${v}`)}`]];
    const faktorT = spiegel ? `-${v}` : `${s * v}`;
    return folge({
      text: `Der Graph von \\(f(x) = ${g.name}\\) wird nacheinander ${reihe.join(', dann ')}.`, tex: null,
      schritte: [
        auswahlSchritt({ id: 'term', titel: 'Passender Term', frage: 'Welcher Term entsteht?', optionen: opt(opts), soll: 'r',
          hinweise: { f: 'Die Reihenfolge ist vertauscht. Ein Schritt in y-Richtung wirkt auf alles, was vorher da war.', g: spiegel ? 'Die Spiegelung fehlt.' : 'Nach oben heißt plus.', i: 'Prüfe, wo die Zahl stehen muss: beim \\(x\\) oder hinter dem Funktionsterm.' },
          tipps: ['Schreibe nach jedem Schritt den Zwischenterm auf.', 'Strecken bzw. Spiegeln multipliziert den ganzen bisherigen Term.'], loesung: `\\(h(x) = ${richtig}\\)` }),
        zahlSchritt({ id: 'ende', titel: 'Reihenfolge prüfen', frage: `Um wie viel ist \\(h\\) am Ende gegenüber \\(${vorT}${kern}\\) in \\(y\\)-Richtung verschoben? (nach unten negativ)`, felder: [{ label: 'd =', soll: erstStrecken ? v : (spiegel ? -v : s * v) }],
          tipps: ['Multipliziere die Klammer aus, falls es eine gibt.', 'Die Zahl ohne \\(f\\) am Ende ist die Verschiebung.'], falsch: erstStrecken ? [] : [{ werte: [v], hinweis: 'Die Verschiebung wurde danach noch gestreckt bzw. gespiegelt.' }],
          loesung: erstStrecken ? `Erst strecken/spiegeln, dann verschieben: \\(d = ${v}\\)` : `\\(${vorT}(\\ldots + ${v})\\) ergibt \\(d = ${faktorT}\\)` }),
      ],
    });
  }
  // schwer: Reihenfolge in x-Richtung
  const c = wahl([-4, -2, 2, 4]), m = 2;
  const erstSchieben = Math.random() < 0.5;
  const schieb = `${wegX(k, c)} verschoben`, stauch = `in \\(x\\)-Richtung mit dem Faktor \\(\\tfrac{1}{${m}}\\) gestaucht`;
  const A = T(`${m}x ${c > 0 ? '-' : '+'} ${Math.abs(c)}`); // erst schieben, dann stauchen
  const B = T(`${m}\\left(x ${c > 0 ? '-' : '+'} ${Math.abs(c)}\\right)`);
  const richtig = erstSchieben ? A : B;
  const wirk = erstSchieben ? c / m : c;
  return folge({
    text: `Der Graph von \\(f(x) = ${g.name}\\) wird erst ${erstSchieben ? schieb : stauch} und dann ${erstSchieben ? stauch : schieb}.`, tex: null,
    schritte: [
      auswahlSchritt({ id: 'term', titel: 'Passender Term', frage: 'Welcher Term entsteht?', soll: 'r',
        optionen: opt([['r', richtig], ['f', erstSchieben ? B : A], ['g', T(`\\tfrac{1}{${m}}x ${c > 0 ? '-' : '+'} ${Math.abs(c)}`)], ['i', T(`${m}x ${c > 0 ? '+' : '-'} ${Math.abs(c)}`)]]),
        hinweise: { f: 'Das wäre die andere Reihenfolge. Jeder Schritt in x-Richtung ersetzt nur das \\(x\\).', g: 'Stauchen mit \\(\\tfrac12\\) heißt: \\(x\\) durch \\(2x\\) ersetzen.', i: 'Prüfe das Vorzeichen der Verschiebung.' },
        tipps: ['Jeder Schritt ersetzt im bisherigen Term nur das \\(x\\).', 'Verschieben: \\(x \\to x - c\\). Stauchen mit \\(\\tfrac12\\): \\(x \\to 2x\\).'], loesung: `\\(h(x) = ${richtig}\\)` }),
      zahlSchritt({ id: 'ende', titel: 'Wirkliche Verschiebung', frage: 'Der fertige Graph entsteht auch so: erst stauchen, dann verschieben. Um wie viel muss dann in \\(x\\)-Richtung verschoben werden? (nach links negativ)', felder: [{ label: 'c =', soll: wirk }],
        tipps: ['Klammere den Faktor vor \\(x\\) aus.', 'Lies die Verschiebung an der Klammer \\(2(x - c)\\) ab.'], falsch: erstSchieben ? [{ werte: [c], hinweis: 'Beim Stauchen rückt auch die Verschiebung näher an die y-Achse. Klammere aus.' }] : [],
        loesung: `\\(c = ${z(wirk)}\\)` }),
    ],
  });
}

// ---------- Graph zuordnen ----------
function zuordnen(stufe) {
  const k = wahl(['quad', 'kub', 'wurzel', 'hyp', 'exp', 'sin']);
  const v = werte(k, stufe === 'leicht' ? 'leicht' : 'mittel');
  const { c, d } = v;
  const a = stufe === 'leicht' ? 1 : stufe === 'mittel' ? wahl([-1, 2, -2]) : wahl([-1, 2, -2, 0.5, -0.5]);
  const b = stufe === 'schwer' && (k === 'sin' || k === 'wurzel' || k === 'exp') ? wahl(k === 'sin' ? [2, 0.5] : [-1]) : 1;
  const h = funktion(k, a, b, c, d);
  const kandidaten = [[a, b, -c, d], [a, b, c, -d], [-a, b, c, d], [a, b, -c, -d], [a === 1 ? 2 : 1, b, c, d], [a, b === 1 ? -1 : 1, c, d], [a, b, c + ohne0(k, 2), d]];
  const falsche = [];
  for (const p of mischen(kandidaten)) {
    const g = funktion(k, ...p);
    if (!gleich(g, h) && falsche.every((q) => !gleich(funktion(k, ...q), g))) falsche.push(p);
    if (falsche.length === 3) break;
  }
  const opts = mischen([[a, b, c, d], ...falsche].map((p, i) => ({ p, i }))).map(({ p, i }) => ({ id: String(i), text: `\\(h(x) = ${termTex(k, ...p)}\\)` }));
  const hinweise = {};
  falsche.forEach((p, i) => {
    hinweise[String(i + 1)] = p[2] !== c ? 'Prüfe die Verschiebung in x-Richtung: Wohin ist der markante Punkt gewandert?' : p[3] !== d ? 'Prüfe die Verschiebung in y-Richtung.' : 'Prüfe Spiegelung und Streckung: Öffnet bzw. steigt der Graph richtig, und wie steil?';
  });
  const xm = k === 'sin' ? c : c / 2;
  return folge({
    text: `Der graue gestrichelte Graph gehört zu \\(f(x) = ${G[k].name}\\), der blaue zu \\(h\\).`, tex: null,
    grafik: { ...grafikLeer(xm, d / 2), ...beide(k, h) },
    schritte: [
      auswahlSchritt({ id: 'z', titel: 'Term zuordnen', frage: 'Welcher Term gehört zum blauen Graphen?', optionen: opts, soll: '0', hinweise,
        tipps: ['Suche einen markanten Punkt von \\(f\\) und finde ihn beim blauen Graphen wieder.', 'Setze dann eine gut ablesbare Stelle in die Terme ein.'], loesung: `\\(h(x) = ${termTex(k, a, b, c, d)}\\)` }),
      zahlSchritt({ id: 'd', titel: 'Verschiebung benennen', frage: 'Um wie viel ist der Graph nach oben verschoben (nach unten negativ)?', felder: [{ label: 'd =', soll: d }], falsch: [{ werte: [-d], hinweis: 'Nach unten wird negativ gezählt.' }],
        tipps: ['Vergleiche die Zahl hinter der Funktion.', 'Im gewählten Term steht die Verschiebung ganz am Ende.'], loesung: `\\(d = ${d}\\)` }),
    ],
  });
}

export const arten = [
  { id: 'wirkung', titel: 'Wirkung der Parameter' },
  { id: 'term', titel: 'Neuen Term angeben' },
  { id: 'punkt', titel: 'Bildpunkt eines Punktes' },
  { id: 'reihenfolge', titel: 'Reihenfolge der Schritte' },
  { id: 'zuordnen', titel: 'Graph zuordnen' },
];
const BAU = { wirkung, term, punkt, reihenfolge, zuordnen };
export function neueAufgabe(stufe, art) {
  if (!BAU[art]) art = wahl(Object.keys(BAU));
  return BAU[art](stufe);
}
