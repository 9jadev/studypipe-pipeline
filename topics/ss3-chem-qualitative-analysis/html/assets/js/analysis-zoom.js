/* =========================================================
   StudyPipe · AnalysisZoom v3 — studio-grade particle-level chemistry zoom
   Classic script, 100% offline, needs THREE (SceneKit optional, for sprites).
   window.AnalysisZoom = { create(opts), modes, makeHighlighter }
   create(opts) -> THREE.Group with:
     .group (= g), .parts, .setState({mode}), .action("run"|"reset"),
     .reading() -> { observation, counter }, .update(dt,t), .tick (= .update),
     .reset(), .highlight(partName, colorHex)

   14 Modes:
     hydrate    CuSO4.5H2O crystal lattice on porcelain dish -> anhydrous CuSO4 + steam H2O
     flame      Quantized Bohr Ca2+ shells in Bunsen flame -> brick-red sinusoidal photons
     hydroxide  Octahedral [Cu(H2O)6]2+ + OH- -> settling blue Cu(OH)2 precipitate
     ammine     Octahedral ligand substitution: 4 NH3 replace 4 eq. H2O -> royal-blue complex
     amphoteric White Zn(OH)2 mound + excess OH- -> soluble tetrahedral [Zn(OH)4]2-
     confirm    Free Pb2+ & I- snapping into glittering hexagonal golden-yellow PbI2 lattice
     gas        Curved glass delivery tube bubbling linear CO2 into limewater -> milky CaCO3
     dichromate Bent SO2 reducing dimeric orange Cr2O7(2-) -> emerald-green Cr3+ aquo ions
     acidify    BaSO3 vs BaSO4 mounds + H+ -> BaSO3 dissolves with SO2 bubbles, BaSO4 stays
     brownring  Lathe test tube: dense conc. H2SO4 + FeSO4/NO3- + brown [Fe(H2O)5NO]2+ ring
     organic    Fehling's: Cu2+ reduced by aldehyde (-CHO) -> brick-red Cu2O micro-cubes
     iodine     Coiled amylose starch helix + linear I3- rods sliding into cavity -> blue-black
     examiner   3D stacked frosted-glass evidence slabs (Observation + Inference; Confirmation ghost)
     confirmed  3D stacked slabs locking Confirmation + glowing emerald CONFIRMED badge
   ========================================================= */
