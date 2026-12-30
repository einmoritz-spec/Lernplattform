/* Rothirsch von Oktober bis März: graubraun mit Brunftmähne */
"use strict";
module.exports = require("./teile/hirsch.js").hirsch({ name: "Rothirsch, Winterfell", wer: "m", winter: 1, geweih: "fertig", grob: !!process.env.GROB });
