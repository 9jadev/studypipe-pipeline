/* =========================================================
   StudyPipe · AnalysisBench v3 — studio-grade parametric 3D qualitative-analysis bench
   Classic script, 100 % offline, needs window.THREE (window.SceneKit optional for labels).
   window.AnalysisBench = { create(opts), model, makeHighlighter }
   create(opts) -> THREE.Group with .update(dt,t), .tick, .setState(patch), .action(name,payload),
                   .reading(), .highlight(part), .reset(), .parts, .group
   opts: mode, sample|cation|anion|organic|gas, reagent, excess,
         slots   (array of ids, one tube each; default = the mode's list),
         slotKey ("cation" | "anion" | "organic" | "gas" | "sample" | "reagent"),
         labels  ({ id: "label" } for the floating tag over the active tube)
   v3: procedural seeded textures (tiled slate-navy backsplash, speckled dark granite benchtop
       with bevelled lip, oak wood grain rack with turned posts & brass pins, brushed steel),
       borosilicate LatheGeometry glassware, labelled mode-matched reagent bottles (clear & amber),
       Pasteur pipette with internal liquid column & meniscus ripple, grounded per-mode apparatus
       (Bunsen burner on ceramic mat with rubber gas hose & animated flame/wire, retort stand with
       ring clamp + funnel + graduated conical flask, gas jar with dynamic delivery tube & rubber
       bung + litmus strip), true natural organic sample colours.
   ========================================================= */
