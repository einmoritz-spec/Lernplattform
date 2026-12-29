import { z } from '../../gemeinsam/nawi/js/kern.js';
const SVG = `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
<rect x="0" y="110" width="360" height="110" fill="var(--z-wasser)"/>
<path d="M0 110H360" stroke="var(--text)" stroke-width="3"/>
<path d="M180 15V205" stroke="var(--grau)" stroke-width="2" stroke-dasharray="7 6"/>
<path d="M80 30L180 110L250 205" fill="none" stroke="var(--z-orange)" stroke-width="4"/>
<path d="M137 76l-17-4 9-11zM220 164l-16-9 11-8z" fill="var(--z-orange)"/></svg>`;
export default {
  einstieg: 'Ein Trinkhalm im Wasserglas sieht an der Oberfläche geknickt aus. Der Halm ist heil, aber das Licht ändert auf dem Weg zu deinem Auge seine Richtung.',
  abschnitte: [
    { titel: 'Licht knickt ab', teile: [
      'Läuft Licht schräg von Luft in Wasser oder Glas, ändert es an der Grenzfläche seine Richtung. Das heißt **Brechung**. Ein Teil des Lichts wird dabei auch reflektiert.',
      'Die Winkel misst man wieder zum **Lot**, der Senkrechten zur Grenzfläche. Der Winkel des ankommenden Strahls ist der **Einfallswinkel**, der Winkel des weiterlaufenden Strahls der **Brechungswinkel**.',
      { art: 'modul', laden: () => import('../module/brechung-grenzflaeche.js'), titel: 'Strahl an der Grenzfläche', text: 'Vergrößere den Einfallswinkel und vergleiche ihn mit dem Brechungswinkel. Kehre dann die Richtung um, zum Beispiel Wasser in Luft.' },
    ] },
    { titel: 'Zum Lot hin, vom Lot weg', teile: [
      'Wasser und Glas nennt man **optisch dichter** als Luft: In ihnen kommt das Licht langsamer voran. Luft ist **optisch dünner**. Danach richtet sich, wie der Strahl knickt.',
      { art: 'tabelle', kopf: ['Das Licht läuft von', 'Der Strahl wird', 'Brechungswinkel'], zeilen: [['Luft in Wasser oder Glas', 'zum Lot hin gebrochen', 'kleiner als der Einfallswinkel'], ['Wasser oder Glas in Luft', 'vom Lot weg gebrochen', 'größer als der Einfallswinkel'], ['senkrecht auf die Fläche', 'nicht gebrochen', 'beide 0°']] },
      { art: 'merke', titel: 'Brechungsgesetz', text: 'Je größer der Einfallswinkel, desto größer ist der Brechungswinkel. Beide wachsen aber nicht gleichmäßig. Der Lichtweg lässt sich umkehren.' },
      { art: 'irrtum', falsch: 'Bei doppeltem Einfallswinkel ist auch der Brechungswinkel doppelt so groß.', richtig: 'Das stimmt nur ungefähr bei kleinen Winkeln. Bei großen Winkeln weicht der Zusammenhang deutlich davon ab.' },
      { art: 'mehr', titel: 'Aus weißem Licht werden Farben', teile: ['Ein **Prisma** ist ein dreieckiger Glaskörper. Weißes Licht wird darin zweimal gebrochen und dabei in Farben zerlegt, von Rot bis Violett. Violettes Licht wird stärker gebrochen als rotes. Beim Regenbogen machen Wassertropfen etwas Ähnliches.'] },
    ] },
    { titel: 'Wo Dinge scheinbar liegen', teile: [
      'Dein Auge verfolgt das Licht geradlinig zurück, als wäre es nie geknickt. Deshalb siehst du einen Stein am Grund eines Baches an einer Stelle, an der er nicht ist: Er scheint höher zu liegen. Wasser wirkt darum flacher, als es ist.',
      { art: 'bild', src: 'bilder/brechung.webp', breit: 550, alt: 'Ein blauer Stift steht schräg in einem Glas Wasser und wirkt an der Wasseroberfläche versetzt.',
        unterschrift: 'Achte auf die Wasseroberfläche: Dort scheint der Stift zu brechen, weil das Licht beim Übergang von Wasser und Glas in Luft die Richtung ändert.',
        quelle: { titel: 'A pencil in water', urheber: 'ShineÆXLVII', lizenz: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:A_pencil_in_water.jpg', aenderung: 'verkleinert' } },
      { art: 'modul', laden: () => import('../module/brechung-muenze.js'), titel: 'Die Münze in der Tasse', text: 'Fülle langsam Wasser ein, bis die Münze hinter dem Rand auftaucht. Das Auge bleibt dabei an seinem Platz.' },
      { art: 'merke', text: 'Ein Gegenstand unter Wasser erscheint von oben gesehen höher, als er wirklich liegt.' },
    ] },
    { titel: 'Totalreflexion', teile: [
      'Läuft Licht von Wasser oder Glas zur Luft, wird es vom Lot weg gebrochen. Vergrößert man den Einfallswinkel, läuft der gebrochene Strahl immer flacher an der Oberfläche entlang. Ab einem bestimmten Winkel tritt gar kein Licht mehr aus. Alles wird zurückgeworfen: **Totalreflexion**.',
      'Totalreflexion gibt es nur, wenn das Licht aus dem optisch dichteren Stoff kommt, und nur bei flachem Auftreffen, also großem Einfallswinkel. Probiere es oben mit „Wasser in Luft“ aus.',
      'In **Glasfasern** wird Licht immer wieder total reflektiert und folgt so auch Kurven. Damit werden Daten fürs Internet übertragen, und Ärzte schauen damit in den Körper. Auch Ferngläser lenken Licht mit Totalreflexion in Glasprismen um.',
    ] },
  ],
  versuche: [
    { titel: 'Münze auftauchen lassen', frage: 'Warum sieht man mit Wasser etwas, das vorher verdeckt war?',
      material: ['eine undurchsichtige Tasse oder Schüssel', 'eine Münze', 'ein Krug Wasser', 'etwas Klebemasse, damit die Münze liegen bleibt'],
      schritte: ['Befestige die Münze am Boden der Tasse.', 'Schau schräg hinein und gehe so weit zurück, bis der Rand die Münze gerade verdeckt.', 'Halte den Kopf still. Eine zweite Person gießt langsam Wasser ein.'],
      beobachtung: 'Nach einer Weile taucht die Münze wieder auf, obwohl weder sie noch dein Kopf sich bewegt haben.',
      auswertung: ['Das Licht von der Münze wird an der Wasseroberfläche vom Lot weg gebrochen. So kommt es über den Rand in dein Auge.'] },
    { titel: 'Einfallswinkel und Brechungswinkel', frage: 'Wie hängt der Brechungswinkel vom Einfallswinkel ab?',
      material: ['halbrunder durchsichtiger Körper aus Glas oder Kunststoff (Schulsammlung), ersatzweise eine halbrunde durchsichtige Dose mit Wasser', 'Taschenlampe und Pappe mit schmalem Schlitz', 'Papier mit Winkeleinteilung'],
      sicherheit: 'Nicht in die Lampe schauen. Glaskörper vorsichtig behandeln.',
      schritte: ['Lege den Körper so auf das Papier, dass die Mitte der geraden Seite auf dem Fußpunkt des Lots liegt.', 'Lass das Lichtbündel mit den Einfallswinkeln 0°, 20°, 40° und 60° genau auf diese Mitte fallen.', 'Markiere, wo das Licht an der runden Seite austritt, und miss den Brechungswinkel zum Lot.', 'Trage die Winkelpaare in eine Tabelle und in ein Diagramm ein. Schreibe ein Protokoll mit Frage, Aufbau, Messwerten und Ergebnis.'],
      beobachtung: 'Bei 0° läuft das Licht gerade weiter. Sonst ist der Brechungswinkel kleiner als der Einfallswinkel, bei Glas ungefähr 13°, 25° und 35°, bei Wasser ungefähr 15°, 29° und 41°. Deine Werte können um einige Grad abweichen.',
      auswertung: ['Je größer der Einfallswinkel, desto größer der Brechungswinkel. Die Punkte im Diagramm liegen auf einer leicht gekrümmten Linie.', 'Mögliche Ursachen für Messabweichungen: breites Lichtbündel, Körper verrutscht, Lichtbündel trifft nicht genau die Mitte, ungenaues Ablesen.'] },
    { titel: 'Spiegel aus Wasser', frage: 'Kann eine Wasseroberfläche von unten wie ein Spiegel wirken?',
      material: ['ein glattes Glas mit Wasser', 'ein Löffel'],
      schritte: ['Stelle den Löffel ins Wasser.', 'Hebe das Glas vorsichtig über Augenhöhe.', 'Schau schräg von unten durch die Seitenwand gegen die Wasseroberfläche.'],
      beobachtung: 'Die Oberfläche glänzt silbrig wie ein Spiegel. Du siehst darin den unteren Teil des Löffels, aber nicht, was über dem Wasser ist.',
      auswertung: ['Das Licht trifft flach von unten auf die Grenze zur Luft und wird total reflektiert.'] },
  ],
  merken: [
    { titel: 'Brechung', text: 'Trifft Licht schräg auf die Grenze zweier durchsichtiger Stoffe, ändert es seine Richtung.' },
    { titel: 'Richtung', text: 'Von Luft in Wasser oder Glas zum Lot hin, umgekehrt vom Lot weg. Senkrecht auftreffendes Licht geht ohne Knick hindurch.' },
    { titel: 'Winkel', text: 'Je größer der Einfallswinkel, desto größer der Brechungswinkel.' },
    { titel: 'Scheinbare Lage', text: 'Gegenstände unter Wasser erscheinen höher, als sie sind.' },
    { titel: 'Totalreflexion', text: 'Kommt das Licht aus Wasser oder Glas und trifft flach genug auf die Grenze zur Luft, wird es vollständig zurückgeworfen.' },
  ],
  uebungen: [
    { id: 'richtung', titel: 'Wohin knickt das Licht?', text: 'Zum Lot hin oder vom Lot weg',
      leicht: [
        { frage: 'Licht läuft schräg von Luft in Wasser. Wie wird es gebrochen?', richtig: 'zum Lot hin', falsch: ['vom Lot weg', 'gar nicht'] },
        { frage: 'Licht läuft schräg von Glas in Luft. Wie wird es gebrochen?', richtig: 'vom Lot weg', falsch: ['zum Lot hin', 'gar nicht'] },
        { art: 'beschriften', frage: 'Beschrifte die Zeichnung. Das Licht kommt von oben aus der Luft.', bild: { svg: SVG, alt: 'Ein Lichtstrahl wird an der Grenze von Luft zu Wasser abgeknickt, dazu eine gestrichelte Senkrechte.' }, punkte: [{ x: 27, y: 18, name: 'einfallender Strahl' }, { x: 66, y: 85, name: 'gebrochener Strahl' }, { x: 50, y: 10, name: 'Lot' }, { x: 88, y: 50, name: 'Grenzfläche' }] },
        { frage: 'Licht trifft senkrecht auf eine Glasplatte. Was passiert mit dem Teil, der eindringt?', richtig: 'Er läuft ohne Knick weiter.', falsch: ['Er wird zum Lot hin gebrochen.', 'Er läuft an der Oberfläche entlang.'] },
        { frage: 'Welcher Stoff ist optisch am dünnsten?', richtig: 'Luft', falsch: ['Wasser', 'Glas'] },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'An der Grenze von Luft und Wasser wird Licht {gebrochen}. Die Winkel misst man zum {Lot}. Ein Teil des Lichts wird auch {reflektiert}.', dazu: ['absorbiert', 'Schatten'] },
      ],
      mittel: [
        () => { const rein = z.aus([true, false]), e = rein ? z.schritt(30, 60, 5) : z.schritt(20, 40, 5), s = Math.sin((e * Math.PI) / 180), b = Math.round((Math.asin(rein ? s / 1.33 : s * 1.33) * 180) / Math.PI); return { frage: `Ein Strahl hat den Einfallswinkel ${e}° und den Brechungswinkel ${b}°. Welcher Übergang passt?`, richtig: rein ? 'von Luft in Wasser' : 'von Wasser in Luft', falsch: [rein ? 'von Wasser in Luft' : 'von Luft in Wasser', 'kein Übergang, das Licht wurde gespiegelt'], tipp: 'Wurde der Strahl zum Lot hin oder vom Lot weg gebrochen?', weg: [rein ? `${b}° ist kleiner als ${e}°: zum Lot hin, also in den optisch dichteren Stoff.` : `${b}° ist größer als ${e}°: vom Lot weg, also in den optisch dünneren Stoff.`] }; },
        { frage: 'Du vergrößerst den Einfallswinkel beim Übergang von Luft in Glas. Was macht der Brechungswinkel?', richtig: 'Er wird auch größer, bleibt aber kleiner als der Einfallswinkel.', falsch: ['Er bleibt gleich.', 'Er wird kleiner.'] },
        { art: 'sortieren', frage: 'Zum Lot hin oder vom Lot weg?', gruppen: { 'zum Lot hin': ['Luft nach Wasser', 'Luft nach Glas'], 'vom Lot weg': ['Wasser nach Luft', 'Glas nach Luft'] } },
        { art: 'reihenfolge', frage: 'Licht geht schräg durch eine Fensterscheibe. Ordne den Weg.', folge: ['Der Strahl läuft durch die Luft draußen.', 'An der ersten Glasfläche knickt er zum Lot hin.', 'Er läuft schräg durch das Glas.', 'An der zweiten Glasfläche knickt er vom Lot weg.', 'Er läuft in der ursprünglichen Richtung weiter, etwas versetzt.'] },
        { art: 'offen', frage: 'Warum sieht ein Stab, der schräg im Wasser steht, geknickt aus?', muster: 'Das Licht vom unteren Teil wird an der Wasseroberfläche vom Lot weg gebrochen. Das Auge verlängert den Lichtweg geradlinig nach hinten und sieht den Teil unter Wasser höher, als er ist. Der obere Teil wird an seinem wirklichen Ort gesehen, dazwischen entsteht scheinbar ein Knick.', punkte: ['Brechung an der Wasseroberfläche', 'Auge verlängert geradlinig zurück', 'unterer Teil erscheint höher'] },
        { frage: 'Ein Fischer sieht vom Steg aus schräg einen Fisch. Wo ist der Fisch wirklich?', richtig: 'tiefer, als er ihn sieht', falsch: ['höher, als er ihn sieht', 'genau dort, wo er ihn sieht'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Reiher will einen Fisch fangen, den er schräg vor sich sieht. Wohin muss er zielen? Begründe.', muster: 'Er muss etwas unter das Bild des Fisches zielen. Das Licht vom Fisch wird beim Austritt aus dem Wasser vom Lot weg gebrochen, deshalb erscheint der Fisch höher, als er ist.', punkte: ['tiefer zielen', 'Brechung vom Lot weg', 'Fisch erscheint höher'] },
        { frage: 'Ein Lichtstrahl läuft von Luft in Wasser und wird so gebrochen, dass er im Wasser auf einem bestimmten Weg weiterläuft. Nun schickst du Licht genau auf diesem Weg von unten zurück. Was passiert beim Austritt?', richtig: 'Es läuft in der Luft denselben Weg zurück, auf dem das erste Licht kam.', falsch: ['Es wird zum Lot hin gebrochen und läuft in der Luft steiler nach oben als das erste Licht.', 'Es bleibt immer im Wasser.'], erkl: 'Der Lichtweg ist umkehrbar.' },
        { frage: 'Eine Messreihe ergibt beim Übergang Luft in Wasser: 20° zu 15°, 40° zu 29°, 60° zu 41°. Welche Aussage stimmt?', richtig: 'Der Brechungswinkel wächst mit, aber nicht im gleichen Verhältnis.', falsch: ['Der Brechungswinkel ist immer halb so groß.', 'Der Brechungswinkel ist immer um 5° kleiner.'], weg: ['Verdreifacht sich der Einfallswinkel von 20° auf 60°, wächst der Brechungswinkel von 15° auf 41°, also auf weniger als das Dreifache.'] },
        { frage: 'Warum sieht man durch eine dicke Glasplatte schräg alles etwas verschoben, aber nicht verdreht?', richtig: 'Die zweite Brechung hebt die Richtungsänderung der ersten wieder auf.', falsch: ['Glas bricht Licht nur beim Eintritt, beim Austritt läuft es immer ohne jeden Knick weiter.', 'Das Licht wird in der Platte total reflektiert.'] },
        () => { const e = z.schritt(25, 45, 5); return { frage: `Licht trifft mit ${e}° Einfallswinkel von Luft auf Wasser. Welcher Winkel kann der Brechungswinkel sein?`, richtig: `${Math.round((Math.asin(Math.sin((e * Math.PI) / 180) / 1.33) * 180) / Math.PI)}°`, falsch: [`${e}°`, `${e + 12}°`], tipp: 'In welche Richtung knickt der Strahl?' }; },
      ] },
    { id: 'total', titel: 'Totalreflexion und Anwendungen', text: 'Wann das Licht nicht mehr hinauskommt',
      leicht: [
        { frage: 'Wann kann Totalreflexion auftreten?', richtig: 'wenn Licht von Wasser oder Glas auf die Grenze zur Luft trifft', falsch: ['wenn Licht von Luft sehr flach auf die Oberfläche von Wasser oder Glas trifft', 'nur an Metallspiegeln'] },
        { frage: 'Was geschieht bei der Totalreflexion?', richtig: 'Das ganze Licht wird zurückgeworfen.', falsch: ['Das ganze Licht wird verschluckt.', 'Das ganze Licht tritt aus.'] },
        { frage: 'Bei welchem Einfallswinkel kommt es im Wasser eher zur Totalreflexion?', richtig: '70°', falsch: ['10°', '0°'] },
        { frage: 'Wo nutzt man Totalreflexion?', richtig: 'in Glasfasern', falsch: ['in der Lochkamera', 'bei der Sonnenbrille'] },
        { frage: 'Was wird aus weißem Licht hinter einem Prisma?', richtig: 'ein Band aus Farben', falsch: ['grünes Licht', 'Dunkelheit'] },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Totalreflexion gibt es, wenn das Licht aus dem optisch {dichteren} Stoff kommt und {flach} auf die Grenzfläche trifft.', dazu: ['dünneren', 'senkrecht'] },
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Du vergrößerst den Einfallswinkel von Licht im Wasser. Ordne die Beobachtungen.', folge: ['Bei 0° tritt das Licht ohne Knick aus.', 'Der gebrochene Strahl neigt sich vom Lot weg.', 'Der gebrochene Strahl läuft fast an der Oberfläche entlang.', 'Kein Licht tritt mehr aus.'] },
        { art: 'sortieren', frage: 'Ist hier Totalreflexion möglich?', gruppen: { möglich: ['Wasser nach Luft', 'Glas nach Luft'], 'nicht möglich': ['Luft nach Wasser', 'Luft nach Glas'] } },
        { frage: 'Ein Taucher schaut schräg und flach nach oben zur ruhigen Wasseroberfläche. Was sieht er?', richtig: 'ein Spiegelbild des Bodens', falsch: ['den Himmel direkt über sich', 'nur Schwarz'] },
        { frage: 'Warum kann eine gebogene Glasfaser Licht um die Kurve leiten?', richtig: 'Das Licht wird an der Wand immer wieder total reflektiert.', falsch: ['Das Licht läuft in Glas von selbst in Bögen und folgt deshalb jeder Krümmung der Faser.', 'Die Faser ist innen mit Lampen besetzt.'] },
        { frage: 'Was beobachtest du, kurz bevor die Totalreflexion einsetzt?', richtig: 'Der reflektierte Anteil ist schon recht hell, der gebrochene läuft sehr flach.', falsch: ['Es gibt noch gar keinen reflektierten Strahl, das ganze Licht läuft gebrochen in die Luft.', 'Der gebrochene Strahl läuft senkrecht nach oben.'] },
        { art: 'offen', frage: 'Nenne den Unterschied zwischen der Reflexion an einer Wasseroberfläche bei kleinem Einfallswinkel und der Totalreflexion.', muster: 'Bei kleinem Winkel wird nur ein kleiner Teil des Lichts reflektiert, der größte Teil geht gebrochen weiter. Bei der Totalreflexion wird alles reflektiert.', punkte: ['sonst nur ein Teil reflektiert', 'bei Totalreflexion alles', 'nur aus dem dichteren Stoff bei großem Winkel'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Warum ist eine Glasfaser für die Datenübertragung so gebaut, dass das Licht nur sehr flach auf die Wand trifft?', muster: 'Flach auftreffendes Licht hat einen großen Einfallswinkel zum Lot. Dann gibt es Totalreflexion, und kein Licht geht durch die Wand verloren. So kommt das Signal auch nach weiter Strecke an.', punkte: ['großer Einfallswinkel', 'Totalreflexion', 'kein Verlust durch die Wand'] },
        { frage: 'Eine Glasfaser wird sehr scharf geknickt. Was kann passieren?', richtig: 'Licht trifft zu steil auf die Wand und tritt teilweise aus.', falsch: ['Das Licht wird schneller.', 'Die Totalreflexion wird stärker.'] },
        { frage: 'Licht läuft in Glas und trifft mit 60° auf die Grenze zur Luft. Alles wird reflektiert. Wie groß ist der Reflexionswinkel?', richtig: '60°', falsch: ['30°', '90°'], erkl: 'Auch bei der Totalreflexion gilt das Reflexionsgesetz.' },
        { art: 'offen', frage: 'Warum kann Licht aus der Luft an einer Wasseroberfläche nie total reflektiert werden?', muster: 'Beim Übergang ins Wasser wird das Licht zum Lot hin gebrochen. Der Brechungswinkel ist immer kleiner als der Einfallswinkel, es gibt also für jeden Einfallswinkel einen Weg ins Wasser. Bei der Totalreflexion müsste der gebrochene Strahl über 90° hinausgehen.', punkte: ['zum Lot hin gebrochen', 'Brechungswinkel bleibt unter 90°', 'gebrochener Strahl existiert immer'] },
        { frage: 'Welche Beobachtungen gehören zur Brechung und nicht zur Totalreflexion?', richtig: ['Ein Becken wirkt flacher, als es ist.', 'Eine Münze taucht beim Einfüllen auf.'], falsch: ['Die Oberfläche glänzt von unten wie ein Spiegel.', 'Licht bleibt in einer Faser gefangen.'] },
        { frage: 'Glas hat bei 45° Einfallswinkel zur Luft schon Totalreflexion, Wasser noch nicht. Wofür nutzt man das beim Glasprisma im Fernglas?', richtig: 'Es lenkt Licht ohne Spiegelschicht vollständig um.', falsch: ['Es vergrößert das Bild allein.', 'Es macht das Licht farbig.'] },
      ] },
  ],
};
