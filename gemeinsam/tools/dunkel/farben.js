/* Farben des dunklen Designs je Bereich, gelesen von ../dunkel_bauen.js.
   karte, flaeche, linie, linie2, text, grau, leise, tinte: Grundtöne für alles, was nicht einzeln genannt ist.
   variablen: neue Werte der CSS-Variablen. namen: Variable anders ersetzen, je nachdem ob sie Schrift (txt), Fläche (bg) oder Rand (bd) färbt.
   txt, bg, bd, svg: feste Farben. werte: Helligkeit von Flächen, damit weiße Schrift darauf dunkel wird. */
const G = 'gemeinsam/', hell = (v, t = 58) => `color-mix(in srgb,var(${v}) ${t}%,#fff)`;

const M = { karte: '#181e2b', flaeche: '#232b3b', linie: '#2b3446', linie2: '#46536c', text: '#e8edf6', grau: '#9aa6ba', leise: '#8f9bb0', tinte: '#0f172a' };
const matheFarben = {
  ...M, namen: {
    txt: { '--farbe': hell('--farbe'), '--akzent': hell('--akzent'), '--ton': hell('--ton'), '--dunkel': hell('--dunkel', 100) },
    svg: { '--farbe': hell('--farbe'), '--ton': hell('--ton') }, bd: { '--farbe': hell('--farbe', 74), '--ton': hell('--ton', 74) },
    bg: { '--blau': '#2f66ea', '--gruen': '#15803d', '--rot': '#c81e46', '--blue': '#2f66ea', '--teal': '#0f766e', '--green': '#15803d', '--red': '#c81e46' },
  },
  werte: { 'var(--text)': M.text, 'var(--dunkel)': '#f6b65c' },
  bg: { '#2563eb': '#2f66ea', '#1d4ed8': '#3f74f2', '#94a3b8': '#5a6880', '#64748b': '#5a6880', '#cbd5e1': '#46536c', '#e2e8f0': '#2f394d', '#dbe2ea': '#2f394d', '#dde3ec': '#2f394d', '#f8fafc': '#1d2432', '#fbfcfd': '#1d2432', '#fbfcfe': '#1d2432', '#fafbfc': '#1d2432', '#f5f7fa': '#0f131c', '#f4f6f9': '#0f131c', '#f4f6fa': '#0f131c' },
  svg: { '#cbd5e1': '#46536c', '#94a3b8': '#8391a8' }, bd: { '#111111': '#c6cfdd', '#ffffff': M.karte, '#2563eb': '#7ea6ff', '#93b4f8': '#5b84e8' },
  txt: { '#ffffff': '#ffffff', '#2563eb': '#86abff', '#1d4ed8': '#86abff', '#4338ca': '#b9b4ff', '#1e3a8a': '#a9c3ff' },
};
const mathe = {
  ...matheFarben, ziel: 'mathe/css/dunkel.css',
  dateien: [...['basis', 'seiten', 'trainer', 'grafik', 'rechner', 'arbeit', 'pruefung', 'nachhilfe', 'lernstand', 'loeser-neu'].map((x) => `mathe/css/${x}.css`), G + 'fachwahl.css', G + 'tastatur.css'],
  spaet: ['sicherung', 'teilen', 'sync', 'fortschritt'].map((x) => `${G}${x}.css`), zeichnungen: ['mathe/js'], bilder: '.fw-marke *,.fw-menue *,.hell *',
  variablen: { '--bg': '#0f131c', '--flaeche': M.karte, '--linie': M.linie, '--linie-stark': M.linie2, '--text': M.text, '--grau': M.grau, '--hell': M.flaeche, '--blau': '#7ea6ff', '--gruen': '#5fdca0', '--rot': '#ff8fa3', '--dunkel': undefined },
};
const ableiten = {
  ...matheFarben, ziel: 'mathe/apps/ableiten/css/dunkel.css', dateien: ['mathe/apps/ableiten/css/style.css'],
  variablen: { '--bg': '#0f131c', '--panel': M.karte, '--line': M.linie, '--line-strong': M.linie2, '--text': M.text, '--muted': M.grau, '--soft': M.flaeche, '--blue': '#7ea6ff', '--blue-soft': '#22305a', '--teal': '#55d3c2', '--red': '#ff8fa3', '--green': '#5fdca0', '--violet': '#bda3ff' },
};
const schueler = {
  ...matheFarben, ziel: 'schueler/css/dunkel.css', dateien: ['schueler/css/schueler.css'],
  bg: { ...matheFarben.bg, '#dfe5ee': '#313c51' }, werte: { 'var(--tinte)': M.text },
  namen: { bg: { '--blau': '#2f66ea' }, bd: { '--blau': '#2f66ea' } },
  variablen: { '--tinte': M.text, '--leise': M.grau, '--linie': M.linie, '--blau': '#86abff', '--rot': '#ff8fa3', '--gruen': '#5fdca0' },
};