(function (global) {
  "use strict";

  var CATIONS = {
    ca:  { label: "Ca²⁺",  colour: 0xeef4f8, naohDrops: "white precipitate", naohExcess: "insoluble in excess", nh3Drops: "no precipitate", nh3Excess: "no precipitate", confirm: "brick-red flame; white CaC₂O₄ with ammonium oxalate", ion: "Ca²⁺", flame: "brick-red" },
    cu:  { label: "Cu²⁺",  colour: 0x5fa8e8, naohDrops: "blue precipitate", naohExcess: "insoluble in excess", nh3Drops: "light-blue precipitate", nh3Excess: "dissolves to a deep-blue solution", confirm: "deep-blue tetraammine complex", ion: "Cu²⁺", flame: "blue-green" },
    fe2: { label: "Fe²⁺",  colour: 0xb9d9a8, naohDrops: "dirty-green precipitate", naohExcess: "insoluble in excess; turns brown on standing", nh3Drops: "dirty-green precipitate", nh3Excess: "insoluble in excess", confirm: "Turnbull's blue with K₃[Fe(CN)₆]", ion: "Fe²⁺" },
    fe3: { label: "Fe³⁺",  colour: 0xe8c070, naohDrops: "reddish-brown precipitate", naohExcess: "insoluble in excess", nh3Drops: "reddish-brown precipitate", nh3Excess: "insoluble in excess", confirm: "blood-red with KSCN", ion: "Fe³⁺" },
    nh4: { label: "NH₄⁺",  colour: 0xeef4f8, naohDrops: "no precipitate", naohExcess: "no precipitate; on warming a gas turns moist red litmus blue", nh3Drops: "no visible reaction", nh3Excess: "no visible reaction", confirm: "dense white fumes with concentrated HCl; brown with Nessler's reagent", ion: "NH₄⁺" },
    zn:  { label: "Zn²⁺",  colour: 0xeef4f8, naohDrops: "white gelatinous precipitate", naohExcess: "dissolves to a colourless solution", nh3Drops: "white gelatinous precipitate", nh3Excess: "dissolves to a colourless solution", confirm: "soluble in both excess NaOH and excess NH₃", ion: "Zn²⁺" },
    al:  { label: "Al³⁺",  colour: 0xeef4f8, naohDrops: "white gelatinous precipitate", naohExcess: "dissolves to a colourless solution", nh3Drops: "white gelatinous precipitate", nh3Excess: "insoluble in excess", confirm: "no yellow with KI or K₂CrO₄; insoluble in excess NH₃", ion: "Al³⁺" },
    pb:  { label: "Pb²⁺",  colour: 0xeef4f8, naohDrops: "white precipitate", naohExcess: "dissolves to a colourless solution", nh3Drops: "white precipitate", nh3Excess: "insoluble in excess", confirm: "bright yellow PbI₂ with KI; yellow PbCrO₄ with K₂CrO₄", ion: "Pb²⁺" },
    na:  { label: "Na⁺",   colour: 0xeef4f8, naohDrops: "no precipitate", naohExcess: "no precipitate", nh3Drops: "no precipitate", nh3Excess: "no precipitate", confirm: "golden-yellow flame", ion: "Na⁺", flame: "golden-yellow" },
    k:   { label: "K⁺",    colour: 0xeef4f8, naohDrops: "no precipitate", naohExcess: "no precipitate", nh3Drops: "no precipitate", nh3Excess: "no precipitate", confirm: "lilac flame", ion: "K⁺", flame: "lilac" },
    ba:  { label: "Ba²⁺",  colour: 0xeef4f8, naohDrops: "no precipitate", naohExcess: "no precipitate", nh3Drops: "no precipitate", nh3Excess: "no precipitate", confirm: "apple-green flame", ion: "Ba²⁺", flame: "apple-green" }
  };

  var SAMPLES = {
    a: { label: "A borehole", colour: 0xd8ecf6, kind: "liquid", flame: "none", note: "clear, leaves a faint brown film" },
    b: { label: "B drainage", colour: 0x5e5a2c, kind: "liquid", flame: "none", note: "dark, oily, rotten-egg smell" },
    c: { label: "C powder", colour: 0xf4f0e6, kind: "solid", flame: "brick-red", note: "white powder, partly dissolves" },
    d: { label: "D control", colour: 0xe4f3fb, kind: "liquid", flame: "none", note: "clear, no residue" },
    e: { label: "E well", colour: 0xe2ecd8, kind: "liquid", flame: "none", note: "clear, white residue on evaporation" },
    f: { label: "F hydrate", colour: 0xffffff, kind: "solid", flame: "none", note: "white crystals, water on heating" },
    x: { label: "Unknown X", colour: 0x6fa6e0, kind: "solid", flame: "brick-red", note: "blue filtrate + white residue" }
  };

  var ANIONS = {
    so4: { label: "SO₄²⁻", ba: "white precipitate", acid: "insoluble in dilute HCl", ag: "no precipitate", ring: "no ring", confirm: "BaSO₄ insoluble in HCl" },
    so3: { label: "SO₃²⁻", ba: "white precipitate", acid: "dissolves in dilute HCl", ag: "no precipitate", ring: "no ring", confirm: "SO₂ with acid; dichromate green" },
    co3: { label: "CO₃²⁻", ba: "white precipitate", acid: "dissolves with effervescence", ag: "white precipitate", ring: "no ring", confirm: "CO₂ turns limewater milky" },
    cl:  { label: "Cl⁻",   ba: "no precipitate", acid: "—", ag: "white curd", ring: "no ring", confirm: "AgCl soluble in excess NH₃" },
    br:  { label: "Br⁻",   ba: "no precipitate", acid: "—", ag: "cream precipitate", ring: "no ring", confirm: "AgBr sparingly soluble in NH₃" },
    i:   { label: "I⁻",    ba: "no precipitate", acid: "—", ag: "yellow precipitate", ring: "no ring", confirm: "AgI insoluble in NH₃" },
    no3: { label: "NO₃⁻",  ba: "no precipitate", acid: "—", ag: "no precipitate", ring: "brown ring", confirm: "brown ring at the interface" }
  };

  var ORGANIC = {
    honey:   { label: "Honey",    colour: 0xe0b04a, fehling: "brick-red precipitate", iodine: "blue-black", biuret: "no violet", sudan: "no red stain", note: "reducing sugar + starch, no protein" },
    glucose: { label: "Glucose",  colour: 0xf2f2ea, fehling: "brick-red precipitate", iodine: "no blue-black", biuret: "no violet", sudan: "no red stain", note: "reducing sugar" },
    sucrose: { label: "Sucrose",  colour: 0xf2f2ea, fehling: "no precipitate before hydrolysis", iodine: "no blue-black", biuret: "no violet", sudan: "no red stain", note: "non-reducing until hydrolysed" },
    starch:  { label: "Starch",   colour: 0xeeeee4, fehling: "no precipitate", iodine: "blue-black", biuret: "no violet", sudan: "no red stain", note: "starch" },
    albumen: { label: "Albumen",  colour: 0xf0ecd2, fehling: "no precipitate", iodine: "no blue-black", biuret: "violet", sudan: "no red stain", note: "protein" },
    oil:     { label: "Palm oil", colour: 0xe8922a, fehling: "no precipitate", iodine: "no blue-black", biuret: "no violet", sudan: "red-stained oil layer", note: "fat/oil" }
  };

  var GASES = { co2: { label: "CO₂" }, so2: { label: "SO₂" }, h2s: { label: "H₂S" } };
  var REAGENT_LABEL = {
    naoh: "NaOH", nh3: "NH₃", ba: "BaCl₂", hcl: "dil. HCl", flame: "Flame",
    ag: "AgNO₃", ring: "FeSO₄ + H₂SO₄", ki: "KI", k2cro4: "K₂CrO₄",
    fehling: "Fehling's", iodine: "Iodine", biuret: "Biuret", sudan: "Sudan III"
  };

  var REAGENT_LIQUID_COL = {
    naoh: 0xe4f3fb, nh3: 0xe8f4fc, ba: 0xeaf4fa, hcl: 0xeaf6ff,
    ag: 0xeef4f8, ring: 0xbfe0b2, ki: 0xf2f4ec, k2cro4: 0xf4cf28,
    fehling: 0x2666d8, iodine: 0xa86416, biuret: 0x7cb0ec, sudan: 0xc8281e
  };

  var FLAME_PALETTE = {
    "none":          { outer: 0x4ea6ff, inner: 0xa8e0ff },
    "brick-red":     { outer: 0xff441a, inner: 0xffa458 },
    "golden-yellow": { outer: 0xffb81c, inner: 0xffe880 },
    "lilac":         { outer: 0xc478ff, inner: 0xebd0ff },
    "blue-green":    { outer: 0x1ee8a8, inner: 0x8cffdd },
    "apple-green":   { outer: 0x78e830, inner: 0xc6ff88 }
  };

  var MODE_BOTTLES = {
    "preliminary": [
      { title: "dil. HCl", sub: "2.0 M (aq)", band: "#c83228", amber: false, liq: 0xeaf6ff, dropper: false },
      { title: "NaOH",     sub: "2.0 M (aq)", band: "#2563eb", amber: false, liq: 0xe4f3fb, dropper: true },
      { title: "H₂O",      sub: "distilled",  band: "#0ea5e9", amber: false, liq: 0xeef8ff, dropper: false }
    ],
    "cations-basic": [
      { title: "NaOH",     sub: "2.0 M (aq)", band: "#2563eb", amber: false, liq: 0xe4f3fb, dropper: true },
      { title: "NH₃",      sub: "2.0 M (aq)", band: "#7c3aed", amber: false, liq: 0xe8f4fc, dropper: true },
      { title: "dil. HCl", sub: "2.0 M (aq)", band: "#c83228", amber: false, liq: 0xeaf6ff, dropper: false }
    ],
    "cations-advanced": [
      { title: "NaOH",     sub: "2.0 M (aq)", band: "#2563eb", amber: false, liq: 0xe4f3fb, dropper: true },
      { title: "NH₃",      sub: "2.0 M (aq)", band: "#7c3aed", amber: false, liq: 0xe8f4fc, dropper: true },
      { title: "KI",       sub: "0.1 M (aq)", band: "#d97706", amber: true,  liq: 0xf2f4ec, dropper: true }
    ],
    "anions": [
      { title: "BaCl₂",    sub: "0.1 M (aq)", band: "#0d9488", amber: false, liq: 0xeaf4fa, dropper: true },
      { title: "dil. HCl", sub: "2.0 M (aq)", band: "#c83228", amber: false, liq: 0xeaf6ff, dropper: false },
      { title: "AgNO₃",    sub: "0.05 M",     band: "#b45309", amber: true,  liq: 0xeef4f8, dropper: true }
    ],
    "gases": [
      { title: "dil. HCl", sub: "2.0 M (aq)", band: "#c83228", amber: false, liq: 0xeaf6ff, dropper: false },
      { title: "Ca(OH)₂",  sub: "limewater",  band: "#0284c7", amber: false, liq: 0xecf4f8, dropper: false },
      { title: "K₂Cr₂O₇",  sub: "acidified",  band: "#ea580c", amber: true,  liq: 0xe87a1e, dropper: true }
    ],
    "organic": [
      { title: "Fehling's", sub: "A + B",     band: "#1d4ed8", amber: false, liq: 0x2666d8, dropper: true },
      { title: "Iodine",    sub: "I₂ / KI",   band: "#92400e", amber: true,  liq: 0x9c5210, dropper: true },
      { title: "Biuret",    sub: "CuSO₄/OH⁻", band: "#6d28d9", amber: false, liq: 0x7cb0ec, dropper: true }
    ],
    "unknown": [
      { title: "NaOH",      sub: "2.0 M (aq)", band: "#2563eb", amber: false, liq: 0xe4f3fb, dropper: true },
      { title: "NH₃",       sub: "2.0 M (aq)", band: "#7c3aed", amber: false, liq: 0xe8f4fc, dropper: true },
      { title: "BaCl₂",     sub: "0.1 M (aq)", band: "#0d9488", amber: false, liq: 0xeaf4fa, dropper: true }
    ]
  };

  var DEFAULT_SLOTS = {
    "preliminary": ["a", "b", "c", "d", "e", "f"],
    "cations-basic": ["ca", "cu", "fe2", "fe3", "nh4"],
    "cations-advanced": ["zn", "al", "pb"],
    "anions": ["so4", "so3", "co3", "cl", "br", "i", "no3"],
    "organic": ["honey", "glucose", "sucrose", "starch", "albumen", "oil"],
    "gases": ["co2", "so2", "h2s"],
    "unknown": ["naoh", "nh3", "ba", "hcl"]
  };
  var DEFAULT_KEY = {
    "preliminary": "sample", "cations-basic": "cation", "cations-advanced": "cation",
    "anions": "anion", "organic": "organic", "gases": "gas", "unknown": "reagent"
  };

  // ---------- utilities: PRNG, sRGB, colour mix, tagging, highlighter ----------
  function rng(seed) {
    var s = (seed || 1) >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function srgb(tex) {
    if ("colorSpace" in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    else if ("encoding" in tex && THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function mixHex(a, b, t) {
    var ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    var br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;
    return (Math.round(ar + (br - ar) * t) << 16) | (Math.round(ag + (bg - ag) * t) << 8) | Math.round(ab + (bb - ab) * t);
  }

  function tagPart(obj, key) {
    if (!obj) return obj;
    obj.userData = obj.userData || {};
    obj.userData.partId = key;
    if (obj.traverse) {
      obj.traverse(function (c) {
        c.userData = c.userData || {};
        if (!c.userData.partId) c.userData.partId = key;
      });
    }
    return obj;
  }

  function makeHighlighter(scene) {
    var saved = [];
    function clear() {
      for (var i = 0; i < saved.length; i++) {
        var s = saved[i];
        if (s.mesh && s.origMat) s.mesh.material = s.origMat;
      }
      saved.length = 0;
    }
    function highlight(partName, colorHex) {
      clear();
      if (!partName || !scene) return;
      var col = new THREE.Color(colorHex != null ? colorHex : 0xffb347);
      scene.traverse(function (o) {
        if (o.isMesh && o.userData && o.userData.partId === partName && o.material) {
          var m = o.material;
          if (!m || !m.emissive) return;
          var c = m.clone();
          saved.push({ mesh: o, origMat: m, mat: c });
          c.emissive.copy(col);
          c.emissiveIntensity = 0.55;
          o.material = c;
        }
      });
    }
    return { highlight: highlight, clear: clear };
  }

  // ---------- procedural CanvasTextures (100% offline, deterministic) ----------
  function makeTileTexture() {
    var c = document.createElement("canvas"); c.width = c.height = 512;
    var x = c.getContext("2d"), r = rng(4109);
    x.fillStyle = "#0e1726";
    x.fillRect(0, 0, 512, 512);
    var tile = 128;
    for (var i = 0; i < 4; i++) {
      for (var j = 0; j < 4; j++) {
        var tx = i * tile + 4, ty = j * tile + 4, tw = tile - 8, th = tile - 8;
        var base = 22 + Math.floor(r() * 8);
        var grad = x.createLinearGradient(tx, ty, tx + tw, ty + th);
        grad.addColorStop(0, "rgb(" + (base + 5) + "," + (base + 16) + "," + (base + 34) + ")");
        grad.addColorStop(1, "rgb(" + (base - 2) + "," + (base + 8) + "," + (base + 24) + ")");
        x.fillStyle = grad;
        x.fillRect(tx, ty, tw, th);
        // subtle ceramic bevel highlight (top & left)
        x.strokeStyle = "rgba(186,214,250,0.14)";
        x.lineWidth = 2;
        x.beginPath();
        x.moveTo(tx + 1, ty + th - 1); x.lineTo(tx + 1, ty + 1); x.lineTo(tx + tw - 1, ty + 1);
        x.stroke();
        // subtle ceramic bevel shadow (bottom & right)
        x.strokeStyle = "rgba(5,10,18,0.52)";
        x.beginPath();
        x.moveTo(tx + tw - 1, ty + 2); x.lineTo(tx + tw - 1, ty + th - 1); x.lineTo(tx + 2, ty + th - 1);
        x.stroke();
      }
    }
    // subtle glaze micro-speckle
    for (var s = 0; s < 350; s++) {
      x.fillStyle = r() > 0.5 ? "rgba(210,230,255,0.03)" : "rgba(0,0,0,0.04)";
      x.fillRect(r() * 512, r() * 512, 2, 2);
    }
    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3.2, 1.7);
    tex.anisotropy = 8;
    return srgb(tex);
  }

  function makeGraniteTexture() {
    var c = document.createElement("canvas"); c.width = c.height = 512;
    var x = c.getContext("2d"), r = rng(8821);
    x.fillStyle = "#1d222a";
    x.fillRect(0, 0, 512, 512);
    // subtle slate clouds
    for (var k = 0; k < 28; k++) {
      var gx = r() * 512, gy = r() * 512, gr = 30 + r() * 75;
      var g = x.createRadialGradient(gx, gy, 2, gx, gy, gr);
      var l = r() > 0.5 ? "rgba(62,74,90,0.09)" : "rgba(10,13,18,0.12)";
      g.addColorStop(0, l); g.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = g;
      x.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);
    }
    // mineral speckles (quartz, mica, dark biotite)
    for (var i = 0; i < 4200; i++) {
      var v = r();
      if (v < 0.45) x.fillStyle = "rgba(14,17,22,0.55)";
      else if (v < 0.80) x.fillStyle = "rgba(72,82,96,0.38)";
      else if (v < 0.94) x.fillStyle = "rgba(145,160,180,0.28)";
      else x.fillStyle = "rgba(210,224,240,0.34)";
      var sz = 1 + r() * 2.2;
      x.fillRect(r() * 512, r() * 512, sz, sz);
    }
    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2.4, 1.2);
    tex.anisotropy = 8;
    return srgb(tex);
  }

  function makeOakTexture() {
    var c = document.createElement("canvas"); c.width = 512; c.height = 256;
    var x = c.getContext("2d"), r = rng(3037);
    var base = x.createLinearGradient(0, 0, 0, 256);
    base.addColorStop(0, "#9b693c");
    base.addColorStop(0.5, "#87562f");
    base.addColorStop(1, "#946137");
    x.fillStyle = base;
    x.fillRect(0, 0, 512, 256);
    // wavy oak grain fibres
    for (var y = 0; y < 256; y += 2) {
      var dark = r() > 0.48;
      x.strokeStyle = dark
        ? "rgba(58,32,14," + (0.08 + r() * 0.16).toFixed(2) + ")"
        : "rgba(196,144,92," + (0.06 + r() * 0.10).toFixed(2) + ")";
      x.lineWidth = 1 + r() * 1.4;
      x.beginPath();
      var phase = r() * Math.PI * 2;
      var amp = 1.5 + r() * 3.5;
      for (var px = 0; px <= 512; px += 16) {
        var py = y + Math.sin(px * 0.015 + phase) * amp;
        if (px === 0) x.moveTo(px, py); else x.lineTo(px, py);
      }
      x.stroke();
    }
    // fine oak vessel pores
    for (var p = 0; p < 520; p++) {
      x.fillStyle = "rgba(44,22,8,0.22)";
      x.fillRect(r() * 512, r() * 256, 6 + r() * 14, 1.2);
    }
    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 8;
    return srgb(tex);
  }

  function makeBrushedMetalTexture() {
    var c = document.createElement("canvas"); c.width = 256; c.height = 256;
    var x = c.getContext("2d"), r = rng(6151);
    x.fillStyle = "#b8c2cc";
    x.fillRect(0, 0, 256, 256);
    for (var i = 0; i < 600; i++) {
      var y = r() * 256;
      x.strokeStyle = r() > 0.5 ? "rgba(255,255,255,0.14)" : "rgba(40,50,62,0.16)";
      x.lineWidth = 0.8 + r();
      x.beginPath(); x.moveTo(0, y); x.lineTo(256, y); x.stroke();
    }
    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    return srgb(tex);
  }

  function makeCeramicMatTexture() {
    var c = document.createElement("canvas"); c.width = c.height = 256;
    var x = c.getContext("2d"), r = rng(9203);
    x.fillStyle = "#323842";
    x.fillRect(0, 0, 256, 256);
    for (var i = 0; i < 1600; i++) {
      x.fillStyle = r() > 0.5 ? "rgba(220,226,234,0.08)" : "rgba(12,15,20,0.14)";
      x.fillRect(r() * 256, r() * 256, 2, 2);
    }
    x.strokeStyle = "rgba(180,192,208,0.18)";
    x.lineWidth = 6;
    x.strokeRect(4, 4, 248, 248);
    var tex = new THREE.CanvasTexture(c);
    return srgb(tex);
  }

  var _labelTexCache = {};
  function makeBottleLabelTex(spec) {
    var key = spec.title + "|" + spec.sub + "|" + spec.band;
    if (_labelTexCache[key]) return _labelTexCache[key];
    var c = document.createElement("canvas"); c.width = 256; c.height = 160;
    var x = c.getContext("2d");
    // parchment lab label paper
    x.fillStyle = "#f4f1e6";
    x.fillRect(0, 0, 256, 160);
    // subtle paper border
    x.strokeStyle = "#b8b09c";
    x.lineWidth = 4;
    x.strokeRect(4, 4, 248, 152);
    // coloured hazard/category header band
    x.fillStyle = spec.band || "#2563eb";
    x.fillRect(6, 6, 244, 30);
    // header text
    x.fillStyle = "#ffffff";
    x.font = "bold 15px system-ui, -apple-system, sans-serif";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText("REAGENT", 128, 21);
    // chemical formula
    x.fillStyle = "#121826";
    var fs = spec.title.length > 7 ? 38 : 46;
    x.font = "800 " + fs + "px system-ui, -apple-system, sans-serif";
    x.fillText(spec.title, 128, 86);
    // subtitle / molarity
    x.fillStyle = "#475569";
    x.font = "600 20px system-ui, -apple-system, sans-serif";
    x.fillText(spec.sub || "", 128, 132);
    // small safety diamond on bottom-right
    x.save();
    x.translate(226, 130);
    x.rotate(Math.PI / 4);
    x.fillStyle = "#ffffff";
    x.fillRect(-10, -10, 20, 20);
    x.strokeStyle = "#dc2626";
    x.lineWidth = 3;
    x.strokeRect(-10, -10, 20, 20);
    x.restore();

    var tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 8;
    _labelTexCache[key] = srgb(tex);
    return _labelTexCache[key];
  }

  function makeFlaskGradTex() {
    var c = document.createElement("canvas"); c.width = 256; c.height = 128;
    var x = c.getContext("2d");
    x.clearRect(0, 0, 256, 128);
    x.strokeStyle = "rgba(236,246,255,0.78)";
    x.fillStyle = "rgba(236,246,255,0.82)";
    x.lineWidth = 2.5;
    x.font = "bold 16px system-ui, sans-serif";
    var marks = [[96, "50"], [68, "100"], [40, "150"]];
    marks.forEach(function (m) {
      x.beginPath(); x.moveTo(98, m[0]); x.lineTo(132, m[0]); x.stroke();
      x.fillText(m[1], 138, m[0] + 5);
    });
    x.font = "600 13px system-ui, sans-serif";
    x.fillText("250 mL", 104, 22);
    var tex = new THREE.CanvasTexture(c);
    return srgb(tex);
  }

  // ---------- shared geometry / materials ----------
  var TUBE_R = 0.1, TUBE_H = 1.25, TUBE_BASE = 0.1, FILL = 0.52;

  function glassMat(op, col) {
    return new THREE.MeshPhysicalMaterial({
      color: col != null ? col : 0xf4fbff,
      roughness: 0.05, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06,
      transparent: true, opacity: op == null ? 0.24 : op,
      depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.35
    });
  }

  function amberGlassMat(op) {
    return new THREE.MeshPhysicalMaterial({
      color: 0x8c4212,
      roughness: 0.08, metalness: 0.02, clearcoat: 1, clearcoatRoughness: 0.08,
      transparent: true, opacity: op == null ? 0.62 : op,
      depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.2
    });
  }

  function tubeGeometry() {
    var pts = [], r = TUBE_R, i;
    for (i = 0; i <= 8; i++) {
      var a = -Math.PI / 2 + (i / 8) * (Math.PI / 2);
      pts.push(new THREE.Vector2(Math.cos(a) * r, r + Math.sin(a) * r));
    }
    pts.push(new THREE.Vector2(r, TUBE_H - 0.045));
    pts.push(new THREE.Vector2(r + 0.008, TUBE_H - 0.026));
    pts.push(new THREE.Vector2(r + 0.018, TUBE_H - 0.010));
    pts.push(new THREE.Vector2(r + 0.016, TUBE_H + 0.004));
    pts.push(new THREE.Vector2(r + 0.004, TUBE_H + 0.004));
    return new THREE.LatheGeometry(pts, 22);
  }

  function liquidGeometry(h) {
    var pts = [], r = TUBE_R - 0.012, i;
    pts.push(new THREE.Vector2(0, 0.014));
    for (i = 0; i <= 6; i++) {
      var a = -Math.PI / 2 + (i / 6) * (Math.PI / 2);
      pts.push(new THREE.Vector2(Math.cos(a) * r, 0.014 + r + Math.sin(a) * r));
    }
    pts.push(new THREE.Vector2(r, h));
    pts.push(new THREE.Vector2(r * 0.86, h - 0.007));
    pts.push(new THREE.Vector2(0, h - 0.010));
    return new THREE.LatheGeometry(pts, 20);
  }

  function meniscusGeometry() {
    var r = TUBE_R - 0.012;
    var pts = [
      new THREE.Vector2(0, -0.009),
      new THREE.Vector2(r * 0.55, -0.007),
      new THREE.Vector2(r * 0.85, -0.003),
      new THREE.Vector2(r, 0.004)
    ];
    return new THREE.LatheGeometry(pts, 18);
  }

  function pptMoundGeometry() {
    var r = TUBE_R - 0.016;
    var pts = [
      new THREE.Vector2(0, 0.016),
      new THREE.Vector2(r * 0.65, 0.024),
      new THREE.Vector2(r * 0.96, 0.075),
      new THREE.Vector2(r, 0.18),
      new THREE.Vector2(r * 0.78, 0.195),
      new THREE.Vector2(r * 0.35, 0.205),
      new THREE.Vector2(0, 0.208)
    ];
    return new THREE.LatheGeometry(pts, 18);
  }

  function grommetGeometry() {
    var ri = TUBE_R + 0.009, ro = TUBE_R + 0.028;
    var pts = [
      new THREE.Vector2(ri, -0.008),
      new THREE.Vector2(ri, 0.010),
      new THREE.Vector2((ri + ro) * 0.5, 0.015),
      new THREE.Vector2(ro, 0.010),
      new THREE.Vector2(ro, -0.008)
    ];
    return new THREE.LatheGeometry(pts, 18);
  }

  function turnedPostGeometry() {
    var pts = [
      new THREE.Vector2(0.036, 0.0),
      new THREE.Vector2(0.042, 0.04),
      new THREE.Vector2(0.034, 0.08),
      new THREE.Vector2(0.028, 0.18),
      new THREE.Vector2(0.032, 0.38),
      new THREE.Vector2(0.028, 0.58),
      new THREE.Vector2(0.036, 0.68),
      new THREE.Vector2(0.042, 0.72),
      new THREE.Vector2(0.036, 0.76)
    ];
    return new THREE.LatheGeometry(pts, 18);
  }

  function bottleGeometry() {
    var pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.115, 0),
      new THREE.Vector2(0.122, 0.018),
      new THREE.Vector2(0.122, 0.30),
      new THREE.Vector2(0.115, 0.34),
      new THREE.Vector2(0.056, 0.40),
      new THREE.Vector2(0.044, 0.43),
      new THREE.Vector2(0.044, 0.485),
      new THREE.Vector2(0.052, 0.495),
      new THREE.Vector2(0.050, 0.51)
    ];
    return new THREE.LatheGeometry(pts, 24);
  }

  function bottleLiquidGeometry() {
    var pts = [
      new THREE.Vector2(0, 0.015),
      new THREE.Vector2(0.112, 0.015),
      new THREE.Vector2(0.112, 0.25),
      new THREE.Vector2(0, 0.25)
    ];
    return new THREE.LatheGeometry(pts, 20);
  }

  function stopperGeometry() {
    var pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.032, 0),
      new THREE.Vector2(0.038, 0.055),
      new THREE.Vector2(0.024, 0.068),
      new THREE.Vector2(0.058, 0.085),
      new THREE.Vector2(0.058, 0.115),
      new THREE.Vector2(0.046, 0.125),
      new THREE.Vector2(0, 0.125)
    ];
    return new THREE.LatheGeometry(pts, 20);
  }

  function dropperCapGeometry() {
    var pts = [
      new THREE.Vector2(0.047, 0.0),
      new THREE.Vector2(0.047, 0.05),
      new THREE.Vector2(0.030, 0.058),
      new THREE.Vector2(0.026, 0.08),
      new THREE.Vector2(0.036, 0.13),
      new THREE.Vector2(0.028, 0.175),
      new THREE.Vector2(0.012, 0.195),
      new THREE.Vector2(0, 0.198)
    ];
    return new THREE.LatheGeometry(pts, 18);
  }

  function pipetteGlassGeometry() {
    var pts = [
      new THREE.Vector2(0.005, 0.0),
      new THREE.Vector2(0.008, 0.07),
      new THREE.Vector2(0.018, 0.14),
      new THREE.Vector2(0.021, 0.31),
      new THREE.Vector2(0.026, 0.325),
      new THREE.Vector2(0.021, 0.335)
    ];
    return new THREE.LatheGeometry(pts, 18);
  }

  function pipetteBulbGeometry() {
    var pts = [
      new THREE.Vector2(0.023, 0.0),
      new THREE.Vector2(0.028, 0.018),
      new THREE.Vector2(0.024, 0.034),
      new THREE.Vector2(0.044, 0.075),
      new THREE.Vector2(0.048, 0.115),
      new THREE.Vector2(0.034, 0.152),
      new THREE.Vector2(0.014, 0.172),
      new THREE.Vector2(0, 0.176)
    ];
    return new THREE.LatheGeometry(pts, 20);
  }

  function teardropGeometry() {
    var pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.012, 0.006),
      new THREE.Vector2(0.015, 0.016),
      new THREE.Vector2(0.010, 0.030),
      new THREE.Vector2(0.003, 0.042),
      new THREE.Vector2(0, 0.046)
    ];
    return new THREE.LatheGeometry(pts, 14);
  }

  function flameConeGeometry(r, h) {
    var pts = [
      new THREE.Vector2(0.012, 0.0),
      new THREE.Vector2(r * 0.82, h * 0.14),
      new THREE.Vector2(r, h * 0.32),
      new THREE.Vector2(r * 0.72, h * 0.62),
      new THREE.Vector2(r * 0.28, h * 0.86),
      new THREE.Vector2(0, h)
    ];
    return new THREE.LatheGeometry(pts, 20);
  }

  function label(text, bg) {
    if (!global.SceneKit || !SceneKit.labelTexture) return null;
    var tex = SceneKit.labelTexture(text, { bg: bg || "rgba(200,40,30,0.95)", color: "#ffffff", size: 64 });
    tex.anisotropy = 8;
    var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false }));
    var h = 0.17; s.scale.set(h * tex.userData.aspect, h, 1);
    s.renderOrder = 20; s.userData.noFit = true;
    return s;
  }

  function create(opts) {
    opts = opts || {};
    var g = new THREE.Group();
    g.parts = {};
    var state = {
      mode: opts.mode || "cations-basic",
      sample: opts.sample || "a",
      cation: opts.cation || "ca",
      anion: opts.anion || "so4",
      organic: opts.organic || "honey",
      reagent: opts.reagent || "naoh",
      excess: !!opts.excess,
      gas: opts.gas || "co2",
      last: null
    };
    var t = 0, drop = null, ripple = null;
    var wireTarget = 0, wireBlend = 0; // 0 = rest, 1 = in flame
    var labelsMap = opts.labels || {};
    var customSlots = opts.slots && opts.slots.length ? opts.slots.slice(0, 7) : null;
    var customKey = opts.slotKey || null;

    // ---------- procedural textures & studio materials ----------
    var oakTex = makeOakTexture();
    var brushedTex = makeBrushedMetalTexture();
    var graniteTex = makeGraniteTexture();
    var tileTex = makeTileTexture();
    var ceramicTex = makeCeramicMatTexture();

    var oakMat = new THREE.MeshStandardMaterial({ map: oakTex, roughness: 0.56, metalness: 0.04 });
    var darkOakMat = new THREE.MeshStandardMaterial({ map: oakTex, color: 0x6b4528, roughness: 0.65, metalness: 0.04 });
    var steelMat = new THREE.MeshStandardMaterial({ map: brushedTex, color: 0xd0d8e0, roughness: 0.26, metalness: 0.86 });
    var castIronMat = new THREE.MeshStandardMaterial({ color: 0x252b34, roughness: 0.46, metalness: 0.72 });
    var brassMat = new THREE.MeshStandardMaterial({ color: 0xc89e40, roughness: 0.25, metalness: 0.84 });
    var graniteMat = new THREE.MeshStandardMaterial({ map: graniteTex, roughness: 0.34, metalness: 0.06 });
    var benchApronMat = new THREE.MeshStandardMaterial({ color: 0x12161c, roughness: 0.58, metalness: 0.08 });
    var ceramicMat = new THREE.MeshStandardMaterial({ map: ceramicTex, roughness: 0.78, metalness: 0.04 });
    var rubberRedMat = new THREE.MeshStandardMaterial({ color: 0xc82c22, roughness: 0.54, metalness: 0.02 });
    var rubberBlackMat = new THREE.MeshStandardMaterial({ color: 0x1b1e24, roughness: 0.68, metalness: 0.04 });
    var filterPaperMat = new THREE.MeshStandardMaterial({ color: 0xf8f6f0, roughness: 0.92, side: THREE.DoubleSide });

    // studio lighting inside kit so standalone & SceneKit renders both pop
    g.add(new THREE.AmbientLight(0xdce8ff, 0.34));
    var keyLight = new THREE.PointLight(0xfff4e4, 0.62, 9);
    keyLight.position.set(0.8, 2.5, 2.3);
    g.add(keyLight);
    var rimLight = new THREE.PointLight(0x88b8ff, 0.28, 7);
    rimLight.position.set(-1.8, 1.9, -0.4);
    g.add(rimLight);

    // ---------- benchtop (bevelled granite slab) + tiled backsplash + stainless rail ----------
    var benchGrp = new THREE.Group();
    var benchTop = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.14, 2.05), graniteMat);
    benchTop.position.set(0, -0.07, -0.10);
    benchGrp.add(benchTop);
    // bevelled front lip
    var frontLip = new THREE.Mesh(new THREE.BoxGeometry(4.62, 0.036, 0.06), graniteMat);
    frontLip.position.set(0, -0.022, 0.925);
    frontLip.rotation.x = 0.22;
    benchGrp.add(frontLip);
    // recessed dark under-apron
    var underApron = new THREE.Mesh(new THREE.BoxGeometry(4.56, 0.06, 1.98), benchApronMat);
    underApron.position.set(0, -0.17, -0.11);
    benchGrp.add(underApron);
    g.add(benchGrp);
    g.parts.bench = tagPart(benchGrp, "bench");

    var wallGrp = new THREE.Group();
    wallGrp.userData.noFit = true;
    var wall = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 2.5), new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.36, metalness: 0.06 }));
    wall.position.set(0, 1.22, -1.06);
    wallGrp.add(wall);
    // brushed stainless backsplash cove rail at wall-bench seam
    var backRail = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.075, 0.045), steelMat);
    backRail.position.set(0, 0.037, -1.035);
    wallGrp.add(backRail);
    var railTrim = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.012, 0.055), steelMat);
    railTrim.position.set(0, 0.078, -1.032);
    wallGrp.add(railTrim);
    g.add(wallGrp);
    g.parts.backsplash = tagPart(wallGrp, "backsplash");

    // invisible framing proxy: SceneKit fits this box so every mode frames identically on 360px phones
    var proxy = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.8, 0.7), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
    proxy.position.set(0, 0.9, 0);
    g.add(proxy);

    // ---------- oak test-tube rack (turned posts, brass pins, bevelled rails) ----------
    var rack = new THREE.Group();
    g.add(rack);
    var RACK_W = 2.26;
    var baseBoard = new THREE.Mesh(new THREE.BoxGeometry(RACK_W, 0.075, 0.48), oakMat);
    baseBoard.position.y = 0.0375;
    rack.add(baseBoard);
    var baseTrim = new THREE.Mesh(new THREE.BoxGeometry(RACK_W + 0.04, 0.025, 0.51), darkOakMat);
    baseTrim.position.y = 0.0125;
    rack.add(baseTrim);
    var topBoard = new THREE.Mesh(new THREE.BoxGeometry(RACK_W, 0.048, 0.40), oakMat);
    topBoard.position.y = 0.78;
    rack.add(topBoard);
    var midRail = new THREE.Mesh(new THREE.BoxGeometry(RACK_W - 0.14, 0.034, 0.035), darkOakMat);
    midRail.position.set(0, 0.36, -0.17);
    rack.add(midRail);

    var postGeo = turnedPostGeometry();
    var pinGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.02, 12);
    [-RACK_W / 2 + 0.065, RACK_W / 2 - 0.065].forEach(function (px) {
      [-0.12, 0.12].forEach(function (pz) {
        var post = new THREE.Mesh(postGeo, darkOakMat);
        post.position.set(px, 0.05, pz);
        rack.add(post);
      });
      // brass assembly pins on front face of rails
      [0.045, 0.78].forEach(function (py) {
        var pin = new THREE.Mesh(pinGeo, brassMat);
        pin.rotation.x = Math.PI / 2;
        pin.position.set(px, py, 0.21 + (py < 0.2 ? 0.035 : -0.005));
        rack.add(pin);
      });
    });
    g.parts.rack = tagPart(rack, "rack");

    // ---------- reagent bottles on rear bench (dynamic per mode) ----------
    var bottlesGrp = new THREE.Group();
    bottlesGrp.userData.noFit = true;
    g.add(bottlesGrp);
    var bottleGeo = bottleGeometry();
    var bottleLiqGeo = bottleLiquidGeometry();
    var stopperGeo = stopperGeometry();
    var dropCapGeo = dropperCapGeometry();
    var labelCylGeo = new THREE.CylinderGeometry(0.124, 0.124, 0.17, 22, 1, true, -Math.PI * 0.42, Math.PI * 0.84);
    var bottleSlots = [];
    var bottleCoords = [
      [-1.66, 0, -0.58, 0.26],
      [-1.22, 0, -0.72, 0.12],
      [1.56, 0, -0.66, -0.24]
    ];
    for (var bi = 0; bi < 3; bi++) {
      var bg = new THREE.Group();
      bg.position.set(bottleCoords[bi][0], bottleCoords[bi][1], bottleCoords[bi][2]);
      bg.rotation.y = bottleCoords[bi][3];
      var bLiq = new THREE.Mesh(bottleLiqGeo, new THREE.MeshStandardMaterial({ color: 0xe4f3fb, roughness: 0.14, transparent: true, opacity: 0.82 }));
      bLiq.renderOrder = 1;
      bg.add(bLiq);
      var bGlass = new THREE.Mesh(bottleGeo, glassMat(0.32));
      bGlass.renderOrder = 3;
      bg.add(bGlass);
      var bStopper = new THREE.Mesh(stopperGeo, glassMat(0.62));
      bStopper.position.y = 0.47;
      bStopper.renderOrder = 4;
      bg.add(bStopper);
      var bDropCap = new THREE.Mesh(dropCapGeo, rubberBlackMat);
      bDropCap.position.y = 0.475;
      bDropCap.visible = false;
      bg.add(bDropCap);
      var bLabel = new THREE.Mesh(labelCylGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.65, side: THREE.DoubleSide }));
      bLabel.position.y = 0.17;
      bLabel.renderOrder = 4;
      bg.add(bLabel);
      bottlesGrp.add(bg);
      bottleSlots.push({ group: bg, glass: bGlass, liq: bLiq, stopper: bStopper, dropCap: bDropCap, label: bLabel });
    }
    g.parts.bottles = tagPart(bottlesGrp, "bottles");

    var lastBottleMode = "";
    function updateBottles() {
      if (state.mode === lastBottleMode) return;
      lastBottleMode = state.mode;
      var specs = MODE_BOTTLES[state.mode] || MODE_BOTTLES["cations-basic"];
      for (var i = 0; i < bottleSlots.length; i++) {
        var slot = bottleSlots[i], sp = specs[i];
        if (!sp) { slot.group.visible = false; continue; }
        slot.group.visible = true;
        slot.glass.material = sp.amber ? amberGlassMat(0.68) : glassMat(0.32);
        slot.liq.material.color.setHex(sp.liq);
        slot.stopper.visible = !sp.dropper;
        slot.dropCap.visible = !!sp.dropper;
        slot.label.material.map = makeBottleLabelTex(sp);
        slot.label.material.needsUpdate = true;
      }
    }

    // ---------- test tubes (built per slot set) ----------
    var tubesG = new THREE.Group();
    rack.add(tubesG);
    var slotsObj = [];
    var tubeGeo = tubeGeometry();
    var liqGeo = liquidGeometry(FILL);
    var menGeo = meniscusGeometry();
    var pptGeo = pptMoundGeometry();
    var gromGeo = grommetGeometry();
    var rimGeo = new THREE.TorusGeometry(TUBE_R + 0.010, 0.008, 6, 20);
    var wellGeo = new THREE.TorusGeometry(TUBE_R + 0.006, 0.010, 6, 18);
    var fleckGeo = new THREE.SphereGeometry(0.015, 6, 5);
    var bubGeo = new THREE.SphereGeometry(0.012, 6, 5);
    var dewGeo = new THREE.SphereGeometry(0.008, 6, 5);

    var marker = new THREE.Mesh(
      new THREE.TorusGeometry(TUBE_R + 0.048, 0.015, 10, 32),
      new THREE.MeshBasicMaterial({ color: 0xff3b2e })
    );
    marker.rotation.x = Math.PI / 2;
    marker.position.y = 0.088;
    rack.add(marker);
    var tag = null, tagText = "";

    function slotList() { return customSlots || DEFAULT_SLOTS[state.mode] || DEFAULT_SLOTS["cations-basic"]; }
    function slotKey() { return customKey || DEFAULT_KEY[state.mode] || "cation"; }

    function buildTubes() {
      while (tubesG.children.length) tubesG.remove(tubesG.children[0]);
      slotsObj = [];
      var ids = slotList(), n = ids.length;
      var gap = Math.min(0.35, (RACK_W - 0.42) / Math.max(1, n - 1));
      var r = rng(731);
      for (var i = 0; i < n; i++) {
        var x = (i - (n - 1) / 2) * gap;
        var s = { id: ids[i], x: x, result: null };
        var grp = new THREE.Group();
        grp.position.set(x, TUBE_BASE, 0);
        tubesG.add(grp);
        s.group = grp;

        // routed wooden grommet on upper rail + seat well on base board
        var grom = new THREE.Mesh(gromGeo, darkOakMat);
        grom.position.y = 0.78 - TUBE_BASE + 0.022;
        grp.add(grom);
        var well = new THREE.Mesh(wellGeo, darkOakMat);
        well.rotation.x = Math.PI / 2;
        well.position.y = -0.022;
        grp.add(well);

        // liquid column
        s.liquid = new THREE.Mesh(liqGeo, new THREE.MeshStandardMaterial({
          color: 0xd8ecf6, roughness: 0.14, metalness: 0.02, transparent: true, opacity: 0.88
        }));
        s.liquid.renderOrder = 1;
        grp.add(s.liquid);

        // concave meniscus disc
        s.top = new THREE.Mesh(menGeo, new THREE.MeshStandardMaterial({
          color: 0xffffff, roughness: 0.06, metalness: 0.04, transparent: true, opacity: 0.56, side: THREE.DoubleSide
        }));
        s.top.position.y = FILL;
        s.top.renderOrder = 2;
        grp.add(s.top);

        // meniscus ripple ring (briefly expands when a drop lands)
        s.ripple = new THREE.Mesh(
          new THREE.RingGeometry(0.012, 0.024, 24),
          new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })
        );
        s.ripple.rotation.x = -Math.PI / 2;
        s.ripple.position.y = FILL + 0.005;
        s.ripple.renderOrder = 5;
        grp.add(s.ripple);

        // settled precipitate mound
        s.ppt = new THREE.Mesh(pptGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92 }));
        s.ppt.visible = false;
        s.ppt.renderOrder = 1;
        grp.add(s.ppt);

        // settling precipitate flecks
        s.flecks = new THREE.Group();
        s.flecks.visible = false;
        grp.add(s.flecks);
        for (var k = 0; k < 12; k++) {
          var f = new THREE.Mesh(fleckGeo, s.ppt.material);
          var sc = 0.75 + (k % 3) * 0.28;
          f.scale.setScalar(sc);
          f.position.set(Math.cos(k * 2.4) * 0.048, 0.22 + ((k * 0.035) % 0.26), Math.sin(k * 2.4) * 0.048);
          f.userData.v = 0.022 + (k % 4) * 0.008;
          s.flecks.add(f);
        }

        // brown ring / Sudan III oil interface ring
        s.ring = new THREE.Mesh(
          new THREE.CylinderGeometry(TUBE_R - 0.011, TUBE_R - 0.011, 0.048, 24),
          new THREE.MeshStandardMaterial({ color: 0x6b3a12, roughness: 0.45 })
        );
        s.ring.position.y = 0.26;
        s.ring.visible = false;
        s.ring.renderOrder = 2;
        grp.add(s.ring);

        // rising gas bubbles
        s.bubbles = new THREE.Group();
        s.bubbles.visible = false;
        grp.add(s.bubbles);
        for (var b = 0; b < 9; b++) {
          var bb = new THREE.Mesh(bubGeo, glassMat(0.68));
          bb.scale.setScalar(0.75 + (b % 3) * 0.3);
          bb.position.set(Math.cos(b * 1.9) * 0.045, 0.05 + b * 0.048, Math.sin(b * 1.9) * 0.045);
          s.bubbles.add(bb);
        }

        // moist test paper strip folded over mouth
        s.paper = new THREE.Mesh(
          new THREE.BoxGeometry(0.055, 0.26, 0.006),
          new THREE.MeshStandardMaterial({ color: 0xf6f3ec, roughness: 0.82 })
        );
        s.paper.position.set(0, TUBE_H + 0.14, 0.0);
        s.paper.visible = false;
        grp.add(s.paper);

        // condensation dew droplets on upper inner glass wall
        s.dew = new THREE.Group();
        s.dew.visible = false;
        grp.add(s.dew);
        for (var d = 0; d < 8; d++) {
          var dw = new THREE.Mesh(dewGeo, glassMat(0.85));
          var ang = d * 0.85 - 1.1 + (r() - 0.5) * 0.2;
          dw.position.set(Math.sin(ang) * (TUBE_R - 0.005), 0.84 + (d % 3) * 0.085, Math.cos(ang) * (TUBE_R - 0.005));
          s.dew.add(dw);
        }

        // borosilicate outer tube + fire-polished rim + studio specular glint
        s.tube = new THREE.Mesh(tubeGeo, glassMat(0.28));
        s.tube.renderOrder = 3;
        tagPart(s.tube, "tubes");
        grp.add(s.tube);

        var rim = new THREE.Mesh(rimGeo, new THREE.MeshStandardMaterial({
          color: 0xeaf6ff, roughness: 0.1, metalness: 0.12, transparent: true, opacity: 0.74
        }));
        rim.rotation.x = Math.PI / 2;
        rim.position.y = TUBE_H - 0.002;
        rim.renderOrder = 4;
        grp.add(rim);

        var glint = new THREE.Mesh(
          new THREE.PlaneGeometry(0.018, TUBE_H * 0.78),
          new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.42, depthWrite: false })
        );
        glint.position.set(-TUBE_R * 0.56, TUBE_H * 0.50, TUBE_R * 0.86);
        glint.renderOrder = 4;
        grp.add(glint);

        slotsObj.push(s);
      }
      g.parts.tubes = slotsObj.map(function (s) { return s.tube; });
      g.parts.liquids = slotsObj.map(function (s) { return s.liquid; });
      g.parts.precipitates = slotsObj.map(function (s) { return s.ppt; });
    }

    // ---------- animated Pasteur pipette (dropper) ----------
    var dropper = new THREE.Group();
    dropper.userData.noFit = true;
    var pipGlass = new THREE.Mesh(pipetteGlassGeometry(), glassMat(0.42));
    pipGlass.renderOrder = 4;
    dropper.add(pipGlass);
    var pipLiquid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.005, 0.16, 14),
      new THREE.MeshStandardMaterial({ color: 0xdff2ff, roughness: 0.12, transparent: true, opacity: 0.86 })
    );
    pipLiquid.position.y = 0.095;
    pipLiquid.renderOrder = 2;
    dropper.add(pipLiquid);
    var bulb = new THREE.Mesh(pipetteBulbGeometry(), rubberRedMat);
    bulb.position.y = 0.325;
    dropper.add(bulb);
    var dropBall = new THREE.Mesh(
      teardropGeometry(),
      new THREE.MeshStandardMaterial({ color: 0xdff2ff, roughness: 0.08, transparent: true, opacity: 0.9 })
    );
    dropBall.visible = false;
    dropBall.userData.noFit = true;
    g.add(dropBall);
    dropper.visible = false;
    g.add(dropper);
    g.parts.dropper = tagPart(dropper, "dropper");

    // ---------- EXTRAS ZONE (grounded at y = 0, x = EX) ----------
    var EX = 1.18;

    // 1) PRELIMINARY & UNKNOWN: Ceramic mat + Bunsen burner + rubber gas hose + nichrome wire
    var burner = new THREE.Group();
    // ceramic heatproof mat
    var heatMat = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.024, 0.56), ceramicMat);
    heatMat.position.y = 0.012;
    burner.add(heatMat);
    // stepped cast-iron base (LatheGeometry)
    var bBasePts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.20, 0),
      new THREE.Vector2(0.195, 0.022),
      new THREE.Vector2(0.145, 0.042),
      new THREE.Vector2(0.085, 0.058),
      new THREE.Vector2(0.068, 0.095),
      new THREE.Vector2(0.048, 0.105)
    ];
    var bBase = new THREE.Mesh(new THREE.LatheGeometry(bBasePts, 28), castIronMat);
    bBase.position.y = 0.024;
    burner.add(bBase);
    // brass air-collar with visible dark air-intake port
    var collarPts = [
      new THREE.Vector2(0.050, 0),
      new THREE.Vector2(0.062, 0.006),
      new THREE.Vector2(0.062, 0.072),
      new THREE.Vector2(0.050, 0.078)
    ];
    var collar = new THREE.Mesh(new THREE.LatheGeometry(collarPts, 24), brassMat);
    collar.position.y = 0.125;
    burner.add(collar);
    var airHole = new THREE.Mesh(new THREE.CircleGeometry(0.022, 16), new THREE.MeshBasicMaterial({ color: 0x090b10 }));
    airHole.position.set(0, 0.164, 0.063);
    burner.add(airHole);
    // brass side gas inlet hose barb
    var barbPts = [
      new THREE.Vector2(0.024, 0),
      new THREE.Vector2(0.022, 0.06),
      new THREE.Vector2(0.026, 0.08),
      new THREE.Vector2(0.020, 0.10),
      new THREE.Vector2(0.025, 0.12),
      new THREE.Vector2(0.019, 0.15)
    ];
    var inlet = new THREE.Mesh(new THREE.LatheGeometry(barbPts, 14), brassMat);
    inlet.rotation.z = -Math.PI / 2;
    inlet.position.set(0.05, 0.088, 0);
    burner.add(inlet);
    // curved black rubber gas hose trailing to the rear bench
    var hoseCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.19, 0.088, 0.0),
      new THREE.Vector3(0.32, 0.055, -0.08),
      new THREE.Vector3(0.38, 0.022, -0.34),
      new THREE.Vector3(0.28, 0.022, -0.78)
    ]);
    var gasHose = new THREE.Mesh(new THREE.TubeGeometry(hoseCurve, 22, 0.018, 10, false), rubberBlackMat);
    burner.add(gasHose);
    // brushed steel chimney barrel
    var barrelPts = [
      new THREE.Vector2(0.048, 0),
      new THREE.Vector2(0.044, 0.44),
      new THREE.Vector2(0.050, 0.455),
      new THREE.Vector2(0.042, 0.462)
    ];
    var barrel = new THREE.Mesh(new THREE.LatheGeometry(barrelPts, 24), steelMat);
    barrel.position.y = 0.125;
    burner.add(barrel);
    // animated layered flame cones (organic Lathe profiles)
    var flameOuter = new THREE.Mesh(
      flameConeGeometry(0.078, 0.40),
      new THREE.MeshBasicMaterial({ color: 0x4ea6ff, transparent: true, opacity: 0.64, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
    );
    flameOuter.position.y = 0.585;
    burner.add(flameOuter);
    var flameInner = new THREE.Mesh(
      flameConeGeometry(0.038, 0.19),
      new THREE.MeshBasicMaterial({ color: 0xa8e0ff, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
    );
    flameInner.position.y = 0.588;
    burner.add(flameInner);
    burner.position.set(EX, 0, -0.05);
    g.add(burner);
    g.parts.burner = tagPart(burner, "burner");
    g.parts.flame = tagPart(flameOuter, "flame");

    // grounded cast-iron wire holder + nichrome flame-test wire
    var holderPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.072, 0),
      new THREE.Vector2(0.068, 0.028),
      new THREE.Vector2(0.052, 0.042),
      new THREE.Vector2(0.046, 0.125),
      new THREE.Vector2(0.032, 0.125)
    ];
    var wireHolder = new THREE.Mesh(new THREE.LatheGeometry(holderPts, 20), castIronMat);
    wireHolder.position.set(EX + 0.34, 0, 0.16);
    g.add(wireHolder);

    var wire = new THREE.Group();
    var handlePts = [
      new THREE.Vector2(0, -0.26),
      new THREE.Vector2(0.020, -0.25),
      new THREE.Vector2(0.024, -0.14),
      new THREE.Vector2(0.020, -0.02),
      new THREE.Vector2(0.014, 0.0)
    ];
    var wHandle = new THREE.Mesh(new THREE.LatheGeometry(handlePts, 14), rubberBlackMat);
    wire.add(wHandle);
    var wFerrule = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.016, 0.035, 12), brassMat);
    wFerrule.position.y = 0.015;
    wire.add(wFerrule);
    var wStem = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.42, 8), steelMat);
    wStem.position.y = 0.24;
    wire.add(wStem);
    var wLoop = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.005, 8, 20), steelMat);
    wLoop.position.y = 0.47;
    wire.add(wLoop);
    g.add(wire);
    g.parts.wire = tagPart(wire, "wire");

    var WIRE_REST_POS = new THREE.Vector3(EX + 0.34, 0.28, 0.16);
    var WIRE_FLAME_POS = new THREE.Vector3(EX + 0.35, 0.46, -0.05);
    function applyWirePose(u) {
      wire.position.lerpVectors(WIRE_REST_POS, WIRE_FLAME_POS, u);
      wire.rotation.set(0, 0, 0.06 + u * 0.92);
    }
    applyWirePose(0);

    // 2) ANIONS: Retort stand + bosshead + ring clamp + glass funnel + filter paper + graduated conical flask
    var funnel = new THREE.Group();
    // retort stand heavy baseplate
    var standBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.032, 0.36), castIronMat);
    standBase.position.set(0.06, 0.016, -0.04);
    funnel.add(standBase);
    var rodCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.040, 0.045, 16), castIronMat);
    rodCollar.position.set(0.22, 0.048, -0.14);
    funnel.add(rodCollar);
    // vertical stainless steel rod
    var standRod = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.02, 14), steelMat);
    standRod.position.set(0.22, 0.54, -0.14);
    funnel.add(standRod);
    // bosshead block + brass thumbscrew
    var bosshead = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.052, 0.052), castIronMat);
    bosshead.position.set(0.21, 0.56, -0.14);
    funnel.add(bosshead);
    var thumbScrew = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.048, 12), brassMat);
    thumbScrew.rotation.z = Math.PI / 2;
    thumbScrew.position.set(0.26, 0.56, -0.14);
    funnel.add(thumbScrew);
    // clamp arm connecting bosshead to ring clamp
    var armCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.20, 0.56, -0.14),
      new THREE.Vector3(0.14, 0.56, -0.06),
      new THREE.Vector3(0.095, 0.56, 0.0)
    ]);
    var clampArm = new THREE.Mesh(new THREE.TubeGeometry(armCurve, 12, 0.009, 8, false), steelMat);
    funnel.add(clampArm);
    // steel ring clamp encircling funnel cone
    var ringClamp = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.010, 10, 28), steelMat);
    ringClamp.rotation.x = Math.PI / 2;
    ringClamp.position.set(0, 0.56, 0);
    funnel.add(ringClamp);

    // graduated Erlenmeyer conical flask seated directly on stand baseplate (y = 0.032)
    var flaskPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.185, 0),
      new THREE.Vector2(0.202, 0.026),
      new THREE.Vector2(0.196, 0.055),
      new THREE.Vector2(0.064, 0.31),
      new THREE.Vector2(0.056, 0.34),
      new THREE.Vector2(0.056, 0.44),
      new THREE.Vector2(0.068, 0.454),
      new THREE.Vector2(0.064, 0.462)
    ];
    var flask = new THREE.Mesh(new THREE.LatheGeometry(flaskPts, 32), glassMat(0.32));
    flask.position.y = 0.032;
    flask.renderOrder = 3;
    funnel.add(flask);
    // white graduation markings on conical flask wall
    var gradCone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.115, 0.175, 0.14, 24, 1, true, -Math.PI * 0.45, Math.PI * 0.9),
      new THREE.MeshBasicMaterial({ map: makeFlaskGradTex(), transparent: true, opacity: 0.82, depthWrite: false })
    );
    gradCone.position.y = 0.185;
    gradCone.renderOrder = 4;
    funnel.add(gradCone);
    // filtrate pool inside flask
    var filtPts = [
      new THREE.Vector2(0, 0.008),
      new THREE.Vector2(0.185, 0.008),
      new THREE.Vector2(0.192, 0.032),
      new THREE.Vector2(0.156, 0.115),
      new THREE.Vector2(0, 0.115)
    ];
    var filtrate = new THREE.Mesh(
      new THREE.LatheGeometry(filtPts, 28),
      new THREE.MeshStandardMaterial({ color: 0xd8ecf6, roughness: 0.12, transparent: true, opacity: 0.85 })
    );
    filtrate.position.y = 0.036;
    filtrate.renderOrder = 1;
    funnel.add(filtrate);

    // glass funnel (LatheGeometry: flared cone + tapered stem descending into flask neck)
    var funnelPts = [
      new THREE.Vector2(0.011, 0.30),
      new THREE.Vector2(0.017, 0.47),
      new THREE.Vector2(0.024, 0.50),
      new THREE.Vector2(0.165, 0.72),
      new THREE.Vector2(0.172, 0.728),
      new THREE.Vector2(0.164, 0.732)
    ];
    var glassFunnel = new THREE.Mesh(new THREE.LatheGeometry(funnelPts, 28), glassMat(0.38));
    glassFunnel.renderOrder = 3;
    funnel.add(glassFunnel);
    // folded white filter paper seated snugly inside funnel cone
    var paperCone = new THREE.Mesh(new THREE.ConeGeometry(0.148, 0.21, 24, 1, true), filterPaperMat);
    paperCone.rotation.x = Math.PI;
    paperCone.position.y = 0.635;
    paperCone.renderOrder = 2;
    funnel.add(paperCone);

    funnel.position.set(EX, 0, 0.0);
    g.add(funnel);
    g.parts.funnel = tagPart(funnel, "funnel");
    g.parts.retortStand = tagPart(standBase, "retortStand");

    // 3) GASES: Ceramic mat + glass gas jar + ground-glass cover slip + dynamic delivery tube + rubber bung + litmus
    var jar = new THREE.Group();
    var jarMat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.024, 0.46), ceramicMat);
    jarMat.position.y = 0.012;
    jar.add(jarMat);
    // borosilicate gas jar (LatheGeometry with thick base & ground flange rim)
    var jarPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.172, 0),
      new THREE.Vector2(0.172, 0.032),
      new THREE.Vector2(0.168, 0.036),
      new THREE.Vector2(0.168, 0.64),
      new THREE.Vector2(0.195, 0.652),
      new THREE.Vector2(0.195, 0.672),
      new THREE.Vector2(0.158, 0.672)
    ];
    var jarBody = new THREE.Mesh(new THREE.LatheGeometry(jarPts, 32), glassMat(0.32));
    jarBody.position.y = 0.024;
    jarBody.renderOrder = 3;
    jar.add(jarBody);
    // ground-glass cover slip resting on rim (slightly offset for delivery tube)
    var jarLid = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.018, 0.38),
      new THREE.MeshPhysicalMaterial({ color: 0xeaf4ff, roughness: 0.42, transparent: true, opacity: 0.56, clearcoat: 0.4 })
    );
    jarLid.position.set(0.055, 0.706, 0);
    jarLid.renderOrder = 4;
    jar.add(jarLid);
    // translucent gas column inside jar
    var gasFill = new THREE.Mesh(
      new THREE.CylinderGeometry(0.155, 0.155, 0.60, 24),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.08, depthWrite: false })
    );
    gasFill.position.y = 0.35;
    jar.add(gasFill);
    // rising gas bubbles inside gas jar
    var jarBubbles = new THREE.Group();
    for (var jb = 0; jb < 8; jb++) {
      var jbb = new THREE.Mesh(bubGeo, glassMat(0.6));
      jbb.scale.setScalar(0.8 + (jb % 3) * 0.25);
      jbb.position.set(Math.cos(jb * 2.1) * 0.07, 0.12 + jb * 0.065, Math.sin(jb * 2.1) * 0.07);
      jarBubbles.add(jbb);
    }
    jar.add(jarBubbles);
    // moist litmus strip hanging inside upper gas jar
    var jarLitmus = new THREE.Mesh(
      new THREE.BoxGeometry(0.048, 0.22, 0.005),
      new THREE.MeshStandardMaterial({ color: 0x3b72e0, roughness: 0.82 })
    );
    jarLitmus.position.set(0.085, 0.54, 0.02);
    jar.add(jarLitmus);

    jar.position.set(EX, 0, 0.0);
    g.add(jar);
    g.parts.jar = tagPart(jar, "jar");

    // rubber bung + dynamic curved borosilicate delivery tube (in world/group coords so it connects active tube -> jar!)
    var delivGrp = new THREE.Group();
    var bungPts = [
      new THREE.Vector2(0.022, 0),
      new THREE.Vector2(0.082, 0),
      new THREE.Vector2(0.104, 0.095),
      new THREE.Vector2(0.022, 0.095)
    ];
    var rubberBung = new THREE.Mesh(new THREE.LatheGeometry(bungPts, 20), rubberBlackMat);
    delivGrp.add(rubberBung);
    var delivTubeMesh = null;
    var lastDelivX = null;
    function updateDeliveryTube(startX) {
      if (lastDelivX === startX && delivTubeMesh) return;
      lastDelivX = startX;
      rubberBung.position.set(startX, TUBE_BASE + TUBE_H - 0.045, 0);
      if (delivTubeMesh) {
        delivGrp.remove(delivTubeMesh);
        delivTubeMesh.geometry.dispose();
      }
      var topY = TUBE_BASE + TUBE_H + 0.05;
      var midX = (startX + EX - 0.05) * 0.5;
      var curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(startX, topY - 0.06, 0),
        new THREE.Vector3(startX, topY + 0.20, 0),
        new THREE.Vector3(midX, topY + 0.30, 0),
        new THREE.Vector3(EX - 0.06, topY + 0.14, 0),
        new THREE.Vector3(EX - 0.04, 0.72, 0),
        new THREE.Vector3(EX - 0.03, 0.24, 0)
      ]);
      delivTubeMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.015, 10, false), glassMat(0.58));
      delivTubeMesh.renderOrder = 4;
      delivGrp.add(delivTubeMesh);
    }
    g.add(delivGrp);
    g.parts.deliveryTube = tagPart(delivGrp, "deliveryTube");

    // ---------- state -> visuals ----------
    function activeId() { return state[slotKey()]; }
    function activeSlot() {
      var id = activeId();
      for (var i = 0; i < slotsObj.length; i++) if (slotsObj[i].id === id) return slotsObj[i];
      return slotsObj[0];
    }
    function labelFor(id) {
      if (labelsMap[id]) return labelsMap[id];
      var m = CATIONS[id] || ANIONS[id] || ORGANIC[id] || GASES[id] || SAMPLES[id];
      if (m) return m.label;
      return REAGENT_LABEL[id] || id;
    }
    function baseColour(id) {
      var mode = state.mode;
      if (mode === "preliminary") return (SAMPLES[id] || SAMPLES.a).colour;
      if (mode === "unknown") return SAMPLES.x.colour;
      if (mode === "organic") return (ORGANIC[id] || ORGANIC.honey).colour;
      if (mode === "gases") return id === "so2" ? 0xe8862a : 0xe4f3fb;
      if (mode === "anions") return 0xe4f3fb;
      return (CATIONS[id] || CATIONS.ca).colour;
    }
    function baseOpacity(id) {
      if (state.mode === "organic") {
        if (id === "starch") return 0.96;
        if (id === "oil" || id === "honey") return 0.94;
        if (id === "albumen") return 0.86;
      }
      return 0.88;
    }
    function paintSlot(s) {
      var r = s.result;
      var col = r && r.liquid != null ? r.liquid : baseColour(s.id);
      s.liquid.material.color.setHex(col);
      s.liquid.material.opacity = r && r.liquid != null ? 0.90 : baseOpacity(s.id);
      s.top.material.color.setHex(mixHex(col, 0xffffff, 0.42));
      s.ppt.visible = !!(r && r.ppt != null);
      s.flecks.visible = s.ppt.visible;
      if (s.ppt.visible) {
        s.ppt.material.color.setHex(r.ppt);
        var h = r.pptH || 0.16;
        s.ppt.scale.y = h / 0.2;
        s.ppt.position.y = 0.0;
        s.ppt.material.transparent = !!r.gel;
        s.ppt.material.opacity = r.gel ? 0.82 : 1;
      }
      s.ring.visible = !!(r && r.ring);
      if (s.ring.visible) {
        s.ring.material.color.setHex(r.ringCol || 0x6b3a12);
        s.ring.position.y = r.ringY || 0.28;
      }
      s.bubbles.visible = !!(r && r.bubbles);
      s.dew.visible = !!(r && r.dew);
      var needPaper = state.mode === "gases" && s.id === "h2s";
      s.paper.visible = needPaper || !!(r && r.paper != null);
      s.paper.material.color.setHex(r && r.paper != null ? r.paper : 0xf6f3ec);
    }

    function applyState() {
      var ids = slotList();
      var same = ids.length === slotsObj.length && ids.every(function (id, i) { return slotsObj[i].id === id; });
      if (!same) buildTubes();
      updateBottles();
      var extras = state.mode === "preliminary" || state.mode === "unknown" || state.mode === "anions" || state.mode === "gases";
      rack.position.x = extras ? -0.32 : 0;
      burner.visible = wire.visible = wireHolder.visible = state.mode === "preliminary" || state.mode === "unknown";
      funnel.visible = state.mode === "anions";
      jar.visible = delivGrp.visible = state.mode === "gases";
      gasFill.material.color.setHex(state.gas === "so2" ? 0xf6efc0 : state.gas === "h2s" ? 0xe9f0c8 : 0xffffff);
      gasFill.material.opacity = state.gas === "co2" ? 0.06 : 0.16;
      // update moist blue litmus inside gas jar
      if (state.mode === "gases") {
        var sGas = activeSlot();
        var tested = !!(sGas && sGas.result);
        jarLitmus.material.color.setHex(
          !tested ? 0x3b72e0
            : state.gas === "so2" ? 0xf2f0ea
            : 0xd96b78
        );
        if (sGas) updateDeliveryTube(rack.position.x + sGas.x);
      }
      slotsObj.forEach(paintSlot);
      var s = activeSlot();
      if (s) {
        marker.position.x = s.x;
        var txt = labelFor(s.id);
        if (txt !== tagText) {
          if (tag) { rack.remove(tag); tag = null; }
          tag = label(txt); tagText = txt;
          if (tag) rack.add(tag);
        }
        if (tag) tag.position.set(s.x, TUBE_BASE + TUBE_H + (s.paper.visible ? 0.42 : 0.18), 0.05);
      }
    }

    // ---------- chemistry readings (preserved 100% from v2) ----------
    function obsFor() {
      if (state.mode === "cations-basic" || state.mode === "cations-advanced") {
        var c = CATIONS[state.cation] || CATIONS.ca;
        if (state.reagent === "ki") {
          var isPb = state.cation === "pb";
          return { observation: isPb ? "bright yellow precipitate of PbI₂" : "no yellow precipitate", inference: isPb ? "Pb²⁺ confirmed" : c.ion + " is present, but not confirmed by KI", confirmed: c.confirm };
        }
        if (state.reagent === "k2cro4") {
          var isPb2 = state.cation === "pb";
          return { observation: isPb2 ? "yellow precipitate of PbCrO₄" : "no yellow precipitate", inference: isPb2 ? "Pb²⁺ confirmed" : c.ion + " is present, but not confirmed by K₂CrO₄", confirmed: c.confirm };
        }
        var key = state.reagent === "nh3" ? (state.excess ? "nh3Excess" : "nh3Drops") : (state.excess ? "naohExcess" : "naohDrops");
        return { observation: c[key], inference: c.ion + " is present", confirmed: c.confirm };
      }
      if (state.mode === "anions") {
        var a = ANIONS[state.anion] || ANIONS.so4;
        var o = state.reagent === "ba" ? (a.ba + (state.excess ? "; " + a.acid : "")) : state.reagent === "ag" ? a.ag : a.ring;
        return { observation: o, inference: a.label + " is present", confirmed: a.confirm };
      }
      if (state.mode === "organic") {
        var og = ORGANIC[state.organic] || ORGANIC.honey;
        var k = state.reagent === "fehling" ? "fehling" : state.reagent === "iodine" ? "iodine" : state.reagent === "biuret" ? "biuret" : "sudan";
        return { observation: og[k], inference: og.note, confirmed: og.note };
      }
      if (state.mode === "gases") {
        var gases = {
          co2: { observation: "colourless, odourless; moist blue litmus faintly red; limewater milky, then clear in excess", inference: "CO₂ from a carbonate", confirmed: "no effect on acidified KMnO₄" },
          so2: { observation: "colourless, burning-match smell; moist blue litmus red then bleached; acidified dichromate orange → green", inference: "SO₂ from a sulphite", confirmed: "limewater milky, then clear" },
          h2s: { observation: "colourless, rotten-egg smell; moist blue litmus faintly red; lead(II) ethanoate paper black", inference: "H₂S from a sulphide", confirmed: "yellow sulphur with acidified dichromate" }
        };
        return gases[state.gas] || gases.co2;
      }
      if (state.mode === "unknown") {
        var unk = {
          naoh: { observation: "blue gelatinous precipitate; insoluble in excess", inference: "Cu²⁺ present", confirmed: "deep blue in excess NH₃" },
          nh3: { observation: "light-blue precipitate; dissolves in excess to deep blue", inference: "Cu²⁺ confirmed", confirmed: "copper ammine complex" },
          ba: { observation: "white precipitate; insoluble in dilute HCl", inference: "SO₄²⁻ confirmed", confirmed: "BaSO₄" },
          hcl: { observation: "effervescence; gas turns limewater milky", inference: "CO₃²⁻ in the residue", confirmed: "CO₂" },
          flame: { observation: "brick-red flame", inference: "Ca²⁺ confirmed", confirmed: "calcium" }
        };
        return unk[state.reagent] || unk.naoh;
      }
      var s = SAMPLES[state.sample] || SAMPLES.a;
      return { observation: s.note + (state.excess ? "; in excess the solid settles" : ""), inference: "preliminary clue only", confirmed: "needs a wet test" };
    }

    function visualFor(o) {
      var obs = (o.observation || "").toLowerCase();
      var v = { liquid: null, ppt: null, pptH: 0.16, gel: false };
      var hasPpt = /precipitate|curd/.test(obs) && !/^no precipitate|no yellow precipitate|no precipitate before/.test(obs);
      var dissolved = /dissolves/.test(obs) && !/effervescence/.test(obs) ? true : /dissolves with effervescence/.test(obs);
      var pc = /deep-blue|light-blue|blue/.test(obs) ? (/light-blue/.test(obs) ? 0x8cc0f0 : 0x2f6fd0)
        : /dirty-green/.test(obs) ? (/brown/.test(obs) ? 0x6f6a34 : 0x5f7a46)
        : /reddish-brown/.test(obs) ? 0x9a4a1c
        : /brick-red/.test(obs) ? 0xb5401c
        : /yellow/.test(obs) ? 0xf2cf2a
        : /cream/.test(obs) ? 0xefe2bf : 0xf8f8f4;
      if (state.mode === "preliminary") {
        var sm = SAMPLES[state.sample] || SAMPLES.a;
        if (sm.kind === "solid") { v.ppt = 0xf4f0e6; v.pptH = 0.12; }
        if (state.sample === "f") v.dew = true;
        if (state.sample === "b") v.liquid = 0x4e4a22;
        return v;
      }
      if (state.mode === "gases") {
        if (state.gas === "co2") v.liquid = 0xf2f4f2;
        if (state.gas === "so2") v.liquid = 0x3f9a5a;
        if (state.gas === "h2s") v.paper = 0x1c1c1c;
        v.bubbles = true;
        return v;
      }
      if (state.mode === "organic") {
        if (state.reagent === "fehling") {
          if (hasPpt) { v.ppt = 0xb5401c; v.liquid = 0x9a6a3a; }
          else v.liquid = 0x2c68d8;
        } else if (state.reagent === "iodine") {
          v.liquid = obs === "blue-black" ? 0x141438 : 0xc89a3a;
        } else if (state.reagent === "biuret") {
          v.liquid = obs === "violet" ? 0x7c38b8 : 0x8db8ec;
        } else {
          if (/red-stained/.test(obs)) { v.ring = true; v.ringCol = 0xc8281e; v.ringY = FILL - 0.026; }
        }
        return v;
      }
      if (state.mode === "anions") {
        if (state.reagent === "ring") { if (/brown ring/.test(obs)) { v.ring = true; v.ringY = 0.24; } return v; }
        if (/effervescence/.test(obs)) { v.bubbles = true; return v; }
        if (/dissolves/.test(obs)) return v;
        if (hasPpt) { v.ppt = pc; v.pptH = /curd/.test(obs) ? 0.2 : 0.15; }
        return v;
      }
      if (state.mode === "unknown") {
        if (state.reagent === "hcl") { v.bubbles = true; v.liquid = 0xe4f3fb; return v; }
        if (state.reagent === "nh3") { v.liquid = 0x1f48c0; return v; }
        if (hasPpt) { v.ppt = pc; v.gel = /gelatinous/.test(obs); v.pptH = 0.18; }
        return v;
      }
      // cations
      if (/deep-blue solution/.test(obs)) { v.liquid = 0x1f48c0; return v; }
      if (/colourless solution/.test(obs)) { v.liquid = 0xeef4f8; return v; }
      if (/litmus blue/.test(obs)) { v.paper = 0x3a6fd8; return v; }
      if (/insoluble in excess/.test(obs)) {
        var cc = CATIONS[state.cation] || CATIONS.ca;
        var dropsObs = (state.reagent === "nh3" ? cc.nh3Drops : cc.naohDrops).toLowerCase();
        var stand = /brown on standing/.test(obs);
        v.ppt = stand ? 0x6f5a2c : /light-blue/.test(dropsObs) ? 0x8cc0f0 : /blue/.test(dropsObs) ? 0x2f6fd0 : /dirty-green/.test(dropsObs) ? 0x5f7a46 : /reddish-brown/.test(dropsObs) ? 0x9a4a1c : 0xf8f8f4;
        v.gel = /gelatinous/.test(dropsObs); v.pptH = v.gel ? 0.22 : 0.18;
        v.liquid = mixHex(baseColour(activeId()), 0xeef4f8, 0.6);
        return v;
      }
      if (hasPpt && !dissolved) {
        v.ppt = pc; v.gel = /gelatinous/.test(obs); v.pptH = v.gel ? 0.22 : 0.16;
        v.liquid = mixHex(baseColour(activeId()), 0xeef4f8, 0.6);
      }
      return v;
    }

    function reading() {
      var o = obsFor();
      return {
        mode: state.mode, sample: state.sample, cation: state.cation, anion: state.anion,
        organic: state.organic, reagent: state.reagent, excess: state.excess, gas: state.gas,
        observation: o.observation, inference: o.inference, confirmed: o.confirmed, last: state.last
      };
    }

    function setFlameTint(name) {
      var p = FLAME_PALETTE[name] || FLAME_PALETTE.none;
      flameOuter.material.color.setHex(p.outer);
      flameInner.material.color.setHex(p.inner);
    }

    function startDrop(s) {
      var wx = rack.position.x + s.x;
      var col = REAGENT_LIQUID_COL[state.reagent] || 0xdff2ff;
      pipLiquid.material.color.setHex(col);
      dropBall.material.color.setHex(col);
      pipLiquid.scale.y = 1;
      pipLiquid.position.y = 0.095;
      dropper.visible = true;
      dropper.position.set(wx, TUBE_BASE + TUBE_H + 0.36, 0);
      drop = { s: s, t: 0, wx: wx };
    }

    function action(name, payload) {
      payload = payload || {};
      if (name === "test" || name === "run") {
        Object.keys(payload).forEach(function (k) { if (payload[k] !== undefined) state[k] = payload[k]; });
        applyState();
        var o = obsFor();
        var flameTest = state.mode === "preliminary" || (state.mode === "unknown" && state.reagent === "flame");
        if (flameTest) {
          var fName = state.mode === "unknown" ? "brick-red" : ((SAMPLES[state.sample] || {}).flame || "none");
          setFlameTint(fName);
          wireTarget = 1;
        } else {
          setFlameTint("none");
          wireTarget = 0;
        }
        if (!(state.mode === "unknown" && state.reagent === "flame")) {
          var s = activeSlot();
          if (s) {
            s.pending = visualFor(o);
            if (state.mode === "preliminary") {
              s.result = s.pending; s.pending = null; paintSlot(s);
            } else if (state.mode === "gases") {
              s.result = s.pending; s.pending = null; paintSlot(s); applyState();
            } else {
              startDrop(s);
            }
          }
        }
        state.last = { observation: o.observation, inference: o.inference, confirmed: o.confirmed };
        return reading();
      }
      if (name === "reset") {
        state.excess = false; state.last = null; drop = null; ripple = null;
        slotsObj.forEach(function (s) {
          s.result = null; s.pending = null;
          s.ripple.material.opacity = 0;
        });
        dropper.visible = false; dropBall.visible = false;
        setFlameTint("none");
        wireTarget = 0;
        applyState();
        return reading();
      }
      return reading();
    }

    // ---------- highlight & universal return contract ----------
    var hlSaved = [];
    function clearHL() {
      for (var i = 0; i < hlSaved.length; i++) {
        if (hlSaved[i].mesh && hlSaved[i].origMat) hlSaved[i].mesh.material = hlSaved[i].origMat;
      }
      hlSaved.length = 0;
    }
    function applyHL(obj) {
      if (!obj) return;
      if (obj.isMesh && obj.material && obj.material.emissive) {
        var c = obj.material.clone();
        hlSaved.push({ mesh: obj, origMat: obj.material });
        c.emissive.setHex(0x4a1d06);
        obj.material = c;
      } else if (obj.traverse) {
        obj.traverse(function (ch) {
          if (ch.isMesh && ch.material && ch.material.emissive && hlSaved.length < 16) {
            var c2 = ch.material.clone();
            hlSaved.push({ mesh: ch, origMat: ch.material });
            c2.emissive.setHex(0x4a1d06);
            ch.material = c2;
          }
        });
      }
    }

    function setStateFn(patch) {
      Object.keys(patch || {}).forEach(function (k) { state[k] = patch[k]; });
      applyState();
      return reading();
    }

    function updateFn(dt) {
      dt = Math.min(dt || 0.016, 0.08);
      t += dt;

      // active-tube marker ring pulse
      var k = 0.75 + Math.sin(t * 3.2) * 0.25;
      marker.scale.setScalar(0.94 + k * 0.08);
      marker.material.color.setRGB(1, 0.23 * k, 0.18 * k);

      // smooth nichrome wire swing into / out of flame
      if (Math.abs(wireTarget - wireBlend) > 0.001) {
        wireBlend += (wireTarget - wireBlend) * Math.min(1, dt * 6.5);
        applyWirePose(wireBlend);
      }

      // Pasteur pipette drop choreography
      if (drop) {
        drop.t += dt;
        var top = TUBE_BASE + TUBE_H;
        if (drop.t < 0.42) {
          dropper.position.y = top + 0.36 - (drop.t / 0.42) * 0.27;
          bulb.scale.set(1, 1, 1);
        } else if (drop.t < 1.12) {
          var f = (drop.t - 0.42) / 0.70;
          var sq = Math.sin(f * Math.PI);
          bulb.scale.set(1 - sq * 0.22, 1 - sq * 0.10, 1 - sq * 0.22);
          var rem = Math.max(0.25, 1 - f * 0.65);
          pipLiquid.scale.y = rem;
          pipLiquid.position.y = 0.02 + 0.075 * rem;
          dropBall.visible = true;
          dropBall.position.set(drop.wx, top + 0.06 - f * (top - TUBE_BASE - FILL + 0.06), 0);
        } else if (drop.s.pending) {
          dropBall.visible = false;
          bulb.scale.set(1, 1, 1);
          drop.s.result = drop.s.pending;
          drop.s.pending = null;
          paintSlot(drop.s);
          drop.s.flecks.children.forEach(function (fl, i) { fl.position.y = 0.28 + ((i * 0.031) % 0.18); });
          ripple = { s: drop.s, t: 0 };
        } else if (drop.t < 1.56) {
          dropper.position.y = top + 0.09 + ((drop.t - 1.12) / 0.44) * 0.30;
        } else {
          dropper.visible = false;
          drop = null;
        }
      }

      // meniscus ripple ring expansion on droplet impact
      if (ripple) {
        ripple.t += dt;
        var rt = ripple.t / 0.55;
        if (rt >= 1) {
          ripple.s.ripple.material.opacity = 0;
          ripple = null;
        } else {
          var sc = 0.5 + rt * 3.1;
          ripple.s.ripple.scale.set(sc, sc, 1);
          ripple.s.ripple.material.opacity = (1 - rt) * 0.75;
        }
      }

      // Bunsen flame flicker
      var fl = 0.92 + Math.sin(t * 11.5) * 0.06 + Math.sin(t * 17.3) * 0.03;
      flameOuter.scale.set(1 + Math.sin(t * 9) * 0.03, fl, 1 + Math.cos(t * 9) * 0.03);
      flameInner.scale.set(1, 1.96 - fl, 1);

      // gas jar bubbles
      if (jar.visible) {
        jarBubbles.children.forEach(function (b, i) {
          b.position.y += dt * (0.14 + (i % 3) * 0.035);
          if (b.position.y > 0.62) b.position.y = 0.08;
        });
      }

      // per-tube flecks, bubbles, meniscus breathing
      slotsObj.forEach(function (s, si) {
        if (s.flecks.visible) {
          var floor = (s.result && s.result.pptH || 0.16) + 0.025;
          s.flecks.children.forEach(function (f) {
            if (f.position.y > floor) f.position.y = Math.max(floor, f.position.y - f.userData.v * dt);
          });
        }
        if (s.bubbles.visible) {
          s.bubbles.children.forEach(function (b, i) {
            b.position.y += dt * (0.12 + (i % 4) * 0.03);
            if (b.position.y > FILL - 0.02) b.position.y = 0.04;
          });
        }
        s.top.position.y = FILL + Math.sin(t * 1.4 + si) * 0.002;
      });
    }

    g.group = g;
    g.userData = g.userData || {};
    g.userData.parts = g.parts;
    g.userData.update = updateFn;
    g.userData.setState = setStateFn;
    g.update = updateFn;
    g.tick = updateFn;
    g.setState = setStateFn;
    g.reading = reading;
    g.action = action;
    g.reset = function () { return action("reset"); };
    g.highlight = function (part) {
      clearHL();
      if (!part) return;
      var p = g.parts[part];
      if (Array.isArray(p)) { var s = activeSlot(); p = s ? s.tube : null; }
      applyHL(p);
    };

    buildTubes();
    applyState();
    return g;
  }

  global.AnalysisBench = {
    create: create,
    makeHighlighter: makeHighlighter,
    model: { cations: CATIONS, samples: SAMPLES, anions: ANIONS, organic: ORGANIC }
  };
})(window);
