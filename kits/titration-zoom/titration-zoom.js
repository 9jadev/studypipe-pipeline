/* ==========================================================
   StudyPipe Kit: titration-zoom (v1)
   Six 3D concept close-ups for SS2 "Acid–Base Titration" (one per lesson Make Sense zoom).
   Classic script (no modules), 100 % offline, no fetch, no external textures. Needs window.THREE (r160 bundle);
   window.SceneKit is optional (mount the group on stage.rig).

   window.TitrationZoom = { create, model, defaults, modes, presets, makeHighlighter, version }
   TitrationZoom.create(opts) -> THREE.Group g with
     g.group / g.parts / g.userData.parts   named parts of the CURRENT mode (each mesh tagged userData.partId)
     g.tick / g.update / g.userData.update(dt, t)
     g.setState(patch)      { mode, labels, speed, dilute, eye, pair, acid, base, aliquot_cm3, flask_cm3, purity,
                              indicator, mass_g, C_acid, sample, bubble, wet, drops, start_cm3, mixed, reset } -> reading()
     g.setMode(mode)        "ions" | "flask-neck" | "meniscus" | "ratio" | "scale-up" | "parallax"
     g.reading()            counters of the current mode, computed from TitrationZoom.model (never typed text);
                            reading().rows = up to 4 [label, value] tiles for the lesson's .bench-readout
     g.action(name, data)   mix · dilute · addAcid · addBase · reset  (+ drop = addAcid, lift, flush, undilute)
     g.highlight(part)      pulsing emissive highlight (null clears)
     g.viewFor(part)        { target:[x,y,z], dist, pitch, yaw }  camera framing hint (world coords)
     g.pickPart(raycaster)  -> partId | null
     g.triangles()          triangles drawn by the visible mode
     g.on(event, fn)        events: mode, state, done (an animation finished), reset
   Modes
     ions        particle-level beaker: H₃O⁺ + Cl⁻ (acid) | Na⁺ + OH⁻ (alkali) behind a glass partition; Mix lifts it and
                 each H₃O⁺ hands its H⁺ to an OH⁻ (H⁺ + OH⁻ → H₂O); Na⁺ and Cl⁻ stay as spectator salt ions.
     flask-neck  250 cm³ volumetric flask cut away + 25.0 cm³ bulb pipette of stock; Dilute runs the stock in, fills to the
                 mark (concave meniscus on the ring) and spreads the same particles through ten times the volume.
     meniscus    burette scale (18.9–21.1 cm³) under a magnifier, concave meniscus with its dark band, eye-level line,
                 PTFE tap and jet; each drop is 0.05 cm³ of 0.100 mol dm⁻³ HCl into 25.0 cm³ of 0.0800 mol dm⁻³ NaOH;
                 indicator molecules (azo dye / phenolphthalein) switch form with the modelled pH.
     ratio       counted formula units on a white porcelain tile: 1 HCl : 1 NaOH · 1 H₂SO₄ : 2 NaOH · 2 HCl : 1 Na₂CO₃.
     scale-up    25.0 cm³ aliquot lifted from the volumetric flask (same particles per cm³), ×F arrow, purity bar
                 (NaOH against inert matter, by mass).
     parallax    burette at the reading, an eye that moves above / level / below, a straight sight line through the
                 front-printed scale to the meniscus bottom on the axis; air bubble in the jet; wet-wall water film.
   ========================================================== */