(function (global) {
  "use strict";

  var READ = {
    hydrate:    { observation: "Heating breaks the attractions holding water of crystallisation; water molecules escape as steam and condense on the cool upper part of the tube, and blue CuSO₄·5H₂O turns white.", c0: "water of crystallisation: 5 per CuSO₄", c1: "water of crystallisation: 0; solid: white (anhydrous)" },
    flame:      { observation: "Heat excites an electron in the metal ion to a higher energy level; when it falls back it gives out light of a fixed energy. For calcium that light is brick-red.", c0: "electron: ground state", c1: "photons out: brick-red (Ca²⁺)" },
    hydroxide:  { observation: "OH⁻ ions surround the metal aquo complex; the hydroxide lattice forms and settles.", c0: "OH⁻ added: 0; precipitate: none", c1: "OH⁻ added: 2 per Cu²⁺; precipitate: Cu(OH)₂ settling" },
    ammine:     { observation: "In excess NH₃, four NH₃ ligands replace four water ligands around Cu²⁺; the deep-blue [Cu(NH₃)₄(H₂O)₂]²⁺ ion forms, so the precipitate dissolves.", c0: "NH₃ ligands: 0; colour: pale blue", c1: "NH₃ ligands: 4; colour: deep blue" },
    amphoteric: { observation: "Excess OH⁻ pulls the metal centres into solution as soluble complex ions; the precipitate dissolves.", c0: "Zn(OH)₂: white solid", c1: "excess OH⁻: [Zn(OH)₄]²⁻ in solution; solid gone" },
    confirm:    { observation: "Pb²⁺ and I⁻ build the yellow PbI₂ lattice; the precipitate is dense and granular.", c0: "Pb²⁺ and I⁻: free ions", c1: "PbI₂: yellow lattice settling" },
    gas:        { observation: "Gas bubbles rise through limewater; CO₂ joins Ca²⁺ and OH⁻ to build CaCO₃, then excess CO₂ forms soluble Ca(HCO₃)₂.", c0: "bubbles: CO₂; limewater: clear", c1: "CaCO₃: forming; limewater: milky" },
    dichromate: { observation: "SO₂ is a reducing agent: it turns orange Cr₂O₇²⁻ into green Cr³⁺, so acidified potassium dichromate goes from orange to green.", c0: "Cr₂O₇²⁻: orange", c1: "Cr³⁺: green — SO₂ confirmed" },
    acidify:    { observation: "Dilute HCl dissolves BaSO₃ (SO₂ is given off) but BaSO₄ stays: a white precipitate that survives the acid means sulphate.", c0: "BaSO₃ and BaSO₄: both white solids", c1: "BaSO₃: dissolved (SO₂ off); BaSO₄: unchanged" },
    brownring:  { observation: "Dense concentrated H₂SO₄ sinks under the nitrate + FeSO₄ solution. At the boundary nitrate is reduced to NO, which joins Fe²⁺ as brown [Fe(H₂O)₅NO]²⁺: the brown ring.", c0: "two layers: no ring yet", c1: "interface: brown ring — NO₃⁻ confirmed" },
    organic:    { observation: "The aldehyde group reduces Cu²⁺ to Cu₂O; brick-red particles appear.", c0: "Cu²⁺: blue solution", c1: "Cu₂O: brick-red precipitate" },
    iodine:     { observation: "Iodine (as I₃⁻) slips inside the coiled amylose helix of starch; the complex absorbs light strongly and looks blue-black.", c0: "I₃⁻ inside helix: 0; colour: yellow-brown", c1: "I₃⁻ inside helix: 5; colour: blue-black" },
    examiner:   { observation: "A table line has three layers: observation, inference, confirmation. 'Present' becomes 'confirmed' only when the third layer is added.", c0: "layers: 0 of 3", c1: "layers: 2 of 3; status: present (not yet confirmed)" },
    confirmed:  { observation: "Add the confirmatory test (for example a deep-blue solution in excess NH₃ for Cu²⁺) as the third layer: now the ion is confirmed, not just present.", c0: "layers: 2 of 3; status: present", c1: "layers: 3 of 3; status: confirmed" }
  };

  // ---- Math & compatibility utilities ----
  var UP = new THREE.Vector3(0, 1, 0);
  var _dir = new THREE.Vector3();
  function V(x, y, z) { return new THREE.Vector3(x, y, z); }
  function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function prng(seed) {
    var s = (seed || 1) >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function srgb(tex) {
    if ("colorSpace" in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    else if ("encoding" in tex && THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    return tex;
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
      var col = new THREE.Color(colorHex != null ? colorHex : 0xffd166);
      scene.traverse(function (o) {
        if (o.isMesh && o.userData && o.userData.partId === partName && o.material) {
          var isArr = Array.isArray(o.material);
          var orig = o.material;
          var mats = isArr ? orig.map(function (m) { return m ? m.clone() : m; }) : orig.clone();
          var list = isArr ? mats : [mats];
          list.forEach(function (m) {
            if (m && m.emissive) { m.emissive.copy(col); m.emissiveIntensity = 0.55; }
          });
          saved.push({ mesh: o, origMat: orig });
          o.material = mats;
        }
      });
    }
    return { highlight: highlight, clear: clear };
  }

  // ---- Shared unit geometries (GPU-friendly for 360px phones) ----
  var GEO_SPHERE_HI = null;
  var GEO_SPHERE_LO = null;
  var GEO_CYL = null;
  var GEO_HEX = null;
  var GEO_CUBE = null;
  var GEO_OCTA = null;
  function ensureSharedGeos() {
    if (GEO_SPHERE_HI) return;
    GEO_SPHERE_HI = new THREE.SphereGeometry(1, 24, 18);
    GEO_SPHERE_LO = new THREE.SphereGeometry(1, 14, 10);
    GEO_CYL = new THREE.CylinderGeometry(1, 1, 1, 12);
    GEO_HEX = new THREE.CylinderGeometry(1, 1, 1, 6);
    GEO_CUBE = new THREE.BoxGeometry(1, 1, 1);
    GEO_OCTA = new THREE.OctahedronGeometry(1, 0);
  }

  // ---- Materials & procedural textures ----
  function std(col, rough, metal, op, extra) {
    var cfg = {
      color: col,
      roughness: rough == null ? 0.34 : rough,
      metalness: metal == null ? 0.08 : metal
    };
    if (op != null && op < 1) { cfg.transparent = true; cfg.opacity = op; }
    if (extra) Object.keys(extra).forEach(function (k) { cfg[k] = extra[k]; });
    return new THREE.MeshStandardMaterial(cfg);
  }
  function glassMat(op, tint) {
    return new THREE.MeshPhysicalMaterial({
      color: tint != null ? tint : 0xeef9ff,
      roughness: 0.05,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      transparent: true,
      opacity: op == null ? 0.17 : op,
      depthWrite: false,
      side: THREE.DoubleSide
    });
  }
  function setOpacity(obj, op) {
    var clamped = Math.max(0, Math.min(1, op));
    obj.traverse(function (o) {
      if (o.material) {
        var mats = Array.isArray(o.material) ? o.material : [o.material];
        mats.forEach(function (m) {
          if (!m) return;
          if (m.userData.baseOp == null) m.userData.baseOp = m.opacity != null ? m.opacity : 1;
          m.transparent = true;
          m.opacity = m.userData.baseOp * clamped;
        });
        o.visible = clamped > 0.015;
      }
    });
  }

  var _texCache = {};
  function brushedAnodizedTex() {
    if (_texCache.anodized) return _texCache.anodized;
    var c = document.createElement("canvas"); c.width = 512; c.height = 512;
    var ctx = c.getContext("2d");
    var r = prng(404);
    var grad = ctx.createRadialGradient(256, 256, 18, 256, 256, 256);
    grad.addColorStop(0, "#2a3444");
    grad.addColorStop(0.65, "#1b2330");
    grad.addColorStop(1, "#111722");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
    // Concentric fine brushed machining lines
    for (var i = 0; i < 160; i++) {
      var rad = 14 + r() * 238;
      ctx.beginPath();
      ctx.arc(256, 256, rad, 0, Math.PI * 2);
      ctx.strokeStyle = r() > 0.5 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.08)";
      ctx.lineWidth = 0.7 + r() * 1.1;
      ctx.stroke();
    }
    // Subtle optical stage calibration crosshairs
    ctx.strokeStyle = "rgba(92,208,255,0.12)";
    ctx.lineWidth = 1.2;
    [90, 165, 224].forEach(function (rad) {
      ctx.beginPath(); ctx.arc(256, 256, rad, 0, Math.PI * 2); ctx.stroke();
    });
    ctx.beginPath();
    ctx.moveTo(46, 256); ctx.lineTo(466, 256);
    ctx.moveTo(256, 46); ctx.lineTo(256, 466);
    ctx.stroke();
    var tex = srgb(new THREE.CanvasTexture(c));
    tex.anisotropy = 8;
    _texCache.anodized = tex;
    return tex;
  }

  function beakerScaleTex() {
    if (_texCache.scale) return _texCache.scale;
    var c = document.createElement("canvas"); c.width = 512; c.height = 512;
    var ctx = c.getContext("2d");
    ctx.clearRect(0, 0, 512, 512);
    // Crisp white laboratory enamel markings
    ctx.strokeStyle = "rgba(245,252,255,0.88)";
    ctx.fillStyle = "rgba(245,252,255,0.92)";
    ctx.lineCap = "round";
    // Vertical spine
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(148, 74); ctx.lineTo(148, 444); ctx.stroke();
    // 50, 100, 150, 200 mL major ticks + 25 mL minor ticks
    var marks = [
      { ml: "200", y: 92 },
      { ml: "150", y: 196 },
      { ml: "100", y: 300 },
      { ml: "50",  y: 404 }
    ];
    ctx.font = "700 32px Manrope, system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    marks.forEach(function (m, idx) {
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(148, m.y); ctx.lineTo(212, m.y); ctx.stroke();
      ctx.fillText(m.ml, 224, m.y + 1);
      if (idx < marks.length - 1) {
        var midY = (m.y + marks[idx + 1].y) * 0.5;
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(148, midY); ctx.lineTo(186, midY); ctx.stroke();
      }
    });
    // mL header and borosilicate stamp
    ctx.font = "700 24px Manrope, system-ui, sans-serif";
    ctx.fillStyle = "rgba(220,242,255,0.86)";
    ctx.fillText("mL", 226, 48);
    ctx.font = "600 18px Manrope, system-ui, sans-serif";
    ctx.fillStyle = "rgba(220,242,255,0.72)";
    ctx.fillText("250 mL", 316, 156);
    ctx.font = "500 13px Manrope, system-ui, sans-serif";
    ctx.fillText("BORO 3.3", 316, 178);
    // Small white writing patch
    ctx.strokeStyle = "rgba(240,250,255,0.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(314, 198, 92, 56);
    var tex = srgb(new THREE.CanvasTexture(c));
    tex.anisotropy = 8;
    _texCache.scale = tex;
    return tex;
  }

  function slabTexture(stepNum, title, subtitle, accentHex) {
    var c = document.createElement("canvas"); c.width = 768; c.height = 176;
    var ctx = c.getContext("2d");
    // Frosted dark glass card face
    var g = ctx.createLinearGradient(0, 0, 768, 176);
    g.addColorStop(0, "rgba(18,26,42,0.92)");
    g.addColorStop(1, "rgba(28,39,60,0.88)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 768, 176);
    // Left colour-coded accent bar
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, 22, 176);
    // Subtle top sheen
    var sheen = ctx.createLinearGradient(0, 0, 0, 70);
    sheen.addColorStop(0, "rgba(255,255,255,0.12)");
    sheen.addColorStop(1, "rgba(255,255,255,0.0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(22, 0, 746, 70);
    // Step pill
    ctx.fillStyle = accentHex;
    ctx.beginPath();
    ctx.arc(82, 88, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 34px Manrope, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(stepNum), 82, 90);
    // Main title
    ctx.textAlign = "left";
    ctx.fillStyle = "#f8fafc";
    ctx.font = "800 44px Manrope, system-ui, sans-serif";
    ctx.fillText(title, 134, 68);
    // Subtitle
    ctx.fillStyle = "rgba(203,218,238,0.88)";
    ctx.font = "600 24px Manrope, system-ui, sans-serif";
    ctx.fillText(subtitle, 134, 120);
    // Subtle inner border
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 764, 172);
    var tex = srgb(new THREE.CanvasTexture(c));
    tex.anisotropy = 8;
    return tex;
  }

  function badgeTexture() {
    var c = document.createElement("canvas"); c.width = 512; c.height = 148;
    var ctx = c.getContext("2d");
    var g = ctx.createLinearGradient(0, 0, 512, 148);
    g.addColorStop(0, "#059669");
    g.addColorStop(1, "#10b981");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 148);
    ctx.strokeStyle = "rgba(209,250,229,0.85)";
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, 500, 136);
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 50px Manrope, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("CONFIRMED ✓", 256, 76);
    var tex = srgb(new THREE.CanvasTexture(c));
    tex.anisotropy = 8;
    return tex;
  }

  function labelSprite(text, bg) {
    if (global.SceneKit && SceneKit.labelTexture) {
      var tex = SceneKit.labelTexture(text, { bg: bg || "rgba(12,18,32,0.88)", color: "#ffffff", size: 60 });
      tex.anisotropy = 8;
      var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false }));
      var h = 0.145;
      s.scale.set(h * tex.userData.aspect, h, 1);
      s.renderOrder = 30;
      s.userData.noFit = true;
      return s;
    }
    // Fallback offline sprite when SceneKit is not loaded (e.g. standalone demo.html)
    var c = document.createElement("canvas"); c.width = 512; c.height = 96;
    var ctx = c.getContext("2d");
    ctx.font = "700 40px Manrope, system-ui, sans-serif";
    var w = Math.min(488, Math.max(120, ctx.measureText(text).width + 44));
    c.width = Math.ceil(w);
    ctx = c.getContext("2d");
    ctx.fillStyle = bg || "rgba(12,18,32,0.88)";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = "rgba(120,210,255,0.45)";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, c.width - 4, c.height - 4);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 40px Manrope, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, c.width / 2, c.height / 2 + 2);
    var ft = srgb(new THREE.CanvasTexture(c));
    ft.anisotropy = 8;
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ft, transparent: true, depthWrite: false, depthTest: false }));
    var sh = 0.145;
    sp.scale.set(sh * (c.width / c.height), sh, 1);
    sp.renderOrder = 30;
    sp.userData.noFit = true;
    return sp;
  }

  // ---- Geometry & chemistry builders ----
  function atom(r, col, rough, metal, hi, emissiveHex, emInt) {
    ensureSharedGeos();
    var m = std(col, rough == null ? 0.28 : rough, metal == null ? 0.12 : metal);
    if (emissiveHex != null) { m.emissive = new THREE.Color(emissiveHex); m.emissiveIntensity = emInt || 0.35; }
    var mesh = new THREE.Mesh(hi ? GEO_SPHERE_HI : GEO_SPHERE_LO, m);
    mesh.scale.setScalar(r);
    return mesh;
  }

  function bondCyl(a, b, r, col) {
    ensureSharedGeos();
    _dir.subVectors(b, a);
    var len = _dir.length();
    var mesh = new THREE.Mesh(GEO_CYL, std(col || 0xcfd7e3, 0.32, 0.25));
    mesh.position.addVectors(a, b).multiplyScalar(0.5);
    mesh.scale.set(r || 0.013, Math.max(0.0001, len), r || 0.013);
    if (len > 1e-5) mesh.quaternion.setFromUnitVectors(UP, _dir.divideScalar(len));
    return mesh;
  }

  function doubleBond(a, b, r, col) {
    var g = new THREE.Group();
    var dir = b.clone().sub(a).normalize();
    var perp = Math.abs(dir.y) < 0.9 ? V(0, 1, 0) : V(1, 0, 0);
    perp.cross(dir).normalize().multiplyScalar((r || 0.01) * 1.45);
    g.add(bondCyl(a.clone().add(perp), b.clone().add(perp), r || 0.009, col));
    g.add(bondCyl(a.clone().sub(perp), b.clone().sub(perp), r || 0.009, col));
    return g;
  }

  // High-fidelity molecules (local frame: +Y points away from central metal)
  function waterMol() {
    var g = new THREE.Group();
    var oPos = V(0, 0, 0);
    g.add(atom(0.068, 0xe53935, 0.24, 0.08, false));
    var halfAng = (104.5 * Math.PI / 180) * 0.5;
    var dist = 0.088;
    [-1, 1].forEach(function (s) {
      var hPos = V(Math.sin(halfAng) * dist * s, Math.cos(halfAng) * dist, 0);
      var h = atom(0.04, 0xf4f7fb, 0.28, 0.04, false);
      h.position.copy(hPos);
      g.add(h);
      g.add(bondCyl(oPos, hPos, 0.011, 0xd8e0ea));
    });
    return g;
  }

  function ammoniaMol() {
    var g = new THREE.Group();
    var nPos = V(0, 0, 0);
    g.add(atom(0.074, 0x2f64e8, 0.24, 0.12, false));
    for (var i = 0; i < 3; i++) {
      var a = i * Math.PI * 2 / 3;
      var hPos = V(Math.cos(a) * 0.076, 0.056, Math.sin(a) * 0.076);
      var h = atom(0.039, 0xf4f7fb, 0.28, 0.04, false);
      h.position.copy(hPos);
      g.add(h);
      g.add(bondCyl(nPos, hPos, 0.011, 0xd8e0ea));
    }
    return g;
  }

  function hydroxideMol() {
    var g = new THREE.Group();
    var oPos = V(0, 0, 0), hPos = V(0, 0.088, 0);
    g.add(atom(0.068, 0xe53935, 0.24, 0.08, false));
    var h = atom(0.04, 0xf4f7fb, 0.28, 0.04, false);
    h.position.copy(hPos);
    g.add(h);
    g.add(bondCyl(oPos, hPos, 0.011, 0xd8e0ea));
    return g;
  }

  function co2Mol() {
    var g = new THREE.Group();
    var cPos = V(0, 0, 0);
    g.add(atom(0.048, 0x374151, 0.3, 0.2, false));
    [-1, 1].forEach(function (s) {
      var oPos = V(s * 0.11, 0, 0);
      var o = atom(0.052, 0xe53935, 0.25, 0.08, false);
      o.position.copy(oPos);
      g.add(o);
      g.add(doubleBond(cPos, oPos, 0.0085, 0xcbd5e1));
    });
    return g;
  }

  function so2Mol() {
    var g = new THREE.Group();
    var sPos = V(0, 0, 0);
    g.add(atom(0.058, 0xeab308, 0.28, 0.12, false));
    var ang = 60 * Math.PI / 180;
    [-1, 1].forEach(function (k) {
      var oPos = V(Math.sin(ang) * 0.098 * k, -Math.cos(ang) * 0.098, 0);
      var o = atom(0.048, 0xe53935, 0.25, 0.08, false);
      o.position.copy(oPos);
      g.add(o);
      g.add(doubleBond(sPos, oPos, 0.008, 0xcbd5e1));
    });
    return g;
  }

  function noMol() {
    var g = new THREE.Group();
    var nPos = V(-0.042, 0, 0), oPos = V(0.042, 0, 0);
    var n = atom(0.042, 0x2f64e8, 0.25, 0.1, false); n.position.copy(nPos); g.add(n);
    var o = atom(0.042, 0xe53935, 0.25, 0.1, false); o.position.copy(oPos); g.add(o);
    g.add(doubleBond(nPos, oPos, 0.0075, 0xcbd5e1));
    return g;
  }

  function placeLigand(mol, centre, dir, dist) {
    mol.position.copy(centre).addScaledVector(dir, dist);
    mol.quaternion.setFromUnitVectors(UP, dir.clone().normalize());
  }

  var OCTA = [V(1, 0, 0), V(-1, 0, 0), V(0, 0, 1), V(0, 0, -1), V(0, 1, 0), V(0, -1, 0)];
  var TETRA = [V(1, 1, 1), V(-1, -1, 1), V(-1, 1, -1), V(1, -1, -1)].map(function (v) { return v.normalize(); });

  function crystalMound(count, col, rBase, spread, y0, seed, rough, metal) {
    ensureSharedGeos();
    var grp = new THREE.Group();
    var mat = std(col, rough == null ? 0.45 : rough, metal == null ? 0.08 : metal, null, { flatShading: true });
    for (var i = 0; i < count; i++) {
      var a = rnd(seed + i) * Math.PI * 2;
      var d = Math.sqrt(rnd(seed + i * 3.1)) * spread;
      var sc = rBase * (0.7 + rnd(seed + i * 7.7) * 0.65);
      var m = new THREE.Mesh(i % 3 === 0 ? GEO_HEX : GEO_OCTA, mat);
      m.scale.set(sc, sc * (0.75 + rnd(seed + i * 2.3) * 0.6), sc);
      m.position.set(
        Math.cos(a) * d,
        y0 + rnd(seed + i * 5.3) * 0.13 * Math.max(0.15, 1 - d / spread),
        Math.sin(a) * d * 0.72
      );
      m.rotation.set(rnd(seed + i * 11) * 3.14, rnd(seed + i * 13) * 3.14, rnd(seed + i * 17) * 3.14);
      m.userData.baseScale = m.scale.clone();
      grp.add(m);
    }
    return grp;
  }

  function buildOctaComplex(metalCol) {
    var grp = new THREE.Group();
    var c = V(0, 0, 0);
    var metal = atom(0.155, metalCol, 0.22, 0.45, true, metalCol, 0.14);
    grp.add(metal);
    var ligs = OCTA.map(function (d) {
      var w = waterMol();
      placeLigand(w, c, d, 0.35);
      grp.add(w);
      return w;
    });
    var bonds = OCTA.map(function (d) {
      var b = bondCyl(c.clone().addScaledVector(d, 0.14), c.clone().addScaledVector(d, 0.295), 0.013, 0xb8d4f2);
      grp.add(b);
      return b;
    });
    return { group: grp, metal: metal, ligs: ligs, bonds: bonds };
  }

  function buildSinusoidPhoton(len, amp, cycles, colHex) {
    var pts = [];
    var n = 28;
    for (var i = 0; i <= n; i++) {
      var u = i / n;
      pts.push(V(u * len, Math.sin(u * Math.PI * 2 * cycles) * amp * Math.sin(u * Math.PI), 0));
    }
    var curve = new THREE.CatmullRomCurve3(pts);
    var waveGeo = new THREE.TubeGeometry(curve, 32, 0.011, 8, false);
    var mat = new THREE.MeshBasicMaterial({ color: colHex, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
    var grp = new THREE.Group();
    grp.add(new THREE.Mesh(waveGeo, mat));
    // Glowing arrowhead at leading tip
    var head = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.075, 10), mat);
    head.rotation.z = -Math.PI / 2;
    head.position.set(len + 0.03, 0, 0);
    grp.add(head);
    grp.userData.mat = mat;
    return grp;
  }

  // ---- Main Kit Factory ----
  function create(opts) {
    opts = opts || {};
    ensureSharedGeos();
    var g = new THREE.Group();
    var state = { mode: opts.mode || "hydroxide", p: 0, running: false, t: 0 };

    // ---- Studio Three-Point Lighting ----
    g.add(new THREE.HemisphereLight(0xdceaff, 0x162032, 0.62));
    var keyLight = new THREE.DirectionalLight(0xfff1dc, 1.05);
    keyLight.position.set(2.4, 3.6, 2.8);
    g.add(keyLight);
    var rimLight = new THREE.DirectionalLight(0x64d2ff, 0.78);
    rimLight.position.set(-2.5, 2.2, -2.3);
    g.add(rimLight);
    var fillLight = new THREE.PointLight(0xffdfb8, 0.36, 7);
    fillLight.position.set(0.3, 0.65, 2.3);
    g.add(fillLight);

    // ---- Framing proxy: identical bounding box for every mode so camera never jumps ----
    var proxy = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 1.55, 0.9),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    proxy.position.set(0, 0.74, 0);
    g.add(proxy);

    // ---- Sleek Dark Brushed-Anodized Laboratory Stage Plinth ----
    var stagePlinth = new THREE.Group();
    var plinthPts = [
      new THREE.Vector2(0.0, -0.14),
      new THREE.Vector2(1.16, -0.14),
      new THREE.Vector2(1.18, -0.12),
      new THREE.Vector2(1.12, -0.02),
      new THREE.Vector2(1.07, 0.0),
      new THREE.Vector2(0.0, 0.0)
    ];
    var plinthBody = new THREE.Mesh(
      new THREE.LatheGeometry(plinthPts, 64),
      new THREE.MeshStandardMaterial({
        map: brushedAnodizedTex(),
        roughness: 0.32,
        metalness: 0.72
      })
    );
    stagePlinth.add(plinthBody);
    // Subtle glowing cyan optical ring rim
    var rimGlow = new THREE.Mesh(
      new THREE.TorusGeometry(1.075, 0.011, 10, 72),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.75 })
    );
    rimGlow.rotation.x = Math.PI / 2;
    rimGlow.position.y = -0.005;
    stagePlinth.add(rimGlow);
    var outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.006, 8, 72),
      new THREE.MeshBasicMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.35 })
    );
    outerRing.rotation.x = Math.PI / 2;
    outerRing.position.y = -0.115;
    stagePlinth.add(outerRing);
    tagPart(stagePlinth, "stage");
    g.add(stagePlinth);

    // ---- Graduated Borosilicate Beaker (LatheGeometry + CanvasTexture scale + Concave Meniscus) ----
    var beaker = new THREE.Group();
    var bkPts = [
      new THREE.Vector2(0.0, 0.004),
      new THREE.Vector2(0.79, 0.004),
      new THREE.Vector2(0.835, 0.026),
      new THREE.Vector2(0.845, 0.065),
      new THREE.Vector2(0.845, 1.27),
      new THREE.Vector2(0.865, 1.305),
      new THREE.Vector2(0.895, 1.325),
      new THREE.Vector2(0.885, 1.334),
      new THREE.Vector2(0.85, 1.31),
      new THREE.Vector2(0.822, 1.265),
      new THREE.Vector2(0.822, 0.055),
      new THREE.Vector2(0.79, 0.032),
      new THREE.Vector2(0.0, 0.032)
    ];
    var bkWall = new THREE.Mesh(new THREE.LatheGeometry(bkPts, 64), glassMat(0.16));
    bkWall.renderOrder = 6;
    beaker.add(bkWall);

    // Specular flared rim ring & base ring
    var bkRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.888, 0.011, 10, 80),
      new THREE.MeshStandardMaterial({ color: 0xf0fbff, roughness: 0.08, metalness: 0.25, transparent: true, opacity: 0.65 })
    );
    bkRim.rotation.x = Math.PI / 2;
    bkRim.position.y = 1.326;
    bkRim.renderOrder = 7;
    beaker.add(bkRim);

    var bkBaseRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.828, 0.012, 8, 72),
      new THREE.MeshBasicMaterial({ color: 0xd8f3ff, transparent: true, opacity: 0.32 })
    );
    bkBaseRing.rotation.x = Math.PI / 2;
    bkBaseRing.position.y = 0.024;
    beaker.add(bkBaseRing);

    // Studio specular highlight streaks on glass
    [-0.58, 0.48].forEach(function (a, idx) {
      var streak = new THREE.Mesh(
        new THREE.PlaneGeometry(idx === 0 ? 0.042 : 0.022, 1.14),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: idx === 0 ? 0.26 : 0.16, depthWrite: false })
      );
      streak.position.set(Math.sin(a) * 0.852, 0.67, Math.cos(a) * 0.852);
      streak.rotation.y = a;
      streak.renderOrder = 8;
      beaker.add(streak);
    });

    // Crisp CanvasTexture mL graduation scale (50 / 100 / 150 / 200 mL)
    var scalePatch = new THREE.Mesh(
      new THREE.CylinderGeometry(0.852, 0.852, 1.06, 36, 1, true, -0.58, 0.92),
      new THREE.MeshBasicMaterial({ map: beakerScaleTex(), transparent: true, opacity: 0.85, depthWrite: false })
    );
    scalePatch.position.y = 0.66;
    scalePatch.renderOrder = 9;
    beaker.add(scalePatch);

    // Liquid column inside beaker
    var water3 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.808, 0.808, 0.98, 56),
      new THREE.MeshStandardMaterial({ color: 0x9fd0f4, roughness: 0.12, metalness: 0.05, transparent: true, opacity: 0.24, depthWrite: false })
    );
    water3.position.y = 0.525;
    water3.renderOrder = 1;
    beaker.add(water3);

    // Concave meniscus (LatheGeometry)
    var menPts = [
      new THREE.Vector2(0.0, 1.005),
      new THREE.Vector2(0.45, 1.008),
      new THREE.Vector2(0.71, 1.016),
      new THREE.Vector2(0.79, 1.032),
      new THREE.Vector2(0.812, 1.052)
    ];
    var surface = new THREE.Mesh(
      new THREE.LatheGeometry(menPts, 56),
      new THREE.MeshPhysicalMaterial({ color: 0xe2f5ff, roughness: 0.06, clearcoat: 1.0, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.DoubleSide })
    );
    surface.renderOrder = 2;
    beaker.add(surface);

    var meniscusRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.808, 0.007, 8, 64),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.38, depthWrite: false })
    );
    meniscusRim.rotation.x = Math.PI / 2;
    meniscusRim.position.y = 1.045;
    meniscusRim.renderOrder = 3;
    beaker.add(meniscusRim);
    tagPart(beaker, "beaker");
    g.add(beaker);

    // ---- Realistic Glass Test Tube (LatheGeometry) for Brown Ring ----
    var tube = new THREE.Group();
    // Anodized test-tube holder collar seated on plinth
    var holderBase = new THREE.Mesh(
      new THREE.LatheGeometry([
        new THREE.Vector2(0.28, 0.0), new THREE.Vector2(0.42, 0.0),
        new THREE.Vector2(0.40, 0.08), new THREE.Vector2(0.355, 0.14),
        new THREE.Vector2(0.355, 0.05), new THREE.Vector2(0.28, 0.02)
      ], 48),
      std(0x283345, 0.32, 0.72)
    );
    tube.add(holderBase);

    var tp = [new THREE.Vector2(0, 0.02)];
    for (var ti = 0; ti <= 12; ti++) {
      var a2 = -Math.PI / 2 + (ti / 12) * Math.PI / 2;
      tp.push(new THREE.Vector2(Math.cos(a2) * 0.34, 0.36 + Math.sin(a2) * 0.34));
    }
    tp.push(new THREE.Vector2(0.34, 1.44));
    tp.push(new THREE.Vector2(0.375, 1.475));
    tp.push(new THREE.Vector2(0.365, 1.485));
    tp.push(new THREE.Vector2(0.325, 1.445));
    var tw = new THREE.Mesh(new THREE.LatheGeometry(tp, 56), glassMat(0.18));
    tw.renderOrder = 6;
    tube.add(tw);

    var tRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.37, 0.01, 8, 56),
      new THREE.MeshBasicMaterial({ color: 0xf0fbff, transparent: true, opacity: 0.65 })
    );
    tRim.rotation.x = Math.PI / 2;
    tRim.position.y = 1.478;
    tube.add(tRim);

    // Lower layer: dense oily conc. H2SO4
    var lowerMat = new THREE.MeshPhysicalMaterial({ color: 0xf4efdb, roughness: 0.08, clearcoat: 0.8, transparent: true, opacity: 0.56, depthWrite: false });
    var lower = new THREE.Mesh(new THREE.CylinderGeometry(0.318, 0.318, 0.26, 48), lowerMat);
    lower.position.y = 0.49;
    lower.renderOrder = 1;
    tube.add(lower);
    var lowerCap = new THREE.Mesh(new THREE.SphereGeometry(0.318, 40, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), lowerMat);
    lowerCap.position.y = 0.36;
    lowerCap.renderOrder = 1;
    tube.add(lowerCap);

    // Crisp liquid-liquid interface disc
    var ifaceDisc = new THREE.Mesh(
      new THREE.CircleGeometry(0.318, 48),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25, depthWrite: false, side: THREE.DoubleSide })
    );
    ifaceDisc.rotation.x = -Math.PI / 2;
    ifaceDisc.position.y = 0.62;
    ifaceDisc.renderOrder = 2;
    tube.add(ifaceDisc);

    // Upper layer: pale-green FeSO4 + NO3-
    var upperMat = new THREE.MeshPhysicalMaterial({ color: 0xbfe6b8, roughness: 0.1, transparent: true, opacity: 0.42, depthWrite: false });
    var upper = new THREE.Mesh(new THREE.CylinderGeometry(0.318, 0.318, 0.54, 48), upperMat);
    upper.position.y = 0.89;
    upper.renderOrder = 1;
    tube.add(upper);

    // Concave top meniscus of upper layer
    var tMenPts = [new THREE.Vector2(0, 1.152), new THREE.Vector2(0.22, 1.158), new THREE.Vector2(0.318, 1.178)];
    var tMen = new THREE.Mesh(
      new THREE.LatheGeometry(tMenPts, 48),
      new THREE.MeshBasicMaterial({ color: 0xe6ffe2, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide })
    );
    tMen.renderOrder = 2;
    tube.add(tMen);

    // Glowing chestnut-brown [Fe(H2O)5NO]2+ ring at the interface
    var brownRingGrp = new THREE.Group();
    brownRingGrp.position.y = 0.62;
    var ringBandMat = new THREE.MeshStandardMaterial({
      color: 0x6b2f0e,
      emissive: new THREE.Color(0x5c2408),
      emissiveIntensity: 0.55,
      roughness: 0.28,
      transparent: true,
      opacity: 0,
      depthWrite: false
    });
    var ringBand = new THREE.Mesh(new THREE.CylinderGeometry(0.322, 0.322, 0.068, 48, 1, false), ringBandMat);
    ringBand.renderOrder = 3;
    brownRingGrp.add(ringBand);
    var ringHaloMat = new THREE.MeshBasicMaterial({
      color: 0xa44a16,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    var ringHalo = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.022, 12, 56), ringHaloMat);
    ringHalo.rotation.x = Math.PI / 2;
    ringHalo.renderOrder = 4;
    brownRingGrp.add(ringHalo);
    tube.add(brownRingGrp);
    tagPart(tube, "tube");
    g.add(tube);

    // ---- Dynamic Content Container & Tag ----
    var content = new THREE.Group();
    tagPart(content, "content");
    g.add(content);
    var M = null;
    var tag = null, tagText = "";
    function setTag(text) {
      if (text === tagText) return;
      if (tag) { g.remove(tag); tag = null; }
      tagText = text;
      tag = text ? labelSprite(text) : null;
      if (tag) { tag.position.set(0, 1.50, 0.16); g.add(tag); }
    }
    var liqA = new THREE.Color(), liqB = new THREE.Color();
    function liquid(a, b, opA, opB) {
      M.liq = [a, b, opA == null ? 0.22 : opA, opB == null ? (opA == null ? 0.22 : opA) : opB];
    }

    // ---- 14 Studio-Grade Mode Builders ----
    var BUILD = {
      // 1. HYDRATE: Blue CuSO4.5H2O lattice on white porcelain evaporating dish over heat glow
      hydrate: function () {
        beaker.visible = false; tube.visible = false;
        // Subtle glowing heating mantle ring on plinth
        var burnerRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.46, 0.026, 12, 48),
          std(0x3a4352, 0.4, 0.7)
        );
        burnerRing.rotation.x = Math.PI / 2;
        burnerRing.position.y = 0.03;
        content.add(burnerRing);

        var heatGlowMat = new THREE.MeshBasicMaterial({
          color: 0xff5a1f,
          transparent: true,
          opacity: 0.08,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        var heatGlow = new THREE.Mesh(new THREE.CircleGeometry(0.44, 40), heatGlowMat);
        heatGlow.rotation.x = -Math.PI / 2;
        heatGlow.position.y = 0.025;
        content.add(heatGlow);

        // White porcelain evaporating dish (LatheGeometry)
        var dishPts = [
          new THREE.Vector2(0.0, 0.07),
          new THREE.Vector2(0.32, 0.072),
          new THREE.Vector2(0.56, 0.13),
          new THREE.Vector2(0.72, 0.26),
          new THREE.Vector2(0.76, 0.30),
          new THREE.Vector2(0.73, 0.32),
          new THREE.Vector2(0.67, 0.27),
          new THREE.Vector2(0.52, 0.16),
          new THREE.Vector2(0.30, 0.115),
          new THREE.Vector2(0.0, 0.115)
        ];
        var dish = new THREE.Mesh(
          new THREE.LatheGeometry(dishPts, 56),
          new THREE.MeshPhysicalMaterial({ color: 0xf4f6f9, roughness: 0.16, clearcoat: 0.75, clearcoatRoughness: 0.15 })
        );
        content.add(dish);

        // Ordered CuSO4.5H2O crystal lattice inside dish
        var lat = new THREE.Group();
        lat.position.y = 0.20;
        content.add(lat);
        var cuIons = [];
        var pts = [];
        for (var i = -1; i <= 1; i++) {
          for (var j = 0; j < 2; j++) {
            for (var k = -1; k <= 1; k++) {
              var pos = V(i * 0.24, j * 0.24, k * 0.20);
              var isCu = (i + j + k) % 2 === 0;
              if (isCu) {
                var cu = atom(0.074, 0x2574e8, 0.22, 0.35, true, 0x1040a0, 0.2);
                cu.position.copy(pos);
                lat.add(cu);
                cuIons.push(cu);
              } else {
                // Tetrahedral SO4(2-) group
                var so4 = new THREE.Group();
                so4.position.copy(pos);
                so4.add(atom(0.052, 0xdca428, 0.32, 0.15, false));
                TETRA.forEach(function (d) {
                  var ox = atom(0.028, 0xe53935, 0.28, 0.08, false);
                  ox.position.copy(d).multiplyScalar(0.068);
                  so4.add(ox);
                });
                lat.add(so4);
              }
              pts.push({ pos: pos, i: i, j: j, k: k });
            }
          }
        }
        // Subtle lattice struts connecting nearest neighbours
        var strutMat = std(0x88b4e8, 0.4, 0.2, 0.45);
        for (var a = 0; a < pts.length; a++) {
          for (var b = a + 1; b < pts.length; b++) {
            var d = pts[a].pos.distanceTo(pts[b].pos);
            if (d > 0.18 && d < 0.26) {
              var st = bondCyl(pts[a].pos, pts[b].pos, 0.008, 0x88b4e8);
              st.material = strutMat;
              lat.add(st);
            }
          }
        }

        // Bent H2O molecules detaching and rising as steam
        var waters = [];
        for (var w = 0; w < 12; w++) {
          var mol = waterMol();
          mol.scale.setScalar(0.76);
          var ang = (w / 12) * Math.PI * 2;
          var rad = 0.16 + rnd(w + 7) * 0.22;
          mol.position.set(Math.cos(ang) * rad, 0.24 + (w % 3) * 0.14, Math.sin(ang) * rad * 0.75);
          mol.userData.home = mol.position.clone();
          mol.userData.v = 0.72 + rnd(w + 5) * 0.42;
          content.add(mol);
          waters.push(mol);
        }

        var blueC = new THREE.Color(0x2574e8), whiteC = new THREE.Color(0xeef2f6);
        var blueEm = new THREE.Color(0x1040a0), zeroEm = new THREE.Color(0x000000);
        setTag("CuSO₄·5H₂O");
        return {
          update: function (p, t) {
            heatGlowMat.opacity = 0.08 + Math.min(1, p * 2.8) * (0.68 + Math.sin(t * 7) * 0.12);
            waters.forEach(function (m, idx) {
              var e = Math.max(0, Math.min(1, p * 1.55 - idx * 0.042));
              m.position.copy(m.userData.home);
              m.position.y += e * (0.95 + m.userData.v * 0.28);
              m.position.x += Math.sin(t * 2.4 + idx) * 0.045 * e;
              m.rotation.set(e * 2.2 + idx, t * 1.1 * e, Math.cos(t + idx) * 0.5 * e);
              setOpacity(m, 1 - Math.max(0, e - 0.58) / 0.42);
            });
            var cT = Math.min(1, p * 1.35);
            cuIons.forEach(function (cu) {
              cu.material.color.copy(blueC).lerp(whiteC, cT);
              cu.material.emissive.copy(blueEm).lerp(zeroEm, cT);
            });
            strutMat.opacity = 0.45 * (1 - cT * 0.55);
            lat.rotation.y = Math.sin(t * 0.45) * 0.28;
            setTag(p > 0.7 ? "CuSO₄ (anhydrous, white)" : "CuSO₄·5H₂O");
          }
        };
      },

      // 2. FLAME: Quantized Bohr Ca2+ shells in translucent Bunsen flame -> sinusoidal brick-red photons
      flame: function () {
        beaker.visible = false; tube.visible = false;
        // Bunsen burner brass/steel nozzle on plinth
        var nozzlePts = [
          new THREE.Vector2(0.16, 0.0), new THREE.Vector2(0.16, 0.06),
          new THREE.Vector2(0.11, 0.08), new THREE.Vector2(0.10, 0.24),
          new THREE.Vector2(0.115, 0.26), new THREE.Vector2(0.085, 0.26),
          new THREE.Vector2(0.085, 0.06)
        ];
        var nozzle = new THREE.Mesh(new THREE.LatheGeometry(nozzlePts, 36), std(0x6b7280, 0.3, 0.8));
        content.add(nozzle);

        // Translucent Bunsen flame envelope (inner blue cone + outer sculpted flame)
        var outerFlamePts = [
          new THREE.Vector2(0.0, 0.24), new THREE.Vector2(0.14, 0.26),
          new THREE.Vector2(0.32, 0.46), new THREE.Vector2(0.34, 0.74),
          new THREE.Vector2(0.22, 1.06), new THREE.Vector2(0.07, 1.28),
          new THREE.Vector2(0.0, 1.36)
        ];
        var outerFlameMat = new THREE.MeshBasicMaterial({
          color: 0x3b82f6, transparent: true, opacity: 0.16,
          blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
        });
        var outerFlame = new THREE.Mesh(new THREE.LatheGeometry(outerFlamePts, 36), outerFlameMat);
        content.add(outerFlame);

        var innerConePts = [
          new THREE.Vector2(0.0, 0.25), new THREE.Vector2(0.09, 0.26),
          new THREE.Vector2(0.13, 0.42), new THREE.Vector2(0.06, 0.62),
          new THREE.Vector2(0.0, 0.72)
        ];
        var innerConeMat = new THREE.MeshBasicMaterial({
          color: 0x38bdf8, transparent: true, opacity: 0.28,
          blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
        });
        var innerCone = new THREE.Mesh(new THREE.LatheGeometry(innerConePts, 28), innerConeMat);
        content.add(innerCone);

        // Quantized Bohr Ca2+ Atom
        var atomGrp = new THREE.Group();
        atomGrp.position.y = 0.84;
        content.add(atomGrp);

        // Glowing nucleus cluster
        var nuc = atom(0.105, 0xff6b2b, 0.22, 0.2, true, 0xff4500, 0.65);
        atomGrp.add(nuc);
        for (var ni = 0; ni < 6; ni++) {
          var a = ni * Math.PI / 3;
          var sub = atom(0.042, ni % 2 === 0 ? 0xff9248 : 0xd9480f, 0.25, 0.1, false, 0xff5a1f, 0.4);
          sub.position.set(Math.cos(a) * 0.07, Math.sin(a * 1.5) * 0.05, Math.sin(a) * 0.07);
          atomGrp.add(sub);
        }

        // 3 Concentric quantized orbital shells
        var radii = [0.25, 0.43, 0.62];
        var tilt = Math.PI / 2 - 0.36;
        var shellMats = [];
        radii.forEach(function (r, idx) {
          var sm = new THREE.MeshBasicMaterial({
            color: idx === 2 ? 0xff9f68 : 0x7dd3fc,
            transparent: true,
            opacity: idx === 2 ? 0.35 : 0.6
          });
          shellMats.push(sm);
          var ringMesh = new THREE.Mesh(new THREE.TorusGeometry(r, 0.007, 10, 96), sm);
          ringMesh.rotation.x = tilt;
          atomGrp.add(ringMesh);
        });

        // Orbiting valence electron with glow halo
        var elec = atom(0.042, 0x7dd3fc, 0.15, 0.1, true, 0x38bdf8, 0.9);
        atomGrp.add(elec);

        // Glowing sinusoidal brick-red photon wavepackets
        var photons = [];
        for (var pi = 0; pi < 3; pi++) {
          var ph = buildSinusoidPhoton(0.36, 0.045, 3, 0xff3b1f);
          ph.visible = false;
          atomGrp.add(ph);
          photons.push(ph);
        }

        var blueFlame = new THREE.Color(0x3b82f6), brickFlame = new THREE.Color(0xff4218);
        setTag("Ca²⁺ atom in Bunsen flame");
        var cycle = 0;
        return {
          update: function (p, t, dt) {
            var hot = Math.min(1, p * 2.2);
            outerFlameMat.color.copy(blueFlame).lerp(brickFlame, hot);
            outerFlameMat.opacity = 0.14 + hot * 0.26 + Math.sin(t * 14) * 0.025;
            outerFlame.scale.set(1 + Math.sin(t * 11) * 0.03, 1 + Math.cos(t * 9) * 0.04, 1 + Math.sin(t * 11) * 0.03);
            innerConeMat.opacity = 0.24 + hot * 0.12;

            var ang = t * 2.2;
            var r = radii[1];
            if (state.running || p >= 0.05) {
              cycle = (cycle + dt / 1.7) % 1;
              if (cycle < 0.32) {
                var u = cycle / 0.32;
                r = radii[1] + (radii[2] - radii[1]) * (u * u * (3 - 2 * u));
              } else if (cycle < 0.60) {
                r = radii[2];
              } else if (cycle < 0.72) {
                var d = (cycle - 0.60) / 0.12;
                r = radii[2] - (radii[2] - radii[1]) * d;
              } else {
                r = radii[1];
              }
              shellMats[2].opacity = cycle >= 0.25 && cycle <= 0.70 ? 0.85 : 0.32;
              photons.forEach(function (ph, idx) {
                var life = (cycle - 0.68 + idx * 0.10 + 1) % 1;
                var active = (cycle > 0.66 || life < 0.38) && life < 0.45;
                ph.visible = active;
                if (active) {
                  var outAng = 0.35 + idx * 2.05;
                  var dist = 0.28 + life * 1.15;
                  ph.position.set(Math.cos(outAng) * dist * 0.72, Math.sin(outAng) * dist * 0.46, 0.14);
                  ph.rotation.z = outAng;
                  ph.userData.mat.opacity = Math.max(0, 1 - life / 0.45);
                }
              });
            } else {
              photons.forEach(function (ph) { ph.visible = false; });
              shellMats[2].opacity = 0.32;
            }
            elec.position.set(Math.cos(ang) * r, Math.sin(ang) * r * Math.cos(tilt), Math.sin(ang) * r * Math.sin(tilt));
            nuc.rotation.y = t * 0.7;
            setTag(p > 0.5 ? "brick-red photons emitted (Ca²⁺)" : "Ca²⁺ atom in Bunsen flame");
          }
        };
      },

      // 3. HYDROXIDE: Octahedral [Cu(H2O)6]2+ attacked by OH- -> settling blue Cu(OH)2 precipitate
      hydroxide: function () {
        beaker.visible = true; tube.visible = false;
        var cx = buildOctaComplex(0x2d7ae5);
        cx.group.position.y = 0.66;
        content.add(cx.group);

        var ohDirs = [V(-1, 0.16, 0.22), V(1, -0.06, -0.18), V(0.18, 0.22, 0.95), V(-0.2, -0.14, -0.92)];
        var ohs = ohDirs.map(function (d) {
          var o = hydroxideMol();
          o.userData.d = d.clone().normalize();
          content.add(o);
          return o;
        });

        var ppt = crystalMound(42, 0x5ea8eb, 0.044, 0.54, 0.06, 11, 0.65, 0.06);
        content.add(ppt);

        liquid(0x9fd0f4, 0xcfe8f8, 0.26, 0.19);
        setTag("[Cu(H₂O)₆]²⁺");
        return {
          update: function (p, t) {
            var a = Math.min(1, p / 0.46);
            var b = Math.max(0, (p - 0.46) / 0.54);
            ohs.forEach(function (o) {
              var from = o.userData.d.clone().multiplyScalar(0.72).add(V(0, 0.66, 0));
              var to = o.userData.d.clone().multiplyScalar(0.36).add(V(0, 0.66, 0));
              o.position.copy(from).lerp(to, a);
              o.position.y -= b * 0.46;
              o.lookAt(0, 0.66 - b * 0.46, 0);
              setOpacity(o, 1 - b);
            });
            cx.group.position.y = 0.66 - b * 0.48;
            cx.group.scale.setScalar(Math.max(0.05, 1 - b * 0.65));
            setOpacity(cx.group, 1 - b * 0.95);
            ppt.children.forEach(function (s, idx) {
              var k = Math.max(0.001, Math.min(1, b * 1.65 - (idx % 6) * 0.08));
              s.scale.copy(s.userData.baseScale).multiplyScalar(k);
            });
            cx.group.rotation.y = t * 0.42;
            setTag(b > 0.45 ? "Cu(OH)₂ ↓ blue precipitate" : "[Cu(H₂O)₆]²⁺ + OH⁻");
          }
        };
      },

      // 4. AMMINE: Live octahedral ligand substitution (4 NH3 replace 4 eq. H2O) -> royal-blue complex
      ammine: function () {
        beaker.visible = true; tube.visible = false;
        var cx = buildOctaComplex(0x3a82e8);
        cx.group.position.y = 0.66;
        content.add(cx.group);

        var eq = [0, 1, 2, 3];
        var nh3 = eq.map(function () {
          var n = ammoniaMol();
          cx.group.add(n);
          return n;
        });

        var paleCu = new THREE.Color(0x3a82e8), royalCu = new THREE.Color(0x1632a8);
        liquid(0x9ad0f8, 0x1638b8, 0.24, 0.56);
        setTag("[Cu(H₂O)₆]²⁺");
        return {
          update: function (p, t) {
            eq.forEach(function (octIdx, k) {
              var d = OCTA[octIdx];
              var e = Math.max(0, Math.min(1, p * 1.5 - k * 0.12));
              placeLigand(cx.ligs[octIdx], V(0, 0, 0), d, 0.35 + e * 0.58);
              setOpacity(cx.ligs[octIdx], 1 - e);
              placeLigand(nh3[k], V(0, 0, 0), d, 0.35 + (1 - e) * 0.68);
              setOpacity(nh3[k], e);
            });
            cx.metal.material.color.copy(paleCu).lerp(royalCu, p);
            cx.group.rotation.y = t * 0.38;
            setTag(p > 0.72 ? "[Cu(NH₃)₄(H₂O)₂]²⁺ royal blue" : "[Cu(H₂O)₆]²⁺ + NH₃");
          }
        };
      },

      // 5. AMPHOTERIC: White crystalline Zn(OH)2 mound dissolving into soluble tetrahedral [Zn(OH)4]2-
      amphoteric: function () {
        beaker.visible = true; tube.visible = false;
        var ppt = crystalMound(44, 0xf2f4f7, 0.046, 0.50, 0.06, 23, 0.52, 0.06);
        content.add(ppt);

        var ohs = [];
        for (var i = 0; i < 8; i++) {
          var o = hydroxideMol();
          o.userData.a = (i / 8) * Math.PI * 2;
          o.userData.y0 = 0.28 + (i % 3) * 0.16;
          content.add(o);
          ohs.push(o);
        }

        // 3 soluble tetrahedral [Zn(OH)4]2- complex ions
        var cxs = [];
        for (var j = 0; j < 3; j++) {
          var c = new THREE.Group();
          c.add(atom(0.082, 0xb8c4d4, 0.22, 0.55, true));
          TETRA.forEach(function (d) {
            var o = hydroxideMol();
            o.scale.setScalar(0.76);
            placeLigand(o, V(0, 0, 0), d, 0.205);
            c.add(o);
            c.add(bondCyl(d.clone().multiplyScalar(0.075), d.clone().multiplyScalar(0.165), 0.01, 0xcbd5e1));
          });
          c.position.set((j - 1) * 0.44, 0.56 + (j % 2) * 0.22, (j - 1) * 0.09);
          c.userData.home = c.position.clone();
          content.add(c);
          cxs.push(c);
        }

        liquid(0xe4f3fb, 0xebf7fd, 0.22, 0.17);
        setTag("Zn(OH)₂ (white solid)");
        return {
          update: function (p, t) {
            ohs.forEach(function (o, idx) {
              var a = o.userData.a + t * 0.35;
              var r = 0.68 - Math.min(1, p * 1.45) * 0.44;
              o.position.set(Math.cos(a) * r, o.userData.y0 * (1 - p * 0.35) + Math.sin(t * 1.5 + idx) * 0.04, Math.sin(a) * r * 0.62);
              o.lookAt(0, 0.14, 0);
              setOpacity(o, 1 - Math.max(0, p - 0.58) / 0.42);
            });
            ppt.children.forEach(function (s, idx) {
              var k = Math.max(0.001, 1 - p * 1.35 + (idx % 5) * 0.04);
              s.scale.copy(s.userData.baseScale).multiplyScalar(k);
            });
            cxs.forEach(function (c, idx) {
              var e = Math.max(0, Math.min(1, (p - 0.32) / 0.52));
              c.scale.setScalar(Math.max(0.001, e));
              c.position.copy(c.userData.home);
              c.position.y += Math.sin(t * 1.3 + idx) * 0.045;
              c.rotation.set(t * 0.35 + idx, t * 0.62 + idx, 0);
            });
            setTag(p > 0.7 ? "[Zn(OH)₄]²⁻ (colourless, soluble)" : "Zn(OH)₂ + excess OH⁻");
          }
        };
      },

      // 6. CONFIRM: Silver-grey Pb2+ & violet I- snapping into glittering hexagonal golden-yellow PbI2 lattice
      confirm: function () {
        beaker.visible = true; tube.visible = false;
        var ions = [];
        var lattice = [];
        // Hexagonal close-packed crystal positions on beaker floor
        for (var layer = 0; layer < 2; layer++) {
          for (var row = -1; row <= 1; row++) {
            for (var col = -2; col <= 2; col++) {
              var xOff = (row % 2 !== 0 ? 0.095 : 0) + col * 0.19;
              var zOff = row * 0.165;
              if (Math.hypot(xOff, zOff) < 0.62) {
                lattice.push(V(xOff, 0.095 + layer * 0.145, zOff));
              }
            }
          }
        }
        var hexCrystals = [];
        var goldHexMat = std(0xfacc15, 0.2, 0.55, null, { flatShading: true, emissive: new THREE.Color(0x6b4c00), emissiveIntensity: 0.25 });

        lattice.forEach(function (pos, n) {
          var isPb = n % 3 === 0;
          var s = atom(isPb ? 0.056 : 0.072, isPb ? 0xa3aebc : 0x8b46d4, 0.24, isPb ? 0.6 : 0.15, false);
          s.userData.home = pos;
          s.userData.free = V((rnd(n) - 0.5) * 1.24, 0.36 + rnd(n + 4) * 0.58, (rnd(n + 8) - 0.5) * 0.56);
          s.userData.pb = isPb;
          content.add(s);
          ions.push(s);

          // Glittering hexagonal PbI2 platelet crystal that emerges as lattice locks
          if (isPb) {
            var hx = new THREE.Mesh(GEO_HEX, goldHexMat);
            hx.position.copy(pos);
            hx.scale.set(0.115, 0.036, 0.115);
            hx.rotation.set(0.12 * (rnd(n) - 0.5), rnd(n + 2) * Math.PI, 0.12 * (rnd(n + 5) - 0.5));
            hx.userData.baseScale = hx.scale.clone();
            content.add(hx);
            hexCrystals.push(hx);
          }
        });

        var goldC = new THREE.Color(0xfacc15), violetC = new THREE.Color(0x8b46d4);
        liquid(0xe4f3fb, 0xfcf2bc, 0.20, 0.30);
        setTag("Pb²⁺ + I⁻ (free ions)");
        return {
          update: function (p, t) {
            ions.forEach(function (s, idx) {
              var e = Math.max(0, Math.min(1, p * 1.45 - (idx % 6) * 0.05));
              var ease = e * e * (3 - 2 * e);
              s.position.copy(s.userData.free).lerp(s.userData.home, ease);
              s.position.y += (1 - ease) * Math.sin(t * 1.8 + idx) * 0.032;
              if (!s.userData.pb) s.material.color.copy(violetC).lerp(goldC, ease);
            });
            hexCrystals.forEach(function (hx, idx) {
              var k = Math.max(0.001, Math.min(1, (p - 0.35) * 1.9 - (idx % 4) * 0.06));
              hx.scale.copy(hx.userData.baseScale).multiplyScalar(k);
              hx.rotation.y += 0.004;
            });
            setTag(p > 0.7 ? "PbI₂ ↓ golden hexagonal lattice" : "Pb²⁺ + I⁻ (free ions)");
          }
        };
      },

      // 7. GAS: Curved glass delivery tube bubbling linear CO2 into limewater -> swirling milky CaCO3
      gas: function () {
        beaker.visible = true; tube.visible = false;
        // Curved borosilicate glass delivery tube (CatmullRomCurve3 + TubeGeometry)
        var tubeCurve = new THREE.CatmullRomCurve3([
          V(-1.12, 1.38, 0.0),
          V(-0.88, 1.48, 0.0),
          V(-0.56, 1.42, 0.0),
          V(-0.44, 1.12, 0.0),
          V(-0.40, 0.62, 0.0),
          V(-0.36, 0.22, 0.0)
        ]);
        var dTube = new THREE.Mesh(new THREE.TubeGeometry(tubeCurve, 44, 0.036, 14, false), glassMat(0.32, 0xe8f8ff));
        dTube.renderOrder = 7;
        content.add(dTube);
        // Open lumen rim at submerged tip
        var tipRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.034, 0.006, 8, 24),
          new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.65 })
        );
        tipRing.rotation.x = Math.PI / 2;
        tipRing.position.set(-0.36, 0.22, 0.0);
        content.add(tipRing);

        // Rising gas bubbles from delivery tube tip
        var bub = [];
        for (var i = 0; i < 16; i++) {
          var b = new THREE.Mesh(GEO_SPHERE_LO, glassMat(0.55, 0xffffff));
          b.scale.setScalar(0.022 + rnd(i) * 0.022);
          b.position.set(-0.36 + (rnd(i + 2) - 0.5) * 0.22, 0.22 + rnd(i + 5) * 0.78, (rnd(i + 9) - 0.5) * 0.22);
          b.userData.baseX = b.position.x;
          b.userData.v = 0.24 + (i % 4) * 0.06;
          content.add(b);
          bub.push(b);
        }

        // Linear CO2 (O=C=O) molecules rising from tube tip
        var co2 = [];
        for (var j = 0; j < 6; j++) {
          var m = co2Mol();
          m.scale.setScalar(0.85);
          m.position.set(-0.34 + (j - 2) * 0.14, 0.24 + (j / 6) * 0.72, (rnd(j + 11) - 0.5) * 0.26);
          m.userData.v = 0.18 + j * 0.025;
          content.add(m);
          co2.push(m);
        }

        // Swirling white CaCO3 microcrystals clouding the limewater
        var ppt = crystalMound(54, 0xffffff, 0.032, 0.68, 0.14, 41, 0.75, 0.02);
        ppt.children.forEach(function (c, idx) {
          c.position.y = 0.08 + rnd(idx + 99) * 0.78;
          c.userData.ang = rnd(idx + 33) * Math.PI * 2;
          c.userData.rad = 0.12 + rnd(idx + 44) * 0.56;
          c.userData.y0 = c.position.y;
        });
        content.add(ppt);

        liquid(0xe4f3fb, 0xf8f9f5, 0.18, 0.68);
        setTag("CO₂ → limewater, Ca(OH)₂");
        return {
          update: function (p, t, dt) {
            bub.forEach(function (b, idx) {
              b.position.y += dt * b.userData.v;
              if (b.position.y > 0.99) b.position.y = 0.22;
              b.position.x = b.userData.baseX + Math.sin(t * 3 + idx) * 0.025;
            });
            co2.forEach(function (m, idx) {
              m.position.y += dt * m.userData.v;
              if (m.position.y > 0.97) {
                m.position.y = 0.22;
                m.position.x = -0.36 + (rnd(idx + Math.floor(t)) - 0.5) * 0.18;
              }
              m.rotation.set(t * 0.5 + idx, t * 0.7, t * 0.4 + idx);
            });
            ppt.children.forEach(function (s, idx) {
              var k = Math.max(0.001, Math.min(1, p * 1.55 - (idx % 9) * 0.055));
              s.scale.copy(s.userData.baseScale).multiplyScalar(k);
              var a = s.userData.ang + t * (0.28 + (idx % 3) * 0.08);
              s.position.x = Math.cos(a) * s.userData.rad;
              s.position.z = Math.sin(a) * s.userData.rad * 0.72;
              s.position.y = s.userData.y0 + Math.sin(t * 1.2 + idx) * 0.03;
            });
            setTag(p > 0.6 ? "CaCO₃ — limewater milky" : "CO₂ → limewater, Ca(OH)₂");
          }
        };
      },

      // 8. DICHROMATE: Bent SO2 reducing dimeric orange Cr2O7(2-) -> emerald-green Cr3+ aquo complexes
      dichromate: function () {
        beaker.visible = true; tube.visible = false;
        var complexes = [];
        for (var i = 0; i < 6; i++) {
          var m = new THREE.Group();
          var bridgeO = atom(0.038, 0xe53935, 0.25, 0.08, false);
          m.add(bridgeO);
          var leftCr = atom(0.062, 0xf27a1a, 0.25, 0.28, false);
          leftCr.position.set(-0.088, 0.018, 0);
          var rightCr = atom(0.062, 0xf27a1a, 0.25, 0.28, false);
          rightCr.position.set(0.088, 0.018, 0);
          m.add(leftCr); m.add(rightCr);
          var bL = bondCyl(V(0, 0, 0), leftCr.position, 0.01, 0xd8dee9);
          var bR = bondCyl(V(0, 0, 0), rightCr.position, 0.01, 0xd8dee9);
          m.add(bL); m.add(bR);
          // Small terminal oxygens on each Cr
          var termO = [];
          [-1, 1].forEach(function (side) {
            [V(side * 0.06, 0.05, 0.04), V(side * 0.06, -0.04, -0.04)].forEach(function (off) {
              var ox = atom(0.028, 0xe53935, 0.28, 0.05, false);
              ox.position.set(side * 0.088 + off.x, 0.018 + off.y, off.z);
              m.add(ox);
              termO.push(ox);
            });
          });
          m.position.set((rnd(i) - 0.5) * 1.05, 0.26 + rnd(i + 3) * 0.56, (rnd(i + 6) - 0.5) * 0.44);
          m.userData = { home: m.position.clone(), leftCr: leftCr, rightCr: rightCr, bridgeO: bridgeO, bL: bL, bR: bR, termO: termO };
          content.add(m);
          complexes.push(m);
        }

        // Bent SO2 reducing molecules rising through solution
        var so2 = [];
        for (var j = 0; j < 7; j++) {
          var s = so2Mol();
          s.scale.setScalar(0.82);
          s.position.set((j - 3) * 0.22, 0.1 + j * 0.12, (rnd(j + 14) - 0.5) * 0.34);
          s.userData.v = 0.18 + j * 0.02;
          content.add(s);
          so2.push(s);
        }

        var orangeC = new THREE.Color(0xf27a1a), emeraldC = new THREE.Color(0x18a957);
        liquid(0xf58216, 0x1fa35a, 0.44, 0.44);
        setTag("Cr₂O₇²⁻ (orange) + SO₂");
        return {
          update: function (p, t, dt) {
            var cT = Math.min(1, p * 1.25);
            complexes.forEach(function (m, idx) {
              m.position.copy(m.userData.home);
              m.position.y += Math.sin(t * 1.3 + idx) * 0.032;
              m.rotation.y = t * 0.5 + idx;
              // Split dimer apart as Cr2O7(2-) reduces to separate Cr3+ ions
              var sep = 0.088 + cT * 0.095;
              m.userData.leftCr.position.x = -sep;
              m.userData.rightCr.position.x = sep;
              m.userData.leftCr.material.color.copy(orangeC).lerp(emeraldC, cT);
              m.userData.rightCr.material.color.copy(orangeC).lerp(emeraldC, cT);
              var bridgeOp = Math.max(0, 1 - cT * 1.5);
              setOpacity(m.userData.bridgeO, bridgeOp);
              setOpacity(m.userData.bL, bridgeOp);
              setOpacity(m.userData.bR, bridgeOp);
              m.userData.termO.forEach(function (ox) { setOpacity(ox, Math.max(0.15, 1 - cT * 0.85)); });
            });
            so2.forEach(function (m, idx) {
              m.visible = p > 0 || state.running;
              m.position.y += dt * m.userData.v;
              if (m.position.y > 0.96) m.position.y = 0.10;
              m.rotation.set(t * 0.6 + idx, t + idx, 0);
            });
            setTag(p > 0.6 ? "Cr³⁺ (emerald green) — SO₂ confirmed" : "Cr₂O₇²⁻ (orange) + SO₂");
          }
        };
      },

      // 9. ACIDIFY: Labelled BaSO3 & BaSO4 mounds; H+ dissolves BaSO3 with rising SO2 bubbles, BaSO4 stays
      acidify: function () {
        beaker.visible = true; tube.visible = false;
        var left = crystalMound(32, 0xf4f5f7, 0.048, 0.27, 0.06, 61, 0.55, 0.05);
        left.position.x = -0.39;
        content.add(left);
        var right = crystalMound(32, 0xf4f5f7, 0.048, 0.27, 0.06, 71, 0.55, 0.05);
        right.position.x = 0.39;
        content.add(right);

        var lt = labelSprite("BaSO₃", "rgba(195,38,28,0.92)");
        var rt = labelSprite("BaSO₄", "rgba(18,28,48,0.92)");
        if (lt) { lt.position.set(-0.39, 0.44, 0.18); lt.scale.multiplyScalar(0.84); content.add(lt); }
        if (rt) { rt.position.set(0.39, 0.44, 0.18); rt.scale.multiplyScalar(0.84); content.add(rt); }

        // Glowing H+ ions descending from acid addition
        var hs = [];
        for (var i = 0; i < 14; i++) {
          var h = atom(0.028, 0xfde047, 0.18, 0.1, false, 0xf59e0b, 0.55);
          h.position.set((rnd(i) - 0.5) * 1.18, 0.98 - rnd(i + 2) * 0.24, (rnd(i + 4) - 0.5) * 0.4);
          h.userData.home = h.position.clone();
          content.add(h);
          hs.push(h);
        }

        // Rising SO2 gas molecules + bubbles from dissolving BaSO3 mound
        var bub = [];
        for (var j = 0; j < 10; j++) {
          var isMol = j % 2 === 0;
          var b = isMol ? so2Mol() : new THREE.Mesh(GEO_SPHERE_LO, glassMat(0.58, 0xffffff));
          if (isMol) b.scale.setScalar(0.62); else b.scale.setScalar(0.026 + rnd(j) * 0.016);
          b.position.set(-0.39 + (rnd(j + 1) - 0.5) * 0.34, 0.12 + j * 0.085, (rnd(j + 7) - 0.5) * 0.26);
          content.add(b);
          bub.push(b);
        }

        liquid(0xe4f3fb, 0xe4f3fb, 0.20, 0.20);
        setTag("add dilute HCl (H⁺)");
        return {
          update: function (p, t, dt) {
            hs.forEach(function (h, idx) {
              h.visible = p > 0.01;
              h.position.copy(h.userData.home);
              h.position.y -= Math.min(1, p * 1.45) * (0.62 + (idx % 3) * 0.09);
            });
            left.children.forEach(function (s, idx) {
              var k = Math.max(0.001, 1 - Math.max(0, p - 0.18) * 1.45 + (idx % 4) * 0.03);
              s.scale.copy(s.userData.baseScale).multiplyScalar(k);
            });
            bub.forEach(function (b, idx) {
              b.visible = (p > 0.18 && p < 0.995) || (state.running && p > 0.18);
              b.position.y += dt * 0.36;
              if (b.position.y > 0.98) b.position.y = 0.10;
              b.rotation.y = t + idx;
            });
            setTag(p > 0.7 ? "BaSO₃ gone (SO₂ off) · BaSO₄ stays" : "add dilute HCl (H⁺)");
          }
        };
      },

      // 10. BROWNRING: Lathe test tube, two immiscible layers + glowing chestnut-brown ring at interface
      brownring: function () {
        beaker.visible = false; tube.visible = true;
        var noMols = [];
        for (var i = 0; i < 7; i++) {
          var m = noMol();
          m.scale.setScalar(0.88);
          m.userData.a = (i / 7) * Math.PI * 2;
          m.userData.r = 0.12 + rnd(i + 3) * 0.13;
          tube.add(m);
          noMols.push(m);
        }
        var lt = labelSprite("FeSO₄ + NO₃⁻", "rgba(18,32,48,0.90)");
        var lb = labelSprite("conc. H₂SO₄", "rgba(38,32,20,0.90)");
        if (lt) { lt.position.set(0.64, 0.96, 0.04); lt.scale.multiplyScalar(0.82); content.add(lt); }
        if (lb) { lb.position.set(0.64, 0.34, 0.04); lb.scale.multiplyScalar(0.82); content.add(lb); }
        M.liq = null;
        setTag("two immiscible layers");
        return {
          update: function (p, t) {
            var op = Math.min(0.92, p * 1.35);
            ringBandMat.opacity = op;
            ringHaloMat.opacity = Math.min(0.55, p * 0.85) * (0.85 + Math.sin(t * 4) * 0.15);
            brownRingGrp.visible = p > 0.01;
            brownRingGrp.scale.y = 0.35 + p * 1.15;
            noMols.forEach(function (m, idx) {
              m.visible = p > 0.04;
              var a = m.userData.a + t * 0.85;
              m.position.set(Math.cos(a) * m.userData.r, 0.62 + Math.sin(t * 2.2 + idx) * 0.028, Math.sin(a) * m.userData.r);
              m.rotation.y = -a;
            });
            setTag(p > 0.6 ? "brown ring: [Fe(H₂O)₅NO]²⁺" : "two immiscible layers");
          },
          dispose: function () {
            noMols.forEach(function (m) { tube.remove(m); });
            brownRingGrp.visible = false;
            ringBandMat.opacity = 0;
            ringHaloMat.opacity = 0;
          }
        };
      },

      // 11. ORGANIC: Blue Cu2+ reduced by aldehyde (-CHO) chain -> bright brick-red Cu2O micro-cubes
      organic: function () {
        beaker.visible = true; tube.visible = false;
        // Blue Cu2+ ions that reduce & precipitate as brick-red Cu2O micro-cubes
        var cuIons = [];
        var cubes = [];
        var cubeMat = std(0xc83717, 0.32, 0.18, null, { flatShading: true });
        for (var i = 0; i < 14; i++) {
          var home = V((rnd(i) - 0.5) * 1.14, 0.30 + rnd(i + 2) * 0.58, (rnd(i + 4) - 0.5) * 0.48);
          var floor = V(home.x * 0.62, 0.08 + (i % 3) * 0.045, home.z * 0.62);
          var s = atom(0.056, 0x2b76e8, 0.24, 0.3, false);
          s.userData = { home: home, floor: floor };
          content.add(s);
          cuIons.push(s);

          var cb = new THREE.Mesh(GEO_CUBE, cubeMat);
          cb.scale.setScalar(0.072);
          cb.rotation.set(rnd(i + 9) * 3, rnd(i + 13) * 3, rnd(i + 17) * 3);
          cb.userData = { home: home, floor: floor };
          content.add(cb);
          cubes.push(cb);
        }

        // Aldehyde (-CHO) organic chain floating in Fehling's solution
        var ald = new THREE.Group();
        ald.position.set(0, 0.64, 0.06);
        var chainPts = [V(-0.30, -0.06, 0), V(-0.16, 0.04, 0), V(-0.02, -0.04, 0), V(0.12, 0.05, 0)];
        chainPts.forEach(function (pt, idx) {
          var cAtom = atom(0.046, 0x374151, 0.3, 0.2, false);
          cAtom.position.copy(pt);
          ald.add(cAtom);
          if (idx > 0) ald.add(bondCyl(chainPts[idx - 1], pt, 0.011, 0xcbd5e1));
        });
        // Terminal -CHO group (C=O double bond + C-H bond)
        var cTerm = chainPts[3];
        var oAld = V(0.25, 0.13, 0);
        var hAld = V(0.23, -0.06, 0);
        var oMesh = atom(0.05, 0xe53935, 0.22, 0.1, false, 0xb91c1c, 0.25); oMesh.position.copy(oAld); ald.add(oMesh);
        var hMesh = atom(0.036, 0xf4f7fb, 0.28, 0.05, false); hMesh.position.copy(hAld); ald.add(hMesh);
        ald.add(doubleBond(cTerm, oAld, 0.009, 0xfca5a5));
        ald.add(bondCyl(cTerm, hAld, 0.01, 0xd8e0ea));
        content.add(ald);

        liquid(0x2663d8, 0x9e7438, 0.44, 0.30);
        setTag("Cu²⁺ (blue) + aldehyde (–CHO)");
        return {
          update: function (p, t) {
            cuIons.forEach(function (s, idx) {
              var e = Math.max(0, Math.min(1, p * 1.45 - (idx % 5) * 0.07));
              s.position.copy(s.userData.home).lerp(s.userData.floor, e);
              s.position.y += (1 - e) * Math.sin(t * 1.4 + idx) * 0.03;
              setOpacity(s, 1 - Math.min(1, e * 1.6));
            });
            cubes.forEach(function (cb, idx) {
              var e = Math.max(0, Math.min(1, p * 1.45 - (idx % 5) * 0.07));
              var appear = Math.max(0, Math.min(1, (e - 0.22) * 1.7));
              cb.scale.setScalar(Math.max(0.001, 0.072 * appear));
              cb.position.copy(cb.userData.home).lerp(cb.userData.floor, e);
              cb.rotation.x += 0.012 * (1 - e);
              cb.rotation.y += 0.015 * (1 - e);
            });
            ald.rotation.y = Math.sin(t * 0.55) * 0.55;
            ald.rotation.z = Math.cos(t * 0.4) * 0.14;
            setTag(p > 0.7 ? "Cu₂O ↓ brick-red micro-cubes" : "Cu²⁺ (blue) + aldehyde (–CHO)");
          }
        };
      },

      // 12. IODINE: True 3D coiled amylose starch helix + linear dark-violet I3- rods sliding into cavity
      iodine: function () {
        beaker.visible = true; tube.visible = false;
        var helixGrp = new THREE.Group();
        helixGrp.position.set(0, 0.14, 0);
        content.add(helixGrp);

        // Smooth coiled amylose helix backbone (CatmullRomCurve3 + TubeGeometry)
        var hPts = [];
        var turns = 3.6, steps = 54, rad = 0.23, height = 0.80;
        for (var i = 0; i <= steps; i++) {
          var u = i / steps;
          var ang = u * Math.PI * 2 * turns;
          hPts.push(V(Math.cos(ang) * rad, u * height, Math.sin(ang) * rad));
        }
        var helixCurve = new THREE.CatmullRomCurve3(hPts);
        var helixMat = std(0xf2ede0, 0.36, 0.08);
        var helixTube = new THREE.Mesh(new THREE.TubeGeometry(helixCurve, 72, 0.022, 10, false), helixMat);
        helixGrp.add(helixTube);

        // Glucose monomer beads along the amylose helix
        var beads = [];
        var beadMat = std(0xf4efe2, 0.34, 0.06);
        for (var bi = 0; bi < 30; bi++) {
          var pt = helixCurve.getPoint(bi / 29);
          var bead = new THREE.Mesh(GEO_SPHERE_LO, beadMat);
          bead.scale.set(0.048, 0.036, 0.048);
          bead.position.copy(pt);
          helixGrp.add(bead);
          beads.push(bead);
        }

        // Linear dark-violet I3- triiodide rods sliding down the central cavity
        var chain = new THREE.Group();
        for (var k = 0; k < 5; k++) {
          var tri = new THREE.Group();
          tri.position.y = k * 0.155;
          [-0.046, 0, 0.046].forEach(function (dy) {
            var io = atom(0.036, 0x581c87, 0.22, 0.25, false, 0x3b0764, 0.3);
            io.position.y = dy;
            tri.add(io);
          });
          tri.add(bondCyl(V(0, -0.046, 0), V(0, 0.046, 0), 0.012, 0x7e22ce));
          chain.add(tri);
        }
        content.add(chain);

        var creamC = new THREE.Color(0xf4efe2), blueBlackC = new THREE.Color(0x161d52);
        liquid(0xd89e3c, 0x11153a, 0.30, 0.58);
        setTag("amylose helix + I₃⁻");
        return {
          update: function (p, t) {
            var e = Math.min(1, p * 1.25);
            var ease = e * e * (3 - 2 * e);
            // Slide smoothly from upper right into the helix central cavity
            chain.position.set(0.48 * (1 - ease), 0.96 - ease * 0.74, 0.08 * (1 - ease));
            chain.rotation.z = 0.28 * (1 - ease);
            helixGrp.rotation.y = t * 0.38;
            var colT = Math.max(0, Math.min(1, (e - 0.42) / 0.5));
            helixMat.color.copy(creamC).lerp(blueBlackC, colT);
            beadMat.color.copy(creamC).lerp(blueBlackC, colT);
            setTag(p > 0.7 ? "starch–iodine complex: blue-black" : "amylose helix + I₃⁻");
          }
        };
      },

      // 13 & 14. EXAMINER / CONFIRMED: 3D stacked frosted-glass evidence slabs + glowing emerald badge
      examiner: function () { return buildEvidenceSlabs(false); },
      confirmed: function () { return buildEvidenceSlabs(true); }
    };

    function buildEvidenceSlabs(confirmedMode) {
      beaker.visible = false; tube.visible = false;
      var specs = [
        { num: 1, title: "OBSERVATION", sub: "What you see (colour, ppt, gas)", hex: "#2563eb", col: 0x3b82f6 },
        { num: 2, title: "INFERENCE", sub: "Ion suspected / present", hex: "#d97706", col: 0xf59e0b },
        { num: 3, title: "CONFIRMATION", sub: "Specific confirmatory test", hex: "#059669", col: 0x10b981 }
      ];

      var slabs = specs.map(function (sp, idx) {
        var grp = new THREE.Group();
        var w = 1.56 - idx * 0.06, h = 0.29, d = 0.28;
        var frontTex = slabTexture(sp.num, sp.title, sp.sub, sp.hex);
        var sideGlass = new THREE.MeshPhysicalMaterial({
          color: 0x1e293b, roughness: 0.14, metalness: 0.2, clearcoat: 0.9,
          transparent: true, opacity: 0.86
        });
        var frontMat = new THREE.MeshStandardMaterial({
          map: frontTex, roughness: 0.28, metalness: 0.1,
          emissive: new THREE.Color(sp.col), emissiveIntensity: 0.08,
          transparent: true, opacity: 0.96
        });
        var body = new THREE.Mesh(
          new THREE.BoxGeometry(w, h, d),
          [sideGlass, sideGlass, sideGlass, sideGlass, frontMat, sideGlass]
        );
        grp.add(body);

        // Glowing accent trim bar along the bottom edge of the frosted slab
        var edgeMat = new THREE.MeshBasicMaterial({ color: sp.col, transparent: true, opacity: 0.9 });
        var edgeBar = new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, 0.018, d + 0.02), edgeMat);
        edgeBar.position.y = -h * 0.5;
        grp.add(edgeBar);

        grp.userData.home = V(0, 0.22 + idx * 0.35, 0);
        grp.userData.from = V(0, 1.55 + idx * 0.28, 0);
        grp.userData.frontMat = frontMat;
        grp.userData.edgeMat = edgeMat;
        content.add(grp);
        return grp;
      });

      // Glowing 3D emerald CONFIRMED badge
      var badgeGrp = new THREE.Group();
      var bMat = new THREE.MeshStandardMaterial({
        map: badgeTexture(), roughness: 0.22, metalness: 0.15,
        emissive: new THREE.Color(0x10b981), emissiveIntensity: 0.38
      });
      var bSide = std(0x047857, 0.28, 0.45);
      var badgeMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.20, 0.055),
        [bSide, bSide, bSide, bSide, bMat, bSide]
      );
      badgeGrp.add(badgeMesh);
      badgeGrp.position.set(0.46, 1.24, 0.26);
      badgeGrp.rotation.z = -0.10;
      badgeGrp.visible = false;
      content.add(badgeGrp);

      setTag(null);
      return {
        update: function (p, t) {
          slabs.forEach(function (s, idx) {
            var start = confirmedMode ? (idx < 2 ? -1 : 0) : idx * 0.32;
            var e = start < 0 ? 1 : Math.max(0, Math.min(1, (p - start) / 0.42));
            if (!confirmedMode && idx === 2) {
              s.position.copy(s.userData.home);
              setOpacity(s, 0.20);
              s.userData.frontMat.emissiveIntensity = 0.02;
              return;
            }
            var k = 1 - Math.pow(1 - e, 3);
            s.position.copy(s.userData.from).lerp(s.userData.home, k);
            setOpacity(s, Math.max(0.12, e));
            s.userData.frontMat.emissiveIntensity = e > 0.85 ? 0.18 + Math.sin(t * 3 + idx) * 0.05 : 0.05;
          });
          var showBadge = confirmedMode && p > 0.78;
          badgeGrp.visible = showBadge;
          if (showBadge) {
            var bPop = Math.min(1, (p - 0.78) / 0.18);
            var sc = 0.5 + 0.5 * (1 - Math.pow(1 - bPop, 3));
            badgeGrp.scale.setScalar(sc * (1 + Math.sin(t * 4) * 0.025));
          }
          content.rotation.y = Math.sin(t * 0.42) * 0.16;
        }
      };
    }

    // ---- Mode lifecycle & liquid interpolation ----
    function paintLiquid() {
      if (!M || !M.liq) return;
      var e = Math.min(1, state.p);
      liqA.setHex(M.liq[0]);
      liqB.setHex(M.liq[1]);
      water3.material.color.copy(liqA).lerp(liqB, e);
      water3.material.opacity = M.liq[2] + (M.liq[3] - M.liq[2]) * e;
      surface.material.color.copy(water3.material.color).lerp(new THREE.Color(0xffffff), 0.36);
    }

    function rebuild() {
      if (M && M.dispose) M.dispose();
      while (content.children.length) content.remove(content.children[0]);
      content.rotation.set(0, 0, 0);
      brownRingGrp.visible = false;
      ringBandMat.opacity = 0;
      ringHaloMat.opacity = 0;
      M = { liq: null };
      var b = BUILD[state.mode] || BUILD.hydroxide;
      var handles = b();
      handles.liq = M.liq;
      M = handles;
      state.p = 0;
      state.running = false;
      M.update(0, state.t, 0);
      paintLiquid();
    }

    function reading() {
      var r = READ[state.mode] || READ.hydroxide;
      return { observation: r.observation, counter: state.p > 0.5 ? r.c1 : r.c0 };
    }

    var hl = makeHighlighter(g);

    g.setState = function (patch) {
      var prev = state.mode;
      Object.keys(patch || {}).forEach(function (k) { state[k] = patch[k]; });
      if (state.mode !== prev || !M) rebuild();
      return reading();
    };
    g.reading = reading;
    g.action = function (name) {
      if (name === "run") { state.running = true; if (state.p >= 1) state.p = 0; }
      if (name === "reset") { state.running = false; state.p = 0; M.update(0, state.t, 0); paintLiquid(); }
      return reading();
    };
    g.reset = function () { return g.action("reset"); };
    g.highlight = function (partName, colorHex) { hl.highlight(partName, colorHex); };
    g.update = function (dt) {
      var safeDt = Math.min(0.05, Math.max(0, dt || 0));
      state.t += safeDt;
      if (state.running) {
        state.p = Math.min(1, state.p + safeDt / 2.6);
        if (state.p >= 1) state.running = false;
      }
      if (M) { M.update(state.p, state.t, safeDt); paintLiquid(); }
      if (tag) tag.position.y = 1.50 + Math.sin(state.t * 1.4) * 0.01;
    };

    // Universal Kit Contract compatibility aliases
    g.parts = { stage: stagePlinth, beaker: beaker, tube: tube, content: content };
    Object.defineProperty(g.parts, "ions", { get: function () { return content; } });
    g.group = g;
    g.tick = g.update;
    g.userData = g.userData || {};
    g.userData.parts = g.parts;
    g.userData.update = g.update;
    g.userData.setState = g.setState;

    rebuild();
    return g;
  }

  global.AnalysisZoom = {
    create: create,
    modes: Object.keys(READ),
    makeHighlighter: makeHighlighter
  };
})(window);
