/* ==========================================================
   StudyPipe — Welcome Hub model · Acid–Base Titration
   HUB ONLY (loaded by html/index.html before welcome-lab.js and welcome-explorer.js).
   Lessons never load this file: they use the kits `titration-bench` / `titration-zoom` /
   `titration-curves-2d`, whose own tables must agree with the numbers below (they are the
   02-lesson.md story model).

   window.HubTitration = {
     IND            indicator transition table (litmus, mo, mr, pp)
     colourAt(id, pH)    -> { hex, a, name }      colour of the liquid with 2 drops of that indicator
     kind(pH)            -> "acid" | "neutral" | "alkali"
     phStrong(V)         pH of 25.0 cm³ of 0.0800 mol dm⁻³ NaOH after V cm³ of 0.100 mol dm⁻³ HCl
     phWeak(V)           same flask, but the burette holds 0.100 mol dm⁻³ ethanoic acid (Ka 1.8e-5)
     STORY               the numbers every hub widget must reuse (02-lesson.md story model)
   }
   Story numbers: sample 25.0 cm³ of the jerrycan liquid, 0.0800 mol dm⁻³ NaOH (3.20 g dm⁻³),
   standard acid 0.100 mol dm⁻³ HCl, equivalence at 20.00 cm³ of acid (n = 0.00200 mol).
   Classic script, offline. Indicator colours are content (like apparatus colours), not theme colours.
   ========================================================== */
(function () {
  "use strict";

  var STORY = { V_FLASK: 25.0, C_ALKALI: 0.0800, C_ACID: 0.100, V_EQ: 20.00, N_EQ: 0.00200, M_NAOH: 40, KA_ETHANOIC: 1.8e-5, KW: 1e-14 };

  function hex2rgb(h) { return [(h >> 16) & 255, (h >> 8) & 255, h & 255]; }
  function mix(a, b, t) {
    var A = hex2rgb(a), B = hex2rgb(b);
    return ((Math.round(A[0] + (B[0] - A[0]) * t) << 16) | (Math.round(A[1] + (B[1] - A[1]) * t) << 8) | Math.round(A[2] + (B[2] - A[2]) * t));
  }
  function clamp01(x) { return Math.max(0, Math.min(1, x)); }

  /* range = [low, high] of the transition; stops are the colour keys inside it */
  var IND = {
    litmus: { id: "litmus", label: "Litmus", range: [5.0, 8.0] },
    mo: { id: "mo", label: "Methyl orange", range: [3.1, 4.4] },
    mr: { id: "mr", label: "Methyl red", range: [4.4, 6.2] },
    pp: { id: "pp", label: "Phenolphthalein", range: [8.3, 10.0] }
  };

  var WATER = 0xcfe6f1;

  function colourAt(id, pH) {
    var hex, a = 0.5, name;
    if (id === "mo") {
      if (pH <= 3.1) { hex = 0xd8222a; name = "red"; }
      else if (pH < 3.75) { hex = mix(0xd8222a, 0xf2891f, (pH - 3.1) / 0.65); name = "red-orange"; }
      else if (pH < 4.4) { hex = mix(0xf2891f, 0xf4cf1f, (pH - 3.75) / 0.65); name = "orange"; }
      else { hex = 0xf4cf1f; name = "yellow"; }
      a = 0.9;
    } else if (id === "mr") {
      if (pH <= 4.4) { hex = 0xd01f2a; name = "red"; }
      else if (pH < 5.3) { hex = mix(0xd01f2a, 0xee8a24, (pH - 4.4) / 0.9); name = "red-orange"; }
      else if (pH < 6.2) { hex = mix(0xee8a24, 0xf5d12a, (pH - 5.3) / 0.9); name = "orange"; }
      else { hex = 0xf5d12a; name = "yellow"; }
      a = 0.9;
    } else if (id === "litmus") {
      if (pH <= 5.0) { hex = 0xc0302f; name = "red"; }
      else if (pH < 6.5) { hex = mix(0xc0302f, 0x7a4aa5, (pH - 5.0) / 1.5); name = "red-purple"; }
      else if (pH < 8.0) { hex = mix(0x7a4aa5, 0x2f55c8, (pH - 6.5) / 1.5); name = "purple"; }
      else { hex = 0x2f55c8; name = "blue"; }
      a = 0.9;
    } else if (id === "pp") {
      var f = clamp01((pH - 8.3) / 1.7);
      hex = mix(WATER, 0xe2358d, f); a = 0.5 + 0.4 * f;
      name = pH <= 8.3 ? "colourless" : pH < 9.2 ? "faint pink" : "pink";
    } else { hex = WATER; a = 0.5; name = "colourless"; }
    return { hex: hex, a: a, name: name };
  }
  function css(c) { var r = hex2rgb(c.hex); return "rgba(" + r[0] + "," + r[1] + "," + r[2] + "," + (c.id === "pp" || c.a < 1 ? c.a : 1) + ")"; }
  function cssHex(hex) { var r = hex2rgb(hex); return "rgb(" + r[0] + "," + r[1] + "," + r[2] + ")"; }

  function kind(pH) { return pH < 6.5 ? "acid" : pH <= 7.5 ? "neutral" : "alkali"; }

  /* ---- pH from charge balance, solved by bisection on pH (closed form model, qualitative use only) ---- */
  function solvePH(V, weak) {
    var Vt = STORY.V_FLASK + V;
    var Na = STORY.V_FLASK * STORY.C_ALKALI / Vt;            // mol dm⁻³ of Na⁺
    var CA = STORY.C_ACID * V / Vt;                          // total acid (HCl or CH3COOH) in the flask
    function f(pH) {
      var H = Math.pow(10, -pH), OH = STORY.KW / H;
      var A = weak ? CA * STORY.KA_ETHANOIC / (STORY.KA_ETHANOIC + H) : CA;
      return H + Na - OH - A;
    }
    var lo = 0, hi = 14;                                     // f increases with H, i.e. decreases with pH
    for (var i = 0; i < 60; i++) {
      var mid = (lo + hi) / 2;
      if (f(mid) > 0) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  }
  function phStrong(V) { return solvePH(Math.max(0, V), false); }
  function phWeak(V) { return solvePH(Math.max(0, V), true); }

  window.HubTitration = {
    STORY: STORY, IND: IND, WATER: WATER,
    colourAt: colourAt, css: function (id, pH) { var c = colourAt(id, pH); c.id = id; return css(c); },
    cssHex: cssHex, kind: kind, phStrong: phStrong, phWeak: phWeak, mix: mix
  };
})();
