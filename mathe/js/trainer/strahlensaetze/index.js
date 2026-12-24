// Trainer: Strahlensätze

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, zahlWert, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import * as B from './bilder.js';
import { nt, nk } from '../koerper/teil.js';

export const titel = 'Strahlensätze';
export const stufen = ['leicht', 'mittel', 'schwer'];

const nahe = (e, s) => { const v = zahlWert(e); return Number.isFinite(v) && Math.abs(v - s) <= 0.011; };
const r2 = (v) => +v.toFixed(2);
const NAME = { SA: 'SA', SB: 'SB', SAs: "SA'", SBs: "SB'", AAs: "AA'", BBs: "BB'", AB: 'AB', AsBs: "A'B'" };
const SATZ = {
  erster: '1. Strahlensatz: Die Abschnitte auf dem einen Strahl verhalten sich wie die entsprechenden Abschnitte auf dem anderen.',
  zweiter: '2. Strahlensatz: Die Parallelenabschnitte verhalten sich wie die zugehörigen Strahlabschnitte ab \\(S\\).',
};

// Aufgabentypen je Art und Stufe: Gleichung gesucht/d = n/m, gegeben = [d, n, m] bzw. was in der Figur steht
const t = (tex, v) => ({ tex, v });
const s = (L, k) => t(NAME[k], L[k]);
const TYPEN = {
  erster: {
    leicht: [(L) => ({ ges: 'SBs', geg: ['SA', 'SB', 'SAs'], d: s(L, 'SAs'), n: s(L, 'SB'), m: s(L, 'SA') })],
    mittel: [
      (L) => ({ ges: 'SA', geg: ['SB', 'SAs', 'SBs'], d: s(L, 'SB'), n: s(L, 'SAs'), m: s(L, 'SBs') }),
      (L) => ({ ges: 'SAs', geg: ['SA', 'SB', 'SBs'], d: s(L, 'SBs'), n: s(L, 'SA'), m: s(L, 'SB') }),
    ],
    schwer: [
      (L) => ({ x: true, ges: 'SBs', geg: ['SA', 'SB', 'SAs'], d: s(L, 'SAs'), n: s(L, 'SB'), m: s(L, 'SA') }),
      (L) => ({ x: true, ges: 'SAs', geg: ['SA', 'SB', 'SBs'], d: s(L, 'SBs'), n: s(L, 'SA'), m: s(L, 'SB') }),
    ],
  },
  zweiter: {
    leicht: [(L) => ({ ges: 'BBs', geg: ['SA', 'SB', 'AAs'], d: s(L, 'AAs'), n: s(L, 'SB'), m: s(L, 'SA') })],
    mittel: [
      (L) => ({ ges: 'AAs', geg: ['SA', 'SB', 'BBs'], d: s(L, 'BBs'), n: s(L, 'SA'), m: s(L, 'SB') }),
      (L) => ({ ges: 'BBs', geg: ['SAs', 'SBs', 'AAs'], d: s(L, 'AAs'), n: s(L, 'SBs'), m: s(L, 'SAs') }),
    ],
    schwer: [
      (L) => ({ x: true, ges: 'BBs', geg: ['SA', 'SB', 'AAs'], d: s(L, 'AAs'), n: s(L, 'SB'), m: s(L, 'SA') }),
      (L) => ({ x: true, ges: 'SB', geg: ['SA', 'AAs', 'BBs'], d: s(L, 'SA'), n: s(L, 'BBs'), m: s(L, 'AAs') }),
      (L) => ({ x: true, ges: 'SAs', geg: ['AAs', 'BBs', 'SBs'], d: s(L, 'SBs'), n: s(L, 'AAs'), m: s(L, 'BBs') }),
    ],
  },
  abschnitte: {
    leicht: [(L) => ({ ges: 'AsBs', geg: ['SA', 'AB', 'SAs'], d: s(L, 'SAs'), n: s(L, 'AB'), m: s(L, 'SA') })],
    mittel: [
      (L) => ({ ges: 'SAs', geg: ['SA', 'AB', 'SBs'], d: s(L, 'SBs'), n: s(L, 'SA'), m: t('SA + AB', L.SB) }),
      (L) => ({ ges: 'AB', geg: ['SA', 'SAs', 'AsBs'], d: s(L, 'SA'), n: s(L, 'AsBs'), m: s(L, 'SAs') }),
    ],
    schwer: [
      (L) => ({ ges: 'SA', geg: ['SB', 'SAs', 'AsBs'], d: s(L, 'SB'), n: s(L, 'SAs'), m: t("SA' + A'B'", L.SBs) }),
      (L) => ({ ges: 'SAs', geg: ['SBs', 'SA', 'AB'], d: s(L, 'SBs'), n: s(L, 'SA'), m: t('SA + AB', L.SB) }),
    ],
  },
};

