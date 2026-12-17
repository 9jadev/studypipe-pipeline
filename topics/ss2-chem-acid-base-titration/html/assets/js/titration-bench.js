/* =========================================================
   StudyPipe · TitrationBench v1 — parametric 3D acid–base titration bench
   Classic script (no modules), 100 % offline, needs window.THREE only (window.SceneKit optional, for label sprites).
   Scale: 1 unit = 1 m, y up, bench top at y = 0, viewer on +z.

   window.TitrationBench = { create(opts), model, defaults, modes, PARTS, makeHighlighter(scene), version }

   create(opts) -> THREE.Group g  (attachCompat: g.group, g.parts, g.update/g.tick(dt, t), g.setState(patch))
     opts / setState keys:
       mode       "rack" | "standard" | "titrate" | "analysis" | "clinic"
       indicator  "litmus" | "mo" | "mr" | "pp" | "zobo"
       pair       "hcl-naoh" | "hcl-na2co3" | "h2so4-naoh" | "ethanoic-naoh"           (titrate)
       sample     "jerrycan" | "pellets" | "mixture" | "vinegar"                          (analysis; jerrycan = titrate default)
       solid      "na2co3" | "naoh"     mass_g (standard)
       fault      "none" | "bubble" | "wetBurette" | "wetPipette" | "noRinse" | "funnelLeft" | "parallax" |
                  "overshoot" | "wrongIndicator" | "hotFlask" | "boatNotRinsed" | "hotSolution"
       eye_cm     clinic parallax: eye height above (+) or below (−) the meniscus, cm (default +5)
       zobo       rack: show the zobo bottle + soapy-water tube     board (titrate: wall board with the equation)
       card       white card with a black stripe behind the meniscus     quality "auto" | "high" | "low"   labels (3D sprites)
       holdTime_s seconds a colour must stay to count as permanent (default 30)
   Methods: reading() · action(name, payload) · highlight(part) · viewFor(part, {fov, aspect}) · partsFor(mode) ·
            finish() (complete running animations) · busy() · reset() · triangles()
   Every number in reading() comes from TitrationBench.model (closed-form pH by charge balance, stoichiometry,
   indicator transition tables). Events are NOT emitted by the kit (bench.js emits lN:bench …).
   ========================================================= */
