/* braucht: eisvogel */
/* Eisvogel, Weibchen: wie das Männchen, aber der Unterschnabel ist zu großen Teilen orangerot */
{ const m = ARTEN.eisvogel; art("eisvogel-w", { ...m, name: "Eisvogel, Weibchen", schnabel: { ...m.schnabel, farbe: (t, h, z, ob) => ob ? "#23262b" : M("#d2572f", "#2a2522", weich(.62, .86, t)) } }); }
