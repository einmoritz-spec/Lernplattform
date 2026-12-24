// Zahlen so lesen, wie sie geschrieben werden; Einheiten und zweite Lesart von „12.000“; fremde Daten entschärfen
import { leseZahl } from '../js/core/vergleich.js';
import { andereLesart, pruefeLesarten } from '../js/core/lesarten.js';
import { zahlSchritt } from '../js/trainer/funktionsklassen/gemeinsam.js';
import { entschaerfe, pruefeSpeicher, gefaehrlich } from '../js/sicher.js';
import { saeubern, kodiere, dekodiere } from '../js/lernstand.js';
let fehler = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fehler++; console.log('✗', m); } };
for (const [ein, soll] of [['12 000', 12000], ['1 234 567', 1234567], ['1.234.567', 1234567], ['1.234,5', 1234.5], ['12’000', 12000], ["12'000", 12000], ['12\u202f000', 12000], ['-12 000,5', -12000.5],
  ['1 1/2', 1.5], ['2 3/4', 2.75], ['-1 1/2', -1.5], ['1½', 1.5], ['3 + 1 1/2', 4.5], ['3/4', 0.75], ['0,125', 0.125], ['0.5', 0.5], ['12.5', 12.5], ['2^3', 8], ['2·3 1/2', 7], ['12 000/5', 2400], ['12.000', 12], ['2π', 2 * Math.PI]]) {
  const r = leseZahl(ein); ok(Math.abs(r.wert - soll) < 1e-9, `${ein} → ${r.wert ?? r.fehler}, soll ${soll}`);
}
for (const s of ['3 4', '1 2 3', '', 'abc1']) ok(leseZahl(s).fehler, `„${s}“ muss ungültig sein`);

const schritt = (soll, nach, label = 'x =') => zahlSchritt({ id: 't', titel: '', frage: '', felder: [{ label, soll, nach }], tipps: [], loesung: '' });
const pr = (soll, nach, ein) => pruefeLesarten(schritt(soll, nach), { v0: ein }, { antworten: {} });
for (const [soll, nach, ein] of [[5, '', 'x = 5'], [5, '', '=5'], [5, '\\text{ cm}', '5 cm'], [5, '\\,\\mathrm{cm}', '5cm'], [5, '\\text{ €}', '5 €'], [50, '\\%', '50 %'], [12, '\\text{ cm}^2', '12 cm²'], [12, '\\text{ cm}^2', '12 cm^2'],
  [12000, '', '12.000'], [12, '', '12.000'], [12000, '\\text{ m}', '12.000 m'], [90, '^\\circ', '90°'], [1.5, '', '1 1/2'], [-3, '', 'x = -3']]) ok(pr(soll, nach, ein).ok, `${ein} für ${soll}${nach}`);
for (const [soll, nach, ein] of [[5, '\\text{ cm}', '5 m'], [5, '\\text{ cm}', '5 mm'], [12, '\\text{ cm}^2', '12 cm'], [5, '', '6'], [0.125, '', '125'], [5, '\\text{ cm}', '6 cm'], [13000, '', '12.000']]) ok(!pr(soll, nach, ein).ok, `${ein} darf für ${soll}${nach} nicht richtig sein`);
ok(/Einheit/.test(pr(5, '\\text{ cm}', '5 m').hinweis), 'Hinweis auf die Einheit');
ok(andereLesart('0.125') === null, '0.125 bleibt Kommazahl');
ok(andereLesart('2x+1') === null, 'Terme bleiben unberührt');

// ---------- Fremde Daten ----------
const BOESE = '<img src=x onerror=alert(1)>', AUS = '" onfocus="alert(1)';
for (const b of [BOESE, AUS, '<script>1</script>', 'javascript:alert(1)', '<svg/onload=1>', '<b onclick = 1>']) ok(gefaehrlich(b), `gefährlich: ${b}`);
for (const g of ['x<3', '2 < x > 5', 'Untersuche \\(f(x) = x^2\\).', '<b>Monotonie</b>', 'E: x + y = 2', 'on = 3']) ok(!gefaehrlich(g), `harmlos: ${g}`);
const sp = pruefeSpeicher({ klasse: BOESE, stufen: { lgs: AUS }, fortschritt: { lgs: { geloest: BOESE } }, verlauf: [{ art: 'aufgabe', id: 'lgs', eid: AUS, stufe: BOESE, text: BOESE, p: BOESE, schritte: { a: { titel: BOESE } } }], loeserZustand: { text: 'x<3' } });
ok(!/alert/.test(JSON.stringify(sp)), 'Speicher ohne fremden Code');
ok(sp.klasse === 10 && sp.stufen.lgs === 'mittel' && sp.loeserZustand.text === 'x<3', 'Speicher auf bekannte Werte');
ok(JSON.stringify(entschaerfe({ a: [1, 'x', null, { b: true }] })) === '{"a":[1,"x",null,{"b":true}]}', 'Normales bleibt gleich');
const code = await kodiere({ v: 1, k: BOESE, h: BOESE, f: { lgs: [BOESE, 1], [BOESE]: [1, 1] }, q: { lgs: [BOESE, BOESE] }, akt: [BOESE], a: [[BOESE, 1, 2, { [BOESE]: [1, 2] }, BOESE, 1], BOESE], w: { lgs: [1, 2, 3, BOESE] } });
ok(!/[<>"]?on\w+=|<|alert/.test(JSON.stringify(saeubern(await dekodiere(code)))), 'Lernstand-Link ohne fremden Code');
for (const x of [{}, { a: 5, akt: 'x', f: 3, w: null }]) { try { saeubern(x); } catch (e) { ok(false, `saeubern: ${e.message}`); } }
// Breite Formeln an Lücken teilen, nie in Klammern oder Umgebungen
const { teileFormel, ansatzTipp } = await import('../js/ui/schritt.js');
ok(teileFormel('A(-3 \\mid 1),\\; B(1{,}5 \\mid 2),\\quad C').length === 3, 'Formel in drei Teile');
for (const t of ['x^2 + 1', '\\begin{pmatrix}1 \\quad 2\\end{pmatrix}', '\\left(1,\\; 2\\right)', 'f(x) = 1{,}5x']) ok(teileFormel(t).length === 1, `Formel bleibt ganz: ${t}`);
ok(ansatzTipp('\\(\\begin{aligned} a + 1 &= 2 \\\\ b &= 3 + 1 = 4 \\end{aligned}\\)') === null, 'mehrzeilige Formel gibt keinen zerschnittenen Ansatz');
console.log(fehler ? `${fehler} von ${n} falsch` : `Lesarten und fremde Daten: ${n} Prüfungen ✓`);
if (fehler) process.exit(1);
