// Eigene Schemazeichnungen. Farben nur über Variablen, damit das dunkle Design mitgeht.
const t = (x, y, s, o = '') => `<text x="${x}" y="${y}" font-size="14" fill="var(--text)" ${o}>${s}</text>`;
const mitte = 'text-anchor="middle"';
const marke = (id, f) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10z" fill="var(--z-${f})"/></marker>`;

export const TREIBHAUS = `<svg viewBox="0 0 460 290" xmlns="http://www.w3.org/2000/svg">
<defs>${marke('th-s', 'gelb')}${marke('th-w', 'rot')}</defs>
<rect width="460" height="290" rx="10" fill="var(--z-himmel)" opacity=".35"/>
<rect y="86" width="460" height="52" fill="var(--z-wasser)" opacity=".45"/>
<rect y="236" width="460" height="54" fill="var(--z-gruen)" opacity=".55"/>
<circle cx="42" cy="40" r="24" fill="var(--z-licht)"/>
<g fill="none" stroke-width="6">
<path d="M70 58 176 228" stroke="var(--z-gelb)" marker-end="url(#th-s)"/>
<path d="M232 230V146" stroke="var(--z-rot)" marker-end="url(#th-w)"/>
<path d="M248 82V18" stroke="var(--z-rot)" stroke-width="4" marker-end="url(#th-w)"/>
<path d="M330 144V228" stroke="var(--z-rot)" marker-end="url(#th-w)"/></g>
${t(82, 38, 'Sonnenlicht')}${t(230, 117, 'H₂O, CO₂, CH₄', mitte)}
${t(260, 32, 'ein Teil entweicht')}${t(224, 206, 'Wärmestrahlung', 'text-anchor="end"')}${t(224, 222, 'vom Boden', 'text-anchor="end"')}${t(342, 184, 'zurück zum')}${t(342, 201, 'Boden')}
${t(230, 268, 'Der Boden erwärmt sich', mitte)}</svg>`;

export const HOCHOFEN = `<svg viewBox="0 0 460 400" xmlns="http://www.w3.org/2000/svg">
<defs>${marke('ho-r', 'rot')}${marke('ho-g', 'braun')}${marke('ho-b', 'blau')}
<linearGradient id="ho-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--z-braun)" stop-opacity=".45"/><stop offset=".55" stop-color="var(--z-orange)" stop-opacity=".65"/><stop offset="1" stop-color="var(--z-rot)" stop-opacity=".85"/></linearGradient></defs>
<path d="M190 60H270L306 246 278 300V358H182V300L154 246Z" fill="url(#ho-v)" stroke="var(--text)" stroke-width="4" stroke-linejoin="round"/>
<g fill="none" stroke="var(--text)" stroke-width="2" stroke-dasharray="5 5" opacity=".55"><path d="M182 100H278M171 160H289M160 216H300"/></g>
<rect x="184" y="322" width="92" height="12" fill="var(--z-metall)"/><rect x="184" y="334" width="92" height="22" fill="var(--z-licht)"/>
<g fill="none" stroke-width="5"><path d="M230 10V52" stroke="var(--z-braun)" marker-end="url(#ho-g)"/>
<path d="M112 300H174" stroke="var(--z-rot)" marker-end="url(#ho-r)"/><path d="M348 300H286" stroke="var(--z-rot)" marker-end="url(#ho-r)"/>
<path d="M280 74H334" stroke="var(--z-blau)" marker-end="url(#ho-b)"/>
<path d="M280 346H334" stroke="var(--z-rot)" marker-end="url(#ho-r)"/><path d="M180 328H126" stroke="var(--z-braun)" marker-end="url(#ho-g)"/></g>
${t(244, 24, 'Koks und Möller')}${t(342, 79, 'Gichtgas')}${t(104, 305, 'Heißluft', 'text-anchor="end"')}${t(356, 305, 'Heißluft')}${t(342, 351, 'Roheisen')}${t(118, 333, 'Schlacke', 'text-anchor="end"')}
${t(312, 134, 'Vorwärmen, 200 °C')}${t(312, 192, 'Reduktion durch CO,')}${t(312, 209, '400 bis 900 °C')}${t(316, 250, 'Kohlung, 1200 °C')}${t(150, 270, 'Schmelzen, 2000 °C', 'text-anchor="end"')}
</svg>`;