const E = { karte: '#15203a', flaeche: '#1e2b4b', linie: '#28365a', linie2: '#3c4d78', text: '#eef1f8', grau: '#a7b2cb', leise: '#9aa6c2', tinte: '#141d33' };
const GELB = '#ffc845';
const englisch = {
  ...E, ziel: 'englisch/css/dunkel.css', dateien: ['englisch/css/app.css', G + 'fachwahl.css', G + 'tastatur.css'], spaet: ['sicherung', 'teilen', 'sync', 'fortschritt'].map((x) => `${G}${x}.css`),
  namen: {
    txt: { '--navy-900': '#ffd878', '--navy-800': '#ffd878', '--navy-700': '#ffd878', '--red': '#ff8a7a', '--bad': '#ff9183', '--ok': '#55d69b', '--c': hell('--c'), '--k': hell('--k', 48) },
    svg: { '--red': '#ff7565' },
    bg: { '--navy-800': GELB, '--ink': E.text },
    bd: { '--navy-800': GELB, '--navy-700': '#8fa3d4', '--c': hell('--c', 74), '--ok': '#3ecb8d', '--bad': '#ff7d6b' }, sh: { '--navy-800': GELB },
  },
  werte: { [GELB]: GELB, 'var(--ink)': E.text, 'var(--accent)': GELB, 'var(--ok)': '#3ecb8d', 'var(--bad)': '#ff7d6b', 'var(--red)': '#e8493a' },
  bg: { '#ece7db': '#2a385c', '#e2ddd1': '#33436b', '#fff8f6': '#2c2138', '#f4fbf7': '#122e36', '#fff6dc': '#33301f', '#fff8e1': '#33301f', '#fff7dc': '#33301f', '#fff3cf': '#3d3820', '#fffcf2': '#2a2a2c', '#faf8f3': '#1a2643', '#fbe0dc': '#542a34', '#d9f1e1': '#174a3c', '#ffd56b': '#ffd56b', '#17905f': '#17905f', '#e8493a': '#e8493a', '#1b2b4f': '#24376a', '#0f1b33': '#080e1d', '#2a3d68': '#2a3d68' },
  bd: { '#ffffff': E.karte, '#a6dcc3': '#25594f', '#f0beb5': '#683541', '#f1dc9f': '#5e5530' },
  txt: { '#ffffff': '#ffffff', '#1b2b4f': '#ffd878', '#0f1b33': '#ffd878', '#0b5e3c': '#a4f0ca', '#8f2416': '#ffc0b6' },
  variablen: { '--bg': '#0c1427', '--surface': E.karte, '--surface-2': '#1a2643', '--line': E.linie, '--line-strong': E.linie2, '--ink': E.text, '--ink-2': '#ccd4e6', '--muted': E.grau, '--faint': '#9aa6c2', '--ok': '#3ecb8d', '--ok-bg': '#174a3c', '--bad': '#ff7d6b', '--bad-bg': '#542a34', '--mark': '#5a4c1c', '--accent': GELB, '--accent-ink': undefined, '--navy-900': '#070c19', '--navy-800': '#111b34', '--navy-700': '#8fa3d4', '--red': '#e8493a' },
};
const nawi = {
  ...matheFarben, ziel: 'gemeinsam/nawi/dunkel.css', dateien: ['mathe/css/basis.css', G + 'nawi/nawi.css', G + 'fachwahl.css', G + 'tastatur.css'],
  spaet: ['sicherung', 'teilen', 'sync', 'fortschritt'].map((x) => `${G}${x}.css`), bilder: '.fw-marke *,.fw-menue *,.bild *,.bl-seite,.bl-seite *',
  namen: { ...matheFarben.namen, txt: { ...matheFarben.namen.txt, '--fach': hell('--fach', 52), '--farbe': hell('--farbe', 52) }, bd: { ...matheFarben.namen.bd, '--fach': hell('--fach', 60) } },
  variablen: mathe.variablen,
};
export const BEREICHE = { mathe, ableiten, schueler, englisch, nawi };
