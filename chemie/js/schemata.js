// Eigene Schemazeichnungen. Farben nur über Variablen, damit das dunkle Design mitgeht.
const t = (x, y, s, o = '') => `<text x="${x}" y="${y}" font-size="14" fill="var(--text)" ${o}>${s}</text>`;
const mitte = 'text-anchor="middle"';
const marke = (id, f) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10z" fill="var(--z-${f})"/></marker>`;

export const TREIBHAUS = `<svg viewBox="0 0 360 290" xmlns="http://www.w3.org/2000/svg">
<defs>${marke('th-s', 'gelb')}${marke('th-w', 'rot')}</defs>
<rect width="360" height="290" rx="10" fill="var(--z-himmel)" opacity=".35"/>
<rect y="72" width="360" height="44" fill="var(--z-wasser)" opacity=".45"/>
<rect y="238" width="360" height="52" fill="var(--z-gruen)" opacity=".55"/>
<circle cx="32" cy="32" r="20" fill="var(--z-licht)"/>
<g fill="none" stroke-width="5">
<path d="M42 54 84 230" stroke="var(--z-gelb)" marker-end="url(#th-s)"/>
<path d="M150 232V124" stroke="var(--z-rot)" marker-end="url(#th-w)"/>
<path d="M170 68V14" stroke="var(--z-rot)" stroke-width="4" marker-end="url(#th-w)"/>
<path d="M262 122V230" stroke="var(--z-rot)" marker-end="url(#th-w)"/></g>
${t(60, 32, 'Sonne')}${t(210, 99, 'H₂O, CO₂, CH₄', mitte)}
${t(184, 38, 'ein Teil entweicht')}${t(160, 172, 'Wärme')}${t(160, 190, 'vom Boden')}${t(272, 172, 'zurück')}${t(272, 190, 'zum Boden')}
${t(180, 269, 'Der Boden erwärmt sich', mitte)}</svg>`;

export const HOCHOFEN = `<svg viewBox="82 0 322 372" xmlns="http://www.w3.org/2000/svg">
<defs>${marke('ho-r', 'rot')}${marke('ho-g', 'braun')}${marke('ho-b', 'blau')}
<linearGradient id="ho-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--z-braun)" stop-opacity=".45"/><stop offset=".55" stop-color="var(--z-orange)" stop-opacity=".65"/><stop offset="1" stop-color="var(--z-rot)" stop-opacity=".85"/></linearGradient></defs>
<path d="M190 60H270L306 246 278 300V358H182V300L154 246Z" fill="url(#ho-v)" stroke="var(--text)" stroke-width="4" stroke-linejoin="round"/>
<g fill="none" stroke="var(--text)" stroke-width="2" stroke-dasharray="5 5" opacity=".55"><path d="M182 100H278M171 160H289M160 216H300"/></g>
<rect x="184" y="322" width="92" height="12" fill="var(--z-metall)"/><rect x="184" y="334" width="92" height="22" fill="var(--z-licht)"/>
<g fill="none" stroke-width="5"><path d="M230 10V52" stroke="var(--z-braun)" marker-end="url(#ho-g)"/>
<path d="M112 300H174" stroke="var(--z-rot)" marker-end="url(#ho-r)"/><path d="M348 300H286" stroke="var(--z-rot)" marker-end="url(#ho-r)"/>
<path d="M280 74H334" stroke="var(--z-blau)" marker-end="url(#ho-b)"/>
<path d="M280 346H334" stroke="var(--z-rot)" marker-end="url(#ho-r)"/><path d="M180 328H126" stroke="var(--z-braun)" marker-end="url(#ho-g)"/></g>
${t(242, 24, 'Koks und Möller')}${t(340, 79, 'Gichtgas')}${t(162, 286, 'Heißluft', 'text-anchor="end"')}${t(334, 288, 'Heißluft')}${t(326, 364, 'Roheisen')}${t(174, 352, 'Schlacke', 'text-anchor="end"')}
<g font-weight="600">${t(230, 88, 'Vorwärmen', mitte)}${t(230, 128, 'Reduktion', mitte)}${t(230, 145, 'durch CO', mitte)}${t(230, 193, 'Kohlung', mitte)}${t(230, 246, 'Schmelzen', mitte)}</g>
${t(180, 86, '200 °C', 'text-anchor="end"')}${t(170, 135, '400 bis', 'text-anchor="end"')}${t(166, 151, '900 °C', 'text-anchor="end"')}${t(156, 193, '1200 °C', 'text-anchor="end"')}${t(148, 246, '2000 °C', 'text-anchor="end"')}
</svg>`;
