/* Belegungen der Bildschirmtastatur (gemeinsam/tastatur.js).
   Eine Reihe ist ein Text mit Tasten, durch Leerzeichen getrennt. Einzelne Zeichen sind Zeichentasten,
   {name} sind Funktionstasten, {name:1.5} gibt die Breite in Tastenbreiten an (Standard 1), {halb} ist ein halber Abstand.
   Funktionstasten: shift, del, enter, space, zahlen (Ebene 123), zeichen (#+=), buchstaben (ABC), sprache (EN/DE).
   Neue Belegungen (z. B. ein Mathe-Block) hier ergänzen und im Feld mit data-tastatur="name" anfordern. */
window.TastaturBelegung = {
  buchstaben: {
    en: ['q w e r t y u i o p', '{halb} a s d f g h j k l {halb}', '{shift:1.5} z x c v b n m {del:1.5}'],
    de: ['q w e r t z u i o p ü', 'a s d f g h j k l ö ä', '{shift:1.6} y x c v b n m {del:1.6}'],
  },
  // untere Reihe der Buchstaben: ohne bzw. mit Sprachtaste (deutsche Felder, Suche)
  unten: '{zahlen:1.5} , {space:4.5} \' . {enter:1.5}',
  untenSprache: '{zahlen:1.3} {sprache:1.1} , {space:3.6} \' . {enter:1.5}',
  zahlen: ['1 2 3 4 5 6 7 8 9 0', '- / : ; ( ) € & @ "', '{zeichen:1.5} . , ? ! \' {del:1.5}', '{buchstaben:1.5} {space:7} {enter:1.5}'],
  zeichen: ['[ ] { } # % ^ * + =', '_ \\ | ~ < > $ £ ¥ •', '{zahlen:1.5} . , ? ! \' {del:1.5}', '{buchstaben:1.5} {space:7} {enter:1.5}'],
  // Ziffernblock (Zahlenfelder, später Mathe) – schmal, mittig
  ziffern: ['1 2 3 {del}', '4 5 6 -', '7 8 9 ,', '{buchstaben} 0 {space} {enter}'],

  /* Langes Drücken: die erste Variante ist das Zeichen selbst, die zweite ist vorausgewählt
     (Loslassen ohne Verschieben setzt sie ein). */
  varianten: {
    a: 'a á à â ä æ ã å', c: 'c ç', e: 'e é è ê ë', i: 'i í ì î ï', n: 'n ñ', o: 'o ó ò ô ö œ ø õ',
    s: 's ß', u: 'u ú ù û ü', y: 'y ý ÿ',
    '.': '. ? ! …', ',': ', ; :', '\'': '\' ’ " “ ” „ ‘ ‚',
    '-': '- – — _', '?': '? ¿', '!': '! ¡', '"': '" “ ” „ « »', '€': '€ £ $ ¥ ¢', '/': '/ \\', '%': '% ‰', '&': '& §', '0': '0 °',
  },
  variantenDe: { a: 'a ä á à â', o: 'o ö ó ò ô', u: 'u ü ú ù û', s: 's ß', e: 'e é è ê ë €', '\'': '\' „ “ ” ‚ ‘ ’ "' },

  /* Mathe (Plan: gemeinsam/plan/TASTATUR_MATHE_PLAN.md). {m:name} ist eine Mathe-Taste aus „mathe“ unten,
     {term} {fx} {links} {rechts} {pfeile} sind Funktionstasten. Einzelne Zeichen wie sonst; Ziffern und „,“ sind weiß,
     Buchstaben gelten als Variablen (hellblau), alles andere als Rechenzeichen (hellgrau). */
  term: ['{m:var} {m:quadrat} 7 8 9 {m:bruch} {del}', '{m:y} {m:hoch} 4 5 6 {m:mal} (', '{m:pi} {m:wurzel} 1 2 3 {m:minus} )', '{fx} = 0 , {pfeile} {m:plus} {enter}'],
  fx: ['{m:sin} {m:cos} {m:tan} {m:ln} {m:lg} {m:epot} {del}', 'a b c k n t z', '< > ≤ ≥ : {m:betrag} {m:e}', '{term:1.5} ; {space:2.5} {buchstaben:1.5} {enter:1.5}'],
  zahl: ['7 8 9 {del}', '4 5 6 {m:minus}', '1 2 3 {m:bruch}', '{term} 0 , {enter}'],
  // Tablet und breite Bildschirme: alles auf einer Ebene, drei Blöcke
  termBreit: ['{m:sin} {m:cos} {m:tan} {halb:.35} {m:var} {m:y} {m:quadrat} {halb:.35} 7 8 9 {m:bruch} {del}',
    '{m:ln} {m:lg} {m:epot} {halb:.35} a b {m:hoch} {halb:.35} 4 5 6 {m:mal} (',
    '< > = {halb:.35} c t {m:wurzel} {halb:.35} 1 2 3 {m:minus} )',
    '{buchstaben} ≤ ≥ {halb:.35} {m:pi} {m:e} {m:betrag} {halb:.35} 0 , {pfeile} {m:plus} {enter}'],
  /* Mathe-Tasten: tex = Beschriftung (KaTeX), text = Beschriftung als Text, ein = Einfügetext („|“ = Schreibmarke,
     „()“ nach „|“ = leerer Platz), art: v Variable / o Rechenzeichen, v = Varianten beim langen Drücken (Namen oder Zeichen).
     Nur Zeichen, die der Antwort-Prüfer kennt (mathe/js/core/ausdruck.js): kein ∞, ∛, °, %. */
  mathe: {
    var: { tex: 'x', ein: 'x', art: 'v' },                        // Beschriftung = Variable des Feldes
    y: { tex: 'y', ein: 'y', art: 'v', v: 'y z a b' },
    quadrat: { tex: 'x^{2}', ein: '^2', art: 'o', v: 'quadrat kubik hoch' },
    kubik: { tex: 'x^{3}', ein: '^3' },
    hoch: { tex: 'x^{\\square}', ein: '^(|)', art: 'o', v: 'hoch quadrat kubik' },
    wurzel: { tex: '\\sqrt{x}', ein: '√(|)', art: 'o' },
    bruch: { tex: '\\dfrac{\\square}{\\square}', ein: 'BRUCH', art: 'o' },
    pi: { tex: '\\pi', ein: 'π', art: 'o', v: 'pi e' },
    e: { tex: '\\mathrm{e}', ein: 'e', art: 'o', v: 'e epot' },
    epot: { tex: '\\mathrm{e}^{\\square}', ein: 'e^(|)', art: 'o' },
    mal: { text: '·', ein: '·', art: 'o', v: 'mal :' },
    minus: { text: '−', ein: '-', art: 'o' },
    plus: { text: '+', ein: '+', art: 'o' },
    sin: { text: 'sin', ein: 'sin(|)', art: 'o' }, cos: { text: 'cos', ein: 'cos(|)', art: 'o' }, tan: { text: 'tan', ein: 'tan(|)', art: 'o' },
    ln: { text: 'ln', ein: 'ln(|)', art: 'o' }, lg: { text: 'lg', ein: 'lg(|)', art: 'o' },
    betrag: { tex: '|\\square|', ein: 'abs(|)', art: 'o' },
  },
  // Langdruck auf einfache Zeichen in Mathe-Ebenen
  variantenMathe: { '(': '( [', ')': ') ]', ',': ', ;', '=': '= < > ≤ ≥', '<': '< ≤', '>': '> ≥' },
  // Variablen beim langen Drücken auf die Variablentaste (die des Feldes steht vorn)
  variablen: 'x y z t a b k n',

  namen: { en: 'English', de: 'Deutsch' },
  // Vorlesenamen der Funktionstasten (Bildschirmleser)
  ansage: { shift: 'Umschalttaste', del: 'Löschen', enter: 'Eingabe', space: 'Leerzeichen', zahlen: 'Zahlen und Zeichen',
    zeichen: 'Weitere Zeichen', buchstaben: 'Buchstaben', sprache: 'Sprache wechseln', vor: 'Vorheriges Feld', nach: 'Nächstes Feld', weg: 'Tastatur einklappen',
    term: 'Zahlen und Rechenzeichen', fx: 'Funktionen und Variablen', links: 'Schreibmarke nach links', rechts: 'Schreibmarke nach rechts' },
};