// Längen mit zwei Parallelen; x = S liegt zwischen den Parallelen
function laengen(stufe, x) {
  for (;;) {
    const k = wahl(stufe === 'leicht' ? [2, 3] : [1.5, 2, 2.5, 3]);
    const a = stufe === 'leicht' ? zufall(2, 6) : wahl([2, 2.4, 3, 3.2, 3.6, 4, 4.5, 5, 6]);
    const c = stufe === 'leicht' ? zufall(2, 7) : wahl([2, 2.6, 2.8, 3, 3.4, 4, 4.2, 5, 5.4, 6, 7]);
    const phi = (zufall(32, 62) * Math.PI) / 180;
    const sehne = Math.sqrt(a * a + c * c - 2 * a * c * Math.cos(phi));
    const p = stufe === 'leicht' ? Math.round(sehne) : +sehne.toFixed(1);
    const w = Math.acos((a * a + c * c - p * p) / (2 * a * c));
    if (!(w > 0.5 && w < 1.2) || Math.abs(a - c) < 0.3 || Math.abs(p - a) < 0.3 || Math.max(a, c) / Math.min(a, c) > 1.9) continue;
    const f = x ? k + 1 : k - 1;
    return { w, L: { SA: a, SB: r2(a * k), SAs: c, SBs: r2(c * k), AAs: p, BBs: r2(p * k), AB: r2(a * f), AsBs: r2(c * f) } };
  }
}

