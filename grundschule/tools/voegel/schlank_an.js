/* Nur für die Werkzeuge: alle geladenen Arten auf die schlanke Fassung umstellen (siehe schlank.js) */
for (const id of Object.keys(ARTEN)) ARTEN[id] = schlankeArt(id, ARTEN[id]);
