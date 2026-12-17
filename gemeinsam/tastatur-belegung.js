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

  namen: { en: 'English', de: 'Deutsch' },
  // Vorlesenamen der Funktionstasten (Bildschirmleser)
  ansage: { shift: 'Umschalttaste', del: 'Löschen', enter: 'Eingabe', space: 'Leerzeichen', zahlen: 'Zahlen und Zeichen',
    zeichen: 'Weitere Zeichen', buchstaben: 'Buchstaben', sprache: 'Sprache wechseln', vor: 'Vorheriges Feld', nach: 'Nächstes Feld', weg: 'Tastatur einklappen' },
};