// Zeichnung maßstäblich zu den Längen
function zeichnung(L, w, x, geg, ges) {
  const o = w * 0.55, u = w - o, r1 = [Math.cos(o), Math.sin(o)], r3 = [Math.cos(-u), Math.sin(-u)];
  const k = L.SB / L.SA, f = 9 / (x ? Math.max(L.SA + L.SB, L.SAs + L.SBs) : Math.max(L.SB, L.SBs));
  const P = (r, l) => [r[0] * l * f, r[1] * l * f];
  const S = [0, 0], A = P(r1, L.SA), As = P(r3, L.SAs), Bp = P(r1, x ? -L.SB : L.SB), Bs = P(r3, x ? -L.SBs : L.SBs);
  const nr = (r, sig) => [-r[1] * sig, r[0] * sig]; // Normale
  const n1 = nr(r1, 1), n2 = nr(r3, -1); // jeweils vom Winkelfeld weg
  const pl = (p, q, d) => [p[0] + q[0] * d, p[1] + q[1] * d];
  const mi = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const lang = (r) => (x ? [P(r, -k * (r === r1 ? L.SA : L.SAs) * 1.15), P(r, (r === r1 ? L.SA : L.SAs) * 1.35)] : [S, P(r, (r === r1 ? L.SB : L.SBs) * 1.13)]);
  const strich = (p, q, farbe = '#475569', breite = 1.8) => ({ punkte: [p, q], farbe, fuellen: false, breite });
  const masslinien = [], lab = {};
  lab.SA = pl(mi(S, A), n1, 0.55); lab.SAs = pl(mi(S, As), n2, 0.6);
  lab.AB = pl(mi(A, Bp), n1, x ? -0.55 : 0.55); lab.AsBs = pl(mi(As, Bs), n2, x ? -0.6 : 0.6);
  // SB und SB' als eigene Maßlinie außerhalb, damit klar ist, welche Strecke gemeint ist
  for (const [key, B0, n] of [['SB', Bp, n1], ['SBs', Bs, n2]]) {
    if (x) { lab[key] = pl(mi(S, B0), n, 0.55); continue; }
    const d = 1.15;
    lab[key] = pl(mi(S, B0), n, d + 0.5);
    if (geg.includes(key) || ges === key) masslinien.push(strich(pl(S, n, d), pl(B0, n, d), '#94a3b8', 1.2), strich(pl(S, n, d - 0.2), pl(S, n, d + 0.2), '#94a3b8', 1.2), strich(pl(B0, n, d - 0.2), pl(B0, n, d + 0.2), '#94a3b8', 1.2));
  }
  const rechts = (p, q) => { const m = mi(p, q); return [m[0] + (p[0] >= -0.1 ? 0.75 : -0.75), m[1]]; };
  lab.AAs = x ? rechts(A, As) : [mi(A, As)[0] + 0.7, mi(A, As)[1]]; lab.BBs = x ? rechts(Bp, Bs) : [mi(Bp, Bs)[0] + 0.75, mi(Bp, Bs)[1]];
  const enden = [...lang(r1), ...lang(r3), ...Object.entries(lab).filter(([key]) => geg.includes(key) || key === ges).map(([, p]) => p)];
  const xs = enden.map((p) => p[0]), ys = enden.map((p) => p[1]);
  const bild = (gezeigt) => ({
    raster: false, funktionen: [],
    polygone: [strich(...lang(r1)), strich(...lang(r3)), strich(A, As, FARBEN[0], 2.4), strich(Bp, Bs, FARBEN[0], 2.4), ...masslinien],
    texte: [
      ...[['S', S, x ? 0 : -0.5, x ? -0.6 : 0], ['A', A, -0.15, 0.5], ['B', Bp, x ? -0.45 : 0.1, x ? -0.45 : 0.55], ["A'", As, -0.15, -0.5], ["B'", Bs, x ? -0.45 : 0.1, x ? 0.45 : -0.55]].map(([text, q, dx, dy]) => ({ x: q[0] + dx, y: q[1] + dy, text, farbe: '#0f172a', size: 14 })),
      ...geg.map((g) => ({ x: lab[g][0], y: lab[g][1], text: `${NAME[g]} = ${nk(L[g])}`, farbe: FARBEN[0], size: 13 })),
      { x: lab[ges][0], y: lab[ges][1], text: gezeigt ? `${NAME[ges]} = ${nk(L[ges])}` : `${NAME[ges]} = ?`, farbe: FARBEN[1], size: 13 },
    ],
    punkte: [S, A, Bp, As, Bs].map((q) => ({ x: q[0], y: q[1], farbe: '#0f172a', r: 3.5 })),
  });
  return {
    bild,
    ansicht: { mitte: { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 }, einheiten: { x: Math.max(...xs) - Math.min(...xs) + 2.6, y: Math.max(...ys) - Math.min(...ys) + 2 } },
  };
}

