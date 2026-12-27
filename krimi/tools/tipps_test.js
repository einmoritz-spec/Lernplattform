// Prüft die Tipps (js/tipps.js): node krimi/tools/tipps_test.js [Fall] zeigt mit einer Kennung den ganzen Lösungsweg dieses Falls.
// Jeder Fall muss sich vom leeren Plan und aus zufälligen Zwischenständen ohne Raten erklären lassen, jeder Tipp muss stimmen.
const F = require('../js/faelle.js'), Tipps = require('../js/tipps.js'), nur = process.argv[2];
let schlecht = 0, zahl = 0, saat = 7; const rnd = () => (saat = saat * 48271 % 2147483647) / 2147483647, bloss = (t) => t.replace(/<\/?b>/g, '');
const fehler = (f, was) => { schlecht++; console.log('FEHLER', f.id, was); };
function pruefe(f, t, an) {
  zahl++; const wo = Object.keys(an).join(' ') || 'leer';
  if (!t) return fehler(f, 'kein Tipp bei ' + wo);
  if (t.geraten) return fehler(f, 'nur geraten bei ' + wo);
  if (t.setzt.feld != f.loesung[t.setzt.figur] + '') fehler(f, `falscher Tipp für ${t.setzt.figur} bei ${wo}`);
  if (an[t.setzt.figur]) fehler(f, 'steht schon: ' + t.setzt.figur);
  if (t.stufen.length < 3) fehler(f, 'zu wenige Stufen');
  t.stufen.forEach((s, i) => {
    const b = bloss(s.text); if (/undefined|null|NaN|  |\.\.|<(?!\/?b>)/.test(b) || !/[.?!“)]$/.test(b)) fehler(f, 'Satz: ' + b); if (b.length > 200) fehler(f, `zu lang (${b.length}): ${b}`);
    if (i < t.stufen.length - 1 && s.felder.length == 1 && s.felder[0] == t.setzt.feld && !s.probe) fehler(f, 'verrät das Feld zu früh: ' + b);
    if (!s.probe && s.wer && s.weg.includes(f.loesung[s.wer] + '')) fehler(f, 'streicht das richtige Feld: ' + b);
  });
}
for (const f of F) if (!nur || f.id == nur) {
  const t0 = Date.now(), l = Tipps.weg(f), ms = Date.now() - t0, an = {}, P = [...f.personen, '?'];
  l.forEach((t, i) => { pruefe(f, t, an); if (nur) { console.log(`${i + 1}. ${t.setzt.figur} (Aufwand ${t.aufwand})`); t.stufen.forEach((s) => console.log('   ' + bloss(s.text))); } if (t.setzt) an[t.setzt.figur] = t.setzt.feld; });
  if (l.length != P.length) fehler(f, `${l.length} statt ${P.length} Schritte`);
  for (let i = 0; i < 8; i++) { const da = {}; for (const e of P) if (rnd() < .45) da[e] = f.loesung[e] + ''; if (Object.keys(da).length < P.length) pruefe(f, Tipps.naechster(f, { an: da }), da); }
  for (const e of P) { // eine Figur auf das Feld einer anderen gestellt
    const o = P[(P.indexOf(e) + 1) % P.length], t = Tipps.naechster(f, { an: { [e]: f.loesung[o] + '' } }); if (!t.falsch?.includes(e) || t.nimm != e || t.setzt || t.stufen.length < 3 || t.stufen.some((s) => /undefined/.test(s.text))) fehler(f, 'falsches Feld nicht erkannt: ' + e); }
  if (Tipps.naechster(f, { an: Object.fromEntries(P.map((e) => [e, f.loesung[e] + ''])) })) fehler(f, 'Tipp, obwohl alles steht');
  if (!nur) console.log('ok ', f.id.padEnd(11), `Stufe ${f.stufe}, ${l.length} Schritte, Aufwand ${l.map((t) => t.aufwand).join(' ')}, ${ms} ms`);
}
console.log(`${zahl} Tipps geprüft, ${schlecht} Fehler`); process.exit(schlecht ? 1 : 0);
