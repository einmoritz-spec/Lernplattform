/* Rothirsch von April bis Juli: das Geweih wächst noch unter Bast */
"use strict";
module.exports = require("./teile/hirsch.js").hirsch({ name: "Rothirsch mit Bastgeweih", wer: "m", geweih: "bast", grob: !!process.env.GROB });
