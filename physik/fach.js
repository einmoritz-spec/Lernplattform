// Physik Gymnasium, Themen nach dem Fachlehrplan Sachsen-Anhalt (Stand 01.08.2022). Format: gemeinsam/nawi/ANLEITUNG.md
const t = (id, stufe, bereich, titel, inhalte, stichworte = '', mehr = {}) => ({ id, stufe, bereich, titel, inhalte, stichworte, ...mehr, laden: () => import(`./themen/${id}.js`) });
const m = (...namen) => Object.fromEntries(namen.map((n) => [n, () => import(`./module/${n}.js`)]));
export default {
  id: 'physik', name: 'Physik', farbe: '#4f46e5', klasse: 6,
  stufen: [{ id: '6', titel: '6', klassen: [6] }, { id: '7-8', titel: '7/8', klassen: [7, 8] }, { id: '9', titel: '9', klassen: [9] }, { id: '10', titel: '10', klassen: [10] }, { id: '11-12', titel: '11/12', klassen: [11, 12] }],
  bereiche: [
    { id: 'optik', titel: 'Licht', farbe: '#b45309' },
  ],
  themen: [
    t('licht-schatten', '6', 'optik', 'Licht und Schatten', 'Lichtquellen, Lichtwege, Kernschatten und Halbschatten', 'lichtstrahl lichtbündel schattenraum sehen durchsichtig'),
  ],
  module: m('schatten'),
};