function figur(art, stufe) {
  const vorlage = wahl(TYPEN[art][stufe]);
  const x = !!vorlage({ SA: 1, SB: 2, SAs: 1, SBs: 2, AAs: 1, BBs: 2, AB: 1, AsBs: 1 }).x;
  const { L, w } = laengen(stufe, x);
  const T = vorlage(L), { ges, geg, d, n, m } = T;
  const u = t(NAME[ges], L[ges]);
  const br = (p, q) => `\\frac{${p.tex}}{${q.tex}}`;
  const gl = (p, q, r, q2) => ({ tex: `\\(${br(p, q)} = ${br(r, q2)}\\)`, wahr: Math.abs(p.v / q.v - r.v / q2.v) < 0.03 });
  const richtig = gl(u, d, n, m);
  const falsche = [gl(u, d, m, n), gl(u, n, m, d), gl(u, m, d, n), gl(d, u, n, m), gl(n, u, d, m), gl(u, m, n, d)].filter((g) => !g.wahr).slice(0, 2);
  const zk = zeichnung(L, w, x, geg, ges);
  const gez = new Set();
  const wert = L[ges];
  const rechnung = `\\(${NAME[ges]} = ${nt(d.v)} \\cdot \\frac{${nt(n.v)}}{${nt(m.v)}} = ${nt(wert)}\\text{ cm}\\)`;
  const vorab = art === 'abschnitte' && m.tex.includes('+') ? `Erst addieren: \\(${m.tex} = ${nt(m.v)}\\) cm.` : null;
  const satzTipp = art === 'zweiter' ? SATZ.zweiter : SATZ.erster;
  const schritte = [
    auswahlSchritt({ id: 'satz', titel: 'Welcher Ansatz?', frage: 'Welche Verhältnisgleichung passt?', soll: 'r',
      optionen: mischen([{ id: 'r', text: richtig.tex }, ...falsche.map((g, i) => ({ id: `f${i}`, text: g.tex }))]),
      tipps: [satzTipp, 'Vergleiche Strecken in gleicher Lage: Was im Zähler zusammengehört, muss auch im Nenner zusammengehören.'], loesung: richtig.tex }),
    zahlSchritt({ id: 'x', titel: `Länge ${NAME[ges]}`, frage: `Berechne \\(${NAME[ges]}\\) (in cm).`, felder: [{ label: `${NAME[ges]} =`, soll: wert, nach: '\\text{ cm}' }],
      tipps: [vorab || 'Löse die Verhältnisgleichung nach der gesuchten Länge auf.', `\\(${NAME[ges]} = ${nt(d.v)} \\cdot \\frac{${nt(n.v)}}{${nt(m.v)}}\\)`], loesung: rechnung }),
  ];
  // Eingabefeld heißt „x“ (wie bisher)
  const xs = schritte[1];
  xs.eingabe = { art: 'felder', felder: [{ name: 'x', label: `${NAME[ges]} =`, nach: '\\text{ cm}', vorschau: false }] };
  xs._antwort = { x: String(wert).replace('.', ',') };
  xs.pruefe = (e) => {
    if (nahe(e.x, wert)) return { ok: true };
    if (nahe(e.x, (d.v * m.v) / n.v)) return { ok: false, hinweis: 'Das Verhältnis ist umgedreht. Schau in der Figur, ob die gesuchte Strecke länger oder kürzer sein muss.' };
    if (ges === 'AsBs' && nahe(e.x, L.SBs)) return { ok: false, hinweis: "Das ist \\(SB'\\). Gesucht ist nur der Abschnitt \\(A'B'\\)." };
    if (art === 'zweiter' && (ges === 'BBs' || ges === 'AAs') && L.AB && nahe(e.x, ges === 'BBs' ? (L.AAs * L.AB) / L.SA : (L.BBs * L.SA) / L.AB)) return { ok: false, hinweis: 'Beim 2. Strahlensatz zählen die Strahlabschnitte immer ab \\(S\\).' };
    return { ok: false, hinweis: 'Stelle die Verhältnisgleichung auf und löse nach der gesuchten Länge auf.' };
  };
  const a = folge({ text: `Die Geraden \\(AA'\\) und \\(BB'\\) sind parallel.${x ? ' Der Punkt \\(S\\) liegt zwischen ihnen.' : ''}`, tex: geg.map((g) => `${NAME[g]} = ${nt(L[g])}\\,\\text{cm}`), grafik: { ...zk.bild(false), ...zk.ansicht }, schritte });
  a.werte = { L, gesucht: ges };
  a.nachSchritt = (sid) => { gez.add(sid); return gez.has('x') ? { texte: zk.bild(true).texte } : null; };
  return a;
}

// ---------- Sachaufgaben ----------
const frag = (g, titelText, frage, soll, tipps, rechnung, falsch = []) => zahlSchritt({ id: g, titel: titelText, frage, felder: [{ label: `${g} ${Math.abs(soll * 100 - Math.round(soll * 100)) < 1e-6 ? '=' : '\\approx'}`, soll, nach: '\\text{ m}' }], tipps, loesung: `\\(${g} ${rechnung}\\text{ m}\\)`, falsch: falsch.filter(([w]) => Math.abs(w - soll) > 0.05).map(([w, h]) => ({ werte: [w], hinweis: h })) });
const ansatz = (frage, richtig, falsche, tipps) => auswahlSchritt({ id: 'ans', titel: 'Ansatz', frage, soll: 'r', optionen: mischen([{ id: 'r', text: richtig }, ...falsche.map((x, i) => ({ id: `f${i}`, text: x }))]), tipps, loesung: richtig });
const fr = (a, b, c, d) => `\\(\\frac{${a}}{${b}} = \\frac{${c}}{${d}}\\)`;