(function () {
  "use strict";

  /* ===================================================================
     1. THE CHEMISTRY MODEL (pure functions; the only source of counters)
     =================================================================== */
  var N_A = 6.022e23;
  var STORY = { V_FLASK: 25.0, C_ALKALI: 0.0800, C_ACID: 0.100, V_EQ: 20.00, N_EQ: 0.00200, KW: 1e-14 };
  /* parallax geometry of a 50 cm³ burette (teaching model, see README): internal diameter 1.10 cm, outer radius 0.65 cm,
     eye 30 cm from the tube, eye moved up to 8 cm above or below the meniscus */
  var BURETTE = { ID_cm: 1.10, R_out_cm: 0.65, D_eye_cm: 30, H_eye_cm: 8 };
  BURETTE.L_per_cm3 = 1 / (Math.PI * Math.pow(BURETTE.ID_cm / 2, 2));      // cm of tube per cm³ ≈ 1.052

  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function rd(x, d) { var p = Math.pow(10, d); return Math.round(x * p + (x >= 0 ? 1e-9 : -1e-9)) / p; }
  function sf(x, n) { if (!isFinite(x) || x === 0) return x; var p = Math.pow(10, (n || 3) - 1 - Math.floor(Math.log10(Math.abs(x)))); return Math.round(x * p) / p; }
  function r05(x) { return Math.round(x * 20 + 1e-9) / 20; }
  function fx(x, d) { return (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); }
  function sci(x) { if (!x) return "0"; var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e); var sup = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" }; return m.toFixed(2) + " × 10" + String(e).split("").map(function (c) { return sup[c]; }).join(""); }
  function int(x, d) { x = Math.round(+x); return isFinite(x) ? x : d; }

  /* pH of V_flask cm³ of C_alk NaOH after V cm³ of C_acid HCl (strong/strong), charge balance solved by bisection */
  function phStrong(V, o) {
    o = o || {};
    var Vf = o.V_flask || STORY.V_FLASK, Cb = o.C_alk || STORY.C_ALKALI, Ca = o.C_acid || STORY.C_ACID, Vt = Vf + Math.max(0, V);
    var Na = Vf * Cb / Vt, Cl = Ca * Math.max(0, V) / Vt, lo = 0, hi = 14;
    for (var i = 0; i < 60; i++) {
      var mid = (lo + hi) / 2, H = Math.pow(10, -mid);
      if (H + Na - STORY.KW / H - Cl > 0) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  }
  /* indicator transition table (same as the hub's hub-model.js) and the two coloured forms of each indicator */
  var IND = {
    litmus: { label: "Litmus", range: [5.0, 8.0], acidForm: { hex: 0xc0302f, name: "red" }, baseForm: { hex: 0x2f55c8, name: "blue" } },
    mo: { label: "Methyl orange", range: [3.1, 4.4], acidForm: { hex: 0xd8222a, name: "red" }, baseForm: { hex: 0xf4cf1f, name: "yellow" } },
    mr: { label: "Methyl red", range: [4.4, 6.2], acidForm: { hex: 0xd01f2a, name: "red" }, baseForm: { hex: 0xf5d12a, name: "yellow" } },
    pp: { label: "Phenolphthalein", range: [8.3, 10.0], acidForm: { hex: 0xe6edf1, name: "colourless" }, baseForm: { hex: 0xe2358d, name: "pink" } }
  };
  var WATER = 0xcfe6f1;
  function hex2rgb(h) { return [(h >> 16) & 255, (h >> 8) & 255, h & 255]; }
  function mixHex(a, b, t) {
    var A = hex2rgb(a), B = hex2rgb(b);
    return ((Math.round(A[0] + (B[0] - A[0]) * t) << 16) | (Math.round(A[1] + (B[1] - A[1]) * t) << 8) | Math.round(A[2] + (B[2] - A[2]) * t));
  }
  function colourAt(id, pH) {
    var hex, name;
    if (id === "mo") {
      if (pH <= 3.1) { hex = 0xd8222a; name = "red"; }
      else if (pH < 3.75) { hex = mixHex(0xd8222a, 0xf2891f, (pH - 3.1) / 0.65); name = "red-orange"; }
      else if (pH < 4.4) { hex = mixHex(0xf2891f, 0xf4cf1f, (pH - 3.75) / 0.65); name = "orange"; }
      else { hex = 0xf4cf1f; name = "yellow"; }
    } else if (id === "mr") {
      if (pH <= 4.4) { hex = 0xd01f2a; name = "red"; }
      else if (pH < 5.3) { hex = mixHex(0xd01f2a, 0xee8a24, (pH - 4.4) / 0.9); name = "red-orange"; }
      else if (pH < 6.2) { hex = mixHex(0xee8a24, 0xf5d12a, (pH - 5.3) / 0.9); name = "orange"; }
      else { hex = 0xf5d12a; name = "yellow"; }
    } else if (id === "litmus") {
      if (pH <= 5.0) { hex = 0xc0302f; name = "red"; }
      else if (pH < 6.5) { hex = mixHex(0xc0302f, 0x7a4aa5, (pH - 5.0) / 1.5); name = "red-purple"; }
      else if (pH < 8.0) { hex = mixHex(0x7a4aa5, 0x2f55c8, (pH - 6.5) / 1.5); name = "purple"; }
      else { hex = 0x2f55c8; name = "blue"; }
    } else if (id === "pp") {
      var f = clamp((pH - 8.3) / 1.7, 0, 1);
      hex = mixHex(WATER, 0xe2358d, f); name = pH <= 8.3 ? "colourless" : pH < 9.2 ? "faint pink" : "pink";
    } else { hex = WATER; name = "colourless"; }
    return { hex: hex, name: name };
  }
  /* fraction of indicator molecules in the acid (un-ionised, HIn) form. Model pKin = middle of the transition range
     (MO 3.75, PP 9.15) [VERIFY: literature pKin ≈ 3.5–3.7 for methyl orange and ≈ 9.3–9.4 for phenolphthalein] */
  function acidFormFraction(id, pH) {
    var I = IND[id] || IND.mo, pK = (I.range[0] + I.range[1]) / 2;
    return 1 / (1 + Math.pow(10, pH - pK));
  }

  /* ---------- ions (L01) ---------- */
  function solveIons(p) {
    var A = clamp(int(p.acid, 6), 0, 12), B = clamp(int(p.base, 6), 0, 12), mx = Math.min(A, B);
    var r = clamp(int(p.reacted, 0), 0, mx), H = A - r, OH = B - r;
    var sol = H > 0 && OH > 0 ? "mixing" : H > 0 ? "acidic" : OH > 0 ? "alkaline" : "neutral";
    return {
      mode: "ions", acid: A, base: B, reacted: r, complete: r === mx,
      H_left: H, OH_left: OH, water_formed: r, Na: B, Cl: A, salt_ions: A + B,
      solution: sol, equation: "H⁺ + OH⁻ → H₂O",
      rows: [["H⁺ left", String(H)], ["OH⁻ left", String(OH)], ["Water formed", String(r)], ["Salt ions", String(A + B)]]
    };
  }

  /* ---------- flask-neck (L02) ---------- */
  var SOLUTES = { na2co3: { name: "Na₂CO₃", M: 106, ions: 3, C: 0.200 }, naoh: { name: "NaOH", M: 40, ions: 2, C: 0.400 } };
  function solveFlaskNeck(p) {
    var S = SOLUTES[p.solute] || SOLUTES.na2co3, C0 = p.C_stock != null ? +p.C_stock : S.C;
    var Va = +p.aliquot_cm3 || 25.0, Vf = +p.flask_cm3 || 250, n = C0 * Va / 1000, V = p.dilute ? Vf : Va, C = n / (V / 1000);
    var per = C * S.ions * N_A / 1000, F = Vf / Va;
    return {
      mode: "flask-neck", solute: p.solute || "na2co3", formula: S.name, dilute: !!p.dilute,
      C_stock: C0, aliquot_cm3: Va, flask_cm3: Vf, V_cm3: V, n_mol: sf(n, 3), C: sf(C, 3), factor: rd(F, 2),
      units_shown: p.units_shown, ions_shown: p.units_shown * S.ions,
      ions_per_cm3: sf(per, 3), ions_per_cm3_text: sci(per), mass_g: rd(n * S.M, 3),
      rows: [["Ions per cm³", sci(per)], ["Particles", String(p.units_shown * S.ions) + " (same)"], ["C", fx(sf(C, 3), C < 0.1 ? 4 : 3) + " mol dm⁻³"]]
    };
  }

  /* ---------- meniscus (L03) ---------- */
  function solveMeniscus(p) {
    var ind = IND[p.indicator] ? p.indicator : "mo", drop = p.drop_cm3 || 0.05, d = Math.max(0, int(p.drops, 0));
    var initial = p.initial_cm3 != null ? +p.initial_cm3 : 0.00, start = p.start_cm3 != null ? +p.start_cm3 : 19.80;
    var reading = rd(start + d * drop, 2), titre = rd(reading - initial, 2);
    var Ca = p.C_acid || STORY.C_ACID, Cb = p.C_alk || STORY.C_ALKALI, Vf = p.V_flask || STORY.V_FLASK;
    var pH = phStrong(titre, { V_flask: Vf, C_alk: Cb, C_acid: Ca }), col = colourAt(ind, pH), fA = acidFormFraction(ind, pH);
    var Veq = rd(Cb * Vf / Ca, 2), base0 = colourAt(ind, phStrong(0, { V_flask: Vf, C_alk: Cb, C_acid: Ca }));
    var changed = col.name !== base0.name;
    var n = Ca * titre / 1000;
    return {
      mode: "meniscus", indicator: ind, drops: d, drop_cm3: drop, initial_cm3: initial, reading_cm3: reading, titre_cm3: titre,
      n_acid: sf(n, 3), n_acid_text: n.toFixed(5), pH: rd(pH, 2), colour: col.name, colour_hex: col.hex,
      acid_form_fraction: rd(fA, 3), acid_form: IND[ind].acidForm.name, base_form: IND[ind].baseForm.name,
      equivalence_cm3: Veq, at_equivalence: Math.abs(titre - Veq) < 1e-6, past_equivalence: titre > Veq + 1e-6,
      endpoint_seen: changed,
      rows: [["Reading", fx(reading, 2) + " cm³"], ["Drops", String(d)], ["n(HCl)", n.toFixed(5) + " mol"], ["Colour", col.name]]
    };
  }

  /* ---------- ratio (L04) ---------- */
  var PAIRS = {
    "hcl-naoh": { a: 1, b: 1, acid: "HCl", base: "NaOH", acidSp: "HCl", baseSp: "NaOH", eq: "HCl + NaOH → NaCl + H₂O",
      products: [{ sp: "NaCl", per: 1 }, { sp: "H2O", per: 1 }], def: [4, 4] },
    "h2so4-naoh": { a: 1, b: 2, acid: "H₂SO₄", base: "NaOH", acidSp: "H2SO4", baseSp: "NaOH", eq: "H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O",
      products: [{ sp: "Na2SO4", per: 1 }, { sp: "H2O", per: 2 }], def: [3, 6] },
    "hcl-na2co3": { a: 2, b: 1, acid: "HCl", base: "Na₂CO₃", acidSp: "HCl", baseSp: "Na2CO3", eq: "2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂",
      products: [{ sp: "NaCl", per: 2 }, { sp: "H2O", per: 1 }, { sp: "CO2", per: 1 }], def: [6, 3] }
  };
  function solveRatio(p) {
    var P = PAIRS[p.pair] || PAIRS["hcl-naoh"], key = PAIRS[p.pair] ? p.pair : "hcl-naoh";
    var A = clamp(int(p.acid, P.def[0]), 0, 8), B = clamp(int(p.base, P.def[1]), 0, 8);
    var kmax = Math.min(Math.floor(A / P.a), Math.floor(B / P.b)), k = clamp(int(p.reacted, 0), 0, kmax);
    var aL = A - k * P.a, bL = B - k * P.b, prods = {};
    P.products.forEach(function (q) { prods[q.sp] = q.per * k; });
    var leftover = k < kmax ? "reacting" : aL > 0 && bL > 0 ? "both" : aL > 0 ? "acid" : bL > 0 ? "base" : "none";
    var note = leftover === "both" ? (key === "hcl-na2co3" ? "Left over: " + aL + " HCl + " + bL + " Na₂CO₃ react 1 : 1 to NaHCO₃ + NaCl (not shown)" : "Left over: " + aL + " H₂SO₄ + " + bL + " NaOH react 1 : 1 to NaHSO₄ + H₂O (not shown)") : "";
    return {
      mode: "ratio", pair: key, equation: P.eq, acid: A, base: B, a: P.a, b: P.b, ratio: P.a + " : " + P.b,
      reacted: k, max_reactions: kmax, complete: k === kmax, acid_used: k * P.a, base_used: k * P.b,
      acid_left: aL, base_left: bL, leftover: leftover, products: prods, note: note,
      rows: [[P.acid + " used", String(k * P.a)], [P.base + " used", String(k * P.b)], ["Ratio", P.a + " : " + P.b], ["Left over", aL ? aL + " " + P.acid : bL ? bL + " " + P.base : "none"]]
    };
  }

  /* ---------- scale-up (L05) ---------- */
  var SAMPLES = {
    pellets: { mass_g: 2.00, flask_cm3: 250, aliquot_cm3: 25.0, C_acid: 0.200, purity: 0.900 },
    mixture: { mass_g: 5.00, flask_cm3: 500, aliquot_cm3: 25.0, C_acid: 0.100, purity: 0.320 }
  };
  function solveScaleUp(p) {
    var m = +p.mass_g || 2.00, Vf = +p.flask_cm3 || 250, Va = +p.aliquot_cm3 || 25.0, Ca = +p.C_acid || 0.200, M = 40;
    var pur = clamp(p.purity != null ? +p.purity : 0.9, 0, 1), titre;
    if (p.titre_cm3 != null) titre = rd(+p.titre_cm3, 2);
    else titre = rd((pur * m / M) / (Vf / 1000) * (Va / 1000) / Ca * 1000, 2);   // 1 HCl : 1 NaOH; impurity inert
    var nA = Ca * titre / 1000, nAl = nA, Cf = nAl / (Va / 1000), F = Vf / Va, nF = nAl * F, mF = nF * M, pct = mF / m * 100;
    var per = Cf * 2 * N_A / 1000;
    return {
      mode: "scale-up", mass_g: m, flask_cm3: Vf, aliquot_cm3: Va, C_acid: Ca, purity_set: pur, titre_cm3: titre,
      n_acid: sf(nA, 3), n_aliquot: sf(nAl, 3), C_flask: sf(Cf, 3), C_aliquot: sf(Cf, 3), factor: rd(F, 2),
      n_flask: sf(nF, 3), m_found_g: rd(mF, 2), inert_g: rd(m - mF, 2), percent_found: rd(pct, 1),
      ions_per_cm3: sf(per, 3), ions_per_cm3_text: sci(per),
      rows: [["Per cm³", "same: " + sci(per)], ["Scale factor", "×" + rd(F, 2)], ["NaOH found", fx(mF, 2) + " g"], ["% found", fx(pct, 1) + " %"]]
    };
  }

  /* ---------- parallax (L06) ---------- */
  function parallaxShift(eye) {   // cm³ by which the apparent reading is LOWER than the true one (eye > 0 = above)
    var h = clamp(+eye || 0, -1, 1) * BURETTE.H_eye_cm, d = BURETTE.R_out_cm;
    return (h * d / (BURETTE.D_eye_cm + d)) / BURETTE.L_per_cm3;
  }
  function solveParallax(p) {
    var Ca = p.C_acid || STORY.C_ACID, Cb = p.C_alk || STORY.C_ALKALI, Vf = p.V_flask || STORY.V_FLASK, Cw = p.C_wet || 0.0900;
    var bub = p.bubble ? (p.bubble_cm3 != null ? +p.bubble_cm3 : 0.20) : 0, initial = p.initial_cm3 != null ? +p.initial_cm3 : 0.00;
    var Ceff = p.wet ? Cw : Ca, nB = Cb * Vf / 1000;
    var delivered = nB / Ceff * 1000, titreTrue = delivered + bub, trueR = initial + titreTrue;
    var e = clamp(+p.eye || 0, -1, 1), s = parallaxShift(e), appU = trueR - s, app = r05(appU), trueRead = r05(trueR);
    var err = rd(app - trueRead, 2), pos = Math.abs(e) < 0.08 ? "level" : e > 0 ? "above" : "below";
    var titreRec = rd(app - initial, 2), Ccalc = Ca * (titreTrue - s) / Vf, Cpct = (Ccalc / Cb - 1) * 100;
    var dir = err < 0 ? "low" : err > 0 ? "high" : "none";
    return {
      mode: "parallax", eye: rd(e, 2), position: pos, true_reading: rd(trueR, 3), true_reading_read: trueRead,
      apparent_reading: app, apparent_unrounded: rd(appU, 3), shift_cm3: rd(s, 3), error_cm3: err, direction: dir,
      final_reading_effect: dir === "low" ? "titre too low" : dir === "high" ? "titre too high" : "none",
      initial_reading_effect: dir === "low" ? "titre too high" : dir === "high" ? "titre too low" : "none",
      bubble: !!p.bubble, bubble_cm3: bub, wet: !!p.wet, C_acid_label: Ca, C_acid_effective: Ceff,
      delivered_cm3: rd(delivered, 3), titre_true: rd(titreTrue, 3), titre_recorded: titreRec,
      C_calc: sf(Ccalc, 3), C_true: Cb, C_error_pct: rd(Cpct, 1),
      uncertainty_cm3: 0.10, uncertainty_pct: rd(0.10 / 20.00 * 100, 2),
      rows: [["You read", fx(app, 2) + " cm³"], ["True", fx(trueRead, 2) + " cm³"], ["Error", (err > 0 ? "+" : "") + fx(err, 2) + " cm³"], ["Eye", pos]]
    };
  }

  var MODEL = {
    solveIons: solveIons, solveFlaskNeck: solveFlaskNeck, solveMeniscus: solveMeniscus, solveRatio: solveRatio,
    solveScaleUp: solveScaleUp, solveParallax: solveParallax, phStrong: phStrong, colourAt: colourAt,
    acidFormFraction: acidFormFraction, parallaxShift: parallaxShift, r05: r05,
    IND: IND, PAIRS: PAIRS, SOLUTES: SOLUTES, SAMPLES: SAMPLES, STORY: STORY, BURETTE: BURETTE, N_A: N_A
  };
  var MODES = ["ions", "flask-neck", "meniscus", "ratio", "scale-up", "parallax"];
  var DEFAULTS = {
    ions: { acid: 6, base: 6 },
    "flask-neck": { solute: "na2co3", C_stock: 0.200, aliquot_cm3: 25.0, flask_cm3: 250, dilute: false },
    meniscus: { indicator: "mo", start_cm3: 19.80, initial_cm3: 0.00, drops: 0, C_acid: 0.100 },
    ratio: { pair: "hcl-naoh", acid: 4, base: 4 },
    "scale-up": { sample: "pellets", mass_g: 2.00, flask_cm3: 250, aliquot_cm3: 25.0, C_acid: 0.200, purity: 0.900, titre_cm3: null },
    parallax: { eye: 0, bubble: false, wet: false, bubble_cm3: 0.20 }
  };

  var NS = { model: MODEL, defaults: DEFAULTS, modes: MODES, presets: SAMPLES, version: 1 };
  if (typeof module !== "undefined" && module.exports) module.exports = NS;
  if (typeof window === "undefined") return;
  window.TitrationZoom = NS;
  if (typeof THREE === "undefined") return;

  var V3 = THREE.Vector3, V2 = THREE.Vector2, TAU = Math.PI * 2;

  /* ===================================================================
     2. HELPERS (geometry, procedural textures, labels)
     =================================================================== */
  function rng(seed) { var s = (seed || 1) >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function srgb(tex) {
    if ("colorSpace" in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    else if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    return tex;
  }
  function cnv(w, h) { var c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
  function std(color, rough, extra) {
    var m = new THREE.MeshStandardMaterial({ color: color, roughness: rough == null ? 0.5 : rough, metalness: 0 });
    if (extra) for (var k in extra) { if (k === "emissive") m.emissive = new THREE.Color(extra[k]); else m[k] = extra[k]; }
    return m;
  }
  /* phone-friendly glass: no transmission/refraction, clear-coated, depthWrite off */
  function glass(color, op) {
    return new THREE.MeshPhysicalMaterial({ color: color || 0xe4f2ff, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08,
      transparent: true, opacity: op || 0.22, depthWrite: false, side: THREE.DoubleSide });
  }
  function liquidMat(color, op) { return new THREE.MeshStandardMaterial({ color: color, roughness: 0.15, metalness: 0, transparent: true, opacity: op || 0.35, depthWrite: false, side: THREE.DoubleSide }); }
  function tagPart(obj, key) {
    if (!obj) return obj;
    obj.userData = obj.userData || {}; obj.userData.partId = key;
    if (obj.traverse) obj.traverse(function (c) { c.userData = c.userData || {}; if (!c.userData.partId || c.userData.partId === "_") c.userData.partId = key; });
    return obj;
  }
  function mesh(geo, mat, x, y, z) { var m = new THREE.Mesh(geo, mat); if (x != null) m.position.set(x, y, z); return m; }
  function lathe(profile, segs, phiStart, phiLen) {
    return new THREE.LatheGeometry(profile.map(function (p) { return new V2(Math.max(0, p[0]), p[1]); }), segs || 32, phiStart || 0, phiLen == null ? TAU : phiLen);
  }
  /* offset a closed-at-axis outer profile inwards to get the inner (liquid-side) profile */
  function insetProfile(pts, t) {
    var out = [];
    for (var i = 0; i < pts.length; i++) {
      var a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
      out.push([Math.max(0, pts[i][0] - (dy / L) * t), pts[i][1] + (dx / L) * t]);
    }
    out[0][0] = 0;
    return out;
  }
  /* radius of a profile (monotonic in y over the region asked) at height y */
  function radiusAt(pts, y) {
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i];
      if ((y >= a[1] && y <= b[1]) || (y <= a[1] && y >= b[1])) { var t = (y - a[1]) / ((b[1] - a[1]) || 1e-9); return a[0] + (b[0] - a[0]) * t; }
    }
    return 0;
  }
  /* liquid solid of revolution: inner profile below `level`, closed by a concave meniscus cup */
  function liquidProfile(inner, level, cupDepth) {
    var out = [], last = null;
    for (var i = 0; i < inner.length; i++) {
      var p = inner[i];
      if (p[1] <= level) { out.push([p[0], p[1]]); last = p; }
      else { if (last) { var t = (level - last[1]) / ((p[1] - last[1]) || 1e-9); out.push([last[0] + (p[0] - last[0]) * t, level]); } break; }
    }
    var r = out.length ? out[out.length - 1][0] : 0, dep = cupDepth == null ? Math.min(0.05, r * 0.35) : cupDepth;
    for (var k = 1; k <= 10; k++) { var u = 1 - k / 10, x = r * u; out.push([x, level - dep * (1 - u * u)]); }
    return out;
  }
  /* merge primitive geometries into one vertex-coloured BufferGeometry: list of { geo, color, pos:[x,y,z], rot:[x,y,z], scale } */
  var _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
  function merged(list) {
    var P = [], N = [], C = [];
    list.forEach(function (it) {
      var g = it.geo.index ? it.geo.toNonIndexed() : it.geo.clone();
      _e.set(it.rot ? it.rot[0] : 0, it.rot ? it.rot[1] : 0, it.rot ? it.rot[2] : 0);
      var s = it.scale || 1, sv = Array.isArray(s) ? new V3(s[0], s[1], s[2]) : new V3(s, s, s);
      _m4.compose(new V3(it.pos[0], it.pos[1], it.pos[2]), _q.setFromEuler(_e), sv);
      g.applyMatrix4(_m4);
      if (!g.attributes.normal) g.computeVertexNormals();
      var col = new THREE.Color(it.color), pa = g.attributes.position, na = g.attributes.normal;
      for (var i = 0; i < pa.count; i++) {
        P.push(pa.getX(i), pa.getY(i), pa.getZ(i)); N.push(na.getX(i), na.getY(i), na.getZ(i)); C.push(col.r, col.g, col.b);
      }
      g.dispose();
    });
    var out = new THREE.BufferGeometry();
    out.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
    out.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
    out.setAttribute("color", new THREE.Float32BufferAttribute(C, 3));
    out.computeBoundingSphere();
    return out;
  }
  var _up = new V3(0, 1, 0), _dir = new V3();
  function between(m, p1, p2) {
    _dir.subVectors(p2, p1); var len = _dir.length();
    m.position.addVectors(p1, p2).multiplyScalar(0.5); m.scale.set(1, Math.max(1e-4, len), 1);
    if (len > 1e-5) m.quaternion.setFromUnitVectors(_up, _dir.divideScalar(len));
    return m;
  }
  function bondItem(a, b, r, color) {   // a cylinder item between two atom centres, for merged()
    var A = new V3(a[0], a[1], a[2]), B = new V3(b[0], b[1], b[2]), d = new V3().subVectors(B, A), L = d.length();
    var q = new THREE.Quaternion().setFromUnitVectors(_up, d.clone().normalize()), e = new THREE.Euler().setFromQuaternion(q);
    var mid = A.clone().add(B).multiplyScalar(0.5);
    return { geo: new THREE.CylinderGeometry(r, r, L, 8, 1, true), color: color, pos: [mid.x, mid.y, mid.z], rot: [e.x, e.y, e.z] };
  }

  /* ---------- procedural textures ---------- */
  var TEX = {};
  function once(key, fn) { return TEX[key] || (TEX[key] = fn()); }
  function porcelainTex() {
    return once("porc", function () {
      var c = cnv(256, 256), x = c.getContext("2d"), R = rng(7);
      x.fillStyle = "#f4f2ec"; x.fillRect(0, 0, 256, 256);
      for (var i = 0; i < 1400; i++) { x.fillStyle = "rgba(" + (R() < 0.5 ? "190,185,175," : "255,255,255,") + (0.05 + R() * 0.08) + ")"; x.fillRect(R() * 256, R() * 256, 1 + R() * 2, 1 + R() * 2); }
      return srgb(new THREE.CanvasTexture(c));
    });
  }
  function scleraTex() {
    return once("sclera", function () {
      var c = cnv(256, 128), x = c.getContext("2d"), R = rng(19);
      x.fillStyle = "#f6f1ea"; x.fillRect(0, 0, 256, 128);
      x.strokeStyle = "rgba(190,60,60,0.35)"; x.lineWidth = 0.8;
      for (var i = 0; i < 26; i++) { var y = R() * 128, xx = R() < 0.5 ? 0 : 256; x.beginPath(); x.moveTo(xx, y); for (var s = 0; s < 6; s++) { xx += (xx < 128 ? 1 : -1) * (6 + R() * 10); y += (R() - 0.5) * 10; x.lineTo(xx, y); } x.stroke(); }
      return srgb(new THREE.CanvasTexture(c));
    });
  }
  function irisTex() {
    return once("iris", function () {
      var c = cnv(256, 256), x = c.getContext("2d"), R = rng(23), g = x.createRadialGradient(128, 128, 20, 128, 128, 128);
      g.addColorStop(0, "#2a1608"); g.addColorStop(0.35, "#6b3a16"); g.addColorStop(0.8, "#4a260c"); g.addColorStop(1, "#1d0f05");
      x.fillStyle = g; x.fillRect(0, 0, 256, 256);
      for (var i = 0; i < 160; i++) { var a = R() * TAU, r0 = 40 + R() * 20, r1 = 90 + R() * 35; x.strokeStyle = "rgba(" + (150 + R() * 60 | 0) + "," + (90 + R() * 40 | 0) + ",40,0.35)"; x.beginPath(); x.moveTo(128 + Math.cos(a) * r0, 128 + Math.sin(a) * r0); x.lineTo(128 + Math.cos(a) * r1, 128 + Math.sin(a) * r1); x.stroke(); }
      x.fillStyle = "#050505"; x.beginPath(); x.arc(128, 128, 40, 0, TAU); x.fill();
      x.fillStyle = "rgba(255,255,255,0.85)"; x.beginPath(); x.arc(100, 98, 11, 0, TAU); x.fill();
      return srgb(new THREE.CanvasTexture(c));
    });
  }
  /* burette scale strip: vLo at the top, readings increase DOWNWARDS; ticks every 0.1 cm³, longer every 0.5, numerals every 1 */
  function scaleTex(vLo, vHi) {
    return once("scale" + vLo + "_" + vHi, function () {
      var W = 256, H = 1024, c = cnv(W, H), x = c.getContext("2d");
      x.clearRect(0, 0, W, H);
      x.fillStyle = "rgba(255,255,255,0.0)"; x.fillRect(0, 0, W, H);
      var n0 = Math.ceil(vLo * 10 - 1e-6), n1 = Math.floor(vHi * 10 + 1e-6);
      x.font = "bold 46px Arial, Helvetica, sans-serif"; x.textBaseline = "middle"; x.fillStyle = "#101820"; x.strokeStyle = "#101820";
      for (var n = n0; n <= n1; n++) {
        var v = n / 10, y = (v - vLo) / (vHi - vLo) * H, major = n % 10 === 0, half = n % 5 === 0;
        x.lineWidth = major ? 5 : half ? 4 : 3;
        x.beginPath(); x.moveTo(18, y); x.lineTo(major ? 150 : half ? 120 : 92, y); x.stroke();
        if (major) x.fillText(String(Math.round(v)), 160, y);
      }
      var t = srgb(new THREE.CanvasTexture(c)); t.anisotropy = 4; return t;
    });
  }
  function labelTex(text, color) {
    var c = cnv(512, 96), x = c.getContext("2d");
    x.font = "600 44px Arial, Helvetica, sans-serif";
    var w = Math.min(500, x.measureText(text).width + 36);
    x.fillStyle = "rgba(12,18,26,0.78)";
    var r = 20, x0 = (512 - w) / 2; x.beginPath(); x.moveTo(x0 + r, 8); x.lineTo(x0 + w - r, 8); x.quadraticCurveTo(x0 + w, 8, x0 + w, 8 + r); x.lineTo(x0 + w, 88 - r); x.quadraticCurveTo(x0 + w, 88, x0 + w - r, 88); x.lineTo(x0 + r, 88); x.quadraticCurveTo(x0, 88, x0, 88 - r); x.lineTo(x0, 8 + r); x.quadraticCurveTo(x0, 8, x0 + r, 8); x.fill();
    x.fillStyle = color || "#ffffff"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, 256, 50);
    return { tex: srgb(new THREE.CanvasTexture(c)), w: w };
  }
  function makeLabel(text, color, size) {
    var L = labelTex(text, color), mat = new THREE.SpriteMaterial({ map: L.tex, transparent: true, depthTest: false, depthWrite: false });
    var sp = new THREE.Sprite(mat); sp.renderOrder = 30; sp.userData.isLabel = true; sp.userData.partId = "label";
    var s = size || 0.32; sp.scale.set(s * 512 / 96, s, 1);
    sp.userData.setText = function (t) { var N = labelTex(t, color); sp.material.map.dispose(); sp.material.map = N.tex; sp.material.needsUpdate = true; };
    return sp;
  }

  /* ---------- particles (vertex-coloured formula units, drawn with InstancedMesh) ---------- */
  var CPK = { H: 0xf4f4f4, O: 0xe0343c, Cl: 0x3cc44c, Na: 0x8d5bd8, S: 0xf0c419, C: 0x3b3b3b, bond: 0xb9c2cc, plus: 0xffc23d, minus: 0x35c8ff };
  var SPECIES = {};
  function atom(el, r, pos) { return { geo: new THREE.SphereGeometry(r, 14, 10), color: CPK[el], pos: pos }; }
  function glyph(sign, pos, n) {   // 3D charge glyph: + is a jack (reads + from any side), − a flat cross (reads − from the front)
    var out = [], s = 0.15, t = 0.04;
    for (var k = 0; k < (n || 1); k++) {
      var p = [pos[0], pos[1] + 0.03 + k * 0.08, pos[2]];
      out.push({ geo: new THREE.BoxGeometry(s, t, t), color: CPK[sign === "+" ? "plus" : "minus"], pos: p });
      out.push({ geo: new THREE.BoxGeometry(t, t, s), color: CPK[sign === "+" ? "plus" : "minus"], pos: p });
      if (sign === "+") out.push({ geo: new THREE.BoxGeometry(t, s, t), color: CPK.plus, pos: p });
    }
    return out;
  }
  function species(name) {
    if (SPECIES[name]) return SPECIES[name];
    var L = [], B = 0.026, a = 104.5 * Math.PI / 180;
    if (name === "H3O") {   // trigonal pyramid
      L.push(atom("O", 0.115, [0, 0, 0]));
      for (var i = 0; i < 3; i++) { var th = i * TAU / 3, hp = [Math.cos(th) * 0.16, -0.06, Math.sin(th) * 0.16]; L.push(atom("H", 0.066, hp)); L.push(bondItem([0, 0, 0], hp, B, CPK.bond)); }
      L = L.concat(glyph("+", [0, 0.22, 0]));
    } else if (name === "OH") {
      L.push(atom("O", 0.12, [0, 0, 0]), atom("H", 0.068, [0.17, 0.02, 0]), bondItem([0, 0, 0], [0.17, 0.02, 0], B, CPK.bond));
      L = L.concat(glyph("-", [0, 0.22, 0]));
    } else if (name === "Cl") { L.push(atom("Cl", 0.17, [0, 0, 0])); L = L.concat(glyph("-", [0, 0.27, 0])); }
    else if (name === "Na") { L.push(atom("Na", 0.11, [0, 0, 0])); L = L.concat(glyph("+", [0, 0.2, 0])); }
    else if (name === "CO3") {
      L.push(atom("C", 0.085, [0, 0, 0]));
      for (var j = 0; j < 3; j++) { var t3 = j * TAU / 3 + Math.PI / 2, op = [Math.cos(t3) * 0.17, Math.sin(t3) * 0.17, 0]; L.push(atom("O", 0.1, op)); L.push(bondItem([0, 0, 0], op, B, CPK.bond)); }
      L = L.concat(glyph("-", [0, 0.33, 0], 2));
    } else if (name === "H2O" || name === "H2Onew") {
      var hp1 = [Math.sin(a / 2) * 0.15, -Math.cos(a / 2) * 0.15, 0], hp2 = [-hp1[0], hp1[1], 0];
      L.push(atom("O", 0.115, [0, 0, 0]), atom("H", 0.066, hp1), atom("H", 0.066, hp2), bondItem([0, 0, 0], hp1, B, CPK.bond), bondItem([0, 0, 0], hp2, B, CPK.bond));
    } else if (name === "HCl") {
      L.push(atom("H", 0.068, [-0.2, 0, 0]), atom("Cl", 0.16, [0.03, 0, 0]), bondItem([-0.2, 0, 0], [0.03, 0, 0], B, CPK.bond));
    } else if (name === "NaOH") {   // ionic formula unit: Na⁺ beside OH⁻ (no bond drawn)
      L.push(atom("Na", 0.11, [-0.2, 0, 0]), atom("O", 0.12, [0.04, 0, 0]), atom("H", 0.068, [0.2, 0.03, 0]), bondItem([0.04, 0, 0], [0.2, 0.03, 0], B, CPK.bond));
    } else if (name === "H2SO4") {
      L.push(atom("S", 0.12, [0, 0, 0]));
      var tet = [[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]];
      tet.forEach(function (v, k) {
        var s = 0.19 / Math.sqrt(3), op = [v[0] * s, v[1] * s, v[2] * s]; L.push(atom("O", 0.1, op)); L.push(bondItem([0, 0, 0], op, B, CPK.bond));
        if (k < 2) { var hp = [op[0] * 1.75, op[1] * 1.75, op[2] * 1.75]; L.push(atom("H", 0.06, hp)); L.push(bondItem(op, hp, B, CPK.bond)); }
      });
    } else if (name === "Na2CO3") {
      L.push(atom("C", 0.085, [0, 0, 0]));
      for (var c3 = 0; c3 < 3; c3++) { var t4 = c3 * TAU / 3 + Math.PI / 2, op2 = [Math.cos(t4) * 0.17, Math.sin(t4) * 0.17, 0]; L.push(atom("O", 0.1, op2)); L.push(bondItem([0, 0, 0], op2, B, CPK.bond)); }
      L.push(atom("Na", 0.11, [0.3, -0.16, 0]), atom("Na", 0.11, [-0.3, -0.16, 0]));
    } else if (name === "NaCl") { L.push(atom("Na", 0.11, [-0.13, 0, 0]), atom("Cl", 0.16, [0.12, 0, 0])); }
    else if (name === "Na2SO4") {
      L.push(atom("S", 0.12, [0, 0, 0]));
      [[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]].forEach(function (v) { var s = 0.19 / Math.sqrt(3), op = [v[0] * s, v[1] * s, v[2] * s]; L.push(atom("O", 0.1, op)); L.push(bondItem([0, 0, 0], op, B, CPK.bond)); });
      L.push(atom("Na", 0.11, [0.32, 0, 0]), atom("Na", 0.11, [-0.32, 0, 0]));
    } else if (name === "CO2") {
      L.push(atom("C", 0.09, [0, 0, 0]), atom("O", 0.1, [0.17, 0, 0]), atom("O", 0.1, [-0.17, 0, 0]), bondItem([-0.17, 0, 0], [0.17, 0, 0], B * 1.4, CPK.bond));
    } else if (name === "dye") {   // indicator molecule: two aromatic rings joined by an –N=N– bridge (base colour white; tinted per instance)
      [-0.17, 0.17].forEach(function (x0) { L.push({ geo: new THREE.TorusGeometry(0.09, 0.03, 6, 6), color: 0xffffff, pos: [x0, 0, 0] }); L.push({ geo: new THREE.CylinderGeometry(0.075, 0.075, 0.03, 6), color: 0xffffff, pos: [x0, 0, 0], rot: [Math.PI / 2, 0, 0] }); });
      L.push(bondItem([-0.08, 0, 0], [0.08, 0, 0], 0.028, 0xffffff), { geo: new THREE.SphereGeometry(0.045, 8, 6), color: 0xffffff, pos: [-0.03, 0.02, 0] }, { geo: new THREE.SphereGeometry(0.045, 8, 6), color: 0xffffff, pos: [0.03, -0.02, 0] });
    }
    var geo = merged(L);
    var bb = new THREE.Box3().setFromBufferAttribute(geo.attributes.position);
    geo.userData = { box: bb };
    return (SPECIES[name] = geo);
  }
  /* an InstancedMesh pool for one species, with an invisible proxy box so Box3/rect() of the part is meaningful */
  function pool(parent, name, max, partId, emissive, scaleK) {
    var SK = scaleK || 1;
    var mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.05, emissive: emissive || 0x000000, emissiveIntensity: emissive ? 0.45 : 0 });
    var im = new THREE.InstancedMesh(species(name), mat, max);
    im.count = 0; im.frustumCulled = false; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    var wrap = new THREE.Group(); wrap.add(im);
    var proxy = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ visible: false })); proxy.userData.proxy = true; wrap.add(proxy);
    parent.add(wrap); tagPart(wrap, partId);
    var box = new THREE.Box3(), tmp = new V3();
    return {
      im: im, wrap: wrap, proxy: proxy, max: max,
      set: function (list) {   // list of { p:V3, q:Quaternion, s }
        var n = Math.min(max, list.length); im.count = n; box.makeEmpty();
        for (var i = 0; i < n; i++) { var it = list[i]; _m4.compose(it.p, it.q, tmp.set(it.s * SK, it.s * SK, it.s * SK)); im.setMatrixAt(i, _m4); box.expandByPoint(it.p); }
        im.instanceMatrix.needsUpdate = true;
        if (n) { box.getCenter(proxy.position); box.getSize(tmp); proxy.scale.set(Math.max(0.2, tmp.x + 0.3), Math.max(0.2, tmp.y + 0.3), Math.max(0.2, tmp.z + 0.3)); proxy.visible = true; }
        else { proxy.scale.set(1e-3, 1e-3, 1e-3); }
        wrap.visible = n > 0 || true;
      }
    };
  }
  /* particle object helpers */
  function P(sp, pos, R) { return { sp: sp, p: pos.clone(), v: new V3(), q: new THREE.Quaternion().setFromEuler(new THREE.Euler((R() - 0.5) * 0.5, R() * TAU, (R() - 0.5) * 0.5)), w: new V3(R() - 0.5, R() - 0.5, R() - 0.5).normalize(), ws: 0.4 + R() * 0.8, s: 1, tgt: null }; }
  var _qd = new THREE.Quaternion();
  function spin(it, dt, k) { _qd.setFromAxisAngle(it.w, it.ws * dt * (k || 1)); it.q.premultiply(_qd); }
  function uprightSpin(it, dt) { _qd.setFromAxisAngle(_up, it.ws * dt * 0.6); it.q.premultiply(_qd); }

  /* ---------- apparatus builders (LatheGeometry glassware) ---------- */
  /* 250 cm³ volumetric flask: flat-bottomed pear bulb, long narrow neck, engraved ring mark, ground-glass lip */
  function volFlaskProfile(R0, neckR, neckTop) {
    var pts = [[0, 0], [R0 * 0.55, 0], [R0 * 0.6, 0.012]];
    for (var i = 0; i <= 20; i++) { var th = 0.62 + i / 20 * (Math.PI - 0.62 - Math.asin(neckR / R0) * 0.9); pts.push([R0 * Math.sin(th), R0 * (1 - Math.cos(th)) * 0.97 + 0.02]); }
    var yN = pts[pts.length - 1][1] + 0.08;
    pts.push([neckR * 1.08, yN - 0.03], [neckR, yN + 0.06], [neckR, neckTop - 0.12], [neckR * 1.06, neckTop - 0.06], [neckR * 1.3, neckTop - 0.02], [neckR * 1.3, neckTop]);
    return pts;
  }
  function buildVolFlask(o) {
    o = o || {};
    var R0 = o.R || 1.0, nr = o.neckR || 0.17, top = o.top || 4.3, cut = o.cut;
    var outer = volFlaskProfile(R0, nr, top), inner = insetProfile(outer, 0.03);
    var phi0 = cut ? 0.95 : 0, phiL = cut ? TAU - 1.9 : TAU;
    var g = new THREE.Group();
    var gl = mesh(lathe(outer, 48, phi0, phiL), glass(0xe4f2ff, 0.2)); gl.renderOrder = 2; g.add(gl);
    var rim = mesh(lathe(inner, 48, phi0, phiL), glass(0xffffff, 0.1)); rim.renderOrder = 2; g.add(rim);
    if (cut) {   // polished cut faces of the glass wall where the window is cut
      [phi0, phi0 + phiL].forEach(function (ph) {
        var shp = new THREE.Shape(); shp.moveTo(outer[0][0], outer[0][1]);
        outer.forEach(function (p) { shp.lineTo(p[0], p[1]); });
        for (var i = inner.length - 1; i >= 0; i--) shp.lineTo(inner[i][0], inner[i][1]);
        var face = mesh(new THREE.ShapeGeometry(shp, 2), new THREE.MeshStandardMaterial({ color: 0x9fd2e6, roughness: 0.2, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }));
        face.rotation.y = ph - Math.PI / 2; g.add(face);
      });
    }
    var markY = o.markY || top - 1.0;
    var mark = mesh(new THREE.TorusGeometry(nr + 0.004, 0.009, 6, 48), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, emissive: 0x333333 }));
    mark.rotation.x = Math.PI / 2; mark.position.y = markY; g.add(mark);
    var stopper = new THREE.Group();
    var st = mesh(lathe([[0, 0], [nr * 1.0, 0], [nr * 1.12, 0.14], [nr * 1.25, 0.16], [nr * 1.6, 0.2], [nr * 1.6, 0.3], [nr * 0.9, 0.36], [0, 0.37]], 32), glass(0xf2f8ff, 0.4));
    stopper.add(st); stopper.position.y = top - 0.12; g.add(stopper);
    return { group: g, outer: outer, inner: inner, markY: markY, neckR: nr, top: top, phi0: phi0, phiL: phiL, mark: mark, stopper: stopper,
      bulbTop: outer[outer.length - 6][1], glassMesh: gl };
  }
  /* 25.0 cm³ bulb pipette: fine tip, lower stem, cylindrical-ellipsoid bulb, upper stem with one ring mark */
  function buildPipette(o) {
    o = o || {};
    var bR = o.bulbR || 0.26, bH = o.bulbH || 0.9, y0 = 0, stemR = 0.05;
    var pts = [[0.012, 0], [0.02, 0.02], [stemR, 0.45], [stemR, 1.05]];
    for (var i = 0; i <= 16; i++) { var t = i / 16, a = -Math.PI / 2 + t * Math.PI; pts.push([stemR + (bR - stemR) * Math.cos(a), 1.05 + bH / 2 + Math.sin(a) * bH / 2]); }
    pts.push([stemR, 1.05 + bH + 0.02], [stemR, 1.05 + bH + 1.6]);
    var g = new THREE.Group();
    var gl = mesh(lathe(pts, 32), glass(0xe8f6ff, 0.26)); gl.renderOrder = 2; g.add(gl);
    var markY = 1.05 + bH + 1.1;
    var mark = mesh(new THREE.TorusGeometry(stemR + 0.003, 0.007, 6, 32), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x333333 }));
    mark.rotation.x = Math.PI / 2; mark.position.y = markY; g.add(mark);
    var inner = insetProfile(pts, 0.012);
    return { group: g, outer: pts, inner: inner, markY: markY, bulbC: 1.05 + bH / 2, bulbR: bR, bulbH: bH, y0: y0 };
  }
  /* 250 cm³ conical (Erlenmeyer) flask */
  function conicalProfile(s) {
    s = s || 1;
    return [[0, 0], [0.62, 0], [0.68, 0.03], [0.7, 0.08], [0.24, 1.0], [0.2, 1.12], [0.2, 1.34], [0.23, 1.37], [0.23, 1.4]].map(function (p) { return [p[0] * s, p[1] * s]; });
  }
  function buildConical(s, liquidHex) {
    var outer = conicalProfile(s), inner = insetProfile(outer, 0.02 * s), g = new THREE.Group();
    var gl = mesh(lathe(outer, 40), glass(0xe4f2ff, 0.22)); gl.renderOrder = 2; g.add(gl);
    var liq = mesh(lathe(liquidProfile(inner, 0.32 * s, 0.01), 40), liquidMat(liquidHex || WATER, 0.7)); liq.renderOrder = 1; g.add(liq);
    return { group: g, liquid: liq, inner: inner };
  }
  /* burette section with front-printed scale (vLo..vHi), liquid below a concave meniscus, tap and jet below a break */
  function buildBurette(o) {
    var vLo = o.vLo, vHi = o.vHi, k = o.k || 1.2, yT = o.yTop || 3.6, rO = 0.3, rI = 0.255, H = (vHi - vLo) * k, yB = yT - H;
    var g = new THREE.Group(), parts = {};
    function yOf(v) { return yT - (v - vLo) * k; }
    var tubeTop = yT + 0.25, tubeBot = yB - 0.25;
    var tube = mesh(new THREE.CylinderGeometry(rO, rO, tubeTop - tubeBot, 40, 1, true), glass(0xe4f2ff, 0.2)); tube.position.y = (tubeTop + tubeBot) / 2; tube.renderOrder = 3;
    var tubeIn = mesh(new THREE.CylinderGeometry(rI, rI, tubeTop - tubeBot, 40, 1, true), glass(0xffffff, 0.08)); tubeIn.position.copy(tube.position); tubeIn.renderOrder = 3;
    var bur = new THREE.Group(); bur.add(tube, tubeIn);
    [tubeTop, tubeBot].forEach(function (y) { var r = mesh(new THREE.RingGeometry(rI, rO, 40), new THREE.MeshStandardMaterial({ color: 0xbfe2f0, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.position.y = y; bur.add(r); });
    g.add(bur); parts.burette = bur;
    var sc = mesh(new THREE.CylinderGeometry(rO + 0.003, rO + 0.003, H, 24, 1, true, -0.62, 1.24), new THREE.MeshBasicMaterial({ map: scaleTex(vLo, vHi), transparent: true, depthWrite: false, side: THREE.FrontSide }));
    sc.position.y = (yT + yB) / 2; sc.renderOrder = 6; g.add(sc); parts.scale = sc;
    var liqMat = liquidMat(0xd9eef7, 0.42);
    var col = mesh(new THREE.CylinderGeometry(rI - 0.004, rI - 0.004, 1, 32, 1, true), liqMat); col.renderOrder = 1; g.add(col);
    /* meniscus: concave lathe cup, darker band near its bottom (read the bottom of the curve) */
    var dep = 0.07, cupPts = [];
    for (var i = 0; i <= 14; i++) { var u = i / 14; cupPts.push([(rI - 0.004) * u, -dep * (1 - u * u)]); }
    var cupGeo = lathe(cupPts, 40), cc = [], pa = cupGeo.attributes.position;
    for (var j = 0; j < pa.count; j++) { var rr2 = Math.hypot(pa.getX(j), pa.getZ(j)) / rI, tone = 0.25 + 0.6 * Math.pow(rr2, 1.5); cc.push(0.85 * tone, 0.92 * tone, 0.98 * tone); }
    cupGeo.setAttribute("color", new THREE.Float32BufferAttribute(cc, 3));
    var men = mesh(cupGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.2, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }));
    men.renderOrder = 2;
    var band = mesh(new THREE.TorusGeometry(rI * 0.55, 0.018, 6, 40), new THREE.MeshStandardMaterial({ color: 0x1d2730, roughness: 0.5, transparent: true, opacity: 0.55, depthWrite: false }));
    band.rotation.x = Math.PI / 2; band.position.y = -dep * 0.62; band.renderOrder = 2;
    var menG = new THREE.Group(); menG.add(men, band); g.add(menG); parts.meniscus = menG;
    /* break marks below the window, then tap and jet */
    var brk = new THREE.Group(), yb = tubeBot - 0.12;
    [0, 0.09].forEach(function (d) { var r = mesh(new THREE.TorusGeometry(rO + 0.02, 0.012, 6, 40), new THREE.MeshStandardMaterial({ color: 0x7f8a94, roughness: 0.5 })); r.rotation.set(Math.PI / 2 + 0.25, 0, 0); r.position.y = yb - d; brk.add(r); });
    g.add(brk);
    var yTap = yb - 0.55, low = new THREE.Group();
    var stem = mesh(lathe([[0, -0.02], [0.11, -0.02], [0.11, 0.2], [rO, 0.36], [rO, 0.46], [0, 0.46]], 32), glass(0xe4f2ff, 0.25)); stem.position.y = yTap; stem.renderOrder = 3; low.add(stem);
    var stemLiq = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.4, 16), liqMat); stemLiq.position.y = yTap + 0.2; low.add(stemLiq);
    /* PTFE tap: horizontal barrel through a glass boss, turning key */
    var tap = new THREE.Group(); tap.position.y = yTap - 0.12;
    var boss = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.42, 24), glass(0xe4f2ff, 0.32)); boss.rotation.z = Math.PI / 2; tap.add(boss);
    var barrel = mesh(lathe([[0, -0.3], [0.1, -0.3], [0.12, -0.26], [0.14, 0.22], [0.13, 0.26], [0, 0.26]], 24), std(0xf3f3ee, 0.55)); barrel.rotation.z = Math.PI / 2; tap.add(barrel);
    var key = new THREE.Group(); key.position.x = 0.32;
    var keyShape = new THREE.Shape(); keyShape.moveTo(-0.05, -0.2); keyShape.quadraticCurveTo(0.12, -0.24, 0.1, 0); keyShape.quadraticCurveTo(0.12, 0.24, -0.05, 0.2); keyShape.lineTo(-0.05, -0.2);
    var kg = new THREE.ExtrudeGeometry(keyShape, { depth: 0.05, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 12 }); kg.translate(0, 0, -0.025); kg.rotateY(Math.PI / 2);
    key.add(mesh(kg, std(0xf3f3ee, 0.5))); tap.add(key); low.add(tap); parts.tap = tap; parts.tapKey = key;
    /* jet: glass taper ending in a fine tip */
    var jetTop = yTap - 0.2, jetPts = [[0, 0], [0.025, 0], [0.03, 0.04], [0.06, 0.5], [0.09, 0.62], [0.09, 0.72], [0, 0.72]];
    var jet = mesh(lathe(jetPts, 24), glass(0xe4f2ff, 0.3)); jet.position.y = jetTop - 0.72; jet.renderOrder = 3; low.add(jet);
    var jetLiq = mesh(lathe([[0, 0.02], [0.016, 0.02], [0.045, 0.5], [0.06, 0.7], [0, 0.7]], 16), liqMat); jetLiq.position.y = jetTop - 0.72; low.add(jetLiq);
    g.add(low); parts.jet = jet; parts.jetLiquid = jetLiq;
    var tipY = jetTop - 0.72;
    function setLevel(v) {
      var y = yOf(v), bottom = tubeBot - 0.02;
      col.scale.y = Math.max(0.001, y - bottom); col.position.y = (y + bottom) / 2;
      menG.position.y = y; return y;
    }
    function setLiquidColour(hex, op) { liqMat.color.setHex(hex); if (op) liqMat.opacity = op; }
    return { group: g, parts: parts, yOf: yOf, setLevel: setLevel, setLiquidColour: setLiquidColour, tipY: tipY, rO: rO, rI: rI, yTop: yT, yBot: yB, k: k, vLo: vLo, vHi: vHi, tubeBot: tubeBot, tubeTop: tubeTop, liqMat: liqMat, stemY: yTap };
  }
  /* falling drop: teardrop lathe that swells, necks and falls */
  function teardrop(mat) {
    var pts = [];
    for (var i = 0; i <= 16; i++) { var t = i / 16, a = t * Math.PI; pts.push([Math.sin(a) * (0.5 + 0.5 * Math.sin(a * 0.5)) * 0.5, -Math.cos(a) * 0.5 - 0.5]); }
    pts[pts.length - 1][0] = 0;
    return mesh(lathe(pts, 16), mat);
  }
  /* magnifier: ebonite rim, convex lens, turned handle */
  function buildLens(r) {
    var g = new THREE.Group();
    var rim = mesh(new THREE.TorusGeometry(r, 0.035, 10, 48), std(0x1a1d22, 0.35)); g.add(rim);
    var lensPts = []; for (var i = 0; i <= 12; i++) { var u = i / 12; lensPts.push([r * u, 0.03 * (1 - u * u)]); }
    var lens = mesh(lathe(lensPts, 40), new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, roughness: 0.02, clearcoat: 1, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide }));
    lens.rotation.x = Math.PI / 2; g.add(lens);
    var lens2 = lens.clone(); lens2.rotation.x = -Math.PI / 2; g.add(lens2);
    var handle = mesh(lathe([[0, 0], [0.045, 0], [0.05, 0.1], [0.04, 0.16], [0.055, 0.6], [0.05, 0.72], [0, 0.74]], 20), std(0x3a2416, 0.45));
    handle.position.set(r * 0.72, -r * 0.72, 0); handle.rotation.z = Math.PI * 0.75; g.add(handle);
    return g;
  }
  /* stylised human eye: veined sclera, textured iris, pupil, clear cornea, skin eyelids */
  function buildEye() {
    var g = new THREE.Group(), inner = new THREE.Group(); g.add(inner);
    inner.add(mesh(new THREE.SphereGeometry(0.2, 32, 20), new THREE.MeshStandardMaterial({ map: scleraTex(), roughness: 0.3 })));
    var iris = mesh(new THREE.CircleGeometry(0.095, 32), new THREE.MeshStandardMaterial({ map: irisTex(), roughness: 0.4 })); iris.position.z = 0.178; inner.add(iris);
    var cornea = mesh(new THREE.SphereGeometry(0.11, 24, 12, 0, TAU, 0, 0.9), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0, clearcoat: 1, transparent: true, opacity: 0.18, depthWrite: false }));
    cornea.rotation.x = Math.PI / 2; cornea.position.z = 0.13; inner.add(cornea);
    var skin = std(0x6b4128, 0.6);
    var lidU = mesh(new THREE.SphereGeometry(0.215, 32, 12, 0, TAU, 0, 0.95), skin); lidU.rotation.x = -0.35; inner.add(lidU);
    var lidL = mesh(new THREE.SphereGeometry(0.212, 32, 10, 0, TAU, Math.PI - 0.8, 0.8), skin); lidL.rotation.x = 0.3; inner.add(lidL);
    var brow = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new V3(-0.2, 0.25, 0.05), new V3(0, 0.31, 0.12), new V3(0.2, 0.26, 0.04)]), 16, 0.03, 8), std(0x1a120c, 0.9));
    inner.add(brow);
    return g;
  }
  function arrowMesh(curve, r, mat) {
    var g = new THREE.Group();
    g.add(mesh(new THREE.TubeGeometry(curve, 40, r, 8, false), mat));
    var end = curve.getPoint(1), tan = curve.getTangent(1).normalize();
    var head = mesh(new THREE.ConeGeometry(r * 3, r * 7, 16), mat);
    head.position.copy(end).addScaledVector(tan, r * 2.5); head.quaternion.setFromUnitVectors(_up, tan); g.add(head);
    return g;
  }
  function randomInProfile(inner, yMin, yMax, R, margin, uniform) {
    var maxR = 0; inner.forEach(function (p) { if (p[1] >= yMin && p[1] <= yMax) maxR = Math.max(maxR, p[0]); });
    for (var tries = 0; tries < 400; tries++) {
      var y = yMin + R() * (yMax - yMin), r = radiusAt(inner, y) - margin; if (r <= 0) continue;
      var x = (R() * 2 - 1) * maxR, z = (R() * 2 - 1) * maxR;
      if (x * x + z * z <= r * r) return new V3(x, y, z);
    }
    return new V3(0, (yMin + yMax) / 2, 0);
  }

  /* ===================================================================
     3. THE KIT
     =================================================================== */
  function create(opts) {
    opts = opts || {};
    var g = new THREE.Group(); g.name = "TitrationZoom";
    var listeners = {}, onEvent = opts.onEvent || null;
    function emit(name, d) { if (onEvent) try { onEvent(name, d); } catch (e) { /* caller error */ } (listeners[name] || []).forEach(function (f) { try { f(d); } catch (e) {} }); }
    var S = {
      mode: MODES.indexOf(opts.mode) >= 0 ? opts.mode : "ions",
      labels: opts.labels != null ? !!opts.labels : (typeof window !== "undefined" ? window.innerWidth >= 560 : true),
      speed: opts.speed || 1
    };
    var P0 = {}; MODES.forEach(function (m) { P0[m] = JSON.parse(JSON.stringify(DEFAULTS[m])); });
    var built = {}, cur = null, parts = {};
    var hl = { name: null, saved: [] };

    /* ---------------- mode: ions ---------------- */
    function buildIons() {
      var M = { root: new THREE.Group(), parts: {}, labels: [] }, R = rng(101), p = P0.ions;
      var bk = [[0, 0], [1.25, 0], [1.33, 0.04], [1.38, 0.14], [1.38, 2.6], [1.41, 2.66], [1.47, 2.7], [1.5, 2.74], [1.46, 2.76]];
      var inner = insetProfile(bk.slice(0, 6), 0.035), lvl = 2.25;
      var beaker = new THREE.Group();
      var gl = mesh(lathe(bk, 56), glass(0xe4f2ff, 0.18)); gl.renderOrder = 3; beaker.add(gl);
      var spout = mesh(new THREE.TorusGeometry(0.1, 0.02, 6, 16, Math.PI), glass(0xe4f2ff, 0.3)); spout.position.set(-1.47, 2.73, 0); spout.rotation.set(Math.PI / 2, 0, Math.PI / 2); beaker.add(spout);
      /* white enamel graduations on the beaker (printed marks) */
      var gm = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 });
      for (var gi = 1; gi <= 4; gi++) { var gy = gi * 0.5, gw = gi % 2 ? 0.16 : 0.26; var tick = mesh(new THREE.CylinderGeometry(1.385, 1.385, 0.018, 24, 1, true, -0.5 - gw, gw), gm); tick.position.y = gy; beaker.add(tick); }
      M.root.add(beaker); M.parts.beaker = beaker;
      var liq = mesh(lathe(liquidProfile(inner, lvl, 0.02), 56), liquidMat(0xbfe0f0, 0.16)); liq.renderOrder = 1; M.root.add(liq); M.parts.liquid = liq;
      /* removable glass partition (a thin cover slip) keeps acid and alkali apart until Mix */
      var part = mesh(new THREE.BoxGeometry(0.03, 2.5, 2.6), glass(0xd8eefc, 0.3)); part.position.set(0, 1.27, 0); part.renderOrder = 4;
      var grip = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.6, 12), std(0x334455, 0.4)); grip.rotation.x = Math.PI / 2; grip.position.y = 1.3; part.add(grip);
      M.root.add(part); M.parts.partition = part;
      M.pools = { H3O: pool(M.root, "H3O", 12, "hydronium", null, 1.2), Cl: pool(M.root, "Cl", 12, "chloride", null, 1.2), Na: pool(M.root, "Na", 12, "sodium", null, 1.2),
        OH: pool(M.root, "OH", 12, "hydroxide", null, 1.2), H2O: pool(M.root, "H2O", 40, "water", null, 1.1), H2Onew: pool(M.root, "H2O", 12, "waterFormed", 0x18b8ff, 1.2) };
      ["hydronium", "chloride", "sodium", "hydroxide", "water", "waterFormed"].forEach(function (k, i) { M.parts[k] = [M.pools.H3O, M.pools.Cl, M.pools.Na, M.pools.OH, M.pools.H2O, M.pools.H2Onew][i].wrap; });
      var lA = makeLabel("acid: HCl(aq)", "#ffd4d4", 0.2); lA.position.set(-0.75, 3.1, 0); M.root.add(lA);
      var lB = makeLabel("alkali: NaOH(aq)", "#e2d4ff", 0.2); lB.position.set(0.75, 3.1, 0); M.root.add(lB);
      var lE = makeLabel("H⁺ + OH⁻ → H₂O", "#9fe6ff", 0.22); lE.position.set(0, -0.35, 0.9); M.root.add(lE);
      M.labels.push(lA, lB, lE);
      M.inner = inner; M.lvl = lvl;
      M.reset = function () {
        R = rng(101); M.list = []; M.reacted = 0; M.mixing = false; M.partY = 0; M.timer = 0; M.mixed = false;
        function add(sp, side) { var x = side * (0.25 + R() * 0.95), pz = randomInProfile(inner, 0.25, lvl - 0.25, R, 0.25); pz.x = x * Math.min(1, (radiusAt(inner, pz.y) - 0.25) / 1.2); var it = P(sp, pz, R); it.side = side; M.list.push(it); return it; }
        for (var i = 0; i < p.acid; i++) { add("H3O", -1); add("Cl", -1); }
        for (var j = 0; j < p.base; j++) { add("Na", 1); add("OH", 1); }
        for (var w = 0; w < 16; w++) add("H2O", w % 2 ? 1 : -1);
        part.position.y = 1.27;
      };
      M.addAcid = function () { if (p.acid >= 12) return; p.acid++; var it = P("H3O", new V3(-0.6, lvl - 0.3, 0.2), R); it.side = -1; var c = P("Cl", new V3(-0.8, lvl - 0.35, -0.2), R); c.side = -1; M.list.push(it, c); };
      M.addBase = function () { if (p.base >= 12) return; p.base++; var it = P("OH", new V3(0.6, lvl - 0.3, 0.2), R); it.side = 1; var c = P("Na", new V3(0.8, lvl - 0.35, -0.2), R); c.side = 1; M.list.push(it, c); };
      M.mix = function () { M.mixing = true; };
      M.finish = function () {   // instant: complete every possible reaction
        M.mixing = true; M.partY = 1;
        var Hs = M.list.filter(function (q) { return q.sp === "H3O" && !q.tgt; }), Os = M.list.filter(function (q) { return q.sp === "OH" && !q.tgt; });
        var n = Math.min(Hs.length, Os.length);
        for (var i = 0; i < n; i++) { Hs[i].sp = "H2O"; Os[i].sp = "H2Onew"; M.reacted++; }
      };
      M.update = function (dt, t) {
        var k = S.speed;
        if (M.mixing && M.partY < 1) M.partY = Math.min(1, M.partY + dt * 0.8 * k);
        part.position.y = 1.27 + M.partY * 3.2; part.visible = M.partY < 0.98;
        var walled = M.partY < 0.6;
        /* pick the next H₃O⁺ / OH⁻ pair once the partition is up */
        if (M.mixing && M.partY > 0.6) {
          M.timer -= dt * k;
          if (M.timer <= 0) {
            var h = null, o = null, best = 1e9;
            M.list.forEach(function (q) { if (q.sp === "H3O" && !q.tgt && !h) h = q; });
            if (h) M.list.forEach(function (q) { if (q.sp === "OH" && !q.tgt) { var d = q.p.distanceTo(h.p); if (d < best) { best = d; o = q; } } });
            if (h && o) { h.tgt = o; o.tgt = h; M.timer = 0.55; }
          }
        }
        var lists = { H3O: [], Cl: [], Na: [], OH: [], H2O: [], H2Onew: [] };
        M.list.forEach(function (q) {
          if (q.tgt) {   // the pair drifts together; on contact H⁺ hops across: H₃O⁺ → H₂O, OH⁻ → H₂O (new)
            var mid = q.p.clone().add(q.tgt.p).multiplyScalar(0.5);
            q.v.multiplyScalar(0.85).addScaledVector(mid.sub(q.p), 4 * dt * k);
            if (q.sp === "H3O" && q.p.distanceTo(q.tgt.p) < 0.3) { var o = q.tgt; q.sp = "H2O"; o.sp = "H2Onew"; o.s = 1.6; q.tgt = null; o.tgt = null; M.reacted++; emit("state", reading()); if (!M.list.some(function (z) { return z.sp === "H3O"; }) || !M.list.some(function (z) { return z.sp === "OH"; })) emit("done", { mode: "ions", action: "mix" }); }
          } else {
            q.v.x += (Math.random() - 0.5) * dt * 1.2 * k; q.v.y += (Math.random() - 0.5) * dt * 1.2 * k; q.v.z += (Math.random() - 0.5) * dt * 1.2 * k;
            q.v.multiplyScalar(Math.pow(0.4, dt));
          }
          q.p.addScaledVector(q.v, dt * k);
          var rr = radiusAt(inner, clamp(q.p.y, 0.2, lvl - 0.2)) - 0.22, rh = Math.hypot(q.p.x, q.p.z);
          if (rh > rr) { q.p.x *= rr / rh; q.p.z *= rr / rh; q.v.multiplyScalar(-0.3); }
          q.p.y = clamp(q.p.y, 0.22, lvl - 0.2);
          if (walled && q.side) { if (q.side < 0 && q.p.x > -0.14) { q.p.x = -0.14; q.v.x = -Math.abs(q.v.x); } if (q.side > 0 && q.p.x < 0.14) { q.p.x = 0.14; q.v.x = Math.abs(q.v.x); } }
          if (q.s > 1) q.s = Math.max(1, q.s - dt * 1.2);
          uprightSpin(q, dt * k);
          lists[q.sp].push(q);
        });
        Object.keys(lists).forEach(function (sp) { M.pools[sp].set(lists[sp]); });
      };
      M.reading = function () { return solveIons({ acid: p.acid, base: p.base, reacted: M.reacted }); };
      M.view = { all: { target: [0, 1.3, 0], dist: 6.4, pitch: 0.3, yaw: 0.0 } };
      M.reset();
      return M;
    }

    /* ---------------- mode: flask-neck ---------------- */
    function buildFlaskNeck() {
      var M = { root: new THREE.Group(), parts: {}, labels: [] }, p = P0["flask-neck"], R = rng(202), UNITS = 12;
      var F = buildVolFlask({ R: 1.05, neckR: 0.17, top: 4.4, markY: 3.5, cut: true });
      M.root.add(F.group); M.parts.volFlask = F.group; M.parts.mark = F.mark;
      var neckProxy = mesh(new THREE.CylinderGeometry(0.22, 0.22, 2.2, 8), new THREE.MeshBasicMaterial({ visible: false })); neckProxy.position.y = 3.2; F.group.add(neckProxy); M.parts.neck = tagPart(neckProxy, "neck");
      var liqMat = liquidMat(0x8cc8ea, 0.4), liq = mesh(new THREE.BufferGeometry(), liqMat); liq.renderOrder = 1; M.root.add(liq); M.parts.liquid = liq;
      var menMat = new THREE.MeshStandardMaterial({ color: 0x45607a, roughness: 0.2, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false });
      var men = mesh(lathe(function () { var a = []; for (var i = 0; i <= 12; i++) { var u = i / 12; a.push([0.138 * u, -0.06 * (1 - u * u)]); } return a; }(), 32), menMat); men.renderOrder = 2; M.root.add(men); M.parts.meniscus = men;
      var pip = buildPipette({ bulbR: 0.3, bulbH: 0.95 }); pip.group.scale.setScalar(0.9); M.root.add(pip.group); M.parts.pipette = pip.group;
      var pipLiq = mesh(lathe(liquidProfile(pip.inner, pip.markY, 0.03), 24), liquidMat(0xcfe8f4, 0.45)); pip.group.add(pipLiq);
      M.pools = { Na: pool(M.root, "Na", UNITS * 2, "particles"), CO3: pool(M.root, "CO3", UNITS, "particles"), OH: pool(M.root, "OH", UNITS, "particles") };
      M.parts.particles = new THREE.Group(); M.parts.particles.add(M.pools.Na.wrap, M.pools.CO3.wrap, M.pools.OH.wrap); M.root.add(M.parts.particles); tagPart(M.parts.particles, "particles");
      var lM = makeLabel("mark", "#ffffff", 0.18); lM.position.set(0.62, F.markY, 0.2); M.root.add(lM);
      var lP = makeLabel("25.0 cm³ stock", "#d4f0ff", 0.18); M.root.add(lP);
      var lF = makeLabel("250 cm³ flask", "#d4f0ff", 0.18); lF.position.set(1.15, 0.25, 0.6); M.root.add(lF);
      M.labels.push(lM, lP, lF);
      var pipHome = new V3(-1.75, 0.55, 0.2), pipPour = new V3(0, 4.55, 0);
      function pipWorld(local) { return local.clone().multiplyScalar(0.9).add(pip.group.position); }
      function flaskSpot() { return randomInProfile(F.inner, 0.18, F.bulbTop - 0.05, R, 0.16); }
      function pipSpot() { var a = R() * TAU, rr = Math.sqrt(R()) * (pip.bulbR - 0.09), y = pip.bulbC + (R() - 0.5) * (pip.bulbH - 0.3); return new V3(Math.cos(a) * rr, y, Math.sin(a) * rr); }
      function setLevel(y) {
        M.level = y;
        if (y <= 0.03) { liq.visible = false; men.visible = false; return; }
        liq.visible = true; liq.geometry.dispose();
        liq.geometry = lathe(liquidProfile(F.inner, y, y > F.bulbTop ? 0.0 : 0.015), 48, F.phi0, F.phiL);
        men.visible = y > F.bulbTop + 0.05; men.position.y = y; men.scale.setScalar(radiusAt(F.inner, y) / 0.138);
      }
      M.reset = function (diluted) {
        R = rng(202); M.list = []; M.anim = null;
        var carb = p.solute !== "naoh";
        for (var i = 0; i < UNITS; i++) { M.list.push(P(carb ? "CO3" : "OH", pipSpot(), R)); M.list.push(P("Na", pipSpot(), R)); if (carb) M.list.push(P("Na", pipSpot(), R)); }
        M.list.forEach(function (q) { q.local = q.p.clone(); q.home = flaskSpot(); q.inPip = true; });
        pip.group.position.copy(pipHome); pipLiq.visible = true; setLevel(0);
        if (diluted) { pip.group.position.copy(pipHome); pipLiq.visible = false; M.list.forEach(function (q) { q.inPip = false; q.p.copy(q.home); }); setLevel(F.markY); }
      };
      M.dilute = function (on) {
        if (on === false) { p.dilute = false; M.reset(false); emit("state", reading()); return; }
        if (p.dilute && !M.anim) return;
        p.dilute = true; M.anim = { t: 0 };
      };
      M.update = function (dt, t) {
        var k = S.speed;
        if (M.anim) {
          var a = M.anim; a.t += dt * k;
          var mv = clamp(a.t / 1.0, 0, 1), e = mv * mv * (3 - 2 * mv);
          pip.group.position.lerpVectors(pipHome, pipPour, e);
          var drain = clamp((a.t - 1.0) / 2.0, 0, 1), fill = clamp((a.t - 1.0) / 3.2, 0, 1);
          pipLiq.visible = drain < 0.98; pipLiq.scale.y = 1 - drain * 0.9;
          setLevel(F.markY * fill);
          M.list.forEach(function (q, i) {
            var start = 1.0 + (i / M.list.length) * 1.8;
            if (a.t > start && q.inPip) { q.inPip = false; q.fall = 0; q.from = pipWorld(q.local); }
            if (!q.inPip && q.fall != null) {
              q.fall = Math.min(1, q.fall + dt * k * 0.9);
              var f = q.fall, neck = new V3(0, 3.2, 0);
              if (f < 0.5) q.p.lerpVectors(q.from, neck, f / 0.5); else q.p.lerpVectors(neck, q.home, (f - 0.5) / 0.5);
              if (f >= 1) q.fall = null;
            }
          });
          if (a.t > 4.4) { pip.group.position.lerpVectors(pipPour, pipHome, clamp((a.t - 4.4) / 0.8, 0, 1)); }
          if (a.t > 5.3) { M.anim = null; setLevel(F.markY); emit("state", reading()); emit("done", { mode: "flask-neck", action: "dilute" }); }
        }
        var lists = { Na: [], CO3: [], OH: [] };
        M.list.forEach(function (q) {
          if (q.inPip) { q.local.x += (Math.random() - 0.5) * dt * 0.05; q.local.z += (Math.random() - 0.5) * dt * 0.05; q.p.copy(pipWorld(q.local)); }
          else if (q.fall == null) {   // settled: gentle diffusion about its home spot inside the bulb
            q.p.x += (q.home.x + Math.sin(t * 0.7 + q.ws * 9) * 0.06 - q.p.x) * dt; q.p.y += (q.home.y + Math.cos(t * 0.6 + q.ws * 7) * 0.05 - q.p.y) * dt; q.p.z += (q.home.z - q.p.z) * dt;
          }
          q.s = 0.55; uprightSpin(q, dt);
          lists[q.sp].push(q);
        });
        M.pools.Na.set(lists.Na); M.pools.CO3.set(lists.CO3); M.pools.OH.set(lists.OH);
        lP.position.copy(pip.group.position).add(new V3(0.0, 3.55, 0.2));
      };
      M.reading = function () { return solveFlaskNeck({ solute: p.solute, C_stock: p.C_stock, aliquot_cm3: p.aliquot_cm3, flask_cm3: p.flask_cm3, dilute: p.dilute && !M.anim, units_shown: UNITS }); };
      M.view = { all: { target: [-0.3, 2.4, 0], dist: 9.8, pitch: 0.12, yaw: 0.20 }, neck: { target: [0, 3.5, 0], dist: 3.2, pitch: 0.05, yaw: 0.2 }, mark: { target: [0, 3.5, 0], dist: 2.5, pitch: 0.0, yaw: 0.2 } };
      M.reset(p.dilute);
      return M;
    }

    /* ---------------- mode: meniscus ---------------- */
    function buildMeniscus() {
      var M = { root: new THREE.Group(), parts: {}, labels: [] }, p = P0.meniscus;
      var B = buildBurette({ vLo: 18.9, vHi: 21.1, k: 1.2, yTop: 4.2 });
      M.root.add(B.group); Object.keys(B.parts).forEach(function (k2) { M.parts[k2] = B.parts[k2]; });
      var lens = buildLens(0.55); lens.position.set(0, 0, 0.62); M.root.add(lens); M.parts.lens = lens;
      var lineMat = new THREE.LineDashedMaterial({ color: 0xffd166, dashSize: 0.08, gapSize: 0.06 });
      var lg = new THREE.BufferGeometry().setFromPoints([new V3(-1.0, 0, 0.32), new V3(1.0, 0, 0.32)]);
      var eyeLine = new THREE.Line(lg, lineMat); eyeLine.computeLineDistances(); M.root.add(eyeLine); M.parts.eyeLine = tagPart(eyeLine, "eyeLine");
      var cf = buildConical(0.75, WATER); cf.group.position.set(0, B.tipY - 1.45, 0); M.root.add(cf.group); M.parts.flask = cf.group;
      var tile = mesh(new THREE.BoxGeometry(1.5, 0.05, 1.2), std(0xffffff, 0.35, { map: porcelainTex() })); tile.position.set(0, B.tipY - 1.48, 0); M.root.add(tile); M.parts.tile = tile;
      var dropMat = liquidMat(0xd9eef7, 0.7), drop = teardrop(dropMat); drop.scale.setScalar(0.001); M.root.add(drop); M.parts.drop = drop;
      /* indicator "zoom bubble": translucent sphere with 18 dye molecules beside the flask */
      var bub = new THREE.Group(); bub.position.set(1.55, B.tipY - 0.75, 0);
      var bs = mesh(new THREE.SphereGeometry(0.62, 32, 20), new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, roughness: 0.1, clearcoat: 1, transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide })); bub.add(bs);
      var bring = mesh(new THREE.TorusGeometry(0.62, 0.012, 6, 48), std(0x9fb3c4, 0.4)); bub.add(bring);
      var cone = mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 6), std(0x9fb3c4, 0.4)); between(cone, new V3(1.0, B.tipY - 0.95, 0), new V3(0.25, B.tipY - 1.0, 0)); M.root.add(cone);
      M.root.add(bub);
      var dye = new THREE.InstancedMesh(species("dye"), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35 }), 18);
      dye.frustumCulled = false; var Rd = rng(303), dyeItems = [];
      for (var i = 0; i < 18; i++) { var dir = new V3(Rd() - 0.5, Rd() - 0.5, Rd() - 0.5).normalize().multiplyScalar(0.12 + Rd() * 0.36); dyeItems.push({ p: dir, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(Rd() * 3, Rd() * 3, Rd() * 3)), w: new V3(Rd() - 0.5, Rd() - 0.5, Rd() - 0.5).normalize(), ws: 0.5 + Rd(), s: 0.85 }); dye.setColorAt(i, new THREE.Color(0xffffff)); }
      bub.add(dye); M.parts.indicator = tagPart(bub, "indicator");
      var lR = makeLabel("read the bottom", "#ffd166", 0.17); lR.position.set(-1.25, 0.3, 0.3); M.root.add(lR);
      var lI = makeLabel("indicator", "#ffffff", 0.16); lI.position.set(1.55, B.tipY - 0.0, 0); M.root.add(lI);
      M.labels.push(lR, lI);
      M.dropAnim = null; M.queue = 0;
      function apply() {
        var r = M.reading(), y = B.setLevel(r.reading_cm3);
        lens.position.y = y; eyeLine.position.y = y - 0.07; lR.position.y = y + 0.32;
        cf.liquid.material.color.setHex(r.colour_hex); cf.liquid.material.opacity = r.indicator === "pp" && r.colour === "colourless" ? 0.4 : 0.75;
        var nAcid = Math.round(18 * r.acid_form_fraction), I = IND[r.indicator];
        for (var i = 0; i < 18; i++) dye.setColorAt(i, new THREE.Color(i < nAcid ? I.acidForm.hex : I.baseForm.hex));
        dye.instanceColor.needsUpdate = true;
        M.last = r;
      }
      M.apply = apply;
      M.addDrop = function () { if (M.dropAnim) { M.queue++; return; } M.dropAnim = { t: 0, counted: false }; };
      M.reset = function () { p.drops = 0; M.dropAnim = null; M.queue = 0; drop.scale.setScalar(0.001); apply(); };
      M.update = function (dt, t) {
        var k = S.speed;
        if (M.dropAnim) {
          var a = M.dropAnim; a.t += dt * k;
          B.parts.tapKey.rotation.x = a.t < 0.5 ? -0.6 : 0;
          if (a.t < 0.45) { var s = 0.04 + 0.1 * (a.t / 0.45); drop.scale.set(s, s * (1 + a.t), s); drop.position.set(0, B.tipY, 0); }
          else {
            if (!a.counted) { a.counted = true; p.drops++; apply(); emit("state", reading()); }
            var f = (a.t - 0.45); drop.position.y = B.tipY - 4.9 * f * f * 1.6; drop.scale.set(0.12, 0.14, 0.12);
            if (drop.position.y < B.tipY - 1.2) { drop.scale.setScalar(0.001); M.dropAnim = null; if (M.queue > 0) { M.queue--; M.addDrop(); } else emit("done", { mode: "meniscus", action: "addAcid" }); }
          }
        }
        for (var i = 0; i < 18; i++) { var it = dyeItems[i]; spin(it, dt, 0.6); _m4.compose(it.p, it.q, new V3(it.s, it.s, it.s)); dye.setMatrixAt(i, _m4); }
        dye.instanceMatrix.needsUpdate = true;
      };
      M.reading = function () { return solveMeniscus(p); };
      M.view = { all: { target: [0.35, 1.5, 0], dist: 11.2, pitch: 0.1, yaw: 0.18 } };
      apply();
      return M;
    }

    /* ---------------- mode: ratio ---------------- */
    function buildRatio() {
      var M = { root: new THREE.Group(), parts: {}, labels: [] }, p = P0.ratio, R = rng(404);
      /* white glazed porcelain tile with three shallow bays (acid | products | base) */
      var shp = new THREE.Shape(); (function (s, w, h, r) { s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); })(shp, 5.6, 2.3, 0.18);
      [-1.95, 0, 1.95].forEach(function (cx) { var hole = new THREE.Path(); hole.absellipse(cx, 0, 0.8, 0.9, 0, TAU, false, 0); shp.holes.push(hole); });
      var tg = new THREE.ExtrudeGeometry(shp, { depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 32 });
      tg.rotateX(-Math.PI / 2);
      var pm = std(0xffffff, 0.22, { map: porcelainTex() }), pmIn = std(0xf1efe8, 0.3, { map: porcelainTex(), side: THREE.BackSide });
      var tile = new THREE.Group(); tile.add(mesh(tg, pm));
      [-1.95, 0, 1.95].forEach(function (cx) { var well = mesh(new THREE.SphereGeometry(1, 32, 12, 0, TAU, Math.PI / 2, Math.PI / 2), pm); well.scale.set(0.8, 0.08, 0.9); well.position.set(cx, 0.13, 0); well.material = pmIn; tile.add(well); });
      M.root.add(tile); M.parts.tile = tile;
      var all = ["HCl", "H2SO4", "NaOH", "Na2CO3", "NaCl", "Na2SO4", "H2O", "CO2"];
      M.pools = {}; all.forEach(function (sp) { M.pools[sp] = pool(M.root, sp, 16, sp === "HCl" || sp === "H2SO4" ? "acid" : sp === "NaOH" || sp === "Na2CO3" ? "base" : sp === "H2O" ? "water" : sp === "CO2" ? "co2" : "salt", null, 1.3); });
      ["acid", "base", "water", "salt", "co2"].forEach(function (id) { var grp = new THREE.Group(); M.root.add(grp); M.parts[id] = grp; });
      all.forEach(function (sp) { var w = M.pools[sp].wrap; M.parts[w.userData.partId].add(w); });
      var lA = makeLabel("acid", "#ffd4d4", 0.2), lB = makeLabel("base", "#e2d4ff", 0.2), lP = makeLabel("products", "#c8f7d0", 0.2), lE = makeLabel(PAIRS[p.pair].eq, "#ffffff", 0.2);
      lA.position.set(-1.95, -0.35, 1.3); lB.position.set(1.95, -0.35, 1.3); lP.position.set(0, -0.35, 1.3); lE.position.set(0, 2.15, 0);
      M.root.add(lA, lB, lP, lE); M.labels.push(lA, lB, lP, lE); M.eqLabel = lE;
      function gridSpot(cx, i, n) { var cols = n > 4 ? 3 : 2, r = Math.floor(i / cols), c = i % cols, nr = Math.ceil(n / cols); return new V3(cx + (c - (cols - 1) / 2) * 0.55, 0.5 + r * 0.5, (r % 2 ? 0.15 : -0.15) + 0.2); }
      function prodSpot(i) { var cols = 3, r = Math.floor(i / cols), c = i % cols; return new V3((c - 1) * 0.5, 0.45 + r * 0.45, (c % 2 ? 0.35 : 0.05)); }
      M.reset = function () {
        R = rng(404); var P2 = PAIRS[p.pair]; M.list = []; M.reacted = 0; M.mixing = false; M.timer = 0; M.prodCount = 0;
        for (var i = 0; i < p.acid; i++) { var it = P(P2.acidSp, gridSpot(-1.95, i, p.acid), R); it.home = it.p.clone(); it.role = "acid"; M.list.push(it); }
        for (var j = 0; j < p.base; j++) { var it2 = P(P2.baseSp, gridSpot(1.95, j, p.base), R); it2.home = it2.p.clone(); it2.role = "base"; M.list.push(it2); }
        M.eqLabel.userData.setText(P2.eq);
      };
      function regrid() {
        var a = M.list.filter(function (q) { return q.role === "acid"; }), b = M.list.filter(function (q) { return q.role === "base"; });
        a.forEach(function (q, i) { q.home = gridSpot(-1.95, i, a.length); }); b.forEach(function (q, i) { q.home = gridSpot(1.95, i, b.length); });
      }
      M.add = function (role) {
        var P2 = PAIRS[p.pair]; if (role === "acid" && p.acid >= 8) return; if (role === "base" && p.base >= 8) return;
        if (role === "acid") p.acid++; else p.base++;
        var it = P(role === "acid" ? P2.acidSp : P2.baseSp, new V3(role === "acid" ? -2.6 : 2.6, 2.2, 0), R); it.role = role; M.list.push(it); regrid();
      };
      M.mix = function () { M.mixing = true; M.timer = 0; };
      M.finish = function () { var r = solveRatio({ pair: p.pair, acid: p.acid, base: p.base, reacted: 99 }); while (M.reacted < r.max_reactions) react(true); M.mixing = false; };
      function react(instant) {
        var P2 = PAIRS[p.pair], A = M.list.filter(function (q) { return q.role === "acid"; }).slice(0, P2.a), Bs = M.list.filter(function (q) { return q.role === "base"; }).slice(0, P2.b);
        if (A.length < P2.a || Bs.length < P2.b) return false;
        var grp = A.concat(Bs);
        grp.forEach(function (q) { q.role = "going"; q.home = new V3((q.p.x) * 0.15, 1.6, 0); q.timer = instant ? 0 : 0.7; });
        M.reacted++;
        var newP = [];
        P2.products.forEach(function (pr) { for (var i = 0; i < pr.per; i++) { var it = P(pr.sp, new V3(0, 1.6, 0), R); it.role = "product"; it.home = prodSpot(M.prodCount++); it.s = instant ? 1 : 0.01; it.delay = instant ? 0 : 0.7; newP.push(it); } });
        M.list = M.list.concat(newP);
        if (instant) { M.list = M.list.filter(function (q) { return q.role !== "going"; }); M.list.forEach(function (q) { if (q.role === "product") { q.p.copy(q.home); q.delay = 0; q.s = 1; } }); }
        regrid();
        return true;
      }
      M.update = function (dt, t) {
        var k = S.speed;
        if (M.mixing) {
          M.timer -= dt * k;
          if (M.timer <= 0) {
            if (!react(false)) { M.mixing = false; emit("done", { mode: "ratio", action: "mix" }); } else { M.timer = 1.25; emit("state", reading()); }
          }
        }
        var lists = {}; Object.keys(M.pools).forEach(function (sp) { lists[sp] = []; });
        M.list = M.list.filter(function (q) {
          if (q.role === "going") { q.timer -= dt * k; q.p.lerp(q.home, Math.min(1, dt * 5 * k)); q.s = Math.max(0.01, Math.min(1, q.timer / 0.3)); if (q.timer <= 0) return false; }
          else if (q.role === "product") {
            if (q.delay > 0) { q.delay -= dt * k; q.s = 0.01; }
            else { q.s = Math.min(1, q.s + dt * 3 * k); q.p.lerp(q.home, Math.min(1, dt * 3 * k)); }
          } else { q.p.lerp(q.home, Math.min(1, dt * 4 * k)); q.p.y += Math.sin(t * 2 + q.ws * 10) * 0.0015; }
          uprightSpin(q, dt * k);
          lists[q.sp].push(q);
          return true;
        });
        Object.keys(lists).forEach(function (sp) { M.pools[sp].set(lists[sp]); });
      };
      M.reading = function () { return solveRatio({ pair: p.pair, acid: p.acid, base: p.base, reacted: M.reacted }); };
      M.view = { all: { target: [0, 1.1, 0], dist: 7.0, pitch: 0.36, yaw: 0 } };
      M.reset();
      return M;
    }

    /* ---------------- mode: scale-up ---------------- */
    function buildScaleUp() {
      var M = { root: new THREE.Group(), parts: {}, labels: [] }, p = P0["scale-up"], R = rng(505);
      var F = buildVolFlask({ R: 1.0, neckR: 0.16, top: 4.2, markY: 3.35, cut: false });
      F.group.position.set(-1.6, 0, 0); M.root.add(F.group); M.parts.volFlask = F.group;
      var fl = mesh(lathe(liquidProfile(F.inner, F.markY, 0.03), 48), liquidMat(0x8cc8ea, 0.32)); fl.renderOrder = 1; F.group.add(fl);
      var pip = buildPipette({ bulbR: 0.27, bulbH: 0.9 }); pip.group.position.set(0.15, 0.9, 0); pip.group.scale.setScalar(0.85); M.root.add(pip.group); M.parts.pipette = pip.group;
      var pipLiq = mesh(lathe(liquidProfile(pip.inner, pip.markY, 0.03), 24), liquidMat(0xcfe8f4, 0.45)); pipLiq.visible = false; pip.group.add(pipLiq);
      var cf = buildConical(0.9, 0xcfe8f4); cf.group.position.set(1.75, 0, 0); M.root.add(cf.group); M.parts.conical = cf.group;
      /* ×F arrow from the 25.0 cm³ portion back to the whole flask */
      var arc = new THREE.QuadraticBezierCurve3(new V3(1.75, 1.75, 0.2), new V3(0.1, 5.0, 0.4), new V3(-1.35, 4.55, 0.2));
      var arrow = arrowMesh(arc, 0.035, std(0xffb020, 0.35, { emissive: 0x442200 })); M.root.add(arrow); M.parts.scaleBar = tagPart(arrow, "scaleBar");
      var lX = makeLabel("×10", "#ffd166", 0.32); lX.position.set(0.2, 4.55, 0.4); M.root.add(lX); M.xLabel = lX;
      /* purity bar: NaOH (by mass) against inert matter */
      var bar = new THREE.Group(); bar.position.set(0, -0.45, 0.9);
      var frame = mesh(new THREE.BoxGeometry(4.04, 0.3, 0.3), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.15, depthWrite: false })); bar.add(frame);
      var segA = mesh(new THREE.BoxGeometry(1, 0.24, 0.24), std(0x8d5bd8, 0.4)), segB = mesh(new THREE.BoxGeometry(1, 0.24, 0.24), std(0x8a8f96, 0.85));
      bar.add(segA, segB); M.root.add(bar); M.parts.purityBar = tagPart(bar, "purityBar");
      var lPA = makeLabel("NaOH", "#e2d4ff", 0.17), lPB = makeLabel("inert", "#dddddd", 0.17); bar.add(lPA, lPB);
      var lF = makeLabel("250 cm³", "#d4f0ff", 0.17); lF.position.set(-1.6, -0.0, 1.2); var lA = makeLabel("25.0 cm³", "#d4f0ff", 0.17); lA.position.set(1.75, -0.0, 1.0);
      M.root.add(lF, lA); M.labels.push(lX, lPA, lPB, lF, lA); M.fLabel = lF; M.aLabel = lA;
      M.pools = { Na: pool(M.root, "Na", 70, "particles"), OH: pool(M.root, "OH", 70, "particles") };
      M.parts.particles = new THREE.Group(); M.parts.particles.add(M.pools.Na.wrap, M.pools.OH.wrap); M.root.add(M.parts.particles); tagPart(M.parts.particles, "particles");
      function flaskSpot() { return randomInProfile(F.inner, 0.15, F.bulbTop - 0.05, R, 0.15).add(F.group.position); }
      function cfSpot() { return randomInProfile(cf.inner, 0.06, 0.28, R, 0.12).add(cf.group.position); }
      function pipSpot() { var a = R() * TAU, rr = Math.sqrt(R()) * 0.12; return new V3(Math.cos(a) * rr, pip.bulbC + (R() - 0.5) * 0.5, Math.sin(a) * rr).multiplyScalar(0.85).add(pip.group.position); }
      M.reset = function () {
        R = rng(505); var r = solveScaleUp(p); M.list = []; M.anim = null; M.lifted = false; pipLiq.visible = false;
        var N = clamp(Math.round(30 * r.C_flask / 0.180), 2, 60), na = Math.max(1, Math.round(N * r.aliquot_cm3 / r.flask_cm3));
        M.N = N; M.na = na;
        for (var i = 0; i < N; i++) { var h = flaskSpot(); var a = P("Na", h, R), b = P("OH", h.clone().add(new V3(0.12, 0.05, 0.04)), R); a.home = h.clone(); b.home = b.p.clone(); a.alq = b.alq = i < na; M.list.push(a, b); }
        var pct = r.percent_found / 100, L = 4.0;
        segA.scale.x = Math.max(0.001, L * pct); segA.position.x = -L / 2 + L * pct / 2; segB.scale.x = Math.max(0.001, L * (1 - pct)); segB.position.x = L / 2 - L * (1 - pct) / 2;
        lPA.userData.setText("NaOH " + fx(r.percent_found, 1) + " %"); lPB.userData.setText("inert " + fx(100 - r.percent_found, 1) + " %");
        lPA.position.set(-1.0, 0.36, 0); lPB.position.set(1.25, 0.36, 0);
        lX.userData.setText("×" + rd(r.factor, 2)); lF.userData.setText(fx(r.flask_cm3, 0) + " cm³"); lA.userData.setText(fx(r.aliquot_cm3, 1) + " cm³");
      };
      M.lift = function () { if (M.anim) return; if (M.lifted) M.reset(); M.anim = { t: 0 }; };
      M.update = function (dt, t) {
        var k = S.speed;
        if (M.anim) {
          var a = M.anim; a.t += dt * k;
          pipLiq.visible = a.t > 0.8 && a.t < 3.6;
          M.list.forEach(function (q, i) {
            if (!q.alq) return;
            if (!q.pip) q.pip = pipSpot(); if (!q.dest) q.dest = cfSpot();
            var neckTop = new V3(F.group.position.x, 4.0, 0), tipTop = pip.group.position.clone().add(new V3(0, 0.0, 0));
            if (a.t < 1.6) { var u = clamp(a.t / 1.6, 0, 1); q.p.copy(u < 0.5 ? q.home.clone().lerp(neckTop, u * 2) : neckTop.clone().lerp(q.pip, (u - 0.5) * 2)); }
            else if (a.t < 2.4) q.p.copy(q.pip);
            else if (a.t < 3.6) { var w = (a.t - 2.4) / 1.2; q.p.copy(w < 0.5 ? q.pip.clone().lerp(tipTop, w * 2) : tipTop.clone().lerp(q.dest, (w - 0.5) * 2)); }
            else q.p.copy(q.dest);
          });
          if (a.t > 3.7) { M.anim = null; M.lifted = true; emit("state", reading()); emit("done", { mode: "scale-up", action: "lift" }); }
        }
        var lists = { Na: [], OH: [] };
        M.list.forEach(function (q) {
          if (!M.anim && !(M.lifted && q.alq)) { q.p.x += (q.home.x + Math.sin(t * 0.8 + q.ws * 9) * 0.04 - q.p.x) * dt * 2; q.p.y += (q.home.y + Math.cos(t * 0.7 + q.ws * 7) * 0.04 - q.p.y) * dt * 2; q.p.z += (q.home.z - q.p.z) * dt * 2; }
          q.s = 0.6; uprightSpin(q, dt); lists[q.sp].push(q);
        });
        M.pools.Na.set(lists.Na); M.pools.OH.set(lists.OH);
        arrow.children.forEach(function (c) { if (c.material && c.material.emissive) c.material.emissiveIntensity = M.lifted ? 0.6 + 0.4 * Math.sin(t * 4) : 0.3; });
      };
      M.reading = function () { var r = solveScaleUp(p); r.shown_flask = M.N; r.shown_aliquot = M.na; r.lifted = M.lifted; return r; };
      M.view = { all: { target: [0, 1.9, 0], dist: 9.4, pitch: 0.14, yaw: 0.1 } };
      M.reset();
      return M;
    }

    /* ---------------- mode: parallax ---------------- */
    function buildParallax() {
      var M = { root: new THREE.Group(), parts: {}, labels: [] }, p = P0.parallax, B = null, EYE_Z = 2.3;
      var bGroup = new THREE.Group(); M.root.add(bGroup);
      var eye = buildEye(); M.root.add(eye); M.parts.eye = tagPart(eye, "eye");
      var sight = mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 8), new THREE.MeshBasicMaterial({ color: 0xffb020 })); M.root.add(sight); M.parts.sightLine = tagPart(sight, "sightLine");
      var sight2 = mesh(new THREE.CylinderGeometry(0.008, 0.008, 1, 6), new THREE.MeshBasicMaterial({ color: 0xffb020, transparent: true, opacity: 0.5 })); M.root.add(sight2);
      var hit = mesh(new THREE.TorusGeometry(0.045, 0.012, 8, 20), new THREE.MeshBasicMaterial({ color: 0xffb020 })); M.root.add(hit); M.parts.hit = tagPart(hit, "hit");
      var lineMat = new THREE.LineDashedMaterial({ color: 0x7cf0a8, dashSize: 0.08, gapSize: 0.06 });
      var level = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new V3(0, 0, -0.4), new V3(0, 0, EYE_Z + 0.3)]), lineMat); level.computeLineDistances(); M.root.add(level); M.parts.levelLine = tagPart(level, "levelLine");
      var bubble = mesh(new THREE.SphereGeometry(0.05, 16, 12), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0, clearcoat: 1, transparent: true, opacity: 0.55, depthWrite: false }));
      bubble.scale.set(0.9, 1.6, 0.9); M.root.add(bubble); M.parts.bubble = tagPart(bubble, "bubble");
      var film = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 6), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0, clearcoat: 1, transparent: true, opacity: 0.5, depthWrite: false }), 60);
      film.frustumCulled = false; var filmG = new THREE.Group(); filmG.add(film); M.root.add(filmG); M.parts.film = tagPart(filmG, "film");
      var lE = makeLabel("eye", "#ffffff", 0.17), lT = makeLabel("true", "#7cf0a8", 0.17), lA = makeLabel("you read", "#ffb020", 0.17), lB = makeLabel("air bubble", "#ffffff", 0.15);
      M.root.add(lE, lT, lA, lB); M.labels.push(lE, lT, lA, lB);
      M.flush = 0; M.window = null;
      function rebuild(trueR) {
        var c = Math.round(trueR * 10) / 10, vLo = rd(c - 1.1, 1), vHi = rd(c + 1.1, 1);
        if (M.window === vLo) return;
        M.window = vLo; while (bGroup.children.length) bGroup.remove(bGroup.children[0]);
        B = buildBurette({ vLo: vLo, vHi: vHi, k: 1.2, yTop: 4.2 }); bGroup.add(B.group);
        Object.keys(B.parts).forEach(function (k2) { M.parts[k2] = B.parts[k2]; });
        var Rf = rng(606), dummy = new THREE.Object3D();
        for (var i = 0; i < 60; i++) {
          var a = Rf() * TAU, y = B.tubeBot + Rf() * (B.tubeTop - B.tubeBot), r = B.rI - 0.012;
          dummy.position.set(Math.sin(a) * r, y, Math.cos(a) * r); dummy.lookAt(0, y, 0); var s = 0.012 + Rf() * 0.02; dummy.scale.set(s, s * 1.6, s * 0.35); dummy.updateMatrix(); film.setMatrixAt(i, dummy.matrix);
        }
        film.instanceMatrix.needsUpdate = true;
        if (cur === M) refreshParts();
      }
      M.apply = function () {
        var r = M.reading(); rebuild(r.true_reading);
        var yMen = B.setLevel(r.true_reading) - 0.07;   // bottom of the meniscus on the tube axis
        var yHit = B.yOf(r.apparent_unrounded), dz = B.rO;
        var eyeY = yMen + (yHit - yMen) * EYE_Z / dz;
        eye.position.set(0, eyeY, EYE_Z); eye.lookAt(M.root.localToWorld(new V3(0, yMen, 0)));
        var eW = new V3(0, eyeY, EYE_Z - 0.18), mW = new V3(0, yMen, 0);
        between(sight, eW, new V3(0, yHit, dz + 0.01)); between(sight2, new V3(0, yHit, dz + 0.01), mW);
        hit.position.set(0, yHit, dz + 0.02);
        level.position.y = yMen;
        film.visible = !!p.wet; B.setLiquidColour(p.wet ? 0xe4f3f9 : 0xd9eef7, p.wet ? 0.3 : 0.42);
        lE.position.set(0.45, eyeY + 0.25, EYE_Z); lT.position.set(-0.85, yMen, 0.3); lA.position.set(-0.85, yHit + (yHit > yMen ? 0.22 : -0.22), dz);
        lB.visible = !!p.bubble && S.labels; lB.position.set(0.55, B.tipY + 0.45, 0);
        M.last = r;
      };
      M.reset = function () { M.flush = 0; M.apply(); };
      M.update = function (dt, t) {
        if (!B) return;
        if (M.flushing) { M.flush = Math.min(1, M.flush + dt * S.speed * 0.8); if (M.flush >= 1) { M.flushing = false; emit("done", { mode: "parallax", action: "flush" }); } }
        bubble.visible = !!p.bubble && M.flush < 1;
        var by = B.tipY + 0.4 - M.flush * 0.6; bubble.position.set(0, by + Math.sin(t * 3) * 0.006, 0); bubble.scale.set(0.9, 1.6 - M.flush * 0.5, 0.9);
      };
      M.reading = function () { return solveParallax(p); };
      M.view = { all: { target: [0.15, 2.9, 0.5], dist: 8.6, pitch: 0.08, yaw: 0.65 } };
      M.apply();
      return M;
    }

    var BUILD = { ions: buildIons, "flask-neck": buildFlaskNeck, meniscus: buildMeniscus, ratio: buildRatio, "scale-up": buildScaleUp, parallax: buildParallax };

    /* ---------------- plumbing ---------------- */
    function refreshParts() {
      Object.keys(parts).forEach(function (k) { delete parts[k]; });
      if (!cur) return;
      Object.keys(cur.parts).forEach(function (k) { parts[k] = cur.parts[k]; if (parts[k] && parts[k].userData && parts[k].userData.partId == null) tagPart(parts[k], k); });
      Object.keys(parts).forEach(function (k) { if (parts[k].userData.partId !== k) parts[k].userData.partId = k; });
    }
    function applyLabels() { MODES.forEach(function (m) { if (built[m]) built[m].labels.forEach(function (l) { l.visible = S.labels; }); }); }
    function setMode(m) {
      if (MODES.indexOf(m) < 0) return reading();
      clearHighlight();
      if (!built[m]) { built[m] = BUILD[m](); g.add(built[m].root); }
      MODES.forEach(function (k) { if (built[k]) built[k].root.visible = k === m; });
      S.mode = m; cur = built[m]; refreshParts(); applyLabels();
      emit("mode", { mode: m });
      return reading();
    }
    function reading() { return cur ? cur.reading() : null; }

    function setState(patch) {
      patch = patch || {};
      if (patch.onEvent) onEvent = patch.onEvent;
      if (patch.labels != null) { S.labels = !!patch.labels; applyLabels(); }
      if (patch.speed != null) S.speed = clamp(+patch.speed, 0.1, 4);
      if (patch.mode && patch.mode !== S.mode) setMode(patch.mode);
      var m = S.mode, p = P0[m], M = cur;
      if (patch.reset) { action("reset"); }
      if (m === "ions") {
        var ch = false;
        if (patch.acid != null) { p.acid = clamp(int(patch.acid, 6), 0, 12); ch = true; }
        if (patch.base != null) { p.base = clamp(int(patch.base, 6), 0, 12); ch = true; }
        if (ch) M.reset();
        if (patch.mixed === true) M.finish(); else if (patch.mixed === false && M.reacted) M.reset();
      } else if (m === "flask-neck") {
        var re = false;
        ["solute", "C_stock", "aliquot_cm3", "flask_cm3"].forEach(function (k) { if (patch[k] != null) { p[k] = patch[k]; re = true; } });
        if (patch.solute && patch.C_stock == null) p.C_stock = (SOLUTES[patch.solute] || SOLUTES.na2co3).C;
        if (patch.dilute != null && !!patch.dilute !== p.dilute) { p.dilute = !!patch.dilute; M.reset(p.dilute); }
        else if (re) M.reset(p.dilute);
      } else if (m === "meniscus") {
        ["indicator", "start_cm3", "initial_cm3", "C_acid", "drops"].forEach(function (k) { if (patch[k] != null) p[k] = patch[k]; });
        if (patch.indicator && !IND[patch.indicator]) p.indicator = "mo";
        M.apply();
      } else if (m === "ratio") {
        var rr = false;
        if (patch.pair && PAIRS[patch.pair] && patch.pair !== p.pair) { p.pair = patch.pair; p.acid = PAIRS[p.pair].def[0]; p.base = PAIRS[p.pair].def[1]; rr = true; }
        if (patch.acid != null) { p.acid = clamp(int(patch.acid, 4), 0, 8); rr = true; }
        if (patch.base != null) { p.base = clamp(int(patch.base, 4), 0, 8); rr = true; }
        if (rr) M.reset();
        if (patch.mixed === true) M.finish();
      } else if (m === "scale-up") {
        if (patch.sample && SAMPLES[patch.sample]) { var s = SAMPLES[patch.sample]; Object.keys(s).forEach(function (k) { p[k] = s[k]; }); p.sample = patch.sample; p.titre_cm3 = null; }
        ["mass_g", "flask_cm3", "aliquot_cm3", "C_acid", "purity", "titre_cm3"].forEach(function (k) { if (patch[k] !== undefined) p[k] = patch[k]; });
        if (patch.purity != null && patch.titre_cm3 === undefined) p.titre_cm3 = null;
        M.reset();
      } else if (m === "parallax") {
        ["eye", "bubble", "wet", "bubble_cm3"].forEach(function (k) { if (patch[k] != null) p[k] = patch[k]; });
        p.eye = clamp(+p.eye || 0, -1, 1);
        if (patch.bubble != null) M.flush = 0;
        M.apply();
      }
      if (patch.indicator && m !== "meniscus" && IND[patch.indicator]) P0.meniscus.indicator = patch.indicator;
      var r = reading(); emit("state", r); return r;
    }

    function action(name, data) {
      var m = S.mode, M = cur, p = P0[m];
      if (name === "reset") {
        P0[m] = JSON.parse(JSON.stringify(DEFAULTS[m]));
        built[m].root.parent && g.remove(built[m].root);
        built[m] = BUILD[m](); g.add(built[m].root); cur = built[m]; refreshParts(); applyLabels(); clearHighlight();
        emit("reset", { mode: m }); return reading();
      }
      if (m === "ions") { if (name === "mix") M.mix(); else if (name === "addAcid") M.addAcid(); else if (name === "addBase") M.addBase(); }
      else if (m === "flask-neck") { if (name === "dilute" || name === "mix") M.dilute(data == null ? true : !!data); else if (name === "undilute") M.dilute(false); }
      else if (m === "meniscus") {
        var n = data && data.n ? clamp(int(data.n, 1), 1, 20) : 1;
        if (name === "addAcid" || name === "drop") for (var i = 0; i < n; i++) M.addDrop();
        else if (name === "addBase") { P0.meniscus.drops = Math.max(0, P0.meniscus.drops - n); M.apply(); }
        else if (name === "mix") M.apply();
      }
      else if (m === "ratio") { if (name === "mix") M.mix(); else if (name === "addAcid") M.add("acid"); else if (name === "addBase") M.add("base"); }
      else if (m === "scale-up") { if (name === "lift" || name === "mix" || name === "dilute") M.lift(); }
      else if (m === "parallax") { if (name === "flush" || name === "mix") { M.flushing = true; M.flush = 0; } }
      var r = reading(); emit("state", r); return r;
    }

    /* ---------------- highlight / framing / picking ---------------- */
    function clearHighlight() {
      hl.saved.forEach(function (s) { s.mesh.material = s.orig; s.clone.dispose(); });
      hl.saved = []; hl.name = null;
    }
    function highlight(name) {
      clearHighlight();
      if (!name || !parts[name]) return;
      hl.name = name;
      parts[name].traverse(function (o) {
        if ((o.isMesh || o.isInstancedMesh) && o.material && o.material.emissive && !o.userData.proxy) {
          var c = o.material.clone(); c.emissive = new THREE.Color(0xffd166); c.emissiveIntensity = 0.5;
          hl.saved.push({ mesh: o, orig: o.material, clone: c }); o.material = c;
        }
      });
    }
    function viewFor(name) {
      var v = cur && cur.view[name || "all"];
      if (!v && name && parts[name]) {
        g.updateMatrixWorld(true);
        var b = new THREE.Box3().setFromObject(parts[name]), c = b.getCenter(new V3()), s = b.getSize(new V3());
        var d = Math.max(1.6, Math.max(s.x, s.y, s.z) * 2.2 + 0.8);
        return { target: [c.x, c.y, c.z], dist: d, pitch: 0.12, yaw: cur.view.all.yaw || 0 };
      }
      v = v || (cur ? cur.view.all : { target: [0, 1, 0], dist: 8, pitch: 0.2, yaw: 0 });
      g.updateMatrixWorld(true);
      var t = new V3().fromArray(v.target).applyMatrix4(g.matrixWorld), sc = g.getWorldScale(new V3()).x;
      return { target: [t.x, t.y, t.z], dist: v.dist * sc, pitch: v.pitch, yaw: v.yaw || 0 };
    }
    function pickPart(raycaster) {
      if (!cur) return null;
      var hits = raycaster.intersectObject(cur.root, true);
      for (var i = 0; i < hits.length; i++) { var o = hits[i].object; while (o) { if (o.userData && o.userData.partId && parts[o.userData.partId]) return o.userData.partId; o = o.parent; } }
      return null;
    }
    function triangles() {
      var n = 0; if (!cur) return 0;
      cur.root.traverse(function (o) {
        if (!o.visible || !(o.isMesh) || (o.material && o.material.visible === false)) return;
        var gm = o.geometry, tri = gm.index ? gm.index.count / 3 : gm.attributes.position ? gm.attributes.position.count / 3 : 0;
        n += o.isInstancedMesh ? tri * o.count : tri;
      });
      return Math.round(n);
    }
    function update(dt, t) {
      dt = Math.min(0.1, dt || 0.016); t = t || 0;
      if (cur && cur.update) cur.update(dt, t);
      if (hl.saved.length) { var k = 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(t * 5)); hl.saved.forEach(function (s) { s.clone.emissiveIntensity = k; }); }
    }

    g.setMode = setMode; g.reading = reading; g.action = action; g.highlight = highlight; g.viewFor = viewFor;
    g.pickPart = pickPart; g.triangles = triangles; g.modes = MODES.slice();
    g.reset = function () { return action("reset"); };
    g.params = function () { return JSON.parse(JSON.stringify(P0[S.mode])); };
    g.on = function (ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); return g; };
    g.counters = function () { var r = reading(); return r ? r.rows : []; };
    g.userData.kit = "titration-zoom";
    attachCompat(g, parts, update, setState);

    /* opts may carry any state key */
    setMode(S.mode);
    var init = {}; Object.keys(opts).forEach(function (k) { if (["mode", "labels", "speed", "onEvent"].indexOf(k) < 0) init[k] = opts[k]; });
    if (Object.keys(init).length) setState(init);
    return g;
  }

  function attachCompat(g, parts, updateFn, setStateFn) {
    g.userData = g.userData || {};
    g.userData.parts = parts; g.userData.update = updateFn; g.userData.setState = setStateFn || function () {};
    g.group = g; g.parts = parts; g.tick = updateFn; g.update = updateFn; g.setState = g.userData.setState;
    return g;
  }
  function makeHighlighter(scene) {
    var saved = [];
    function clear() { saved.forEach(function (s) { s.mesh.material = s.orig; }); saved.length = 0; }
    function highlight(partName, colorHex) {
      clear(); if (!partName || !scene) return;
      var col = new THREE.Color(colorHex != null ? colorHex : 0xffd166);
      scene.traverse(function (o) {
        if (o.isMesh && o.userData && o.userData.partId === partName && o.material && o.material.emissive) {
          var c = o.material.clone(); c.emissive.copy(col); c.emissiveIntensity = 0.65; saved.push({ mesh: o, orig: o.material }); o.material = c;
        }
      });
    }
    return { highlight: highlight, clear: clear };
  }

  NS.create = create; NS.makeHighlighter = makeHighlighter;
})();
