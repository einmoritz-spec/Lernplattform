/* Rothirsch im August und September: rotbraun, fertiges Geweih */
"use strict";
module.exports = require("./teile/hirsch.js").hirsch({ name: "Rothirsch", wer: "m", geweih: "fertig", grob: !!process.env.GROB });