function schatten() {
  const [wer, g] = wahl([['Jana', 1.6], ['Herr Yilmaz', 1.8], ['Tim', 1.5], ['Ein Messstab', 2]]);
  const sg = wahl([1.2, 2.4, 2.5, 3]), k = wahl([4, 5, 6, 8, 10]), sb = r2(sg * k), h = r2(g * k);
  const ding = wahl(['Baum', 'Fahnenmast', 'Turm', 'Laternenmast']);
  return folge({ text: `${wer} ist ${nk(g)} m ${wer === 'Ein Messstab' ? 'lang, steht senkrecht' : 'groß'} und wirft einen ${nk(sg)} m langen Schatten. Zur selben Zeit ist der Schatten eines ${ding === 'Turm' ? 'Turms' : `${ding}es`} ${nk(sb)} m lang.${B.schatten({ g, sg, h, sb })}`, tex: null, schritte: [
    ansatz('Welche Verhältnisgleichung passt (\\(h\\): gesuchte Höhe)?', fr('h', nt(g), nt(sb), nt(sg)), [fr('h', nt(g), nt(sg), nt(sb)), fr('h', nt(sb), nt(sg), nt(g))], ['Die Sonnenstrahlen sind parallel.', 'Höhen verhalten sich wie die Schattenlängen.']),
    frag('h', 'Höhe', `Wie hoch ist der ${ding}?`, h, ['Löse nach \\(h\\) auf.', `\\(h = ${nt(g)} \\cdot \\frac{${nt(sb)}}{${nt(sg)}}\\)`], `= ${nt(g)} \\cdot \\frac{${nt(sb)}}{${nt(sg)}} = ${nt(h)}`, [[(g * sg) / sb, 'Verhältnis umgedreht: Das Gesuchte ist größer.']]),
  ] });
}

function spiegel() {
  const a = wahl([1.4, 1.5, 1.6]), e = wahl([2, 2.5, 4]), k = wahl([3, 4, 5, 6]), d = r2(e * k), h = r2(a * k);
  const ding = wahl(['Kirchturms', 'Baums', 'Hauses']);
  return folge({ text: `Ein Spiegel liegt flach auf dem Boden, ${nk(d)} m vom Fuß eines ${ding} entfernt. Mia steht ${nk(e)} m hinter dem Spiegel und sieht darin gerade die Spitze. Ihre Augen sind ${nk(a)} m über dem Boden.${B.spiegel({ a, e, d, h })}`, tex: null, schritte: [
    ansatz('Welche Gleichung passt (\\(h\\): gesuchte Höhe)?', fr('h', nt(a), nt(d), nt(e)), [fr('h', nt(a), nt(e), nt(d)), fr('h', nt(a), nt(r2(d + e)), nt(e))], ['Der Lichtstrahl wird am Spiegel unter demselben Winkel zurückgeworfen.', 'Die beiden rechtwinkligen Dreiecke am Spiegel sind ähnlich.']),
    frag('h', 'Höhe', 'Wie hoch ist das Gebäude oder der Baum?', h, ['Höhe zu Augenhöhe wie Abstand zu Abstand.', `\\(h = ${nt(a)} \\cdot \\frac{${nt(d)}}{${nt(e)}}\\)`], `= ${nt(a)} \\cdot \\frac{${nt(d)}}{${nt(e)}} = ${nt(h)}`, [[(a * (d + e)) / e, 'Gemessen wird vom Spiegel aus, nicht von Mia aus.']]),
  ] });
}

function foerster() {
  const arm = wahl([0.6, 0.65, 0.7]), stab = wahl([0.3, 0.35, 0.4]), weg = wahl([20, 30, 40, 50]), h = r2((stab * weg) / arm);
  return folge({ text: `Ein Förster peilt einen Baum an: Er hält einen ${nk(stab)} m langen Stab senkrecht, ${nk(arm)} m vom Auge entfernt. Aus ${weg} m Entfernung zum Baum verdeckt der Stab den Baum genau.${B.foerster({ arm, stab, weg, h })}`, tex: null, schritte: [
    ansatz('Welche Gleichung passt (\\(h\\): Baumhöhe)?', fr('h', nt(stab), weg, nt(arm)), [fr('h', nt(arm), weg, nt(stab)), fr('h', weg, nt(arm), nt(stab))], ['Das Auge ist das Zentrum \\(S\\). Stab und Baum sind parallel.', 'Höhe zu Höhe wie Entfernung zu Entfernung.']),
    frag('h', 'Baumhöhe', 'Wie hoch ist der Baum ungefähr? Runde auf zwei Nachkommastellen.', h, ['2. Strahlensatz mit dem Auge als Zentrum.', `\\(h = ${nt(stab)} \\cdot \\frac{${weg}}{${nt(arm)}}\\)`], `\\approx ${nt(h)}`),
  ] });
}

