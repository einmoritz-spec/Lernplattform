const { fluegel, specht } = require("./_sth");
/* Schwarzer Flügel, großes weißes Schulterfeld in einem Stück, weiße Fleckenreihen nur hinten auf den Schwingen */
module.exports = (alt, kleid, X) => ({
  ...specht(alt),
  schwinge: fluegel(alt, (u, v, g) => {
    const feld = Math.hypot((u - .28) / .19, (v - .74 + (u - .28) * .55) / .19), bank = u > .46 && v < .58 && Math.sin((u - .46) * 84) > .5;
    return feld < 1.2 ? X.M("#1c1d21", "#f0ede4", X.weich(1.15, .9, feld)) : bank && (g === "HS" || g === "AS" || g === "TF") ? "#e9e6dc" : "#1c1d21";
  }),
});