(function (global) {
  "use strict";

  /* ======================================================================
     1. MODEL (pure JS, no THREE) — the only source of numbers
     ====================================================================== */
  var KW = 1e-14, KA_ETH = 1.8e-5, KA1_CO3 = 4.3e-7, KA2_CO3 = 4.8e-11, CO2_CAP = 1.0e-3;   // CO2_CAP: dissolved CO₂ kept, mol dm⁻³ [VERIFY]
  var MOLAR = { NaOH: 40, HCl: 36.5, Na2CO3: 106, H2SO4: 98, CH3COOH: 60, NaCl: 58.5 };
  var DROP = 0.05, READ_STEP = 0.05, CONCORDANT = 0.10, ALIQUOT = 25.0;

  /* species: role, protons (acid) or base capacity, molar mass, formula */
  var SP = {
    hcl: { role: "acid", cap: 1, M: MOLAR.HCl, f: "HCl", name: "hydrochloric acid" },
    h2so4: { role: "acid", cap: 2, M: MOLAR.H2SO4, f: "H₂SO₄", name: "sulfuric acid" },
    ethanoic: { role: "acid", cap: 1, M: MOLAR.CH3COOH, f: "CH₃COOH", name: "ethanoic acid" },
    naoh: { role: "base", cap: 1, M: MOLAR.NaOH, f: "NaOH", name: "sodium hydroxide" },
    na2co3: { role: "base", cap: 2, M: MOLAR.Na2CO3, f: "Na₂CO₃", name: "sodium carbonate" }
  };

  var PAIRS = {
    "hcl-naoh": { burette: { sp: "hcl", C: 0.100 }, flask: { sp: "naoh", C: 0.0800 }, ind: "mo",
      eq: "HCl + NaOH → NaCl + H₂O", ratio: "1 : 1", label: "HCl / NaOH" },
    "hcl-na2co3": { burette: { sp: "hcl", C: 0.100 }, flask: { sp: "na2co3", C: 0.0450 }, ind: "mo",
      eq: "2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂", ratio: "2 : 1", label: "HCl / Na₂CO₃" },
    "h2so4-naoh": { burette: { sp: "naoh", C: 0.100 }, flask: { sp: "h2so4", C: 0.0600 }, ind: "pp",
      eq: "H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O", ratio: "1 : 2", label: "NaOH / H₂SO₄" },
    "ethanoic-naoh": { burette: { sp: "naoh", C: 0.100 }, flask: { sp: "ethanoic", C: 0.0800 }, ind: "pp",
      eq: "CH₃COOH + NaOH → CH₃COONa + H₂O", ratio: "1 : 1", label: "CH₃COOH / NaOH" }
  };
  var PAIR_ALIAS = { "naoh-h2so4": "h2so4-naoh", "naoh-hcl": "hcl-naoh", "na2co3-hcl": "hcl-na2co3", "naoh-ethanoic": "ethanoic-naoh", "vinegar": "ethanoic-naoh" };

  /* L05 samples: what is really in the sack / mixture / bottle (forward model), never the answer */
  var SAMPLES = {
    jerrycan: { label: "Jerrycan liquid", flask: { sp: "naoh", C: 0.0800 }, burette: { sp: "hcl", C: 0.100 }, ind: "mo" },
    pellets: { label: "Pellets 2.00 g", mass_g: 2.00, fracActive: 0.900, active: "naoh", other: "inert matter",
      Vflask: 250, burette: { sp: "hcl", C: 0.200 }, ind: "mo" },
    mixture: { label: "NaOH + NaCl 5.00 g", mass_g: 5.00, fracActive: 0.320, active: "naoh", other: "NaCl",
      Vflask: 500, burette: { sp: "hcl", C: 0.100 }, ind: "mo" },
    vinegar: { label: "Vinegar 10.0 → 100 cm³", Coriginal: 0.800, active: "ethanoic", Vtaken: 10.0, Vflask: 100,
      burette: { sp: "naoh", C: 0.100 }, ind: "pp" }
  };

  var SOLIDS = {
    na2co3: { sp: "na2co3", label: "anhydrous Na₂CO₃", M: MOLAR.Na2CO3, primary: true, mass_g: 5.30,
      note: "Dried anhydrous Na₂CO₃ takes up very little moisture: its weighed mass is its true mass (a primary standard)." },
    naoh: { sp: "naoh", label: "NaOH pellets", M: MOLAR.NaOH, primary: false, mass_g: 4.00,
      note: "NaOH pellets are not a primary standard: they are hygroscopic and absorb water and CO₂, so the true NaOH is less than weighed." }
  };

  /* indicator transition tables (lifted from hub-model.js so the hub and the kit agree) + zobo */
  var IND = {
    litmus: { id: "litmus", label: "Litmus", range: [5.0, 8.0] },
    mo: { id: "mo", label: "Methyl orange", range: [3.1, 4.4] },
    mr: { id: "mr", label: "Methyl red", range: [4.4, 6.2] },
    pp: { id: "pp", label: "Phenolphthalein", range: [8.3, 10.0] },
    zobo: { id: "zobo", label: "Zobo extract", range: [3.0, 12.0] }
  };
  /* pH at which a titration's first permanent change is seen (either direction): the alkaline edge of MO/MR,
     the acid edge of PP; litmus is not a titration indicator (purple mid-point used) [VERIFY] */
  var EDGE = { mo: 4.4, mr: 6.2, pp: 8.3, litmus: 6.5, zobo: 7.0 };
  var WATER = 0xcfe6f1;
  function seen(f) { return 2.5 * f / (1 + 1.5 * f); }   // the red form absorbs more strongly than the yellow one [VERIFY]
  var PKIN = { mo: 3.7, mr: 5.1 };   // indicator pKin used only to tint the colour near the alkaline edge [VERIFY]

  function hex2rgb(h) { return [(h >> 16) & 255, (h >> 8) & 255, h & 255]; }
  function mix(a, b, t) {
    var A = hex2rgb(a), B = hex2rgb(b);
    return ((Math.round(A[0] + (B[0] - A[0]) * t) << 16) | (Math.round(A[1] + (B[1] - A[1]) * t) << 8) | Math.round(A[2] + (B[2] - A[2]) * t));
  }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function clamp01(x) { return clamp(x, 0, 1); }

  function colourAt(id, pH) {
    var hex, a = 0.5, name;
    if (id === "mo") {
      if (pH <= 3.1) { hex = 0xd8222a; name = "red"; }
      else if (pH < 3.75) { hex = mix(0xd8222a, 0xf2891f, (pH - 3.1) / 0.65); name = "red-orange"; }
      else if (pH < 4.4) { hex = mix(0xf2891f, 0xf4cf1f, (pH - 3.75) / 0.65); name = "orange"; }
      else { hex = 0xf4cf1f; name = pH < 7.5 ? "yellow-orange" : "yellow"; }   // 02: water with MO is "yellow-orange"
      if (pH >= 3.75) hex = mix(0xf4cf1f, 0xd8222a, seen(1 / (1 + Math.pow(10, pH - PKIN.mo))));   // red form fraction (pKin 3.7) tints the edge
      a = 0.9;
    } else if (id === "mr") {
      if (pH <= 4.4) { hex = 0xd01f2a; name = "red"; }
      else if (pH < 5.3) { hex = mix(0xd01f2a, 0xee8a24, (pH - 4.4) / 0.9); name = "red-orange"; }
      else if (pH < 6.2) { hex = mix(0xee8a24, 0xf5d12a, (pH - 5.3) / 0.9); name = "orange"; }
      else { hex = 0xf5d12a; name = "yellow"; }
      if (pH >= 5.3) hex = mix(0xf5d12a, 0xd01f2a, seen(1 / (1 + Math.pow(10, pH - PKIN.mr))));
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
    } else if (id === "zobo") {            // hibiscus anthocyanin: shades vary with petals and water [VERIFY]
      if (pH <= 3.0) { hex = 0xc21d3a; name = "red"; }
      else if (pH < 6.0) { hex = mix(0xc21d3a, 0x9c3a6e, (pH - 3.0) / 3.0); name = "red"; }
      else if (pH < 8.0) { hex = mix(0x9c3a6e, 0x5e4f9c, (pH - 6.0) / 2.0); name = "purple"; }
      else if (pH < 10.5) { hex = mix(0x5e4f9c, 0x2e8c8f, clamp01((pH - 8.0) / 2.0)); name = "greenish-blue"; }
      else if (pH < 12.0) { hex = mix(0x2e8c8f, 0x3f9a3e, (pH - 10.5) / 1.5); name = "green"; }
      else { hex = mix(0x3f9a3e, 0x9cb83a, clamp01((pH - 12.0) / 1.0)); name = "yellow-green"; }
      a = 0.9;
    } else { hex = WATER; a = 0.5; name = "colourless"; }
    return { hex: hex, a: a, name: name };
  }
  function cssHex(hex) { var r = hex2rgb(hex); return "rgb(" + r[0] + "," + r[1] + "," + r[2] + ")"; }
  function kind(pH) { return pH < 6.5 ? "acid" : pH <= 7.5 ? "neutral" : "alkali"; }

  /* ---- pH by charge balance (bisection on pH). sys = { flask: {sp, C, V}, burette: {sp, C} }, V = cm³ added.
     Strong acids fully ionised (H₂SO₄ treated as fully diprotic), ethanoic Ka 1.8e-5, carbonate Ka1/Ka2 with the
     CO₂ formed in the second stage mostly expelled by swirling (at most CO2_CAP stays dissolved), so the methyl orange
     end-point is sharp at 2 : 1 and phenolphthalein loses its colour near the hydrogencarbonate stage (about half). ---- */
  function solvePH(sys, V) {
    V = Math.max(0, V || 0);
    var Vf = sys.flask.V != null ? sys.flask.V : ALIQUOT;
    var Vt = (Vf + V) / 1000;
    var nF = sys.flask.C * Vf / 1000, nB = sys.burette ? sys.burette.C * V / 1000 : 0;
    var t = { Na: 0, Cl: 0, SO4: 0, HA: 0, carb: 0 };
    function addSp(sp, n) {
      if (sp === "naoh") t.Na += n; else if (sp === "na2co3") { t.Na += 2 * n; t.carb += n; }
      else if (sp === "hcl") t.Cl += n; else if (sp === "h2so4") t.SO4 += n; else if (sp === "ethanoic") t.HA += n;
    }
    addSp(sys.flask.sp, nF);
    if (sys.burette) addSp(sys.burette.sp, nB);
    var CT = t.carb, hStrong = t.Cl + 2 * t.SO4;
    if (t.carb > 0 && hStrong > t.carb)             // second stage: H₂CO₃ forms; swirling expels CO₂ above a small cap
      CT = Math.max(0, 2 * t.carb - hStrong) + Math.min(hStrong - t.carb, CO2_CAP * Vt);
    var Na = t.Na / Vt, Cl = t.Cl / Vt, SO4 = t.SO4 / Vt, HA = t.HA / Vt, C3 = CT / Vt;
    function f(pH) {
      var H = Math.pow(10, -pH), OH = KW / H;
      var A = HA * KA_ETH / (KA_ETH + H);
      var d = H * H + KA1_CO3 * H + KA1_CO3 * KA2_CO3;
      var a1 = KA1_CO3 * H / d, a2 = KA1_CO3 * KA2_CO3 / d;
      return H + Na - OH - Cl - 2 * SO4 - A - C3 * (a1 + 2 * a2);
    }
    var lo = 0, hi = 14;
    for (var i = 0; i < 64; i++) { var mid = (lo + hi) / 2; if (f(mid) > 0) lo = mid; else hi = mid; }
    return (lo + hi) / 2;
  }
  function phOfSolution(sp, C) { return solvePH({ flask: { sp: sp, C: C, V: 25 }, burette: null }, 0); }

  /* stoichiometric equivalence volume (cm³ of burette solution) */
  function equivalenceV(sys) {
    var f = SP[sys.flask.sp], b = SP[sys.burette.sp];
    var nF = sys.flask.C * (sys.flask.V != null ? sys.flask.V : ALIQUOT) / 1000;
    return nF * f.cap / b.cap / sys.burette.C * 1000;
  }
  /* indicator end-point: first V at which the colour crosses the indicator edge (null if never in 0–60 cm³) */
  function endpointV(sys, ind) {
    var edge = EDGE[ind]; if (edge == null) return null;
    var p0 = solvePH(sys, 0), falling = p0 > edge;
    function past(V) { var p = solvePH(sys, V); return falling ? p <= edge : p >= edge; }
    if (past(0)) return 0;
    if (!past(60)) return null;
    var lo = 0, hi = 60;
    for (var i = 0; i < 50; i++) { var mid = (lo + hi) / 2; if (past(mid)) hi = mid; else lo = mid; }
    return hi;
  }
  /* end-point vs equivalence: a suitable indicator changes colour within 0.10 cm³ of equivalence; the run stops at the
     first visible change but never before equivalence (methyl orange: 20.018 cm³ → read 20.00). An unsuitable indicator
     gives its own wrong end-point (phenolphthalein with Na₂CO₃ ≈ half). */
  function titreFor(sys, ind) {
    var veq = equivalenceV(sys), ve = endpointV(sys, ind);
    var suitable = ve != null && Math.abs(ve - veq) <= CONCORDANT;
    return { equivalence: veq, endpoint: ve, suitable: suitable, titre: suitable ? Math.max(veq, ve) : (ve == null ? NaN : ve) };
  }
  function reading05(v) { return Math.round(v / READ_STEP + 1e-9) * READ_STEP; }
  function round(v, d) { var k = Math.pow(10, d); return Math.round(v * k + (v >= 0 ? 1e-9 : -1e-9)) / k; }
  function sig(v, n) { if (!isFinite(v) || v === 0) return v; var d = n - 1 - Math.floor(Math.log10(Math.abs(v))); return round(v, Math.max(0, d)); }
  function sigStr(v, n) { if (!isFinite(v)) return "—"; if (v === 0) return "0"; var d = n - 1 - Math.floor(Math.log10(Math.abs(sig(v, n)))); return sig(v, n).toFixed(Math.max(0, d)); }
  function fx(v, d) { return isFinite(v) ? round(v, d).toFixed(d) : "—"; }

  function pairOf(key) { key = PAIR_ALIAS[key] || key; return PAIRS[key] ? key : "hcl-naoh"; }
  function sysForPair(key) { var p = PAIRS[pairOf(key)]; return { flask: { sp: p.flask.sp, C: p.flask.C, V: ALIQUOT }, burette: { sp: p.burette.sp, C: p.burette.C } }; }

  /* back-calculation a student does from a titre: unknown in the flask (25.0 cm³) */
  function calc(sys, titre) {
    var f = SP[sys.flask.sp], b = SP[sys.burette.sp];
    var nB = sys.burette.C * titre / 1000;
    var nF = nB * b.cap / f.cap;
    var C = nF / ((sys.flask.V || ALIQUOT) / 1000);
    return { nKnown: nB, nUnknown: nF, C: C, rho: C * f.M, M: f.M, ratio: (f.role === "acid" ? b.cap + " : " + f.cap : f.cap + " : " + b.cap) };
  }

  /* ---- L02: standard solution ---- */
  var STD = { Vflask: 250, overshoot_cm3: 2.0, boatLossFrac: 0.010, hotShrinkFrac: 0.005, diluteFrom: 25.0, diluteTo: 100 };
  function standard(solidKey, mass_g, fault) {
    var s = SOLIDS[solidKey] || SOLIDS.na2co3;
    var m = mass_g != null ? mass_g : s.mass_g;
    var n = m / s.M, V = STD.Vflask / 1000, C = n / V;
    var mIn = m * (fault === "boatNotRinsed" ? 1 - STD.boatLossFrac : 1);
    var Vtrue = (STD.Vflask + (fault === "overshoot" ? STD.overshoot_cm3 : 0)) / 1000 * (fault === "hotSolution" ? 1 - STD.hotShrinkFrac : 1);
    var Ctrue = mIn / s.M / Vtrue;
    return { solid: solidKey, mass_g: round(m, 2), M: s.M, n: n, V_dm3: V, C: C, rho: C * s.M, Ctrue: Ctrue,
      errPct: (Ctrue - C) / C * 100, primary: s.primary, note: s.note,
      dilution: { from: STD.diluteFrom, to: STD.diluteTo, C: C * STD.diluteFrom / STD.diluteTo } };
  }

  /* ---- L05: analysis of a sample ---- */
  function sampleSys(key) {
    var s = SAMPLES[key] || SAMPLES.jerrycan, Cal;
    if (key === "pellets" || key === "mixture") Cal = s.mass_g * s.fracActive / MOLAR.NaOH / (s.Vflask / 1000);
    else if (key === "vinegar") Cal = s.Coriginal * s.Vtaken / s.Vflask;
    else Cal = s.flask.C;
    return { flask: { sp: s.active || s.flask.sp, C: Cal, V: ALIQUOT }, burette: { sp: s.burette.sp, C: s.burette.C } };
  }
  function analysis(key, titre) {
    var s = SAMPLES[key] || SAMPLES.jerrycan, sys = sampleSys(key);
    var t = titre != null ? titre : reading05(titreFor(sys, s.ind).titre);
    var c = calc(sys, t);
    var out = { sample: key, label: s.label, titre: t, C_aliquot: c.C, nAliquot: c.nUnknown, burette: sys.burette, ind: s.ind };
    if (key === "pellets" || key === "mixture") {
      out.Vflask = s.Vflask; out.scaleMoles = s.Vflask / ALIQUOT; out.scaleConc = 1;
      out.nFlask = c.C * s.Vflask / 1000; out.massFound = out.nFlask * MOLAR.NaOH; out.massWeighed = s.mass_g;
      out.pct = out.massFound / s.mass_g * 100; out.otherMass = s.mass_g - out.massFound; out.other = s.other;
    } else if (key === "vinegar") {
      out.Vflask = s.Vflask; out.dilution = s.Vflask / s.Vtaken; out.scaleMoles = s.Vflask / ALIQUOT;
      out.C_original = c.C * out.dilution; out.rho = out.C_original * MOLAR.CH3COOH;
    } else { out.rho = c.rho; }
    return out;
  }

  /* ---- L03: Tobi's practice run (late drops after the end-point; burette refilled to 0.00 each time) ---- */
  var TOBI = [{ label: "rough", late: 16 }, { label: "1", late: 2 }, { label: "2", late: 0 }, { label: "3", late: 2 }];
  function tobi(i) {
    var sys = sysForPair("hcl-naoh"), base = reading05(titreFor(sys, "mo").titre), r = TOBI[i] || TOBI[0];
    var fin = round(base + r.late * DROP, 2);
    return { label: r.label, initial: 0, final: fin, titre: fin, late: r.late, overshot: r.late * DROP > CONCORDANT };
  }
  function meanConcordant(titres) {
    var best = null;
    for (var i = 0; i < titres.length; i++) for (var j = i + 1; j < titres.length; j++) {
      if (Math.abs(titres[i] - titres[j]) <= CONCORDANT + 1e-9) {
        var set = titres.filter(function (x) { return Math.abs(x - titres[i]) <= CONCORDANT + 1e-9 && Math.abs(x - titres[j]) <= CONCORDANT + 1e-9; });
        if (!best || set.length > best.length) best = set;
      }
    }
    if (!best) return null;
    var s = 0; best.forEach(function (x) { s += x; });
    return { values: best, mean: s / best.length };
  }

  /* ---- L06: clinic faults (HCl in the burette, jerrycan NaOH in the flask). Magnitudes exaggerated on purpose. ---- */
  var FAULT = {
    wetDilution: 0.900,      // wet burette / pipette: the solution is diluted to 0.9 × (02: acid 0.100 → 0.0900)
    bubble_cm3: 0.20,        // air bubble in the jet that escapes during the run [VERIFY magnitude, direction per 02]
    funnel_cm3: 0.40,        // drops falling from a funnel left in the burette after the initial reading [VERIFY magnitude]
    overshootDrops: 16,      // 0.80 cm³ past the end-point (the L03 rough titre 20.80)
    parallaxMax_cm3: 0.15, eyeMax_cm: 5   // parallax: apparent shift = −0.15 cm³ × eye/5 cm (clamped ±0.15), same as titration-zoom
  };
  var FAULT_INFO = {
    none: { dir: "none", label: "No fault" },
    bubble: { dir: "higher", label: "Air bubble in the jet" },
    wetBurette: { dir: "higher", label: "Burette wet with water" },
    noRinse: { dir: "higher", label: "Burette not rinsed with acid" },
    wetPipette: { dir: "lower", label: "Pipette wet with water" },
    funnelLeft: { dir: "lower", label: "Funnel left in the burette" },
    parallax: { dir: "either", label: "Parallax at the final reading" },
    overshoot: { dir: "higher", label: "Overshot the end-point" },
    wrongIndicator: { dir: "lower", label: "Phenolphthalein for HCl / Na₂CO₃" },
    hotFlask: { dir: "none", label: "Warm conical flask" },
    boatNotRinsed: { dir: "none", label: "Boat not rinsed (standard)" },
    hotSolution: { dir: "none", label: "Made up hot (standard)" }
  };
  function parallaxShift(eye_cm) { return -FAULT.parallaxMax_cm3 * clamp((eye_cm || 0) / FAULT.eyeMax_cm, -1, 1); }
  function faultRun(fault, o) {
    o = o || {};
    fault = FAULT_INFO[fault] ? fault : "none";
    var wrong = fault === "wrongIndicator";
    var trueSys = wrong ? sysForPair("hcl-na2co3") : sysForPair("hcl-naoh");
    var ind = wrong ? "pp" : (o.indicator === "mo" ? "mo" : "pp");     // clinic default: phenolphthalein (pink → colourless)
    var run = JSON.parse(JSON.stringify(trueSys));
    if (fault === "wetBurette" || fault === "noRinse") run.burette.C *= FAULT.wetDilution;
    if (fault === "wetPipette") run.flask.C *= FAULT.wetDilution;
    var tt = titreFor(run, ind);
    var delivered = tt.titre + (fault === "overshoot" ? FAULT.overshootDrops * DROP : 0);
    var scaleChange = delivered + (fault === "bubble" ? FAULT.bubble_cm3 : 0) - (fault === "funnelLeft" ? FAULT.funnel_cm3 : 0);
    var eye = fault === "parallax" ? (o.eye_cm != null ? o.eye_cm : 5) : 0;
    var finalTrue = scaleChange, finalApparent = finalTrue + parallaxShift(eye);
    var titreExact = finalApparent, titreRead = reading05(finalApparent);
    var c = calc(trueSys, titreExact), Ctrue = trueSys.flask.C;
    var dir = FAULT_INFO[fault].dir;
    if (fault === "parallax") dir = eye > 0 ? "lower" : eye < 0 ? "higher" : "none";
    return { fault: fault, label: FAULT_INFO[fault].label, indicator: ind, sys: run, trueSys: trueSys, delivered: delivered,
      bubble: fault === "bubble" ? FAULT.bubble_cm3 : 0, funnel: fault === "funnelLeft" ? FAULT.funnel_cm3 : 0,
      eye_cm: eye, initial: 0, final: titreRead, titreExact: titreExact, titre: titreRead, trueTitre: reading05(titreFor(trueSys, wrong ? "mo" : ind).titre),
      C: c.C, Ctrue: Ctrue, errPct: (c.C - Ctrue) / Ctrue * 100, direction: dir, expectedDirection: FAULT_INFO[fault].dir,
      burC: run.burette.C, flaskC: run.flask.C };
  }

  /* ---- L01: the rack ---- */
  var RACK = [
    { key: "hcl", part: "tubeHCl", label: "Dilute HCl", sp: "hcl", C: 0.100 },
    { key: "vinegar", part: "tubeVinegar", label: "Vinegar", sp: "ethanoic", C: 0.800 },
    { key: "naoh", part: "tubeNaOH", label: "NaOH solution", sp: "naoh", C: 0.0800 },
    { key: "lime", part: "tubeLime", label: "Lime juice", pH: 2.2 },        // citric acid; typical 2.0–2.4 [VERIFY]
    { key: "water", part: "tubeWater", label: "Distilled water", pH: 7.0 },
    { key: "soap", part: "tubeSoap", label: "Soapy water", pH: 10.0, zoboOnly: true }   // [VERIFY] 9–10
  ];
  RACK.forEach(function (t) { if (t.pH == null) t.pH = phOfSolution(t.sp, t.C); });
  function rackResult(tubeKey, ind) {
    var t = null; RACK.forEach(function (x) { if (x.key === tubeKey || x.part === tubeKey) t = x; });
    if (!t) return null;
    var out = { tube: t.key, part: t.part, label: t.label, pH: t.pH, kind: kind(t.pH), indicator: ind };
    if (ind === "litmus") {
      out.redLitmus = t.pH >= IND.litmus.range[1] ? "blue" : "unchanged";
      out.blueLitmus = t.pH <= IND.litmus.range[0] ? "red" : "unchanged";
      var c = colourAt("litmus", t.pH); out.colour = c.name; out.hex = c.hex;
      out.text = "red litmus " + out.redLitmus + " · blue litmus " + out.blueLitmus;
    } else { var c2 = colourAt(ind, t.pH); out.colour = c2.name; out.hex = c2.hex; out.text = c2.name; }
    return out;
  }

  var model = {
    MOLAR: MOLAR, SP: SP, PAIRS: PAIRS, SAMPLES: SAMPLES, SOLIDS: SOLIDS, IND: IND, EDGE: EDGE, RACK: RACK, TOBI: TOBI,
    FAULT: FAULT, FAULT_INFO: FAULT_INFO, STD: STD, DROP: DROP, READ_STEP: READ_STEP, CONCORDANT: CONCORDANT, ALIQUOT: ALIQUOT,
    KA_ETHANOIC: KA_ETH, KA1_CO3: KA1_CO3, KA2_CO3: KA2_CO3, WATER: WATER,
    colourAt: colourAt, cssHex: cssHex, kind: kind, mix: mix, pH: solvePH, phOfSolution: phOfSolution,
    equivalenceV: equivalenceV, endpointV: endpointV, titreFor: titreFor, reading05: reading05, calc: calc,
    sysForPair: sysForPair, pairOf: pairOf, sampleSys: sampleSys, standard: standard, analysis: analysis,
    tobi: tobi, meanConcordant: meanConcordant, faultRun: faultRun, parallaxShift: parallaxShift, rackResult: rackResult,
    round: round, sig: sig, sigStr: sigStr, fx: fx,
    /* hub-compatible helpers (same story flask: 25.0 cm³ of 0.0800 NaOH, 0.100 HCl / ethanoic) */
    phStrong: function (V) { return solvePH(sysForPair("hcl-naoh"), V); },
    phWeak: function (V) { return solvePH({ flask: { sp: "naoh", C: 0.0800, V: 25 }, burette: { sp: "ethanoic", C: 0.100 } }, V); }
  };

  var MODES = ["rack", "standard", "titrate", "analysis", "clinic"];
  var PARTS = {
    rack: ["rack", "tubeHCl", "tubeVinegar", "tubeNaOH", "tubeLime", "tubeWater", "tubeSoap", "litmusRed", "litmusBlue", "dropperMO", "dropperPP", "dropperMR", "zoboBottle", "dropper", "tile", "strips"],
    standard: ["balance", "boat", "spatula", "beaker", "rod", "funnel", "volFlask", "mark", "washBottle", "dropper", "stopper", "meniscus"],
    titrate: ["burette", "tap", "jet", "meniscus", "pipette", "filler", "flask", "tile", "indicator", "funnel", "washBottle", "clamp", "stand", "beaker", "card", "equationBoard", "ratioChips"],
    analysis: ["balance", "volFlask", "pipette", "filler", "burette", "tap", "jet", "meniscus", "flask", "tile", "clamp", "stand", "indicator", "scaleBar", "purityBar"],
    clinic: ["burette", "tap", "jet", "bubble", "film", "pipette", "filler", "flask", "tile", "meniscus", "funnel", "eye", "clamp", "stand", "indicator", "card"]
  };
  var DEFAULTS = { mode: "titrate", indicator: null, pair: "hcl-naoh", sample: "pellets", solid: "na2co3", mass_g: null,
    fault: "none", eye_cm: 5, zobo: false, board: false, card: false, quality: "auto", labels: false, holdTime_s: 30, bench: true };

  if (typeof THREE === "undefined") {
    global.TitrationBench = { model: model, modes: MODES, PARTS: PARTS, defaults: DEFAULTS, version: 1,
      create: function () { throw new Error("TitrationBench needs window.THREE"); }, makeHighlighter: function () { return { highlight: function () {}, clear: function () {} }; } };
    return;
  }

  /* ======================================================================
     2. GEOMETRY HELPERS (HeartKit v2 contract patterns)
     ====================================================================== */
  var TAU = Math.PI * 2;
  function rng(seed) { var s = (seed || 1) >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function srgb(tex) {
    if ("colorSpace" in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    else if ("encoding" in tex && THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    return tex;
  }
  function canvasTex(w, h, draw, rx, ry, linear) {
    var c = document.createElement("canvas"); c.width = w; c.height = h;
    draw(c.getContext("2d"), w, h);
    var t = new THREE.CanvasTexture(c);
    if (!linear) srgb(t);
    t.anisotropy = 4;
    if (rx || ry) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx || 1, ry || 1); }
    t.userData = { canvas: c, draw: draw };
    return t;
  }
  function grain(g, w, h, base, dark, n, seed) {
    var r = rng(seed);
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (var i = 0; i < n; i++) {
      g.strokeStyle = dark; g.globalAlpha = 0.07 + r() * 0.16; g.lineWidth = 1 + r() * 2.2;
      var y = r() * h; g.beginPath(); g.moveTo(0, y);
      g.bezierCurveTo(w * 0.3, y + (r() - 0.5) * 9, w * 0.7, y + (r() - 0.5) * 9, w, y + (r() - 0.5) * 6); g.stroke();
    }
    g.globalAlpha = 1;
  }
  function V2(r, y) { return new THREE.Vector2(r, y); }
  function v3(x, y, z) { return new THREE.Vector3(x, y, z || 0); }
  function lathe(pts, seg, mat) { return new THREE.Mesh(new THREE.LatheGeometry(pts.map(function (p) { return V2(p[0], p[1]); }), seg), mat); }
  function tube(points, r, mat, seg, rs) {
    var c = new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.3);
    var m = new THREE.Mesh(new THREE.TubeGeometry(c, seg || 24, r, rs || 8, false), mat);
    m.userData.curve = c; return m;
  }
  var _up = new THREE.Vector3(0, 1, 0), _dir = new THREE.Vector3();
  function between(mesh, p1, p2) {
    _dir.subVectors(p2, p1); var len = _dir.length();
    mesh.position.addVectors(p1, p2).multiplyScalar(0.5);
    mesh.scale.set(1, Math.max(0.0001, len), 1);
    if (len > 1e-6) mesh.quaternion.setFromUnitVectors(_up, _dir.divideScalar(len));
    return mesh;
  }
  function rod(a, b, r, mat, seg) { return between(new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, seg || 12), mat), a, b); }
  function roundRect(w, d, r) {
    var s = new THREE.Shape(), x = -w / 2, y = -d / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
    s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }
  /* a rounded slab lying on the bench: w (x) × d (z) footprint, h tall, bevelled edges */
  function slab(w, d, h, r, mat, bevel) {
    var bv = bevel == null ? Math.min(0.003, h * 0.3) : bevel;
    var geo = new THREE.ExtrudeGeometry(roundRect(w - 2 * bv, d - 2 * bv, Math.max(0.0005, r - bv)), { depth: Math.max(0.0002, h - 2 * bv), bevelEnabled: bv > 0, bevelThickness: bv, bevelSize: bv, bevelSegments: 2, curveSegments: 6 });
    geo.rotateX(-Math.PI / 2); geo.translate(0, bv, 0);
    return new THREE.Mesh(geo, mat);
  }
  function tagPart(obj, key) {
    if (!obj) return obj;
    obj.userData = obj.userData || {}; obj.userData.partId = key;
    if (obj.traverse) obj.traverse(function (c) { c.userData = c.userData || {}; if (!c.userData.partId) c.userData.partId = key; });
    return obj;
  }
  function attachCompat(g, parts, updateFn, setStateFn) {
    g.userData = g.userData || {};
    g.userData.parts = parts; g.userData.update = updateFn; g.userData.setState = setStateFn || function () {};
    g.group = g; g.parts = parts; g.tick = updateFn; g.update = updateFn; g.setState = g.userData.setState;
    return g;
  }
  function makeHighlighter(scene) {
    var saved = [];
    function clear() {
      for (var i = 0; i < saved.length; i++) { var s = saved[i]; s.mesh.material = s.origMat; }
      saved.length = 0;
    }
    function highlight(partName, colorHex) {
      clear();
      if (!partName || !scene) return;
      var col = new THREE.Color(colorHex != null ? colorHex : 0xffd166);
      scene.traverse(function (o) {
        if (o.isMesh && o.userData && o.userData.partId === partName && o.material && !Array.isArray(o.material) && o.material.emissive) {
          var c = o.material.clone(); saved.push({ mesh: o, origMat: o.material });
          c.emissive.copy(col); c.emissiveIntensity = 0.65; o.material = c;
        }
      });
    }
    return { highlight: highlight, clear: clear };
  }

  /* Vessel: inner profile [[r, y] …] (y ascending). Cumulative volume table scaled so that calibY holds `nominal` cm³.
     levelFor(cm³) → y; geo(y) → liquid lathe up to y (slightly inside the glass). */
  function Vessel(inner, calibY, nominal, seg) {
    var y0 = inner[0][1], y1 = inner[inner.length - 1][1], N = 240, dy = (y1 - y0) / N, cum = [0], s = 0;
    function rAt(y) {
      if (y <= inner[0][1]) return inner[0][0];
      for (var i = 1; i < inner.length; i++) {
        var a = inner[i - 1], b = inner[i];
        if (y <= b[1]) { var t = (y - a[1]) / Math.max(1e-9, b[1] - a[1]); return a[0] + (b[0] - a[0]) * t; }
      }
      return inner[inner.length - 1][0];
    }
    for (var i = 1; i <= N; i++) { var r = rAt(y0 + (i - 0.5) * dy); s += Math.PI * r * r * dy; cum.push(s); }
    function rawAt(y) { var f = clamp((y - y0) / dy, 0, N), i = Math.floor(f); return i >= N ? cum[N] : cum[i] + (cum[i + 1] - cum[i]) * (f - i); }
    var k = nominal / rawAt(calibY);
    var self = {
      rAt: rAt, y0: y0, y1: y1, calibY: calibY, nominal: nominal, capacity: cum[N] * k,
      volumeAt: function (y) { return rawAt(y) * k; },
      levelFor: function (cm3) {
        if (cm3 <= 0) return y0;
        var target = cm3 / k, lo = 0, hi = N;
        if (target >= cum[N]) return y1;
        while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (cum[mid] < target) lo = mid; else hi = mid; }
        return y0 + (lo + (target - cum[lo]) / Math.max(1e-12, cum[hi] - cum[lo])) * dy;
      },
      geo: function (level, inset) {
        inset = inset == null ? 0.0004 : inset;
        level = clamp(level, y0 + 0.0003, y1);
        var pts = [V2(0.0001, y0)], n = 16;
        for (var j = 0; j <= n; j++) { var y = y0 + (level - y0) * j / n; pts.push(V2(Math.max(0.0002, rAt(y) - inset), y)); }
        pts.push(V2(0.0001, level));
        return new THREE.LatheGeometry(pts, seg || 24);
      }
    };
    return self;
  }

  /* ======================================================================
     3. THE KIT
     ====================================================================== */
  function create(userOpts) {
    var o = {}; var k;
    for (k in DEFAULTS) o[k] = DEFAULTS[k];
    for (k in (userOpts || {})) if (userOpts[k] !== undefined) o[k] = userOpts[k];
    if (MODES.indexOf(o.mode) < 0) o.mode = "titrate";
    o.pair = pairOf(o.pair);

    var low = o.quality === "low" || (o.quality === "auto" && typeof window !== "undefined" && (window.innerWidth < 560 || (window.devicePixelRatio || 1) > 2.5));
    var SEG = low ? 18 : 32, SEGS = low ? 12 : 20;

    var g = new THREE.Group(); g.name = "TitrationBench";
    var A = {};          // apparatus objects
    var D = {};          // live handles
    var MAT = makeMaterials(low);

    /* ---------------- materials ---------------- */
    function std(color, rough, metal, extra) {
      var p = { color: color, roughness: rough == null ? 0.6 : rough, metalness: metal || 0 };
      if (extra) for (var q in extra) p[q] = extra[q];
      return new THREE.MeshStandardMaterial(p);
    }
    function makeMaterials(lowQ) {
      var m = {};
      m.bench = std(0xffffff, 0.78, 0, { map: canvasTex(512, 256, function (c, w, h) { grain(c, w, h, "#7e5232", "#3a2010", 80, 7); }, 2, 1) });
      m.wood = std(0xffffff, 0.7, 0, { map: canvasTex(256, 128, function (c, w, h) { grain(c, w, h, "#b07a43", "#4a2a12", 46, 11); }) });
      m.steel = std(0xc9cfd8, 0.3, 0.9);
      m.brushed = std(0xffffff, 0.35, 0.85, { map: canvasTex(64, 256, function (c, w, h) { var r = rng(5); c.fillStyle = "#b8bec7"; c.fillRect(0, 0, w, h); for (var i = 0; i < 160; i++) { c.fillStyle = "rgba(" + (r() > 0.5 ? "255,255,255" : "40,44,52") + "," + (0.05 + r() * 0.12) + ")"; c.fillRect(r() * w, 0, 1, h); } }) });
      m.darkSteel = std(0x3a3f48, 0.45, 0.7);
      m.paint = std(0x22384f, 0.5, 0.25);
      m.ceramic = std(0xf6f7f4, 0.28, 0);
      m.black = std(0x16181d, 0.5, 0.1);
      m.rubber = std(0x1e1e22, 0.85, 0);
      m.redRubber = std(0xb22a22, 0.65, 0);
      m.cork = std(0xa47a4c, 0.95, 0);
      m.valveA = std(0xd9d6c8, 0.6, 0); m.valveS = std(0x5f86aa, 0.6, 0); m.valveE = std(0xc8a24a, 0.6, 0);
      m.ptfe = std(0xeeece4, 0.42, 0);
      m.amber = std(0x7a3f12, 0.15, 0, { transparent: true, opacity: 0.86 });
      m.poly = std(0xf3f4f0, 0.5, 0, { transparent: true, opacity: 0.9 });
      m.orangeCap = std(0xe8742a, 0.6, 0);
      m.plasticBlack = std(0x26282e, 0.4, 0.05);
      m.plasticGrey = std(0xd6d8dc, 0.45, 0.05);
      var glassP = { color: 0xe4eef5, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false };
      if (!lowQ && THREE.MeshPhysicalMaterial) { glassP.clearcoat = 1; glassP.clearcoatRoughness = 0.05; m.glass = new THREE.MeshPhysicalMaterial(glassP); }
      else m.glass = new THREE.MeshStandardMaterial(glassP);
      m.glassRim = std(0xd5e6ef, 0.05, 0, { transparent: true, opacity: 0.55 });
      m.liquid = std(WATER, 0.08, 0, { transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false });
      m.meniscus = std(0x2a4a63, 0.2, 0, { transparent: true, opacity: 0.85, side: THREE.DoubleSide });
      m.ringMark = std(0xffffff, 0.5, 0);
      m.ringRed = std(0xb3241f, 0.5, 0);
      m.powder = std(0xffffff, 0.95, 0, { map: canvasTex(128, 128, function (c, w, h) { var r = rng(9); c.fillStyle = "#f2f2ee"; c.fillRect(0, 0, w, h); for (var i = 0; i < 900; i++) { c.fillStyle = "rgba(160,160,150," + (r() * 0.35) + ")"; c.fillRect(r() * w, r() * h, 1.5, 1.5); } }) });
      m.pellet = std(0xf7f7f2, 0.35, 0);
      m.boat = std(0xf1f2ee, 0.6, 0, { side: THREE.DoubleSide });
      m.paper = std(0xf4f1e8, 0.9, 0);
      m.eyeWhite = std(0xf6f4ef, 0.35, 0); m.iris = std(0x4a2e1a, 0.4, 0); m.pupil = std(0x050505, 0.2, 0);
      m.inert = std(0x9a8f7a, 0.9, 0);
      m.active = std(0xdfe8ee, 0.3, 0, { transparent: true, opacity: 0.92 });
      m.funnelGlass = m.glass;
      return m;
    }

    /* ---------------- apparatus builders ---------------- */
    var BUR = { x: 0, zeroY: 0.775, per: 0.01, botY: 0.275, glassBot: 0.247, top: 0.82, tapY: 0.229, jetTop: 0.214, jetTip: 0.19, rIn: 0.0108, rOut: 0.0125 };
    function yForReading(r) { return BUR.zeroY - BUR.per * r; }

    function scaleTexture() {
      return canvasTex(256, 2048, function (c, w, h) {
        c.clearRect(0, 0, w, h);
        c.fillStyle = "#121419"; c.strokeStyle = "#121419"; c.textBaseline = "middle"; c.textAlign = "left";
        var per = h / 50;
        for (var i = 0; i <= 500; i++) {
          var y = clamp(i * per / 10, 1.5, h - 1.5), long = i % 10 === 0, med = i % 5 === 0;
          c.lineWidth = long ? 3 : 1.6;
          c.beginPath(); c.moveTo(18, y); c.lineTo(long ? 120 : med ? 86 : 64, y); c.stroke();
          if (long) { c.font = (i % 50 === 0 ? "bold 34px" : "bold 26px") + " sans-serif"; c.fillText(String(i / 10), 128, clamp(y, 16, h - 16)); }
        }
      });
    }
    function bandTexture() {   // calibration print above the zero: class, capacity, temperature
      return canvasTex(256, 128, function (c, w, h) {
        c.clearRect(0, 0, w, h); c.fillStyle = "#1a3f86"; c.font = "bold 30px sans-serif"; c.textAlign = "center";
        c.fillText("50 cm³", w / 2, 40); c.font = "22px sans-serif"; c.fillText("20 °C  ±0.05", w / 2, 78); c.fillText("Class B", w / 2, 110);
      });
    }

    function buildBurette() {
      var grp = new THREE.Group();
      var pts = [[0.0042, BUR.glassBot], [0.0044, BUR.glassBot + 0.008], [BUR.rOut * 0.85, BUR.glassBot + 0.02], [BUR.rOut, BUR.glassBot + 0.034], [BUR.rOut, BUR.top], [BUR.rOut * 1.12, BUR.top + 0.004], [BUR.rOut * 1.12, BUR.top + 0.007], [BUR.rIn, BUR.top + 0.007]];
      var glass = lathe(pts, SEG, MAT.glass); glass.renderOrder = 4; grp.add(glass);
      var rim = new THREE.Mesh(new THREE.TorusGeometry(BUR.rOut * 1.1, 0.0012, 6, SEG), MAT.glassRim); rim.rotation.x = Math.PI / 2; rim.position.y = BUR.top + 0.007; grp.add(rim);
      var scMat = new THREE.MeshBasicMaterial({ map: scaleTexture(), transparent: true, side: THREE.DoubleSide, depthWrite: false });
      var sc = new THREE.Mesh(new THREE.CylinderGeometry(BUR.rOut + 0.0003, BUR.rOut + 0.0003, BUR.zeroY - BUR.botY, SEG, 1, true, -1.0, 2.0), scMat);
      sc.position.y = (BUR.zeroY + BUR.botY) / 2; sc.renderOrder = 5; grp.add(sc);
      var band = new THREE.Mesh(new THREE.CylinderGeometry(BUR.rOut + 0.0003, BUR.rOut + 0.0003, 0.026, SEG, 1, true, -0.8, 1.6), new THREE.MeshBasicMaterial({ map: bandTexture(), transparent: true, depthWrite: false }));
      band.position.y = BUR.top - 0.022; band.renderOrder = 5; grp.add(band);
      // liquid column (unit height, scaled each frame), lower taper into the tap, concave meniscus
      var col = new THREE.Mesh(new THREE.CylinderGeometry(BUR.rIn, BUR.rIn, 1, SEGS, 1, true), MAT.liquid.clone()); col.renderOrder = 1; grp.add(col);
      var taper = lathe([[0.0001, BUR.glassBot + 0.002], [0.0032, BUR.glassBot + 0.002], [0.0034, BUR.glassBot + 0.008], [BUR.rIn * 0.85, BUR.glassBot + 0.02], [BUR.rIn, BUR.glassBot + 0.034]], SEGS, col.material);
      taper.renderOrder = 1; grp.add(taper);
      D.burCol = col; D.burTaper = taper;
      // meniscus: a closed lathe ring whose lowest point is at local y = 0 (read here), rising to the wall
      var men = new THREE.Group();
      var mpts = [[0.0001, 0], [0.003, 0.00012], [0.006, 0.0006], [0.0085, 0.0016], [0.0100, 0.003], [BUR.rIn, 0.0048], [BUR.rIn, 0.0], [0.0001, 0.0]];
      var cup = lathe(mpts, SEGS, MAT.meniscus); cup.renderOrder = 6; men.add(cup);
      var dark = new THREE.Mesh(new THREE.TorusGeometry(BUR.rIn * 0.98, 0.00075, 6, SEGS), MAT.black); dark.rotation.x = Math.PI / 2; dark.position.y = 0.0042; men.add(dark);
      tagPart(men, "meniscus"); grp.add(men); D.men = men;
      // tap: glass barrel + PTFE key with a lever (closed = lever across the flow)
      var tap = new THREE.Group(); tap.position.y = BUR.tapY;
      var barrel = lathe([[0.0055, -0.017], [0.0064, -0.015], [0.0066, 0.015], [0.0056, 0.017]], SEGS, MAT.glass); barrel.rotation.z = Math.PI / 2; barrel.renderOrder = 4; tap.add(barrel);
      var stem = new THREE.Mesh(new THREE.CylinderGeometry(0.0034, 0.0034, 0.03, 12), MAT.glass); stem.renderOrder = 4; tap.add(stem);
      var key = new THREE.Group();
      var shaft = lathe([[0.0001, -0.022], [0.0036, -0.022], [0.0046, -0.017], [0.0049, 0.016], [0.0042, 0.02], [0.0042, 0.026], [0.0001, 0.026]], 16, MAT.ptfe); shaft.rotation.z = -Math.PI / 2; key.add(shaft);
      var nut = new THREE.Mesh(new THREE.CylinderGeometry(0.0058, 0.0058, 0.005, 6), MAT.ptfe); nut.rotation.z = Math.PI / 2; nut.position.x = -0.0235; key.add(nut);
      var leverShape = new THREE.Shape(); leverShape.moveTo(-0.004, -0.004); leverShape.lineTo(0.004, -0.004); leverShape.lineTo(0.007, 0.026); leverShape.quadraticCurveTo(0, 0.031, -0.007, 0.026); leverShape.lineTo(-0.004, -0.004);
      var lever = new THREE.Mesh(new THREE.ExtrudeGeometry(leverShape, { depth: 0.004, bevelEnabled: true, bevelThickness: 0.0008, bevelSize: 0.0008, bevelSegments: 1 }), MAT.ptfe);
      lever.rotation.y = Math.PI / 2; lever.position.set(0.028, 0, 0.002); key.add(lever);
      tap.add(key); D.tapKey = key; tagPart(tap, "tap"); grp.add(tap);
      // jet
      var jet = lathe([[0.0011, BUR.jetTip], [0.0015, BUR.jetTip + 0.004], [0.0028, BUR.jetTip + 0.016], [0.0034, BUR.jetTop + 0.002]], 16, MAT.glass); jet.renderOrder = 4;
      var jetLiq = lathe([[0.0001, BUR.jetTip + 0.001], [0.0008, BUR.jetTip + 0.001], [0.0011, BUR.jetTip + 0.004], [0.0023, BUR.jetTip + 0.016], [0.0028, BUR.jetTop]], 12, col.material); jetLiq.renderOrder = 1;
      var jg = new THREE.Group(); jg.add(jet); jg.add(jetLiq); tagPart(jg, "jet"); grp.add(jg); D.jetLiq = jetLiq;
      // air bubble trapped in the jet (clinic: bubble)
      var bub = lathe([[0.0001, -0.0035], [0.0012, -0.003], [0.0019, -0.0015], [0.0021, 0], [0.0019, 0.0015], [0.0012, 0.003], [0.0001, 0.0035]], 12, std(0xffffff, 0.05, 0, { transparent: true, opacity: 0.55, emissive: 0x223344, emissiveIntensity: 0.2 }));
      bub.position.y = BUR.jetTip + 0.011; bub.renderOrder = 7; tagPart(bub, "bubble"); grp.add(bub); D.bubble = bub;
      // film of water droplets on the inner wall (wet burette) — one instanced mesh
      var r = rng(31), nDrops = low ? 40 : 90;
      var film = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0011, 6, 4), std(0xffffff, 0.05, 0, { transparent: true, opacity: 0.5 }), nDrops);
      var mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), sc3 = new THREE.Vector3();
      for (var i = 0; i < nDrops; i++) {
        var a = (r() - 0.5) * 2.6, y = BUR.zeroY - 0.03 + r() * 0.07, s = 0.6 + r() * 0.8;
        sc3.set(s * 0.6, s, s * 0.6);
        mtx.compose(v3(Math.sin(a) * (BUR.rIn - 0.0004), y, Math.cos(a) * (BUR.rIn - 0.0004)), q, sc3); film.setMatrixAt(i, mtx);
      }
      film.renderOrder = 6; tagPart(film, "film"); grp.add(film); D.film = film;
      tagPart(grp, "burette");
      return grp;
    }

    function buildStand() {
      var grp = new THREE.Group();
      var base = slab(0.30, 0.18, 0.018, 0.012, MAT.paint, 0.004); base.position.set(0.05, 0, 0); grp.add(base);
      var rodM = new THREE.Mesh(new THREE.CylinderGeometry(0.0072, 0.0072, 0.88, 16), MAT.steel); rodM.position.set(-0.075, 0.458, 0); grp.add(rodM);
      var foot = lathe([[0.0001, 0.018], [0.018, 0.018], [0.018, 0.024], [0.012, 0.03], [0.0085, 0.05], [0.0001, 0.05]], 16, MAT.darkSteel); foot.position.x = -0.075; grp.add(foot);
      var cap = new THREE.Mesh(new THREE.SphereGeometry(0.0078, 12, 8, 0, TAU, 0, Math.PI / 2), MAT.steel); cap.position.set(-0.075, 0.898, 0); grp.add(cap);
      return tagPart(grp, "stand");
    }
    function knurledScrew(len, mat) {
      var g2 = new THREE.Group();
      var head = lathe([[0.0001, 0], [0.0085, 0], [0.009, 0.002], [0.009, 0.007], [0.0085, 0.009], [0.0001, 0.009]], 22, mat);
      var pos = head.geometry.attributes.position;          // knurl: ridge every 1/22 turn on the side
      for (var i = 0; i < pos.count; i++) { var x = pos.getX(i), z = pos.getZ(i), rr = Math.hypot(x, z); if (rr > 0.0086) { var ang = Math.atan2(z, x), f = 1 + 0.06 * Math.cos(ang * 22); pos.setX(i, x * f); pos.setZ(i, z * f); } }
      head.geometry.computeVertexNormals();
      g2.add(head);
      var thr = new THREE.Mesh(new THREE.CylinderGeometry(0.0028, 0.0028, len, 8), MAT.steel); thr.position.y = -len / 2; g2.add(thr);
      return g2;
    }
    function buildClamp() {
      var grp = new THREE.Group();     // origin = burette axis; the rod is at x = −0.075
      var boss = slab(0.03, 0.03, 0.03, 0.004, MAT.darkSteel, 0.002); boss.position.set(-0.075, -0.015, 0); grp.add(boss);
      var s1 = knurledScrew(0.012, MAT.black); s1.rotation.x = -Math.PI / 2; s1.position.set(-0.075, 0, 0.026); grp.add(s1);
      var arm = rod(v3(-0.06, 0, 0), v3(-0.018, 0, 0), 0.0045, MAT.steel); grp.add(arm);
      // two curved jaws hugging the burette, lined with cork
      [-1, 1].forEach(function (sgn) {
        var jaw = new THREE.Mesh(new THREE.TorusGeometry(0.0158, 0.0026, 8, 18, Math.PI * 0.9), MAT.darkSteel);
        jaw.rotation.x = Math.PI / 2; jaw.rotation.z = sgn > 0 ? Math.PI * 0.55 : -Math.PI * 0.55 + Math.PI; jaw.position.set(0, 0, 0); grp.add(jaw);
        var lining = new THREE.Mesh(new THREE.TorusGeometry(0.0134, 0.0012, 6, 18, Math.PI * 0.9), MAT.cork);
        lining.rotation.copy(jaw.rotation); grp.add(lining);
      });
      var screw = knurledScrew(0.03, MAT.black); screw.rotation.z = Math.PI / 2; screw.position.set(0.034, 0, 0); grp.add(screw);
      return tagPart(grp, "clamp");
    }

    var FLASK_OUT = [[0.001, 0], [0.043, 0], [0.0462, 0.004], [0.0458, 0.012], [0.0165, 0.116], [0.0152, 0.128], [0.0152, 0.146], [0.0176, 0.1505], [0.0176, 0.153]];
    var FLASK_IN = [[0.0, 0.0014], [0.0425, 0.0014], [0.0447, 0.005], [0.0443, 0.012], [0.0151, 0.116], [0.0139, 0.128], [0.0139, 0.15]];
    var FLASK_V = Vessel(FLASK_IN, 0.116, 250, SEGS);
    function surfaceTexture() {
      return canvasTex(128, 128, function (c, w, h) {
        c.clearRect(0, 0, w, h); c.translate(w / 2, h / 2);
        for (var i = 0; i < 5; i++) { c.rotate(TAU / 5); c.strokeStyle = "rgba(255,255,255,0.35)"; c.lineWidth = 3; c.beginPath(); c.arc(14, 0, 34, -0.9, 0.9); c.stroke(); }
      });
    }
    function buildConical() {
      var grp = new THREE.Group();
      var shell = lathe(FLASK_OUT, SEG, MAT.glass); shell.renderOrder = 3; grp.add(shell);
      var lip = new THREE.Mesh(new THREE.TorusGeometry(0.0176, 0.0013, 6, SEG), MAT.glassRim); lip.rotation.x = Math.PI / 2; lip.position.y = 0.1525; grp.add(lip);
      // printed graduations (white enamel) on the cone
      var grad = new THREE.Mesh(new THREE.CylinderGeometry(0.0300, 0.0412, 0.045, SEG, 1, true, -0.55, 1.1), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(128, 128, function (c, w, h) { c.clearRect(0, 0, w, h); c.strokeStyle = "#ffffff"; c.fillStyle = "#ffffff"; c.lineWidth = 3; c.font = "bold 16px sans-serif"; [[20, "200"], [64, "150"], [108, "100"]].forEach(function (p) { c.beginPath(); c.moveTo(30, p[0]); c.lineTo(70, p[0]); c.stroke(); c.fillText(p[1], 76, p[0] + 6); }); }) }));
      grad.position.y = 0.045; grad.renderOrder = 4; grp.add(grad);
      var liqGroup = new THREE.Group(); grp.add(liqGroup);
      var liq = new THREE.Mesh(FLASK_V.geo(0.02), MAT.liquid.clone()); liq.renderOrder = 1; liqGroup.add(liq);
      var surf = new THREE.Mesh(new THREE.CircleGeometry(1, SEGS), new THREE.MeshBasicMaterial({ map: surfaceTexture(), transparent: true, depthWrite: false, opacity: 0.0 }));
      surf.rotation.x = -Math.PI / 2; surf.renderOrder = 2; liqGroup.add(surf);
      var streak = new THREE.Mesh(new THREE.CircleGeometry(1, 18), new THREE.MeshBasicMaterial({ color: 0xf2891f, transparent: true, opacity: 0, depthWrite: false }));
      streak.rotation.x = -Math.PI / 2; streak.renderOrder = 2; liqGroup.add(streak);
      D.pipFrac = 1; D.flaskLiq = liq; D.flaskSurf = surf; D.flaskStreak = streak; D.flaskLevel = -1;
      return tagPart(grp, "flask");
    }
    function buildTile() {
      var t = slab(0.15, 0.15, 0.007, 0.004, MAT.ceramic, 0.0015);
      return tagPart(t, "tile");
    }

    var PIP_IN = [[0.0004, 0.002], [0.0012, 0.012], [0.0029, 0.04], [0.0029, 0.1], [0.0069, 0.125], [0.0114, 0.158], [0.0124, 0.18], [0.0114, 0.202], [0.0069, 0.235], [0.003, 0.262], [0.003, 0.4]];
    var PIP_V = Vessel(PIP_IN, 0.335, 25.0, 14);
    function buildPipette() {
      var grp = new THREE.Group();
      var prof = [[0.0005, 0], [0.0016, 0.012], [0.0035, 0.04], [0.0035, 0.1], [0.0075, 0.125], [0.0125, 0.158], [0.0135, 0.18], [0.0125, 0.202], [0.0075, 0.235], [0.0036, 0.262], [0.0036, 0.4], [0.0042, 0.405]];
      var gl = lathe(prof, SEGS, MAT.glass); gl.renderOrder = 4; grp.add(gl);
      var ring = new THREE.Mesh(new THREE.TorusGeometry(0.0038, 0.0005, 6, 16), MAT.ringRed); ring.rotation.x = Math.PI / 2; ring.position.y = 0.335; grp.add(ring);
      var label = new THREE.Mesh(new THREE.CylinderGeometry(0.0136, 0.0136, 0.022, SEGS, 1, true, -0.7, 1.4), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(128, 64, function (c, w, h) { c.clearRect(0, 0, w, h); c.fillStyle = "#1a3f86"; c.font = "bold 24px sans-serif"; c.textAlign = "center"; c.fillText("25 cm³", w / 2, 28); c.font = "16px sans-serif"; c.fillText("20 °C", w / 2, 52); }) }));
      label.position.y = 0.18; label.renderOrder = 5; grp.add(label);
      var liq = new THREE.Mesh(PIP_V.geo(0.335, 0.0002), MAT.liquid.clone()); liq.renderOrder = 1; grp.add(liq); D.pipLiq = liq; D.pipLevel = 0.335;
      tagPart(grp, "pipette");
      // three-valve rubber filler (A on top, S on the stem, E on the side arm)
      var f = new THREE.Group();
      var bulb = lathe([[0.0001, 0.05], [0.012, 0.052], [0.019, 0.062], [0.021, 0.078], [0.019, 0.094], [0.012, 0.104], [0.0001, 0.107]], SEGS, MAT.redRubber); f.add(bulb);
      var neck = lathe([[0.0055, -0.012], [0.0062, -0.004], [0.0066, 0.03], [0.0085, 0.05]], 14, MAT.redRubber); f.add(neck);
      var arm = tube([v3(0.004, 0.012, 0), v3(0.014, 0.014, 0), v3(0.02, 0.008, 0)], 0.0032, MAT.redRubber, 8, 8); f.add(arm);
      var vA = new THREE.Mesh(new THREE.SphereGeometry(0.0052, 10, 8), MAT.valveA); vA.position.set(0, 0.04, 0.007); f.add(vA);
      var vS = new THREE.Mesh(new THREE.SphereGeometry(0.0048, 10, 8), MAT.valveS); vS.position.set(0, 0.014, 0.006); f.add(vS);
      var vE = new THREE.Mesh(new THREE.SphereGeometry(0.0044, 10, 8), MAT.valveE); vE.position.set(0.016, 0.013, 0.003); f.add(vE);
      f.position.y = 0.404; tagPart(f, "filler"); grp.add(f); D.filler = f; D.fillerBulb = bulb;
      return grp;
    }
    function buildWashBottle() {
      var grp = new THREE.Group();
      var body = lathe([[0.0001, 0], [0.032, 0], [0.036, 0.012], [0.036, 0.11], [0.03, 0.14], [0.014, 0.158], [0.0125, 0.17]], SEGS, MAT.poly); grp.add(body);
      var water = new THREE.Mesh(new THREE.CylinderGeometry(0.0345, 0.0345, 0.08, SEGS), MAT.liquid.clone()); water.position.y = 0.042; water.renderOrder = 1; grp.add(water);
      var cap = lathe([[0.0001, 0.168], [0.0155, 0.168], [0.0155, 0.184], [0.006, 0.188], [0.0001, 0.188]], 16, MAT.orangeCap); grp.add(cap);
      grp.add(tube([v3(0, 0.186, 0), v3(0, 0.205, 0), v3(0.012, 0.218, 0), v3(0.03, 0.214, 0), v3(0.05, 0.198, 0)], 0.0035, MAT.orangeCap, 16, 8));
      var tip = lathe([[0.0035, 0], [0.0016, 0.012]], 8, MAT.orangeCap); tip.position.set(0.05, 0.198, 0); tip.rotation.z = -Math.PI * 0.62; grp.add(tip);
      return tagPart(grp, "washBottle");
    }
    function buildFunnel() {
      var f = lathe([[0.0042, 0], [0.0052, 0.002], [0.0055, 0.06], [0.0075, 0.075], [0.04, 0.122], [0.0418, 0.126]], SEGS, MAT.glass); f.renderOrder = 4;
      var grp = new THREE.Group(); grp.add(f);
      var drop = new THREE.Mesh(new THREE.SphereGeometry(0.0022, 8, 6), MAT.liquid.clone()); drop.visible = false; grp.add(drop); D.funnelDrop = drop;
      return tagPart(grp, "funnel");
    }
    function buildDropperBottle(liqHex, capHex) {
      var grp = new THREE.Group();
      var body = lathe([[0.0001, 0], [0.016, 0], [0.019, 0.006], [0.019, 0.05], [0.012, 0.064], [0.0095, 0.072]], SEGS, MAT.amber); grp.add(body);
      var liq = new THREE.Mesh(new THREE.CylinderGeometry(0.0172, 0.0172, 0.034, 16), std(liqHex, 0.2, 0, { transparent: true, opacity: 0.9 })); liq.position.y = 0.02; grp.add(liq);
      var collar = lathe([[0.0098, 0.07], [0.0108, 0.072], [0.0108, 0.084], [0.0098, 0.086]], 16, std(capHex || 0x16181d, 0.5, 0.1)); grp.add(collar);
      var teat = lathe([[0.0085, 0.084], [0.0095, 0.096], [0.0078, 0.114], [0.0048, 0.128], [0.0001, 0.132]], 16, MAT.rubber); grp.add(teat);
      var lab = new THREE.Mesh(new THREE.CylinderGeometry(0.0193, 0.0193, 0.026, 18, 1, true, -0.9, 1.8), MAT.paper); lab.position.y = 0.03; grp.add(lab);
      return grp;
    }
    function buildTeatDropper() {
      var grp = new THREE.Group();
      var gl = lathe([[0.0004, 0], [0.0012, 0.01], [0.0028, 0.05], [0.0042, 0.08]], 14, MAT.glass); gl.renderOrder = 4; grp.add(gl);
      var teat = lathe([[0.0046, 0.078], [0.0072, 0.09], [0.0072, 0.11], [0.0048, 0.123], [0.0001, 0.127]], 14, MAT.rubber); grp.add(teat); D.teat = teat;
      var drop = new THREE.Mesh(new THREE.SphereGeometry(0.0028, 10, 8), MAT.liquid.clone()); drop.scale.y = 1.3; drop.visible = false; grp.add(drop); D.teatDrop = drop;
      return tagPart(grp, "dropper");
    }
    function buildBeaker() {
      var grp = new THREE.Group();
      var out = lathe([[0.0001, 0], [0.033, 0], [0.036, 0.003], [0.036, 0.095], [0.0375, 0.098]], SEG, MAT.glass); out.renderOrder = 3;
      var pos = out.geometry.attributes.position;         // pour spout: pull the rim out around angle 0
      for (var i = 0; i < pos.count; i++) { var y = pos.getY(i); if (y > 0.088) { var x = pos.getX(i), z = pos.getZ(i), ang = Math.atan2(z, x), w = Math.max(0, 1 - Math.abs(ang) / 0.45); var push = 1 + 0.12 * w * (y - 0.088) / 0.01; pos.setX(i, x * push); pos.setY(i, y + 0.002 * w); pos.setZ(i, z * push); } }
      out.geometry.computeVertexNormals(); grp.add(out);
      var grad = new THREE.Mesh(new THREE.CylinderGeometry(0.0362, 0.0362, 0.06, SEG, 1, true, 0.9, 1.0), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(64, 128, function (c, w, h) { c.clearRect(0, 0, w, h); c.strokeStyle = "#fff"; c.fillStyle = "#fff"; c.lineWidth = 2; c.font = "bold 12px sans-serif"; for (var j = 0; j < 5; j++) { var y = 8 + j * 28; c.beginPath(); c.moveTo(4, y); c.lineTo(j % 2 ? 22 : 34, y); c.stroke(); if (j % 2 === 0) c.fillText(String(200 - j * 25), 36, y + 4); } }) }));
      grad.position.y = 0.05; grad.renderOrder = 4; grp.add(grad);
      var bV = Vessel([[0.0, 0.002], [0.0348, 0.002], [0.0348, 0.096]], 0.0846, 250, SEGS);
      var liq = new THREE.Mesh(bV.geo(0.02), MAT.liquid.clone()); liq.renderOrder = 1; grp.add(liq);
      D.beakerV = bV; D.beakerLiq = liq; D.beakerLevel = 0.02;
      var solid = lathe([[0.0001, 0.0028], [0.018, 0.0028], [0.012, 0.007], [0.0001, 0.0095]], 18, MAT.powder); solid.visible = false; grp.add(solid); D.beakerSolid = solid;
      return tagPart(grp, "beaker");
    }
    function buildRod() {
      var r = lathe([[0.0001, 0], [0.0018, 0.0006], [0.0024, 0.003], [0.0024, 0.177], [0.0018, 0.1794], [0.0001, 0.18]], 10, MAT.glass); r.renderOrder = 4;
      var grp = new THREE.Group(); grp.add(r); return tagPart(grp, "rod");
    }

    /* volumetric flask: flat-bottomed bulb, long thin neck, etched ring mark, glass stopper */
    var VF_OUT = [[0.0001, 0], [0.03, 0], [0.036, 0.004], [0.0415, 0.02], [0.0435, 0.045], [0.041, 0.07], [0.032, 0.092], [0.016, 0.108], [0.0078, 0.118], [0.0068, 0.13], [0.0068, 0.238], [0.0084, 0.243], [0.0084, 0.25]];
    var VF_IN = [[0.0, 0.0016], [0.0295, 0.0016], [0.0352, 0.005], [0.0403, 0.02], [0.0423, 0.045], [0.0398, 0.07], [0.0308, 0.092], [0.0148, 0.108], [0.0066, 0.118], [0.0056, 0.13], [0.0056, 0.248]];
    var VF_MARK = 0.19;
    function buildVolFlask() {
      var grp = new THREE.Group();
      var gl = lathe(VF_OUT, SEG, MAT.glass); gl.renderOrder = 3; grp.add(gl);
      var mark = new THREE.Mesh(new THREE.TorusGeometry(0.0069, 0.00045, 6, SEGS), MAT.ringMark); mark.rotation.x = Math.PI / 2; mark.position.y = VF_MARK; tagPart(mark, "mark"); grp.add(mark);
      var print = new THREE.Mesh(new THREE.CylinderGeometry(0.0437, 0.0437, 0.03, SEG, 1, true, -0.6, 1.2), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(128, 64, function (c, w, h) { drawVfPrint(c, w, h, 250); }) }));
      print.position.y = 0.045; print.renderOrder = 4; grp.add(print); D.vfPrint = print;
      var V = Vessel(VF_IN, VF_MARK, 250, SEGS);
      var liq = new THREE.Mesh(V.geo(0.002), MAT.liquid.clone()); liq.renderOrder = 1; grp.add(liq);
      var mGroup = new THREE.Group();
      var mpts = [[0.0001, 0], [0.002, 0.0002], [0.0042, 0.0009], [0.0056, 0.0026], [0.0056, 0], [0.0001, 0]];
      var mcup = lathe(mpts, 14, MAT.meniscus); mcup.renderOrder = 6; mGroup.add(mcup); mGroup.visible = false;
      tagPart(mGroup, "meniscus"); grp.add(mGroup);
      D.vfV = V; D.vfLiq = liq; D.vfMen = mGroup; D.vfLevel = 0.002;
      tagPart(grp, "volFlask");
      return grp;
    }
    function drawVfPrint(c, w, h, nom) { c.clearRect(0, 0, w, h); c.fillStyle = "#ffffff"; c.font = "bold 22px sans-serif"; c.textAlign = "center"; c.fillText(nom + " cm³", w / 2, 26); c.font = "15px sans-serif"; c.fillText("20 °C  In", w / 2, 50); }
    function buildStopper() {
      var s = lathe([[0.0001, 0], [0.0052, 0], [0.0062, 0.016], [0.0066, 0.018], [0.0105, 0.02], [0.0105, 0.03], [0.0001, 0.032]], 8, MAT.glass); s.renderOrder = 4;
      var grp = new THREE.Group(); grp.add(s); return tagPart(grp, "stopper");
    }
    function buildBalance() {
      var grp = new THREE.Group();
      var body = slab(0.17, 0.21, 0.05, 0.016, MAT.plasticGrey, 0.006); grp.add(body);
      var panel = new THREE.Group(); panel.position.set(0, 0.052, 0.09); panel.rotation.x = -0.55; grp.add(panel);
      panel.add(new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.03, 0.012), MAT.plasticBlack));
      var lcdTex = canvasTex(256, 80, function (c, w, h) { drawLCD(c, w, h, "0.00"); });
      var lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.022), new THREE.MeshBasicMaterial({ map: lcdTex })); lcd.position.set(-0.025, 0, 0.0065); panel.add(lcd);
      D.lcdTex = lcdTex; D.lcdText = "0.00";
      [[0x2e7d32, 0.033], [0xc62828, 0.057]].forEach(function (b) {
        var bt = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.004, 14), std(b[0], 0.5, 0)); bt.rotation.x = Math.PI / 2; bt.position.set(b[1], 0, 0.007); panel.add(bt);
      });
      var spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.008, 0.012, 12), MAT.darkSteel); spindle.position.set(0, 0.056, -0.015); grp.add(spindle);
      var pan = lathe([[0.0001, 0.0], [0.058, 0.0], [0.06, 0.003], [0.061, 0.006], [0.0585, 0.0065], [0.0001, 0.004]], SEG, MAT.brushed); pan.position.set(0, 0.062, -0.015); grp.add(pan);
      tagPart(grp, "balance");
      return grp;
    }
    function drawLCD(c, w, h, txt) {
      c.fillStyle = "#9fb48a"; c.fillRect(0, 0, w, h);
      c.fillStyle = "rgba(0,0,0,0.08)"; c.font = "bold 56px monospace"; c.textAlign = "right"; c.textBaseline = "middle"; c.fillText("88.88", w - 44, h / 2 + 2);
      c.fillStyle = "#1d2617"; c.fillText(txt, w - 44, h / 2 + 2); c.font = "bold 28px monospace"; c.fillText("g", w - 12, h / 2 + 8);
    }
    function setLCD(txt) {
      if (D.lcdText === txt) return; D.lcdText = txt;
      var t = D.lcdTex, cv = t.userData.canvas; drawLCD(cv.getContext("2d"), cv.width, cv.height, txt); t.needsUpdate = true;
    }
    function buildBoat() {
      var grp = new THREE.Group();
      var b = lathe([[0.0001, 0], [0.026, 0], [0.04, 0.013], [0.041, 0.0135]], 4, MAT.boat); b.rotation.y = Math.PI / 4; grp.add(b);
      var mound = lathe([[0.0001, 0.001], [0.02, 0.001], [0.014, 0.006], [0.006, 0.0095], [0.0001, 0.0105]], 18, MAT.powder);
      var mp = mound.geometry.attributes.position, rr = rng(4);
      for (var i = 0; i < mp.count; i++) { if (mp.getY(i) > 0.0015) mp.setY(i, mp.getY(i) * (0.85 + rr() * 0.3)); }
      mound.geometry.computeVertexNormals(); grp.add(mound); D.mound = mound;
      var r = rng(17), n = low ? 24 : 40;
      var pel = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0034, 8, 6), MAT.pellet, n), mtx = new THREE.Matrix4(), q = new THREE.Quaternion();
      for (var j = 0; j < n; j++) {
        var a = r() * TAU, rad = Math.sqrt(r()) * 0.017, layer = rad < 0.008 ? 1 : 0;
        q.setFromEuler(new THREE.Euler(r() * 0.6, r() * TAU, 0));
        mtx.compose(v3(Math.cos(a) * rad, 0.0022 + layer * 0.0032 * r(), Math.sin(a) * rad), q, new THREE.Vector3(1, 0.42, 1)); pel.setMatrixAt(j, mtx);
      }
      grp.add(pel); D.pellets = pel;
      return tagPart(grp, "boat");
    }
    function buildSpatula() {
      var s = new THREE.Shape();
      s.moveTo(-0.075, -0.0035); s.lineTo(0.055, -0.0035); s.quadraticCurveTo(0.068, -0.0075, 0.077, -0.0065); s.quadraticCurveTo(0.084, 0, 0.077, 0.0065);
      s.quadraticCurveTo(0.068, 0.0075, 0.055, 0.0035); s.lineTo(-0.075, 0.0035); s.quadraticCurveTo(-0.08, 0, -0.075, -0.0035);
      var geo = new THREE.ExtrudeGeometry(s, { depth: 0.0008, bevelEnabled: true, bevelThickness: 0.0003, bevelSize: 0.0003, bevelSegments: 1, curveSegments: 8 });
      geo.rotateX(-Math.PI / 2);
      var m = new THREE.Mesh(geo, MAT.brushed); var grp = new THREE.Group(); grp.add(m);
      return tagPart(grp, "spatula");
    }

    /* rack: wooden rack with an extruded top plate (six holes) and a pegged base */
    var RACK_X = [-0.125, -0.075, -0.025, 0.025, 0.075, 0.125];
    function tubeGlass(h) { return [[0.0001, 0], [0.0045, 0.0007], [0.0079, 0.0045], [0.0085, 0.012], [0.0085, h], [0.0094, h + 0.002]]; }
    var TUBE_V = Vessel([[0.0, 0.0008], [0.0042, 0.0012], [0.0074, 0.0045], [0.0078, 0.012], [0.0078, 0.118]], 0.06, 6.0, 14);
    function buildRack() {
      var grp = new THREE.Group();
      var shape = roundRect(0.32, 0.06, 0.006);
      RACK_X.forEach(function (x) { var h = new THREE.Path(); h.absarc(x, 0, 0.0102, 0, TAU, true); shape.holes.push(h); });
      var tg = new THREE.ExtrudeGeometry(shape, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.0015, bevelSegments: 1, curveSegments: 16 }); tg.rotateX(-Math.PI / 2);
      var top = new THREE.Mesh(tg, MAT.wood); top.position.y = 0.07; grp.add(top);
      var base = slab(0.32, 0.06, 0.012, 0.006, MAT.wood, 0.002); grp.add(base);
      [-0.154, 0.154].forEach(function (x) { var e = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.072, 0.056), MAT.wood); e.position.set(x, 0.046, 0); grp.add(e); });
      RACK_X.forEach(function (x) { var cup = lathe([[0.0001, 0.012], [0.009, 0.012], [0.0095, 0.016], [0.0001, 0.016]], 12, MAT.wood); cup.position.x = x; grp.add(cup); });
      return tagPart(grp, "rack");
    }
    function buildTestTube() {
      var grp = new THREE.Group();
      var gl = lathe(tubeGlass(0.118), SEGS, MAT.glass); gl.renderOrder = 4; grp.add(gl);
      var rim = new THREE.Mesh(new THREE.TorusGeometry(0.009, 0.0009, 6, SEGS), MAT.glassRim); rim.rotation.x = Math.PI / 2; rim.position.y = 0.12; grp.add(rim);
      var liq = new THREE.Mesh(TUBE_V.geo(TUBE_V.levelFor(5.0), 0.0002), MAT.liquid.clone()); liq.renderOrder = 1; grp.add(liq);
      grp.userData.liq = liq;
      return grp;
    }
    function stripTexture(top, bottom) {
      return canvasTex(32, 128, function (c, w, h) { c.fillStyle = top; c.fillRect(0, 0, w, h); var r = rng(3); for (var i = 0; i < 200; i++) { c.fillStyle = "rgba(255,255,255," + r() * 0.12 + ")"; c.fillRect(r() * w, r() * h, 1, 1); } if (bottom) { c.fillStyle = bottom; c.fillRect(0, h * 0.6, w, h * 0.4); } });
    }
    function buildLitmusPack(hex, css) {
      var grp = new THREE.Group();
      var vial = lathe([[0.0001, 0], [0.012, 0], [0.013, 0.003], [0.013, 0.05], [0.0115, 0.052]], 18, MAT.glass); vial.renderOrder = 4; grp.add(vial);
      var cap = lathe([[0.0001, 0.05], [0.0135, 0.05], [0.0135, 0.062], [0.0001, 0.062]], 18, std(hex, 0.6, 0)); grp.add(cap);
      for (var i = 0; i < 5; i++) { var s = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.046, 0.0005), std(0xffffff, 0.9, 0, { map: stripTexture(css) })); s.position.set((i - 2) * 0.0035, 0.025, (i % 2) * 0.002); s.rotation.z = (i - 2) * 0.04; grp.add(s); }
      return grp;
    }
    function buildZoboBottle() {
      var grp = new THREE.Group();
      var b = lathe([[0.0001, 0], [0.024, 0], [0.026, 0.006], [0.026, 0.085], [0.02, 0.105], [0.0105, 0.118], [0.0095, 0.14], [0.011, 0.142]], SEGS, MAT.glass); b.renderOrder = 3; grp.add(b);
      var zl = Vessel([[0, 0.002], [0.0245, 0.002], [0.0245, 0.085], [0.019, 0.104]], 0.08, 100, SEGS);
      var liq = new THREE.Mesh(zl.geo(0.075), std(0x7a1430, 0.15, 0, { transparent: true, opacity: 0.88 })); liq.renderOrder = 1; grp.add(liq);
      var cap = lathe([[0.0001, 0.138], [0.0118, 0.138], [0.0118, 0.152], [0.0001, 0.152]], 16, MAT.black); grp.add(cap);
      var lab = new THREE.Mesh(new THREE.CylinderGeometry(0.0263, 0.0263, 0.04, 20, 1, true, -1, 2), new THREE.MeshBasicMaterial({ map: canvasTex(128, 64, function (c, w, h) { c.fillStyle = "#f4e9d0"; c.fillRect(0, 0, w, h); c.fillStyle = "#7a1430"; c.font = "bold 26px sans-serif"; c.textAlign = "center"; c.fillText("zobo", w / 2, 40); }) }));
      lab.position.y = 0.045; grp.add(lab);
      return tagPart(grp, "zoboBottle");
    }
    function buildStrips() {      // litmus result strips lying on the tile in front of each tube
      var grp = new THREE.Group(); D.strips = [];
      RACK_X.forEach(function (x, i) {
        var pair = [];
        [["#c0302f", -0.006], ["#2f55c8", 0.006]].forEach(function (s) {
          var tex = stripTexture(s[0]);
          var m = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.0006, 0.05), std(0xffffff, 0.9, 0, { map: tex }));
          m.position.set(x + s[1], 0.0003, 0); m.visible = false; grp.add(m); pair.push({ mesh: m, tex: tex, base: s[0] });
        });
        D.strips.push(pair);
      });
      return tagPart(grp, "strips");
    }
    function setStrip(st, wet) {
      var cv = st.tex.userData.canvas, c = cv.getContext("2d");
      c.fillStyle = st.base; c.fillRect(0, 0, cv.width, cv.height);
      if (wet) { c.fillStyle = wet; c.fillRect(0, 0, cv.width, cv.height * 0.45); }
      st.tex.needsUpdate = true;
    }

    /* boards and bars (canvas plaques on a framed board) */
    function plaque(w, h, cw, ch, draw) {
      var grp = new THREE.Group();
      var frame = slab(w + 0.014, 0.012, h + 0.014, 0.004, MAT.wood, 0.002); grp.add(frame);
      var tex = canvasTex(cw, ch, draw);
      var face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
      face.position.set(0, (h + 0.014) / 2, 0.0063); grp.add(face);
      grp.userData.tex = tex; grp.userData.face = face;
      return grp;
    }
    function redraw(pl, draw) { var t = pl.userData.tex, cv = t.userData.canvas; draw(cv.getContext("2d"), cv.width, cv.height); t.needsUpdate = true; }
    function drawBoard(c, w, h) {
      var p = PAIRS[o.pair];
      c.fillStyle = "#1f3a2c"; c.fillRect(0, 0, w, h);
      c.fillStyle = "rgba(255,255,255,0.05)"; for (var i = 0; i < 60; i++) c.fillRect((i * 97) % w, (i * 53) % h, 40, 2);
      c.fillStyle = "#f4f1e6"; c.textAlign = "center"; c.font = "bold 46px sans-serif"; c.fillText(p.eq, w / 2, 110);
      c.font = "32px sans-serif"; c.fillText("burette: " + SP[p.burette.sp].f + " " + fx(p.burette.C, 3) + " mol dm⁻³   ·   flask: 25.0 cm³ " + SP[p.flask.sp].f, w / 2, 190);
      c.fillText("n(acid) : n(base) = " + ratioText(o.pair), w / 2, 260);
    }
    function ratioText(pk) { var p = PAIRS[pk], a = SP[p.burette.sp].role === "acid" ? p.burette : p.flask, b = a === p.burette ? p.flask : p.burette; return SP[b.sp].cap + " : " + SP[a.sp].cap; }
    function drawChips(c, w, h) {
      c.fillStyle = "#f4ecd8"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#b5341f"; c.textAlign = "center"; c.font = "bold 70px sans-serif"; c.fillText(ratioText(o.pair), w / 2, h / 2 + 10);
      c.font = "24px sans-serif"; c.fillStyle = "#333"; c.fillText("acid : base", w / 2, h - 18);
    }
    function drawScaleBar(c, w, h) {
      var a = st.analysis || analysis(o.sample), Vf = a.Vflask || 250, nSlices = Math.round(Vf / ALIQUOT);
      c.fillStyle = "#f6f2e6"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#222"; c.textAlign = "center"; c.font = "bold 30px sans-serif";
      c.fillText(fx(Vf, 0) + " ÷ 25.0 = " + fx(Vf / ALIQUOT, 0), w / 2, 46);
      var bw = (w - 60) / nSlices;
      for (var i = 0; i < nSlices; i++) { c.fillStyle = i === 0 && st.scaleShown ? "#e2a22a" : "#9fb7c8"; c.fillRect(30 + i * bw + 2, 80, bw - 4, 60); }
      c.fillStyle = "#222"; c.font = "22px sans-serif";
      c.fillText(st.scaleShown ? "one 25.0 cm³ portion of " + fx(Vf, 0) + " cm³" : "tap Show scale-up", w / 2, 178);
      if (a.dilution && st.scaleShown) c.fillText("dilution 100 ÷ 10.0 = 10", w / 2, 210);
    }
    function buildPurityBar() {
      var grp = new THREE.Group();
      var gl = lathe([[0.0001, 0], [0.018, 0], [0.019, 0.003], [0.019, 0.2], [0.0205, 0.203]], SEGS, MAT.glass); gl.renderOrder = 3; grp.add(gl);
      var act = new THREE.Mesh(new THREE.CylinderGeometry(0.0172, 0.0172, 1, SEGS), MAT.active); act.renderOrder = 1; grp.add(act);
      var inert = new THREE.Mesh(new THREE.CylinderGeometry(0.0172, 0.0172, 1, SEGS), MAT.inert); grp.add(inert);
      var sc = new THREE.Mesh(new THREE.CylinderGeometry(0.0193, 0.0193, 0.19, SEGS, 1, true, -0.8, 1.6), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(128, 512, function (c, w, h) { c.clearRect(0, 0, w, h); c.strokeStyle = "#111"; c.fillStyle = "#111"; c.font = "bold 26px sans-serif"; for (var i = 0; i <= 10; i++) { var y = h - 6 - i * (h - 12) / 10; c.lineWidth = i % 5 ? 2 : 4; c.beginPath(); c.moveTo(4, y); c.lineTo(i % 5 ? 34 : 50, y); c.stroke(); if (i % 5 === 0) c.fillText((i * 10) + " %", 56, y + 9); } }) }));
      sc.position.y = 0.0985; sc.renderOrder = 5; grp.add(sc);
      var base = lathe([[0.0001, -0.008], [0.03, -0.008], [0.03, 0], [0.0001, 0]], 20, MAT.darkSteel); grp.add(base);
      D.purAct = act; D.purInert = inert; D.purShown = 0;
      return tagPart(grp, "purityBar");
    }
    function buildEye() {
      var grp = new THREE.Group();
      var ball = new THREE.Mesh(new THREE.SphereGeometry(0.012, 20, 14), MAT.eyeWhite); grp.add(ball);
      var iris = lathe([[0.0001, 0.0116], [0.0055, 0.0103], [0.0058, 0.0099]], 18, MAT.iris); iris.rotation.x = Math.PI / 2; grp.add(iris);
      var pupil = lathe([[0.0001, 0.0119], [0.0026, 0.0114]], 14, MAT.pupil); pupil.rotation.x = Math.PI / 2; grp.add(pupil);
      var lid = new THREE.Mesh(new THREE.SphereGeometry(0.0128, 20, 10, 0, TAU, 0, Math.PI * 0.32), std(0x8a5a3c, 0.8, 0)); lid.rotation.x = 0.35; grp.add(lid);
      var lineGeo = new THREE.BufferGeometry().setFromPoints([v3(0, 0, 0), v3(0, 0, -1)]);
      var line = new THREE.Line(lineGeo, new THREE.LineDashedMaterial({ color: 0xd8222a, dashSize: 0.008, gapSize: 0.006 }));
      line.userData.noFit = true; D.sight = line;
      tagPart(grp, "eye");
      return grp;
    }
    function buildCard() {
      var tex = canvasTex(64, 128, function (c, w, h) { c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h); c.fillStyle = "#111"; c.fillRect(0, h * 0.55, w, h * 0.3); });
      var m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.0008), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
      var grp = new THREE.Group(); grp.add(m); return tagPart(grp, "card");
    }

    /* ---------------- assemble ---------------- */
    if (o.bench) { var benchTop = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.04, 0.56), MAT.bench); benchTop.position.y = -0.02; benchTop.userData.noFit = true; g.add(benchTop); A.bench = benchTop; }
    A.stand = buildStand(); A.clamp = buildClamp(); A.burette = buildBurette();
    A.flask = buildConical(); A.tile = buildTile(); A.pipette = buildPipette(); A.washBottle = buildWashBottle();
    A.funnel = buildFunnel(); A.beaker = buildBeaker(); A.rod = buildRod(); A.volFlask = buildVolFlask(); A.stopper = buildStopper();
    A.balance = buildBalance(); A.boat = buildBoat(); A.spatula = buildSpatula(); A.dropper = buildTeatDropper();
    A.rack = buildRack(); A.tubes = RACK.map(function (t) { return tagPart(buildTestTube(), t.part); });
    A.litmusRed = tagPart(buildLitmusPack(0xc0302f, "#c0302f"), "litmusRed"); A.litmusBlue = tagPart(buildLitmusPack(0x2f55c8, "#2f55c8"), "litmusBlue");
    A.dropperMO = tagPart(buildDropperBottle(0xe0601e, 0xc0441a), "dropperMO"); A.dropperPP = tagPart(buildDropperBottle(0xe8e8e0, 0x6a2a8a), "dropperPP");
    A.dropperMR = tagPart(buildDropperBottle(0xc81e2a, 0x8a1a1a), "dropperMR");
    A.indicator = tagPart(buildDropperBottle(0xe0601e, 0xc0441a), "indicator"); D.indLiq = A.indicator.children[1];
    A.zoboBottle = buildZoboBottle(); A.strips = buildStrips();
    A.board = tagPart(plaque(0.42, 0.15, 1024, 360, drawBoard), "equationBoard");
    A.chips = tagPart(plaque(0.12, 0.08, 256, 170, drawChips), "ratioChips");
    A.scaleBar = tagPart(plaque(0.2, 0.11, 400, 230, function (c, w, h) { c.fillStyle = "#f6f2e6"; c.fillRect(0, 0, w, h); }), "scaleBar");
    A.purityBar = buildPurityBar(); A.eye = buildEye(); A.card = buildCard();
    var ALL = ["stand", "clamp", "burette", "flask", "tile", "pipette", "washBottle", "funnel", "beaker", "rod", "volFlask", "stopper", "balance", "boat", "spatula", "dropper", "rack", "litmusRed", "litmusBlue", "dropperMO", "dropperPP", "dropperMR", "indicator", "zoboBottle", "strips", "board", "chips", "scaleBar", "purityBar", "eye", "card"];
    ALL.forEach(function (n) { g.add(A[n]); });
    A.tubes.forEach(function (t) { g.add(t); });
    g.add(D.sight);
    // drop and stream from the burette jet (world, not part of any part)
    var dropMat = MAT.liquid.clone();
    D.drop = lathe([[0.0001, 0], [0.0011, -0.0008], [0.0026, -0.0034], [0.0032, -0.0056], [0.0028, -0.0076], [0.0015, -0.0088], [0.0001, -0.0091]], 12, dropMat);
    D.drop.visible = false; D.drop.userData.noFit = true; D.drop.renderOrder = 2; g.add(D.drop);
    D.stream = new THREE.Mesh(new THREE.CylinderGeometry(0.0011, 0.0009, 1, 8, 1, true), dropMat); D.stream.visible = false; D.stream.userData.noFit = true; g.add(D.stream);

    // every mesh gets its own material so a highlight glows on that part only; re-link live handles afterwards
    var shared = {};
    g.traverse(function (m) { if (m.isMesh && m.material && !Array.isArray(m.material)) { var key = m.material.uuid; if (shared[key]) m.material = m.material.clone(); else shared[key] = true; } });
    D.burMat = D.burCol.material; D.burTaper.material = D.burMat; D.jetLiq.material = D.burMat;
    D.flaskMat = D.flaskLiq.material; D.dropMat = D.drop.material; D.stream.material = D.dropMat;

    /* ======================================================================
       4. STATE
       ====================================================================== */
    var st = {};
    function freshState() {
      o._boatSkipped = false; D.purShown = 0; D.purTarget = 0; D.vfLevel = 0.002;
      st = {
        mode: o.mode,
        // titrate / clinic / analysis bench
        bur: { rinsed: false, filled: false, funnelIn: false, bubble: true, level: 50.5, initial: null, C: 0, sp: "hcl" },
        flaskVol: 0, ind: null, delivered: 0, deliveredVis: 0, levelVis: 50.5, tap: 0, tapTarget: null, pipRinsed: false,
        lastDropAt: -10, swirl: 0, swirlT: 0, held: 0, rows: [], read: null, lateBubble: 0, funnelGain: 0,
        sys: null, flaskAt: "tile",
        // standard
        std: { weighed: false, dissolved: false, transferred: false, rinsed: false, filled: false, toMark: false, inverted: false, mixed: false, stoppered: false, vol: 0, balance: 0, diluted: false },
        // rack
        rack: { results: {}, last: null, anim: null },
        // analysis
        analysis: null, an: { dissolved: false, pipetted: false, titrated: false, scaleShown: false, calculated: false },
        scaleShown: false, clinicRun: null
      };
      configure();
    }
    function curInd() {
      if (o.indicator && o.indicator !== "litmus" && o.indicator !== "zobo") return o.indicator;
      if (st.mode === "analysis") return (SAMPLES[o.sample] || SAMPLES.pellets).ind;
      if (st.mode === "clinic") return o.fault === "wrongIndicator" || o.indicator !== "mo" ? "pp" : "mo";
      return PAIRS[o.pair].ind;
    }
    function configure() {
      if (st.mode === "analysis") { st.sys = sampleSys(o.sample); st.analysis = analysis(o.sample); }
      else if (st.mode === "clinic") { st.sys = JSON.parse(JSON.stringify(o.fault === "wrongIndicator" ? sysForPair("hcl-na2co3") : sysForPair("hcl-naoh"))); }
      else st.sys = sysForPair(o.pair);
      st.bur.sp = st.sys.burette.sp; st.bur.C = st.sys.burette.C;
      st.flaskC = st.sys.flask.C;
    }
    function effSys() {   // the solutions really in the burette and flask (after rinsing faults)
      var s = JSON.parse(JSON.stringify(st.sys));
      s.burette.C = st.bur.C; s.flask.C = st.flaskC; s.flask.V = Math.max(0.001, st.flaskVol);
      return s;
    }

    /* ======================================================================
       5. LAYOUT per mode
       ====================================================================== */
    var REST = {};   // rest poses per mode for movable things
    function place(obj, x, y, z, ry, rx, rz) { obj.visible = true; obj.position.set(x, y, z || 0); obj.rotation.set(rx || 0, ry || 0, rz || 0); }
    function layout() {
      ALL.forEach(function (n) { A[n].visible = false; });
      A.tubes.forEach(function (t) { t.visible = false; });
      D.sight.visible = false; D.drop.visible = false; D.stream.visible = false;
      var m = st.mode;
      if (m === "rack") {
        place(A.rack, 0, 0, 0);
        A.tubes.forEach(function (t, i) { t.visible = !RACK[i].zoboOnly || !!o.zobo; t.position.set(RACK_X[i], 0.016, 0); t.rotation.set(0, 0, 0); });
        place(A.tile, 0, 0, 0.08); A.tile.scale.set(1.4, 1, 0.45); A.tile.userData.noFit = true;
        place(A.strips, 0, 0.0075, 0.08); A.strips.userData.noFit = true;
        place(A.litmusRed, -0.18, 0, 0.06); place(A.litmusBlue, -0.18, 0, 0.1);
        place(A.dropperMO, 0.17, 0, -0.03); place(A.dropperPP, 0.17, 0, 0.02); place(A.dropperMR, 0.17, 0, 0.07);
        if (o.zobo) place(A.zoboBottle, -0.18, 0, -0.04);
        place(A.dropper, 0.20, 0.1, 0.07); A.dropper.visible = false;
      } else if (m === "standard") {
        A.tile.scale.set(1, 1, 1);
        place(A.balance, -0.23, 0, 0.0);
        place(A.boat, -0.23, 0.066, -0.015);
        place(A.spatula, -0.2, 0.0015, 0.15, 0.4);
        place(A.beaker, -0.05, 0, 0.03);
        place(A.rod, -0.05, 0.003, 0.03, 0, 0, -0.32); A.rod.position.set(-0.035, 0.004, 0.03);
        place(A.volFlask, 0.12, 0, 0.0);
        place(A.funnel, 0.05, 0.0, 0.15, 0.3, 0, Math.PI / 2); A.funnel.position.y = 0.0418;
        place(A.washBottle, 0.27, 0, -0.05);
        place(A.dropper, 0.17, 0.004, 0.15, -0.4, 0, Math.PI / 2);
        place(A.stopper, 0.2, 0, 0.07);
      } else {
        A.tile.scale.set(1, 1, 1);
        place(A.stand, 0, 0, 0); place(A.clamp, 0, 0.68, 0); place(A.burette, 0, 0, 0);
        place(A.tile, 0, 0, 0); place(A.flask, 0, 0.007, 0);
        place(A.pipette, -0.13, 0.0136, 0.17, 0.1, 0, -Math.PI / 2);
        place(A.washBottle, -0.27, 0, 0.05);
        place(A.indicator, 0.17, 0, 0.1);
        if (m !== "analysis") place(A.funnel, 0.27, 0.0418, 0.13, -0.4, 0, Math.PI / 2);
        if (m === "titrate") place(A.beaker, 0.25, 0, -0.06);
        if (o.card || m === "clinic") place(A.card, 0, 0.5, -0.03);
        if (m === "titrate" && o.board) { place(A.board, 0.33, 0.4, -0.25, -0.25); place(A.chips, 0.33, 0.24, -0.23, -0.25); }
        if (m === "analysis") {
          place(A.balance, -0.26, 0, -0.10, 0.3);
          place(A.volFlask, -0.15, 0, -0.05);
          place(A.scaleBar, 0.22, 0, -0.10, -0.35);
          place(A.purityBar, 0.18, 0, 0.06);
        }
        if (m === "clinic") { place(A.eye, 0.09, 0.5, 0.16, 0.5); }
      }
      g.parts = partsFor(m); g.userData.parts = g.parts;
      refreshStatic();
    }
    function partsFor(m) {
      var map = {}, list = PARTS[m] || [];
      var lookup = { tubeHCl: A.tubes[0], tubeVinegar: A.tubes[1], tubeNaOH: A.tubes[2], tubeLime: A.tubes[3], tubeWater: A.tubes[4], tubeSoap: A.tubes[5],
        tap: findPart(A.burette, "tap"), jet: findPart(A.burette, "jet"), bubble: D.bubble, film: D.film, filler: D.filler, mark: findPart(A.volFlask, "mark"),
        meniscus: m === "standard" ? D.vfMen : D.men, equationBoard: A.board, ratioChips: A.chips, indicator: A.indicator };
      list.forEach(function (n) { map[n] = lookup[n] || A[n] || null; });
      return map;
    }
    function findPart(root, id) { var f = null; root.traverse(function (c) { if (!f && c.userData && c.userData.partId === id && (!c.parent || !c.parent.userData || c.parent.userData.partId !== id)) f = c; }); return f; }

    /* ======================================================================
       6. ANIMATION QUEUE (logic is instant; the visuals catch up)
       ====================================================================== */
    var queue = [];
    function anim(dur, fn, done) { queue.push({ dur: dur, t: 0, fn: fn, done: done }); }
    function finish() { if (st.rack && st.rack.anim) { st.rack.anim = null; A.dropper.visible = false; refreshStatic(); } while (queue.length) { var a = queue.shift(); a.fn(1); if (a.done) a.done(); } st.deliveredVis = st.delivered; st.levelVis = st.bur.level; }
    function stepQueue(dt) {
      if (!queue.length) return;
      var a = queue[0]; a.t += dt; var k = Math.min(1, a.t / a.dur);
      a.fn(k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
      if (k >= 1) { queue.shift(); if (a.done) a.done(); }
    }
    function lerp(a, b, k) { return a + (b - a) * k; }

    /* ======================================================================
       7. ACTIONS
       ====================================================================== */
    var FLOW = { fast: 4.0, slow: 0.6 };
    function setLevel(r) { st.bur.level = r; }
    var act = {
      /* ---- burette / flask ---- */
      rinse: function (p) {
        if (st.mode === "standard") return act.rinseStd();
        var what = (p && p.what) || "both";
        var fault = st.mode === "clinic" ? o.fault : "none";
        if (what === "burette" || what === "both") { st.bur.rinsed = fault !== "wetBurette" && fault !== "noRinse"; }
        if (what === "pipette" || what === "both") { st.pipRinsed = fault !== "wetPipette"; }
        anim(0.6, function (k) { A.washBottle.rotation.z = Math.sin(k * Math.PI) * 0.4; });
        return true;
      },
      fill: function () {
        if (st.mode === "standard") return act.fillStd();
        st.bur.C = st.sys.burette.C * (st.bur.rinsed ? 1 : FAULT.wetDilution);
        st.bur.filled = true; st.bur.funnelIn = true; st.bur.bubble = true; st.bur.initial = null; st.funnelGain = 0; st.lateBubble = 0;
        setLevel(-0.30);
        anim(0.4, function (k) { placeFunnelOnBurette(k); });
        anim(1.0, function (k) { st.levelVis = lerp(50.5, -0.30, k); });
        return true;
      },
      runToJet: function () {
        if (!st.bur.filled) act.fill();
        var keepBubble = st.mode === "clinic" && o.fault === "bubble";
        st.bur.bubble = keepBubble;
        setLevel(0.00); st.bur.initial = 0.00;
        anim(0.6, function (k) { st.levelVis = lerp(-0.30, 0, k); });
        return true;
      },
      removeBubble: function () { return act.runToJet(); },
      removeFunnel: function () { st.bur.funnelIn = false; anim(0.5, function (k) { placeFunnelOnBench(k); }); return true; },
      pipette: function () {
        if (st.mode === "standard") return false;
        var dil = st.mode === "clinic" && o.fault === "wetPipette" ? FAULT.wetDilution : (st.pipRinsed || st.mode !== "titrate" ? 1 : FAULT.wetDilution);
        st.flaskC = st.sys.flask.C * dil; st.flaskVol = ALIQUOT; st.delivered = 0; st.deliveredVis = 0; st.ind = null; st.held = 0;
        if (st.mode === "analysis") st.an.pipetted = true;
        pipetteAnim();
        return true;
      },
      addIndicator: function (p) {
        if (st.mode === "rack") return act.test(p);
        var id = (p && p.indicator) || curInd();
        if (p && p.indicator) o.indicator = p.indicator;
        if (!st.flaskVol) act.pipette();
        st.ind = id;
        anim(0.7, function (k) { A.indicator.position.y = Math.sin(k * Math.PI) * 0.06; });
        return true;
      },
      open: function (p) {
        p = p || {}; var rate = p.rate === "slow" ? FLOW.slow : p.rate > 0 ? +p.rate : FLOW.fast;
        prepIfNeeded();
        if (p.to != null) st.tapTarget = +p.to; else if (p.by != null) st.tapTarget = st.bur.level + (+p.by); else st.tapTarget = null;
        st.tap = rate; return true;
      },
      close: function () { st.tap = 0; st.tapTarget = null; return true; },
      drip: function (p) {
        prepIfNeeded();
        var n = (p && p.n) || 1;
        for (var i = 0; i < n; i++) deliver(DROP);
        st.dropAnim = { t: 0 };
        return true;
      },
      runTo: function (p) {      // run the tap until the scale shows `reading` (instant logic, animated drain)
        prepIfNeeded();
        var target = p && p.reading != null ? +p.reading : +p;
        deliver(Math.max(0, target - st.bur.level));
        return true;
      },
      swirl: function () { st.swirlT = 1.6; st.held += 2; return true; },
      wait: function (p) { st.held += (p && p.s) || o.holdTime_s; return true; },
      read: function () { st.read = reading05(st.bur.level + (st.mode === "clinic" && o.fault === "parallax" ? parallaxShift(o.eye_cm) : 0)); return st.read; },
      record: function () {
        if (st.mode === "standard") return true;
        var r = readingTitrate();
        st.rows.push({ trial: st.rows.length === 0 ? "rough" : String(st.rows.length), initial: r.initial, final: r.final, titre: r.titre, colour: r.colour, overshot: r.overshot });
        return r;
      },
      refill: function () { st.bur.filled = false; st.bur.level = 50.5; st.levelVis = 50.5; st.flaskVol = 0; st.ind = null; st.delivered = 0; st.deliveredVis = 0; st.held = 0; st.read = null; return true; },
      preset: function (p) {     // L03 Tobi's runs, L04 pairs, L05 samples — the model decides every number
        p = p || {};
        if (p.pair) { o.pair = pairOf(p.pair); configure(); refreshStatic(); }
        if (p.sample) { o.sample = p.sample; configure(); refreshStatic(); }
        if (p.tobi != null) {
          act.refill(); act.rinse(); act.fill(); act.runToJet(); act.removeFunnel(); act.pipette(); act.addIndicator({ indicator: "mo" });
          var tb = tobi(+p.tobi); deliver(tb.final - st.bur.level); act.swirl(); act.wait();
          var rr = readingTitrate(); st.rows.push({ trial: tb.label, initial: rr.initial, final: rr.final, titre: rr.titre, colour: rr.colour, overshot: rr.overshot });
          return rr;
        }
        return act.run();
      },
      run: function () {          // full clean (or faulted, in clinic) titration to the end-point
        act.refill();
        var f = st.mode === "clinic" ? o.fault : "none";
        if (st.mode === "clinic") configure();
        act.rinse(); act.fill(); act.runToJet();
        if (!(st.mode === "clinic" && f === "funnelLeft")) act.removeFunnel();
        act.pipette(); act.addIndicator();
        var tt = titreFor(effSys(), st.ind);
        var vol = tt.titre + (f === "overshoot" ? FAULT.overshootDrops * DROP : 0);
        deliver(vol);
        act.swirl(); act.wait();
        if (st.mode === "clinic") st.clinicRun = faultRun(f, { eye_cm: o.eye_cm, indicator: o.indicator });
        if (st.mode === "analysis") st.an.titrated = true;
        return true;
      },
      titrate: function () { if (st.mode === "analysis" && !st.an.dissolved) act.dissolve(); return act.run(); },
      /* ---- analysis ---- */
      dissolve: function () {
        if (st.mode === "standard") return act.dissolveStd();
        st.an.dissolved = true; st.vfVol = (SAMPLES[o.sample] || {}).Vflask || 250;
        anim(1.2, function (k) { D.vfLevel = D.vfV.levelFor(k * 250); });
        return true;
      },
      showScaleUp: function () { st.scaleShown = true; st.an.scaleShown = true; refreshStatic(); return true; },
      calculate: function () {
        if (!st.an.titrated) act.run();
        st.an.calculated = true;
        var a = analysis(o.sample, readingTitrate().titre); D.purTarget = a.pct != null ? a.pct / 100 : 0;
        return true;
      },
      /* ---- standard ---- */
      weigh: function (p) {
        if (p && p.mass_g != null) o.mass_g = +p.mass_g;
        if (p && p.solid) o.solid = p.solid;
        var m = massTarget(); st.std.weighed = true;
        showSolid();
        anim(1.0, function (k) { st.std.balance = m * Math.min(1, k * 1.05); A.spatula.position.y = 0.0015 + Math.sin(k * Math.PI) * 0.09; });
        st.std.balance = m;
        return true;
      },
      dissolveStd: function () {
        if (!st.std.weighed) act.weigh();
        st.std.dissolved = true;
        anim(0.6, function (k) { A.boat.position.set(lerp(-0.23, -0.07, k), 0.066 + Math.sin(k * Math.PI) * 0.06, lerp(-0.015, 0.03, k)); A.boat.rotation.z = -k * 1.2; },
          function () { D.beakerSolid.visible = true; });
        anim(0.8, function (k) { D.beakerLevel = D.beakerV.levelFor(50 * k); A.rod.rotation.y = k * 12; D.beakerSolid.scale.setScalar(1 - k * 0.95); },
          function () { D.beakerSolid.visible = false; A.boat.position.set(-0.23, 0.066, -0.015); A.boat.rotation.z = 0; });
        return true;
      },
      transfer: function () {
        if (!st.std.dissolved) act.dissolveStd();
        st.std.transferred = true; st.std.vol = 50;
        anim(0.4, function (k) { placeFunnelOnVolFlask(k); });
        anim(1.2, function (k) { A.beaker.position.set(lerp(-0.05, 0.085, k), Math.sin(Math.min(1, k * 2) * Math.PI / 2) * 0.27, lerp(0.03, 0, k)); A.beaker.rotation.z = -k * 1.9; D.beakerLevel = D.beakerV.levelFor(50 * (1 - k)); D.vfLevel = D.vfV.levelFor(50 * k); },
          function () { A.beaker.position.set(-0.05, 0, 0.03); A.beaker.rotation.z = 0; });
        return true;
      },
      rinseStd: function () {
        st.std.rinsed = true; st.std.vol = Math.max(st.std.vol, 80);
        anim(0.9, function (k) { A.washBottle.rotation.z = Math.sin(k * Math.PI) * 0.5; D.vfLevel = D.vfV.levelFor(lerp(50, 80, k)); });
        return true;
      },
      fillStd: function () {
        if (!st.std.transferred) act.transfer();
        if (!st.std.rinsed) o._boatSkipped = true;
        st.std.filled = true; st.std.vol = 248;
        anim(0.4, function (k) { placeFunnelOnBench(k); });
        anim(1.2, function (k) { A.washBottle.rotation.z = Math.sin(k * Math.PI) * 0.5; D.vfLevel = D.vfV.levelFor(lerp(80, 248, k)); });
        return true;
      },
      toMark: function () {       // dropper: the last drops, bottom of the meniscus on the mark (or 2 cm³ over, flagged)
        if (!st.std.filled) act.fillStd();
        st.std.toMark = true; st.std.vol = 250 + (o.fault === "overshoot" ? STD.overshoot_cm3 : 0);
        anim(0.9, function (k) { A.dropper.position.set(lerp(0.17, 0.12, k), lerp(0.004, 0.27, Math.min(1, k * 2)), lerp(0.15, 0, k)); A.dropper.rotation.z = lerp(Math.PI / 2, 0, k); D.vfLevel = D.vfV.levelFor(lerp(248, st.std.vol, k)); },
          function () { A.dropper.position.set(0.17, 0.004, 0.15); A.dropper.rotation.z = Math.PI / 2; });
        return true;
      },
      invert: function () {
        if (!st.std.toMark) act.toMark();
        st.std.stoppered = true; st.std.inverted = true; st.std.mixed = true;
        anim(0.4, function (k) { A.stopper.position.set(lerp(0.2, 0.12, k), lerp(0, 0.243, k), lerp(0.07, 0, k)); });
        anim(1.6, function (k) { var a = Math.sin(k * Math.PI * 4) * Math.PI * 0.5 * Math.sin(k * Math.PI); A.volFlask.rotation.z = a; A.stopper.rotation.z = a; A.stopper.position.set(0.12 - Math.sin(a) * 0.243, Math.cos(a) * 0.243, 0); });
        return true;
      },
      dilute: function () { st.std.diluted = true; return true; },
      /* ---- rack ---- */
      test: function (p) {
        p = p || {};
        var ind = p.indicator || o.indicator || "mo";
        if (ind === "zobo" && !o.zobo) { o.zobo = true; layout(); }
        var t = p.tube ? rackResult(p.tube, ind) : null;
        if (!t) { var nxt = RACK.filter(function (x) { return (!x.zoboOnly || o.zobo) && !(st.rack.results[x.key] || {})[ind]; })[0] || RACK[0]; t = rackResult(nxt.key, ind); }
        st.rack.results[t.tube] = st.rack.results[t.tube] || {};
        st.rack.results[t.tube][ind] = t; st.rack.last = t;
        var idx = RACK.map(function (x) { return x.key; }).indexOf(t.tube);
        st.rack.anim = { idx: idx, ind: ind, t: 0, res: t };
        return t;
      },
      dip: function (p) { return act.test({ tube: p && p.tube, indicator: "litmus" }); },
      clearRack: function () { st.rack.results = {}; st.rack.last = null; refreshStatic(); return true; },
      reset: function () { freshState(); queue.length = 0; layout(); return true; }
    };
    act.drop = act.test; act.rinseBoat = act.rinseStd; act.fillToMark = act.toMark; act.transferStd = act.transfer;
    function prepIfNeeded() {
      if (!st.bur.filled) { act.rinse(); act.fill(); act.runToJet(); act.removeFunnel(); }
      if (!st.flaskVol) act.pipette();
      if (!st.ind) act.addIndicator();
    }
    /* deliver dv cm³ from the tap: scale reading changes by dv plus the bubble that escapes, minus funnel drips */
    function deliver(dv) {
      if (dv <= 0) return;
      var room = Math.max(0, 50 - st.bur.level); dv = Math.min(dv, room);
      st.delivered += dv; st.flaskVol += dv; st.held = 0;
      var extra = 0;
      if (st.bur.bubble && st.delivered > 1.0 && !st.lateBubble) { st.lateBubble = FAULT.bubble_cm3; extra += FAULT.bubble_cm3; st.bur.bubble = false; }
      if (st.bur.funnelIn && st.funnelGain < FAULT.funnel_cm3) { var gain = Math.min(FAULT.funnel_cm3 - st.funnelGain, dv * 0.25); st.funnelGain += gain; extra -= gain; }
      setLevel(st.bur.level + dv + extra);
      if (st.bur.funnelIn && st.funnelGain < FAULT.funnel_cm3 && st.delivered > 4) { var rest = FAULT.funnel_cm3 - st.funnelGain; st.funnelGain += rest; setLevel(st.bur.level - rest); }
    }
    function massTarget() { return o.mass_g != null ? +o.mass_g : (SOLIDS[o.solid] || SOLIDS.na2co3).mass_g; }
    function showSolid() { var naoh = o.solid === "naoh"; D.pellets.visible = naoh; D.mound.visible = !naoh; A.boat.visible = true; }

    function placeFunnelOnBurette(k) { A.funnel.visible = true; A.funnel.position.set(lerp(0.27, 0, k), lerp(0.0418, BUR.top - 0.05, k), lerp(0.13, 0, k)); A.funnel.rotation.set(0, 0, lerp(Math.PI / 2, 0, k)); }
    function placeFunnelOnBench(k) {
      if (st.mode === "standard") { A.funnel.position.set(lerp(0.12, 0.05, k), lerp(0.2, 0.0418, k), lerp(0, 0.15, k)); A.funnel.rotation.set(0, 0.3, lerp(0, Math.PI / 2, k)); return; }
      A.funnel.position.set(lerp(0, 0.27, k), lerp(BUR.top - 0.05, 0.0418, k), lerp(0, 0.13, k)); A.funnel.rotation.set(0, -0.4 * k, lerp(0, Math.PI / 2, k));
    }
    function placeFunnelOnVolFlask(k) { A.funnel.position.set(lerp(0.05, 0.12, k), lerp(0.0418, 0.2, k), lerp(0.15, 0, k)); A.funnel.rotation.set(0, 0.3, lerp(Math.PI / 2, 0, k)); }
    function pipetteAnim() {
      var px = 0.16;
      anim(0.5, function (k) { A.flask.position.x = lerp(0, px, k); A.tile.position.x = lerp(0, px, k); });
      anim(0.9, function (k) { A.pipette.position.set(lerp(-0.13, px, k), lerp(0.0136, 0.16, k), lerp(0.17, 0, k)); A.pipette.rotation.set(0, 0, lerp(-Math.PI / 2, 0, k)); D.pipLevel = 0.335; },
        function () { D.fillerBulb.scale.setScalar(1); });
      D.pipFrac = 0;
      anim(1.2, function (k) { D.pipLevel = lerp(0.335, 0.004, k); D.pipFrac = k; st.deliveredVis = 0; D.fillerBulb.scale.set(1, 1 - 0.2 * Math.sin(k * Math.PI), 1); });
      anim(0.8, function (k) { A.pipette.position.set(lerp(px, -0.13, k), lerp(0.16, 0.0136, k), lerp(0, 0.17, k)); A.pipette.rotation.set(0, 0.1 * k, lerp(0, -Math.PI / 2, k)); },
        function () { D.pipLevel = 0.335; });
      anim(0.5, function (k) { A.flask.position.x = lerp(px, 0, k); A.tile.position.x = lerp(px, 0, k); });
      st.flaskVisVol = 0;
    }

    /* ======================================================================
       8. READINGS (all from the model)
       ====================================================================== */
    function colourInfo() {
      if (!st.flaskVol) return { name: "empty", hex: WATER };
      var s = effSys(); s.flask.V = ALIQUOT;
      var pH = solvePH(s, st.delivered), c = colourAt(st.ind || "none", pH);
      return { name: c.name, hex: c.hex, a: c.a, pH: pH };
    }
    function readingTitrate() {
      var s = effSys(); s.flask.V = ALIQUOT;
      var ind = st.ind || curInd(), tt = titreFor(s, ind);
      var c = colourInfo(), ve = tt.endpoint;
      var passed = st.flaskVol > 0 && st.ind && ve != null && st.delivered >= ve - 1e-6;
      var overshot = passed && st.delivered > (tt.suitable ? tt.equivalence : ve) + CONCORDANT + 1e-9;
      var par = st.mode === "clinic" && o.fault === "parallax" ? parallaxShift(o.eye_cm) : 0;
      var initial = st.bur.initial != null ? st.bur.initial : 0;
      var finalExact = st.bur.level + par;
      var final = reading05(finalExact), titre = round(final - reading05(initial), 2);
      var titreExact = finalExact - initial;
      // the student's back-calculation uses the TRUE (labelled) concentrations, not the faulted ones
      var cc = calc(st.sys, titre);       // the student calculates from the recorded (0.05 cm³) titre
      var mean = meanConcordant(st.rows.filter(function (r) { return r.trial !== "rough"; }).map(function (r) { return r.titre; }));
      var out = {
        mode: st.mode, pair: o.pair, sample: st.mode === "analysis" ? o.sample : "jerrycan", indicator: ind,
        initial: round(reading05(initial), 2), final: final, titre: titre, titreExact: titreExact, delivered: st.delivered,
        equivalence: tt.equivalence, endpoint: ve, indicatorSuitable: tt.suitable, classTitre: reading05(tt.titre),
        colour: c.name, colourHex: c.hex, colourCss: cssHex(c.hex), pH: c.pH, atEndpoint: !!passed && !overshot, overshot: !!overshot,
        permanent: !!passed && st.held >= o.holdTime_s, flaskVolume: round(st.flaskVol, 2),
        n: st.sys.burette.C * st.delivered / 1000, C: cc.C, rho: cc.rho, ratio: cc.ratio, unknown: SP[st.sys.flask.sp].f,
        burette: { sp: st.sys.burette.sp, C: st.sys.burette.C }, flask: { sp: st.sys.flask.sp, C: st.sys.flask.C, V: ALIQUOT },
        rows: st.rows.slice(), mean: mean ? round(mean.mean, 2) : null, concordant: mean ? mean.values : [],
        flags: { rinsed: st.bur.rinsed, pipetteRinsed: st.pipRinsed, filled: st.bur.filled, bubble: st.bur.bubble, funnelIn: st.bur.funnelIn, indicatorAdded: !!st.ind },
        balance: null, rho_unit: "g dm⁻³"
      };
      out.fmt = { initial: fx(out.initial, 2), final: fx(final, 2), titre: fx(titre, 2), C: sigStr(cc.C, 3), rho: sigStr(cc.rho, 3), n: sigStr(out.n, 3), mean: out.mean != null ? fx(out.mean, 2) : "—", classTitre: fx(out.classTitre, 2), pH: c.pH != null ? fx(c.pH, 1) : "—" };
      if (out.mean != null) { var cm = calc(st.sys, mean.mean); out.Cmean = cm.C; out.fmt.Cmean = sigStr(cm.C, 3); }
      return out;
    }
    function reading() {
      var m = st.mode, r;
      if (m === "rack") {
        var res = st.rack.results, tested = {}, bothDone = true;
        RACK.forEach(function (t) {
          if (t.zoboOnly) return;
          var x = res[t.key] || {}; tested[t.key] = Object.keys(x);
          if (!x.mo || !x.pp) bothDone = false;
        });
        return { mode: "rack", indicator: o.indicator || "mo", zobo: !!o.zobo, results: JSON.parse(JSON.stringify(res)), last: st.rack.last, tested: tested,
          allTested: bothDone, tubes: RACK.filter(function (t) { return !t.zoboOnly || o.zobo; }).map(function (t) { return { key: t.key, part: t.part, label: t.label, pH: t.pH, kind: kind(t.pH) }; }), flags: {} };
      }
      if (m === "standard") {
        var fault = o.fault === "overshoot" || o.fault === "hotSolution" || o.fault === "boatNotRinsed" ? o.fault : (o._boatSkipped && st.std.filled ? "boatNotRinsed" : "none");
        var sd = standard(o.solid, massTarget(), fault);
        r = { mode: "standard", solid: o.solid, solidLabel: SOLIDS[o.solid].label, mass_g: sd.mass_g, balance: round(st.std.balance, 2), M: sd.M, n: sd.n, V_dm3: sd.V_dm3, C: sd.C, rho: sd.rho,
          Ctrue: sd.Ctrue, errPct: sd.errPct, primaryStandard: sd.primary, note: sd.note, steps: JSON.parse(JSON.stringify(st.std)), flaskVolume: st.std.vol,
          flags: { overshoot: fault === "overshoot", boatNotRinsed: fault === "boatNotRinsed", hotSolution: fault === "hotSolution" }, fault: fault,
          dilution: st.std.diluted ? sd.dilution : null, dilutionModel: sd.dilution };
        r.fmt = { mass_g: fx(sd.mass_g, 2), balance: fx(r.balance, 2), n: sigStr(sd.n, 3), C: sigStr(sd.C, 3), rho: sigStr(sd.rho, 3), Ctrue: sigStr(sd.Ctrue, 3), errPct: fx(sd.errPct, 1), dilutionC: sigStr(sd.dilution.C, 3), V_dm3: fx(sd.V_dm3, 3) };
        return r;
      }
      r = readingTitrate();
      if (m === "analysis") {
        var a = analysis(o.sample, st.an.titrated ? r.titre : null);
        r.analysis = a; r.steps = JSON.parse(JSON.stringify(st.an));
        r.balance = SAMPLES[o.sample] && SAMPLES[o.sample].mass_g != null ? SAMPLES[o.sample].mass_g : null;
        r.fmt.analysis = { titre: fx(a.titre, 2), C_aliquot: sigStr(a.C_aliquot, 3), scaleMoles: a.scaleMoles != null ? fx(a.scaleMoles, 0) : "—", scaleConc: a.scaleConc != null ? "1" : "—",
          massFound: a.massFound != null ? fx(a.massFound, 2) : "—", massWeighed: a.massWeighed != null ? fx(a.massWeighed, 2) : "—", pct: a.pct != null ? fx(a.pct, 1) : "—",
          otherMass: a.otherMass != null ? fx(a.otherMass, 2) : "—", C_original: a.C_original != null ? sigStr(a.C_original, 3) : "—", rho: a.rho != null ? sigStr(a.rho, 3) : "—" };
      }
      if (m === "clinic") {
        var fr = faultRun(o.fault, { eye_cm: o.eye_cm, indicator: o.indicator });
        var trueC = fr.Ctrue;
        var Cnow = r.flaskVolume ? calc(fr.trueSys, r.titreExact).C : NaN;
        r.fault = o.fault; r.faultLabel = fr.label; r.expected = fr; r.Ctrue = trueC;
        r.C = Cnow; r.errPct = isFinite(Cnow) ? (Cnow - trueC) / trueC * 100 : NaN;
        r.direction = !isFinite(Cnow) ? null : Math.abs(r.titreExact - fr.trueTitre) < 0.026 ? "none" : r.titreExact > fr.trueTitre ? "higher" : "lower";
        r.trueTitre = fr.trueTitre; r.uncertainty = { perReading: READ_STEP, titre: 2 * READ_STEP, pct: 2 * READ_STEP / r.trueTitre * 100 };
        r.flags.fault = o.fault; r.eye_cm = o.fault === "parallax" ? o.eye_cm : 0;
        r.fmt.C = sigStr(Cnow, 3); r.fmt.Ctrue = sigStr(trueC, 3); r.fmt.errPct = isFinite(r.errPct) ? fx(r.errPct, 1) : "—"; r.fmt.titreExact = fx(r.titreExact, 3);
        r.fmt.uncertaintyPct = fx(r.uncertainty.pct, 2);
      }
      return r;
    }

    /* ======================================================================
       9. PER-FRAME VISUALS
       ====================================================================== */
    var hiPart = null, hiMats = [];
    function highlight(part) {
      hiMats.forEach(function (h) { h.m.emissive.setHex(h.e); h.m.emissiveIntensity = h.i; });
      hiMats = []; hiPart = null;
      var obj = part && g.parts[part];
      if (!obj) return false;
      hiPart = part;
      obj.traverse(function (c) { if (c.isMesh && c.material && c.material.emissive) hiMats.push({ m: c.material, e: c.material.emissive.getHex(), i: c.material.emissiveIntensity }); });
      return true;
    }
    function viewFor(part, vo) {
      vo = vo || {};
      var obj = part && part !== "all" ? g.parts[part] : null, box = new THREE.Box3();
      g.updateWorldMatrix(true, true);
      if (obj) box.setFromObject(obj); else g.children.forEach(function (c) { if (c.visible && !c.userData.noFit) box.union(new THREE.Box3().setFromObject(c)); });
      if (box.isEmpty()) return null;
      var size = box.getSize(new THREE.Vector3()), target = box.getCenter(new THREE.Vector3());
      var fov = (vo.fov || 35) * Math.PI / 180, aspect = vo.aspect || 0.6, tf = Math.tan(fov / 2);
      var dist = Math.max(size.y / 2 / tf, size.x / 2 / (tf * aspect), 0.12) * 1.15 + size.z / 2;
      return { target: target, size: [size.x, size.y, size.z], dist: dist, pitch: 0.12, yaw: 0.25 };
    }

    function setLiquid(mat, hex, a) { mat.color.setHex(hex); mat.opacity = a; }
    function refreshStatic() {
      if (A.board.visible) redraw(A.board, drawBoard);
      if (A.chips.visible) redraw(A.chips, drawChips);
      if (A.scaleBar.visible) redraw(A.scaleBar, drawScaleBar);
      // indicator bottle colour follows the chosen indicator
      var ih = { mo: 0xe0601e, pp: 0xe8e8e0, mr: 0xc81e2a, litmus: 0x7a4aa5 }[curInd()] || 0xe0601e;
      if (D.indLiq && D.indLiq.material) D.indLiq.material.color.setHex(ih);
      var vfNom = st.mode === "analysis" ? ((SAMPLES[o.sample] || {}).Vflask || 250) : 250;
      A.volFlask.scale.setScalar(Math.cbrt(vfNom / 250));
      if (D.vfPrintNom !== vfNom) { D.vfPrintNom = vfNom; var pt = D.vfPrint.material.map, pc = pt.userData.canvas; drawVfPrint(pc.getContext("2d"), pc.width, pc.height, vfNom); pt.needsUpdate = true; }
      // rack: reset strips and tubes to the recorded results
      if (st.mode === "rack") {
        RACK.forEach(function (t, i) {
          var res = st.rack.results[t.key] || {}, last = null;
          Object.keys(res).forEach(function (k2) { if (k2 !== "litmus") last = res[k2]; });
          var lm = A.tubes[i].userData.liq.material;
          if (last) setLiquid(lm, last.hex, 0.9); else setLiquid(lm, t.key === "lime" ? 0xe9f0c8 : WATER, 0.5);
          var lit = res.litmus;
          D.strips[i].forEach(function (s2, j) { s2.mesh.visible = !!lit; if (lit) setStrip(s2, j === 0 ? (lit.redLitmus === "blue" ? "#2f55c8" : null) : (lit.blueLitmus === "red" ? "#c0302f" : null)); });
        });
      }
    }

    var clock = 0;
    function update(dt, t) {
      dt = Math.min(dt || 0.016, 0.1); clock = t != null ? t : clock + dt;
      stepQueue(dt);
      var m = st.mode;
      // tap flow (time-based logic)
      if (st.tap > 0 && (m === "titrate" || m === "clinic" || m === "analysis")) {
        var dv = st.tap * dt;
        if (st.tapTarget != null) dv = Math.min(dv, Math.max(0, st.tapTarget - st.bur.level));
        if (dv <= 1e-9 || st.bur.level >= 50) { st.tap = 0; st.tapTarget = null; } else deliver(dv);
      }
      if (st.swirlT > 0) { st.swirlT -= dt; st.held += dt; } else if (st.ind && st.flaskVol) st.held += dt;
      if (m === "rack") { updateRack(dt); }
      else if (m === "standard") { updateStandard(dt); }
      else updateBench(dt, clock);
      if (hiPart) { var p = 0.3 + 0.3 * Math.sin(clock * 6); hiMats.forEach(function (h) { h.m.emissive.setHex(0xffb23f); h.m.emissiveIntensity = p; }); }
    }
    function updateRack(dt) {
      var a = st.rack.anim; if (!a) { A.dropper.visible = false; return; }
      a.t += dt;
      var x = RACK_X[a.idx], tubeObj = A.tubes[a.idx];
      if (a.ind === "litmus") {           // two strips touched to the tube then laid on the tile
        if (a.t > 0.8) { st.rack.anim = null; refreshStatic(); }
        return;
      }
      var ph = a.t;
      A.dropper.visible = ph < 1.6;
      A.dropper.position.set(lerp(0.2, x, Math.min(1, ph / 0.5)), 0.2, lerp(0.03, 0, Math.min(1, ph / 0.5)));
      D.teat.scale.set(1, ph > 0.55 && ph < 0.8 ? 0.8 : 1, 1);
      D.teatDrop.visible = ph > 0.6 && ph < 0.95;
      if (D.teatDrop.visible) { var q = (ph - 0.6) / 0.35; D.teatDrop.position.y = -0.004 - q * q * 0.1; }
      var lm = tubeObj.userData.liq.material, base = RACK[a.idx].key === "lime" ? 0xe9f0c8 : WATER, f = clamp01((ph - 0.95) / 0.6);
      if (ph > 0.95) setLiquid(lm, mix(base, a.res.hex, f), 0.5 + 0.4 * f);
      if (ph > 1.7) { st.rack.anim = null; A.dropper.visible = false; }
    }
    function updateStandard(dt) {
      setLCD(fx(st.std.balance, 2));
      var vf = st.std.vol;
      var lv = D.vfLevel;
      if (Math.abs(lv - (D.vfDrawn || -1)) > 0.0003) { D.vfDrawn = lv; D.vfLiq.geometry.dispose(); D.vfLiq.geometry = D.vfV.geo(lv); }
      D.vfMen.visible = lv > 0.13; D.vfMen.position.y = lv;
      var bl = D.beakerLevel;
      if (Math.abs(bl - (D.bkDrawn || -1)) > 0.0003) { D.bkDrawn = bl; D.beakerLiq.geometry.dispose(); D.beakerLiq.geometry = D.beakerV.geo(bl); }
      D.beakerLiq.visible = bl > 0.003;
      var hex = 0xb9d8ea;
      setLiquid(D.vfLiq.material, hex, 0.6); setLiquid(D.beakerLiq.material, hex, 0.6);
      if (!st.std.weighed) { A.boat.visible = true; D.mound.visible = false; D.pellets.visible = false; }
      void vf; void dt;
    }
    function updateBench(dt, t) {
      // visible burette level follows the logical level at ≤ 6 cm³ s⁻¹
      if (!queue.length) {
        var dl = st.bur.level - st.levelVis, step = 6 * dt;
        st.levelVis += Math.abs(dl) <= step ? dl : Math.sign(dl) * step;
        var dd = st.delivered - st.deliveredVis;
        st.deliveredVis += Math.abs(dd) <= step ? dd : Math.sign(dd) * step;
      }
      var flowingVis = Math.abs(st.delivered - st.deliveredVis) > 1e-4 || st.tap > 0;
      var lvl = st.levelVis, yL = yForReading(clamp(lvl, -4.4, 50.5));
      var empty = lvl >= 50.4;
      var h = Math.max(0.0005, yL - (BUR.glassBot + 0.034));
      D.burCol.scale.set(1, h, 1); D.burCol.position.y = BUR.glassBot + 0.034 + h / 2;
      D.burCol.visible = !empty; D.burTaper.visible = !empty || st.bur.filled; D.men.visible = !empty; D.men.position.y = yL;
      D.jetLiq.visible = st.bur.filled && !st.bur.bubble ? true : st.bur.filled;
      D.bubble.visible = st.bur.filled && st.bur.bubble && (m2() === "clinic" || m2() === "titrate");
      D.film.visible = st.bur.filled ? st.bur.C < st.sys.burette.C - 1e-9 && lvl < 3 : false;
      setLiquid(D.burMat, st.bur.sp === "naoh" ? 0xc4dfe9 : 0xbcd9ec, 0.55);
      // tap key: lever across = closed, along the jet = open; turns while liquid runs
      var open = flowingVis || !!st.dropAnim;
      var target = open ? (st.tap && st.tap < 1 ? -0.9 : 0) : -Math.PI / 2;
      D.tapKey.rotation.x += (target - D.tapKey.rotation.x) * Math.min(1, dt * 12);
      // flask liquid: 25.0 cm³ + delivered (visual), colour from the model at the visual volume
      var fv = st.flaskVol ? ALIQUOT + st.deliveredVis : 0;
      if (st.flaskVol) fv = ALIQUOT * D.pipFrac + st.deliveredVis;
      D.flaskLiq.visible = fv > 0.2; D.flaskSurf.visible = fv > 0.2;
      var lv = FLASK_V.levelFor(Math.max(0.3, fv));
      if (Math.abs(lv - D.flaskLevel) > 0.0003) { D.flaskLevel = lv; D.flaskLiq.geometry.dispose(); D.flaskLiq.geometry = FLASK_V.geo(lv); }
      var sr = FLASK_V.rAt(lv) - 0.0005; D.flaskSurf.scale.set(sr, sr, 1); D.flaskSurf.position.y = lv + 0.0002;
      var col = { hex: WATER, a: 0.5 };
      if (st.flaskVol) { var s = effSys(); s.flask.V = ALIQUOT; col = colourAt(st.ind || "none", solvePH(s, st.deliveredVis)); }
      setLiquid(D.flaskMat, col.hex, col.a);
      // swirl: the flask circles, the surface rotates; a streak of the end colour shows where each drop lands until swirled away
      var swirlAmp = st.swirlT > 0 ? 0.006 : flowingVis ? 0.003 : 0;
      st.swirl += (swirlAmp - st.swirl) * Math.min(1, dt * 6);
      A.flask.position.z = Math.cos(t * 9) * st.swirl; if (!queue.length) A.flask.position.x = Math.sin(t * 9) * st.swirl;
      D.flaskSurf.rotation.z += dt * (st.swirl * 900);
      D.flaskSurf.material.opacity = Math.min(0.6, st.swirl * 120);
      var streak = D.flaskStreak;
      if (st.ind && st.flaskVol && (flowingVis || st.dropAnim)) {
        var se = effSys(); se.flask.V = ALIQUOT;
        var local = colourAt(st.ind, solvePH(se, st.deliveredVis + 1.5));    // drop-rich spot: as if 1.5 cm³ more had mixed there
        streak.material.color.setHex(local.hex); st.streak = 0.9;
      }
      st.streak = Math.max(0, (st.streak || 0) - dt * (st.swirlT > 0 ? 2.5 : 0.6));
      streak.material.opacity = st.streak * 0.85; streak.position.set(0.004, lv + 0.0004, 0.002); streak.scale.setScalar(0.009 + 0.004 * st.streak);
      // drop and stream
      var jetY = BUR.jetTip, surfY = A.flask.position.y + lv;
      setLiquid(D.dropMat, 0xd7ebf5, 0.6);
      if (flowingVis && (st.tap >= 1 || (!st.tap && Math.abs(st.delivered - st.deliveredVis) > 0.3))) {
        var len = Math.max(0.005, jetY - surfY); D.stream.visible = true; D.stream.scale.set(1, len, 1); D.stream.position.set(0, surfY + len / 2, 0); D.drop.visible = false;
      } else if (st.dropAnim || (flowingVis && st.tap > 0)) {
        D.stream.visible = false;
        var da = st.dropAnim || { t: (t * 1.5) % 0.75 }; if (st.dropAnim) st.dropAnim.t += dt;
        var q = da.t; D.drop.visible = true;
        if (q < 0.35) { var sgr = 0.35 + 0.65 * (q / 0.35); D.drop.scale.set(sgr, sgr * (1 + q), sgr); D.drop.position.set(0, jetY, 0); }
        else { var ff = Math.min(1, (q - 0.35) / 0.25); D.drop.scale.set(0.9, 1.25, 0.9); D.drop.position.set(0, jetY - 0.004 - ff * ff * (jetY - 0.004 - surfY), 0); if (q > 0.6) D.drop.visible = false; }
        if (st.dropAnim && st.dropAnim.t > 0.75) st.dropAnim = null;
      } else { D.stream.visible = false; D.drop.visible = false; }
      // funnel left in: a drop hangs from the stem and falls in
      D.funnelDrop.visible = st.bur.funnelIn && st.bur.filled && st.funnelGain < FAULT.funnel_cm3 + 1e-9 && m2() !== "standard";
      if (D.funnelDrop.visible) D.funnelDrop.position.set(0, -0.004 - ((t * 0.8) % 1) * 0.03, 0);
      // pipette liquid
      if (D.pipLevel !== D.pipDrawn) { D.pipDrawn = D.pipLevel; D.pipLiq.geometry.dispose(); D.pipLiq.geometry = PIP_V.geo(Math.max(0.0025, D.pipLevel), 0.0002); }
      setLiquid(D.pipLiq.material, 0xb9d8ea, 0.6);
      // analysis: volumetric flask with the dissolved sample, balance shows the sample mass, purity bar fills
      if (m2() === "analysis") {
        var smp = SAMPLES[o.sample] || {};
        setLCD(fx(smp.mass_g || 0, 2));
        var lvv = st.an.dissolved ? D.vfLevel : 0.002;
        if (Math.abs(lvv - (D.vfDrawn || -1)) > 0.0003) { D.vfDrawn = lvv; D.vfLiq.geometry.dispose(); D.vfLiq.geometry = D.vfV.geo(lvv); }
        D.vfLiq.visible = st.an.dissolved; D.vfMen.visible = st.an.dissolved && lvv > 0.13; D.vfMen.position.y = lvv;
        setLiquid(D.vfLiq.material, o.sample === "vinegar" ? 0xe8d6a8 : 0xb9d8ea, 0.6);
        var pct = st.an.calculated ? (D.purTarget || 0) : 0;
        D.purShown += (pct - D.purShown) * Math.min(1, dt * 3);
        var H = 0.19, ha = Math.max(0.0005, H * D.purShown), hb = Math.max(0.0005, st.an.calculated && pct > 0 ? H - ha : 0.0005);
        D.purAct.scale.set(1, ha, 1); D.purAct.position.y = 0.003 + ha / 2; D.purInert.scale.set(1, hb, 1); D.purInert.position.y = 0.003 + ha + hb / 2;
        D.purInert.visible = st.an.calculated && pct > 0 && o.sample !== "vinegar"; D.purAct.visible = D.purShown > 0.002;
      }
      // clinic: eye at the meniscus height (+eye_cm), dashed sight line to the apparent reading on the scale
      if (m2() === "clinic") {
        var showEye = o.fault === "parallax";
        A.eye.visible = showEye; D.sight.visible = showEye;
        if (showEye) {
          var eyeY = yL + clamp(o.eye_cm, -10, 10) * 0.01;
          A.eye.position.set(0.1, eyeY, 0.13); A.eye.scale.setScalar(1.7);
          var ap = yForReading(lvl + parallaxShift(o.eye_cm));
          var p0 = A.eye.position.clone(), p1 = v3(0, yL, 0), dir2 = p1.clone().sub(p0);
          var tSc = (BUR.rOut - p0.z) / dir2.z; void tSc;
          var hit = v3(0.004, ap, BUR.rOut + 0.001);
          D.sight.geometry.setFromPoints([p0, p1.lerp(hit, 1)]); D.sight.computeLineDistances();
          A.eye.lookAt(v3(0, yL, 0).add(g.position));
        }
        A.card.position.y = yL - 0.008;
      } else if (A.card.visible) A.card.position.y = yL - 0.008;
    }
    function m2() { return st.mode; }

    /* ======================================================================
       10. API
       ====================================================================== */
    function setState(patch) {
      patch = patch || {};
      var modeChanged = patch.mode && patch.mode !== st.mode && MODES.indexOf(patch.mode) >= 0;
      for (var key in patch) if (key !== "mode" && patch[key] !== undefined) o[key] = patch[key];
      if (patch.pair) o.pair = pairOf(patch.pair);
      if (modeChanged) { o.mode = patch.mode; queue.length = 0; freshState(); layout(); return api; }
      if (patch.pair || patch.sample || patch.fault !== undefined) {
        configure();
        if (st.mode === "clinic" && patch.fault !== undefined) { act.refill(); st.clinicRun = null; }
        if (st.mode === "analysis" && patch.sample) { st.an = { dissolved: false, pipetted: false, titrated: false, scaleShown: false, calculated: false }; st.scaleShown = false; act.refill(); D.purShown = 0; }
      }
      if (patch.solid || patch.mass_g !== undefined) { if (st.std.weighed) { st.std.balance = massTarget(); showSolid(); } }
      if (patch.zobo !== undefined || patch.board !== undefined || patch.card !== undefined) layout();
      if (patch.indicator && st.mode !== "rack" && st.ind) st.ind = patch.indicator;
      refreshStatic();
      return api;
    }
    function action(name, payload) {
      var fn = act[name];
      if (!fn) return false;
      var res = fn(payload);
      if (payload && payload.instant) finish();
      return res;
    }
    var api = g;
    attachCompat(g, {}, update, setState);
    g.reading = reading; g.action = action; g.highlight = highlight; g.clearHighlight = function () { highlight(null); };
    g.viewFor = viewFor; g.partsFor = function (m) { return partsFor(m || st.mode); }; g.finish = finish; g.busy = function () { return queue.length > 0 || st.tap > 0; };
    g.reset = function () { act.reset(); return g; }; g.getMode = function () { return st.mode; }; g.settings = function () { var c = {}; for (var q in o) c[q] = o[q]; return c; };
    g.actions = Object.keys(act);
    function shown(c) { var q = c; while (q) { if (!q.visible) return false; q = q.parent; } return true; }
    g.triangles = function () { var n = 0; g.traverse(function (c) { if (c.isMesh && shown(c) && c.geometry) { var gi = c.geometry; var tri = (gi.index ? gi.index.count : gi.attributes.position.count) / 3; n += c.isInstancedMesh ? tri * c.count : tri; } }); return Math.round(n); };
    g.drawCalls = function () { var n = 0; g.traverse(function (c) { var vis = true, p = c; while (p) { if (!p.visible) { vis = false; break; } p = p.parent; } if (vis && (c.isMesh || c.isLine)) n++; }); return n; };
    g.state = function () { return st; };

    // labels (optional 3D sprites, ≤ 20 characters)
    var LABEL = { burette: "Burette", tap: "Tap", jet: "Jet", meniscus: "Meniscus", flask: "Conical flask", tile: "White tile", pipette: "Pipette 25.0 cm³", filler: "Filler",
      balance: "Balance", volFlask: "Volumetric flask", mark: "Mark", beaker: "Beaker", funnel: "Funnel", rack: "Rack", eye: "Eye", purityBar: "Purity", scaleBar: "Scale-up" };
    var labelSprites = [];
    function buildLabels() {
      labelSprites.forEach(function (s) { g.remove(s); }); labelSprites = [];
      if (!o.labels || !global.SceneKit || !SceneKit.labelTexture) return;
      Object.keys(g.parts).forEach(function (pn) {
        var obj = g.parts[pn]; if (!obj || !LABEL[pn] || !obj.visible) return;
        var tex = SceneKit.labelTexture(LABEL[pn], { bg: "rgba(20,24,30,0.78)", size: 40 });
        var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
        var b = new THREE.Box3().setFromObject(obj), c = b.getCenter(new THREE.Vector3());
        sp.position.set(c.x + 0.06, b.max.y + 0.012, c.z); var hh = 0.022; sp.scale.set(hh * tex.userData.aspect, hh, 1);
        sp.userData.noFit = true; sp.renderOrder = 20; g.add(sp); labelSprites.push(sp);
      });
    }
    var _layout = layout;
    layout = function () { _layout(); g.updateWorldMatrix(true, true); buildLabels(); };

    freshState();
    layout();
    return g;
  }

  global.TitrationBench = { create: create, model: model, defaults: DEFAULTS, modes: MODES, PARTS: PARTS, makeHighlighter: makeHighlighter, version: 1 };
})(typeof window !== "undefined" ? window : globalThis);