function fluss() {
  const a = wahl([8, 10, 12]), c = wahl([20, 24, 30, 36, 42]), b = wahl([6, 9, 12, 15]);
  const e = r2((b * c) / a), x = r2((b * c) / a - b);
  return folge({ text: `Lukas will die Breite \\(x\\) eines Flusses bestimmen, ohne hinüberzugehen. Am anderen Ufer stehen zwei Bäume, laut Karte ${c} m voneinander entfernt. Lukas stellt sich ${b} m hinter sein Ufer (Punkt \\(S\\)) und steckt am Ufer zwei Stäbe so, dass jeder genau vor einem Baum erscheint. Die Stäbe sind ${a} m auseinander, beide Ufer sind parallel.${B.fluss({ a, b, c })}`, tex: null, schritte: [
    frag('e', 'Entfernung bis zum anderen Ufer', `Wie weit ist das andere Ufer von \\(S\\) entfernt?${Math.abs(e * 100 - Math.round(e * 100)) < 1e-6 ? '' : ' Runde auf zwei Nachkommastellen.'}`, e, ['Abstände von \\(S\\) verhalten sich wie die parallelen Strecken.', `\\(\\frac{e}{${b}} = \\frac{${c}}{${a}}\\)`], `= ${b} \\cdot \\frac{${c}}{${a}} = ${nt(e)}`, [[(b * a) / c, 'Verhältnis umgedreht.']]),
    frag('x', 'Flussbreite', 'Wie breit ist der Fluss?', x, ['Lukas steht nicht direkt am Ufer.', `Ziehe die ${b} m ab.`], `= ${nt(e)} - ${b} = ${nt(x)}`, [[e, `Von der Entfernung musst du noch die ${b} m bis zum Ufer abziehen.`]]),
  ] });
}

function wand() {
  const [g, sg] = wahl([[1, 1.5], [1, 2], [1.5, 2.4], [2, 2.5], [1.2, 1.6]]), k = wahl([3, 4, 5, 6]);
  const s = r2(sg * k), w = wahl([1, 1.5, 2, 2.5]), oben = r2(g * k), h = r2(oben + w);
  return folge({ text: `Der Schatten eines Baumes fällt teilweise auf eine Hauswand: ${nk(s)} m liegen am Boden, dann reicht er noch ${nk(w)} m an der Wand hoch. Gleichzeitig wirft ein senkrechter ${nk(g)} m langer Stab auf ebenem Boden einen ${nk(sg)} m langen Schatten.${B.wand({ s, w, h })}`, tex: null, schritte: [
    frag('a', 'Höhe über dem Wandschatten', 'Um wie viel ist der Baum höher als der Schatten an der Wand reicht?', oben, ['Zeichne in Gedanken eine Waagrechte vom Schattenende an der Wand zum Baum.', `Das Dreieck darüber ist ähnlich zum Stab-Dreieck und ${nk(s)} m lang.`], `= ${nt(g)} \\cdot \\frac{${nt(s)}}{${nt(sg)}} = ${nt(oben)}`, [[h, 'Hier ist nur der Teil über der Waagrechten gesucht.']]),
    frag('h', 'Baumhöhe', 'Wie hoch ist der Baum?', h, ['Der Teil an der Wand kommt noch dazu.'], `= ${nt(oben)} + ${nt(w)} = ${nt(h)}`, [[oben, 'Der Wandschatten fehlt noch.']]),
  ] });
}

const SACH = { leicht: [schatten], mittel: [spiegel, foerster], schwer: [fluss, wand] };

export const arten = [
  { id: 'erster', titel: '1. Strahlensatz' },
  { id: 'zweiter', titel: '2. Strahlensatz' },
  { id: 'abschnitte', titel: 'Abschnitte auf den Strahlen' },
  { id: 'sach', titel: 'Sachaufgaben (Schatten, Spiegel, Fluss)' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  const st = stufen.includes(stufe) ? stufe : 'mittel';
  if (art === 'sach') return wahl(SACH[st])();
  return figur(TYPEN[art] ? art : { leicht: 'erster', mittel: 'zweiter', schwer: 'abschnitte' }[st], st);
}
